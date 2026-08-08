import { useEffect, useRef, useState } from 'react';
import * as XLSX from 'xlsx';
import {
  LogOut, FileSpreadsheet, Trash2, Eye, ChevronLeft, ChevronRight,
  Inbox, Clock, CheckCircle2, Layers, X, MapPin, Phone, User, FileText, ImageOff, Bell,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { STATUS_OPTIONS, type Laporan, type StatusLaporan } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import { type Page } from '@/components/Header';
import { Spinner } from '@/components/Spinner';
import { Alert } from '@/components/Alert';

interface DashboardProps {
  onLogout: () => void;
  onNavigate: (page: Page) => void;
}

const PAGE_SIZE = 8;

const statusBadge: Record<StatusLaporan, string> = {
  Baru: 'bg-kuning-100 text-kuning-700 ring-kuning-200',
  Proses: 'bg-blue-100 text-blue-700 ring-blue-200',
  Selesai: 'bg-hijau-100 text-hijau-700 ring-hijau-200',
};

export function Dashboard({ onLogout, onNavigate }: DashboardProps) {
  const [laporan, setLaporan] = useState<Laporan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState<Laporan | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Laporan | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
  const [newNotifs, setNewNotifs] = useState<Laporan[]>([]);
  const knownIdsRef = useRef<Set<string>>(new Set());

  const fetchLaporan = async () => {
    setLoading(true);
    setError('');
    const { data, error } = await supabase
      .from('laporan')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      setError('Gagal memuat data laporan: ' + error.message);
    } else {
      const rows = (data as Laporan[]) || [];
      knownIdsRef.current = new Set(rows.map((r) => r.id));
      setLaporan(rows);
   }
    setLoading(false);
  };

  useEffect(() => {
    fetchLaporan();
  }, []);

  useEffect(() => {
    const channel = supabase
      .channel('laporan-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'laporan' },
        (payload) => {
          const newLaporan = payload.new as Laporan;
          if (knownIdsRef.current.has(newLaporan.id)) return;
          knownIdsRef.current.add(newLaporan.id);
          setLaporan((prev) => [newLaporan, ...prev]);
          setNewNotifs((prev) => [newLaporan, ...prev]);
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const stats = {
    total: laporan.length,
    baru: laporan.filter((l) => l.status === 'Baru').length,
    proses: laporan.filter((l) => l.status === 'Proses').length,
    selesai: laporan.filter((l) => l.status === 'Selesai').length,
  };

  const totalPages = Math.max(1, Math.ceil(laporan.length / PAGE_SIZE));
  const currentData = laporan.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const updateStatus = async (id: string, status: StatusLaporan) => {
    setLaporan((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    if (detail?.id === id) setDetail((d) => (d ? { ...d, status } : d));
    const { error } = await supabase.from('laporan').update({ status }).eq('id', id);
    if (error) {
      setToast({ type: 'error', msg: 'Gagal memperbarui status' });
      fetchLaporan();
    } else {
      setToast({ type: 'success', msg: 'Status laporan diperbarui' });
    }
    setTimeout(() => setToast(null), 3000);
  };

  const handleExport = () => {
    const rows = laporan.map((l, i) => ({
      No: i + 1,
      'Tanggal': formatDate(l.created_at),
      'Nama Pelapor': l.nama || '-',
      'Telepon': l.telepon || '-',
      'Lokasi Kejadian': l.lokasi,
      'Jenis Pelanggaran': l.jenis_pelanggaran,
      'Uraian': l.uraian,
      'Status': l.status,
      'Foto': l.foto || '-',
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    ws['!cols'] = [{ wch: 5 }, { wch: 20 }, { wch: 18 }, { wch: 16 }, { wch: 30 }, { wch: 20 }, { wch: 50 }, { wch: 10 }, { wch: 30 }];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Laporan LaporSat');
    XLSX.writeFile(wb, `Laporan-LaporSat-${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    setDeleting(true);
    const { error } = await supabase.from('laporan').delete().eq('id', confirmDelete.id);
    setDeleting(false);
    if (error) {
      setToast({ type: 'error', msg: 'Gagal menghapus laporan' });
    } else {
      setLaporan((prev) => prev.filter((l) => l.id !== confirmDelete.id));
      setToast({ type: 'success', msg: 'Laporan berhasil dihapus' });
      setConfirmDelete(null);
    }
    setTimeout(() => setToast(null), 3000);
  };

  const statCards = [
    { label: 'Total Laporan', value: stats.total, icon: Layers, color: 'bg-ink text-kuning' },
    { label: 'Baru', value: stats.baru, icon: Inbox, color: 'bg-kuning text-ink' },
    { label: 'Proses', value: stats.proses, icon: Clock, color: 'bg-blue-500 text-white' },
    { label: 'Selesai', value: stats.selesai, icon: CheckCircle2, color: 'bg-hijau text-white' },
  ];

  const dismissNotif = (id: string) => {
    setNewNotifs((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="min-h-screen bg-canvas">
      {/* Dashboard header */}
      <div className="border-b border-merah-100 bg-white">
        <div className="pacu-stripe h-1 w-full" />
        <div className="container-page flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-extrabold text-ink">Dashboard LaporSat</h1>
            <span className="hidden rounded-full bg-hijau-50 px-3 py-1 text-xs font-semibold text-hijau-700 sm:inline">
              Admin Satpol PP
            </span>
          </div>
          <button onClick={onLogout} className="btn-outline px-4 py-2 text-sm">
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>

      <div className="container-page py-8">
        {toast && (
          <div className="mb-6">
            <Alert variant={toast.type} message={toast.msg} onClose={() => setToast(null)} />
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statCards.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="card p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-navy-400">{s.label}</p>
                    <p className="mt-1 text-3xl font-extrabold text-navy">{s.value}</p>
                  </div>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${s.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-ink">Daftar Laporan</h2>
          <button onClick={handleExport} className="btn-outline px-4 py-2.5 text-sm">
            <FileSpreadsheet className="h-4 w-4" />
            Ekspor ke Excel
          </button>
        </div>

        {/* Table */}
        <div className="card mt-4 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Spinner className="h-8 w-8 text-merah" />
            </div>
          ) : error ? (
            <div className="p-6">
              <Alert variant="error" message={error} />
            </div>
          ) : currentData.length === 0 ? (
            <div className="py-20 text-center">
              <Inbox className="mx-auto h-12 w-12 text-ink/20" />
              <p className="mt-3 text-ink/40">Belum ada laporan masuk</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-hijau-50 text-xs uppercase tracking-wider text-hijau-700">
                  <tr>
                    <th className="px-4 py-3 font-semibold">No</th>
                    <th className="px-4 py-3 font-semibold">Tanggal</th>
                    <th className="px-4 py-3 font-semibold">Nama Pelapor</th>
                    <th className="px-4 py-3 font-semibold">Lokasi</th>
                    <th className="px-4 py-3 font-semibold">Jenis</th>
                    <th className="px-4 py-3 font-semibold">Uraian</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 text-center font-semibold">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-50">
                  {currentData.map((l, i) => (
                    <tr key={l.id} className="transition hover:bg-hijau-50/50">
                      <td className="px-4 py-3 text-ink/40">{(page - 1) * PAGE_SIZE + i + 1}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-ink/70">{formatDate(l.created_at)}</td>
                      <td className="px-4 py-3 text-ink/70">{l.nama || <span className="text-ink/30">Anonim</span>}</td>
                      <td className="max-w-[180px] px-4 py-3 text-ink/70">{l.lokasi}</td>
                      <td className="px-4 py-3">
                        <span className="rounded-md bg-hijau-50 px-2 py-1 text-xs font-medium text-hijau-700">
                          {l.jenis_pelanggaran}
                        </span>
                      </td>
                      <td className="max-w-[200px] px-4 py-3">
                        <button
                          onClick={() => setDetail(l)}
                          className="line-clamp-1 text-left text-ink/50 hover:text-merah hover:underline"
                        >
                          {l.uraian}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={l.status}
                          onChange={(e) => updateStatus(l.id, e.target.value as StatusLaporan)}
                          className={`rounded-md px-2 py-1.5 text-xs font-semibold ring-1 ${statusBadge[l.status]} cursor-pointer focus:outline-none`}
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => setDetail(l)}
                            className="rounded-lg bg-hijau-50 p-2 text-hijau-700 transition hover:bg-hijau hover:text-white"
                            title="Lihat Detail"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setConfirmDelete(l)}
                            className="rounded-lg bg-rose-50 p-2 text-rose-500 transition hover:bg-rose-500 hover:text-white"
                            title="Hapus"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {!loading && laporan.length > PAGE_SIZE && (
            <div className="flex items-center justify-between border-t border-hijau-100 px-4 py-3">
              <p className="text-sm text-ink/40">
                Menampilkan {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, laporan.length)} dari {laporan.length} laporan
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="rounded-lg p-2 text-ink hover:bg-hijau-50 disabled:opacity-40"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="px-3 text-sm font-semibold text-ink">
                  {page} / {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="rounded-lg p-2 text-ink hover:bg-hijau-50 disabled:opacity-40"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={() => setDetail(null)} />
          <div className="relative z-10 w-full max-w-2xl animate-scale-in">
            <div className="card max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-hijau-100 px-6 py-4">
                <h3 className="text-lg font-bold text-ink">Detail Laporan</h3>
                <button onClick={() => setDetail(null)} className="rounded-lg p-1.5 text-ink/40 hover:bg-hijau-50">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-5 p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-md px-3 py-1 text-xs font-semibold ring-1 ${statusBadge[detail.status]}`}>
                    {detail.status}
                  </span>
                  <span className="rounded-md bg-hijau-50 px-3 py-1 text-xs font-medium text-hijau-700">
                    {detail.jenis_pelanggaran}
                  </span>
                  <span className="text-xs text-ink/40">{formatDate(detail.created_at)}</span>
                </div>

                {detail.foto ? (
                  <img src={detail.foto} alt="Foto bukti" className="w-full rounded-lg border border-merah-100" />
                ) : (
                  <div className="flex h-40 flex-col items-center justify-center rounded-lg border border-dashed border-ink/20 bg-hijau-50/50 text-ink/30">
                    <ImageOff className="h-8 w-8" />
                    <span className="mt-2 text-sm">Tidak ada foto</span>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <User className="mt-0.5 h-5 w-5 flex-shrink-0 text-ink/30" />
                    <div>
                      <p className="text-xs font-medium text-ink/40">Nama Pelapor</p>
                      <p className="text-sm text-ink/70">{detail.nama || 'Anonim'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-5 w-5 flex-shrink-0 text-ink/30" />
                    <div>
                      <p className="text-xs font-medium text-ink/40">Telepon</p>
                      <p className="text-sm text-ink/70">{detail.telepon || '-'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 sm:col-span-2">
                    <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-ink/30" />
                    <div>
                      <p className="text-xs font-medium text-ink/40">Lokasi Kejadian</p>
                      <p className="text-sm text-ink/70">{detail.lokasi}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 sm:col-span-2">
                    <FileText className="mt-0.5 h-5 w-5 flex-shrink-0 text-ink/30" />
                    <div>
                      <p className="text-xs font-medium text-ink/40">Uraian Kejadian</p>
                      <p className="text-sm leading-relaxed text-ink/70">{detail.uraian}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="label">Ubah Status</label>
                  <select
                    value={detail.status}
                    onChange={(e) => updateStatus(detail.id, e.target.value as StatusLaporan)}
                    className="input"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 border-t border-hijau-100 px-6 py-4">
                <button onClick={() => setDetail(null)} className="btn-outline px-5 py-2.5 text-sm">
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Realtime notification toasts (top-right) */}
      <div className="fixed right-4 top-4 z-[60] flex w-80 flex-col gap-3">
        {newNotifs.map((n) => (
          <div
            key={n.id}
            className="animate-slide-in-right flex items-start gap-3 rounded-xl border border-kuning-200 bg-white p-4 shadow-lg"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-kuning-100 text-kuning-700">
              <Bell className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-ink">Laporan Baru</p>
              <p className="mt-0.5 text-sm text-ink/60">
                Laporan baru dari{' '}
                <span className="font-semibold">{n.nama || 'Anonim'}</span>
              </p>
              <p className="mt-0.5 truncate text-xs text-ink/40">{n.lokasi}</p>
            </div>
            <button
              onClick={() => dismissNotif(n.id)}
              className="flex-shrink-0 rounded-lg p-1 text-ink/30 transition hover:bg-hijau-50 hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={() => setConfirmDelete(null)} />
          <div className="relative z-10 w-full max-w-md animate-scale-in">
            <div className="card p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-100">
                <Trash2 className="h-7 w-7 text-rose-500" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-ink">Hapus Laporan?</h3>
              <p className="mt-2 text-sm text-ink/40">
                Laporan dari <span className="font-semibold text-ink/70">{confirmDelete.nama || 'Anonim'}</span> di lokasi
                <span className="font-semibold text-ink/70"> {confirmDelete.lokasi}</span> akan dihapus permanen.
                Tindakan ini tidak dapat dibatalkan.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <button onClick={() => setConfirmDelete(null)} className="btn-outline px-5 py-2.5 text-sm">
                  Batal
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="btn bg-rose-500 text-white hover:bg-rose-600 px-5 py-2.5 text-sm focus-visible:ring-rose-300"
                >
                  {deleting ? <Spinner className="h-4 w-4" /> : <Trash2 className="h-4 w-4" />}
                  Ya, Hapus
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
