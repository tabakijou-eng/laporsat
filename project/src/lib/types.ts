export type JenisPelanggaran = 'Perda' | 'Perkada' | 'Gangguan Ketertiban' | 'Lainnya';

export type StatusLaporan = 'Baru' | 'Proses' | 'Selesai';

export interface Laporan {
  id: string;
  created_at: string;
  nama: string | null;
  telepon: string | null;
  lokasi: string;
  jenis_pelanggaran: JenisPelanggaran;
  uraian: string;
  foto: string | null;
  status: StatusLaporan;
}

export const JENIS_PELANGGARAN: JenisPelanggaran[] = [
  'Perda',
  'Perkada',
  'Gangguan Ketertiban',
  'Lainnya',
];

export const STATUS_OPTIONS: StatusLaporan[] = ['Baru', 'Proses', 'Selesai'];
