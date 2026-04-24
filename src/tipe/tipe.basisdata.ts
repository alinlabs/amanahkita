export interface MataPelajaran {
  id: string;
  nama_mata_pelajaran: string;
  guru_id: string;
  kelas_id: string;
  jadwal_masuk: string;
  jadwal_selesai: string;
  hari: string;
}

export interface RecordAbsensi {
  id: string;
  mapel_id: string;
  siswa_id: string;
  nisn: string;
  nama_siswa: string;
  nama_kelas: string;
  is_present: boolean;
  metode: 'RFID' | 'MANUAL';
  waktu: string;
}

export interface Siswa {
  id: string;
  nisn: string;
  rfid: string;
  nama: string;
  kelas_id: string;
  gender: 'L' | 'P';
}

