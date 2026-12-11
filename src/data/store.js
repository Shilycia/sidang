import bcrypt from 'bcryptjs';

const PASSWORD_ADMIN_HASH = bcrypt.hashSync('admin123', 6);
const PASSWORD_DEMO_HASH = bcrypt.hashSync('Demo123!', 6);

function todayJakarta() {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return fmt.format(now); // YYYY-MM-DD
}

export function formatTanggalIndo(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}/.test(String(dateStr))) return String(dateStr || '');
  const [y, m, d] = String(dateStr).slice(0, 10).split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const hari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const bulan = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];
  return `${hari[dt.getUTCDay()]}, ${d} ${bulan[m - 1]} ${y}`;
}

export function formatTanggalShort(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}/.test(String(dateStr))) return String(dateStr || '');
  const [y, m, d] = String(dateStr).slice(0, 10).split('-').map(Number);
  const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${d} ${bulan[m - 1]} ${y}`;
}

export function formatRentangIndo(mulai, selesai) {
  if (!mulai || !selesai) return '-';
  const [y1, m1, d1] = String(mulai).slice(0, 10).split('-').map(Number);
  const [y2, m2, d2] = String(selesai).slice(0, 10).split('-').map(Number);
  const bulanShort = ['jan', 'feb', 'mar', 'apr', 'mei', 'jun', 'jul', 'agt', 'sep', 'okt', 'nov', 'des'];
  const bulanFull = ['januari', 'februari', 'maret', 'april', 'mei', 'juni', 'juli', 'agustus', 'september', 'oktober', 'november', 'desember'];
  return `${d1} ${bulanShort[m1 - 1]} ${y1} - ${d2} ${bulanFull[m2 - 1]} ${y2}`;
}

export const prodiList = {
  TI: 'Teknik Informatika',
  TMJ: 'Teknik Multimedia Jaringan',
  TMD: 'Teknik Multimedia digital',
};

export const kelasByProdi = {
  TI: ['Reguler A', 'Reguler B', 'Reguler C'],
  TMJ: ['Reguler A', 'Reguler B', 'Reguler C'],
  TMD: ['Reguler A', 'Reguler B', 'Reguler C'],
};

const periodeAkademik = [
  {
    id: 1,
    tahun_ajaran: '2026/2027',
    semester: 'genap',
    tanggal_mulai: '2026-12-05',
    tanggal_selesai: '2027-08-13',
    status: 'aktif',
  },
  {
    id: 2,
    tahun_ajaran: '2027/2028',
    semester: 'ganjil',
    tanggal_mulai: '2027-08-14',
    tanggal_selesai: '2028-01-31',
    status: 'direncanakan',
  },
];

let nextAkunId = 100;
let nextMahasiswaId = 100;
let nextKegiatanId = 10;

// Seeded accounts from GrupAkunAksesSeeder & GrupProfilPenggunaSeeder
const akunMap = new Map([
  [1, { id: 1, username: 'admin', email: 'admin@sidang.com', password: PASSWORD_ADMIN_HASH, tipe_profil: 'komite', nama: 'Admin TIK', status: 'aktif', password_must_change: 0 }],
  [2, { id: 2, username: 'demo.dosen001', email: 'demo.dosen001@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'dosen', nama: 'Dr. Andi Pratama, M.Kom.', status: 'aktif', password_must_change: 0 }],
  [3, { id: 3, username: 'demo.dosen002', email: 'demo.dosen002@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'dosen', nama: 'Budi Setiawan, M.T.', status: 'aktif', password_must_change: 0 }],
  [4, { id: 4, username: 'demo.dosen003', email: 'demo.dosen003@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'dosen', nama: 'Rudi Hartono, M.Kom.', status: 'aktif', password_must_change: 0 }],
  [5, { id: 5, username: 'demo.dosen004', email: 'demo.dosen004@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'dosen', nama: 'Maya Kusuma, M.Kom.', status: 'aktif', password_must_change: 0 }],
  [6, { id: 6, username: 'demo.dosen005', email: 'demo.dosen005@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'dosen', nama: 'Hendro Santoso, M.T.', status: 'aktif', password_must_change: 0 }],
  [7, { id: 7, username: 'demo.dosen006', email: 'demo.dosen006@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'dosen', nama: 'Lestari Wulandari, M.Kom.', status: 'aktif', password_must_change: 0 }],
  [8, { id: 8, username: 'demo.mhs2507411001', email: 'demo.mhs2507411001@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'mahasiswa', nama: 'Alya Putri', status: 'aktif', password_must_change: 0 }],
  [9, { id: 9, username: 'demo.mhs2507411002', email: 'demo.mhs2507411002@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'mahasiswa', nama: 'Bima Prasetya', status: 'aktif', password_must_change: 0 }],
  [10, { id: 10, username: 'demo.mhs2507411003', email: 'demo.mhs2507411003@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'mahasiswa', nama: 'Citra Lestari', status: 'aktif', password_must_change: 0 }],
  [11, { id: 11, username: 'demo.mhs2507411004', email: 'demo.mhs2507411004@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'mahasiswa', nama: 'Danu Saputra', status: 'aktif', password_must_change: 0 }],
  [12, { id: 12, username: 'demo.mhs2507411005', email: 'demo.mhs2507411005@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'mahasiswa', nama: 'Eka Ramadhan', status: 'aktif', password_must_change: 0 }],
  [13, { id: 13, username: 'demo.mhs2507411006', email: 'demo.mhs2507411006@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'mahasiswa', nama: 'Fajar Nugraha', status: 'aktif', password_must_change: 0 }],
  [14, { id: 14, username: 'demo.mhs2507411007', email: 'demo.mhs2507411007@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'mahasiswa', nama: 'Gita Maharani', status: 'aktif', password_must_change: 0 }],
  [15, { id: 15, username: 'demo.mhs2507411008', email: 'demo.mhs2507411008@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'mahasiswa', nama: 'Hendra Wijaya', status: 'aktif', password_must_change: 0 }],
  [16, { id: 16, username: 'demo.mhs2507411009', email: 'demo.mhs2507411009@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'mahasiswa', nama: 'Indah Permata', status: 'aktif', password_must_change: 0 }],
  [17, { id: 17, username: 'demo.mhs2507411010', email: 'demo.mhs2507411010@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'mahasiswa', nama: 'Joko Santoso', status: 'aktif', password_must_change: 0 }],
  [18, { id: 18, username: 'demo.mhs2507411011', email: 'demo.mhs2507411011@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'mahasiswa', nama: 'Kartika Dewi', status: 'aktif', password_must_change: 0 }],
  [19, { id: 19, username: 'demo.mhs2507411012', email: 'demo.mhs2507411012@example.invalid', password: PASSWORD_DEMO_HASH, tipe_profil: 'mahasiswa', nama: 'Lukman Hakim', status: 'aktif', password_must_change: 0 }],
]);

const dosenList = [
  { id: 1, akun_id: 2, nip: '20390144503122011', nama: 'Dr. Andi Pratama, M.Kom.', status: 'aktif' },
  { id: 2, akun_id: 3, nip: '20390144503122022', nama: 'Budi Setiawan, M.T.', status: 'aktif' },
  { id: 3, akun_id: 4, nip: '20390144503122033', nama: 'Rudi Hartono, M.Kom.', status: 'aktif' },
  { id: 4, akun_id: 5, nip: '20390144503122044', nama: 'Maya Kusuma, M.Kom.', status: 'aktif' },
  { id: 5, akun_id: 6, nip: '20390144503122055', nama: 'Hendro Santoso, M.T.', status: 'aktif' },
  { id: 6, akun_id: 7, nip: '20390144503122066', nama: 'Lestari Wulandari, M.Kom.', status: 'aktif' },
];

const mahasiswaMap = new Map([
  [1, { id: 1, akun_id: 8, nim: '2507411001', nama: 'Alya Putri', email: 'demo.mhs2507411001@example.invalid', no_hp: '081234560001', tanggal_lahir: '2004-03-15', alamat: 'Jl. Margonda Raya No. 12, Depok, Jawa Barat', prodi: 'TI', kelas: 'Reguler A', semester: '8', tahun_akademik: '2026/2027', status: 'aktif', ortu_nama: 'Bapak Putri', ortu_no_hp: '081200000001', pembimbing_dosen_id: 1, kelompok: 'Pendaftaran Individu Alya', judul: 'Pengembangan Modul Kartu Rencana Studi Terintegrasi Berbasis Web Services', tahap: 'skripsi', sempro_lulus: true, skripsi_lulus: false }],
  [2, { id: 2, akun_id: 9, nim: '2507411002', nama: 'Bima Prasetya', email: 'demo.mhs2507411002@example.invalid', no_hp: '081234560002', tanggal_lahir: '2004-07-22', alamat: 'Jl. Kelapa Dua No. 8, Depok, Jawa Barat', prodi: 'TI', kelas: 'Reguler B', semester: '8', tahun_akademik: '2026/2027', status: 'aktif', ortu_nama: 'Bapak Prasetya', ortu_no_hp: '081200000002', pembimbing_dosen_id: 1, kelompok: 'Kelompok Demo Pendaftaran 2026', judul: 'Implementasi Sensor MQ-135 dan Protokol MQTT pada Ruang Terbuka Hijau Kampus', tahap: 'skripsi', sempro_lulus: true, skripsi_lulus: false }],
  [3, { id: 3, akun_id: 10, nim: '2507411003', nama: 'Citra Lestari', email: 'demo.mhs2507411003@example.invalid', no_hp: '081234560003', tanggal_lahir: '2004-11-02', alamat: 'Jl. Raya Bogor Km 30 No. 5, Jakarta Timur', prodi: 'TMJ', kelas: 'Reguler A', semester: '8', tahun_akademik: '2026/2027', status: 'aktif', ortu_nama: 'Bapak Lestari', ortu_no_hp: '081200000003', pembimbing_dosen_id: 1, kelompok: 'Kelompok Demo Pendaftaran 2026 B', judul: 'Rancang Bangun Sistem Informasi Peminjaman Laboratorium Berbasis Web dengan Validasi Jadwal Otomatis', tahap: 'proposal', sempro_lulus: false, skripsi_lulus: false }],
  [4, { id: 4, akun_id: 11, nim: '2507411004', nama: 'Danu Saputra', email: 'demo.mhs2507411004@example.invalid', no_hp: '081234560004', tanggal_lahir: '2005-01-30', alamat: 'Jl. Cinere Raya No. 21, Depok, Jawa Barat', prodi: 'TMD', kelas: 'Reguler B', semester: '8', tahun_akademik: '2026/2027', status: 'aktif', ortu_nama: 'Bapak Saputra', ortu_no_hp: '081200000004', pembimbing_dosen_id: 1, kelompok: 'Kelompok Demo Pendaftaran 2026', judul: 'Implementasi Sensor MQ-135 dan Protokol MQTT pada Ruang Terbuka Hijau Kampus', tahap: 'proposal', sempro_lulus: false, skripsi_lulus: false }],
  [5, { id: 5, akun_id: 12, nim: '2507411005', nama: 'Eka Ramadhan', email: 'demo.mhs2507411005@example.invalid', no_hp: '081234560005', tanggal_lahir: '2004-09-09', alamat: 'Jl. Pangkalan Jati No. 3, Jakarta Timur', prodi: 'TMD', kelas: 'Reguler C', semester: '8', tahun_akademik: '2026/2027', status: 'aktif', ortu_nama: 'Bapak Ramadhan', ortu_no_hp: '081200000005', pembimbing_dosen_id: 1, kelompok: 'Kelompok Demo Pendaftaran 2026 B', judul: 'Rancang Bangun Sistem Informasi Peminjaman Laboratorium Berbasis Web dengan Validasi Jadwal Otomatis', tahap: 'proposal', sempro_lulus: false, skripsi_lulus: false }],
  [6, { id: 6, akun_id: 13, nim: '2507411006', nama: 'Fajar Nugraha', email: 'demo.mhs2507411006@example.invalid', no_hp: '081234560006', tanggal_lahir: '2004-05-18', alamat: 'Jl. Sawangan Raya No. 17, Depok, Jawa Barat', prodi: 'TI', kelas: 'Reguler C', semester: '8', tahun_akademik: '2026/2027', status: 'aktif', ortu_nama: 'Bapak Nugraha', ortu_no_hp: '081200000006', pembimbing_dosen_id: 2, kelompok: 'Pendaftaran Individu Fajar', judul: 'Perbandingan Kinerja Snort dan Suricata sebagai Intrusion Detection System pada Jaringan Kampus', tahap: 'proposal', sempro_lulus: false, skripsi_lulus: false }],
  [7, { id: 7, akun_id: 14, nim: '2507411007', nama: 'Gita Maharani', email: 'demo.mhs2507411007@example.invalid', no_hp: '081234560007', tanggal_lahir: '2004-12-04', alamat: 'Jl. Tanah Baru No. 9, Depok, Jawa Barat', prodi: 'TMJ', kelas: 'Reguler B', semester: '8', tahun_akademik: '2026/2027', status: 'aktif', ortu_nama: 'Bapak Maharani', ortu_no_hp: '081200000007', pembimbing_dosen_id: 3, kelompok: 'Pendaftaran Individu Gita', judul: 'Klasifikasi Citra Daun Tanaman Obat Menggunakan Convolutional Neural Network dan MobileNetV2', tahap: 'proposal', sempro_lulus: false, skripsi_lulus: false }],
  [8, { id: 8, akun_id: 15, nim: '2507411008', nama: 'Hendra Wijaya', email: 'demo.mhs2507411008@example.invalid', no_hp: '081234560008', tanggal_lahir: '2004-08-27', alamat: 'Jl. Raya Jatiwaringin No. 44, Bekasi, Jawa Barat', prodi: 'TMD', kelas: 'Reguler A', semester: '8', tahun_akademik: '2026/2027', status: 'aktif', ortu_nama: 'Bapak Wijaya', ortu_no_hp: '081200000008', pembimbing_dosen_id: 1, kelompok: 'Pendaftaran Individu Hendra', judul: 'Perancangan Sistem Penjadwalan Perkuliahan Otomatis Berbasis Algoritma Genetika', tahap: 'skripsi', sempro_lulus: true, skripsi_lulus: false }],
  [9, { id: 9, akun_id: 16, nim: '2507411009', nama: 'Indah Permata', email: 'demo.mhs2507411009@example.invalid', no_hp: '081234560009', tanggal_lahir: '2004-02-11', alamat: 'Jl. Beji Timur No. 6, Depok, Jawa Barat', prodi: 'TI', kelas: 'Reguler A', semester: '8', tahun_akademik: '2026/2027', status: 'aktif', ortu_nama: 'Bapak Permata', ortu_no_hp: '081200000009', pembimbing_dosen_id: 2, kelompok: 'Kelompok Demo Pendaftaran 2026 C', judul: 'Implementasi Captive Portal dengan Autentikasi RADIUS untuk Pengamanan Jaringan Hotspot Kampus', tahap: 'proposal', sempro_lulus: false, skripsi_lulus: false }],
  [10, { id: 10, akun_id: 17, nim: '2507411010', nama: 'Joko Santoso', email: 'demo.mhs2507411010@example.invalid', no_hp: '081234560010', tanggal_lahir: '2004-06-25', alamat: 'Jl. Kukusan Raya No. 14, Depok, Jawa Barat', prodi: 'TMJ', kelas: 'Reguler A', semester: '8', tahun_akademik: '2026/2027', status: 'aktif', ortu_nama: 'Bapak Santoso', ortu_no_hp: '081200000010', pembimbing_dosen_id: 2, kelompok: 'Kelompok Demo Pendaftaran 2026 C', judul: 'Implementasi Captive Portal dengan Autentikasi RADIUS untuk Pengamanan Jaringan Hotspot Kampus', tahap: 'proposal', sempro_lulus: false, skripsi_lulus: false }],
  [11, { id: 11, akun_id: 18, nim: '2507411011', nama: 'Kartika Dewi', email: 'demo.mhs2507411011@example.invalid', no_hp: '081234560011', tanggal_lahir: '2004-10-19', alamat: 'Jl. Juanda No. 30, Depok, Jawa Barat', prodi: 'TMD', kelas: 'Reguler B', semester: '8', tahun_akademik: '2026/2027', status: 'aktif', ortu_nama: 'Bapak Dewi', ortu_no_hp: '081200000011', pembimbing_dosen_id: 3, kelompok: 'Kelompok Demo Pendaftaran 2026 D', judul: 'Pengembangan Aplikasi Augmented Reality Pengenalan Komponen Perangkat Keras Komputer Berbasis Android', tahap: 'proposal', sempro_lulus: false, skripsi_lulus: false }],
  [12, { id: 12, akun_id: 19, nim: '2507411012', nama: 'Lukman Hakim', email: 'demo.mhs2507411012@example.invalid', no_hp: '081234560012', tanggal_lahir: '2005-04-03', alamat: 'Jl. Kalimalang No. 52, Bekasi, Jawa Barat', prodi: 'TI', kelas: 'Reguler B', semester: '8', tahun_akademik: '2026/2027', status: 'aktif', ortu_nama: 'Bapak Hakim', ortu_no_hp: '081200000012', pembimbing_dosen_id: 3, kelompok: 'Kelompok Demo Pendaftaran 2026 D', judul: 'Pengembangan Aplikasi Augmented Reality Pengenalan Komponen Perangkat Keras Komputer Berbasis Android', tahap: 'proposal', sempro_lulus: false, skripsi_lulus: false }],
]);

const kegiatanMap = new Map([
  [1, { id: 1, nama_kegiatan: 'Pendaftaran', mulai: '2026-12-12', selesai: '2026-12-31', deskripsi: 'Periode pendaftaran dan pengajuan pembahasan.' }],
  [2, { id: 2, nama_kegiatan: 'Pendaftaran Pembahasan', mulai: '2026-12-12', selesai: '2026-12-31', deskripsi: 'Periode pengajuan pembahasan untuk pendaftaran.' }],
]);

const sidangListData = [
  {
    id: 1,
    mahasiswa_id: 1,
    peserta: 'Alya Putri',
    nim: '2507411001',
    nama_kelompok: 'Pendaftaran Individu Alya',
    jenis_sidang: 'proposal',
    tanggal: '2026-12-05',
    jam_mulai: '09:00',
    jam_selesai: '10:30',
    lokasi: 'Ruang Seminar TIK 1',
    status: 'diterima',
    hasil: 'lulus',
    ketua_penguji_dosen_id: 2,
    penguji_dosen_ids: [2, 3, 4],
    sudah_dinilai_by: [2],
  },
  {
    id: 2,
    mahasiswa_id: 8,
    peserta: 'Hendra Wijaya',
    nim: '2507411008',
    nama_kelompok: 'Pendaftaran Individu Hendra',
    jenis_sidang: 'proposal',
    tanggal: '2026-12-06',
    jam_mulai: '09:00',
    jam_selesai: '10:30',
    lokasi: 'Ruang Seminar TIK 1',
    status: 'diterima',
    hasil: 'lulus',
    ketua_penguji_dosen_id: 2,
    penguji_dosen_ids: [2, 3, 4],
    sudah_dinilai_by: [2],
  },
  {
    id: 3,
    mahasiswa_id: 2,
    peserta: 'Bima Prasetya',
    nim: '2507411002',
    nama_kelompok: 'Kelompok Demo Pendaftaran 2026',
    jenis_sidang: 'proposal',
    tanggal: '2027-02-03',
    jam_mulai: '09:00',
    jam_selesai: '10:30',
    lokasi: 'Ruang Seminar TIK 1',
    status: 'diterima',
    hasil: '',
    ketua_penguji_dosen_id: 2,
    penguji_dosen_ids: [2, 3, 4],
    sudah_dinilai_by: [2],
  },
  {
    id: 4,
    mahasiswa_id: 10,
    peserta: 'Joko Santoso',
    nim: '2507411010',
    nama_kelompok: 'Kelompok Demo Pendaftaran 2026 C',
    jenis_sidang: 'proposal',
    tanggal: '2027-02-05',
    jam_mulai: '09:00',
    jam_selesai: '10:30',
    lokasi: 'Ruang Seminar TIK 1',
    status: 'diterima',
    hasil: '',
    ketua_penguji_dosen_id: 1,
    penguji_dosen_ids: [1, 3, 4],
    sudah_dinilai_by: [1],
  },
  {
    id: 5,
    mahasiswa_id: 5,
    peserta: 'Eka Ramadhan',
    nim: '2507411005',
    nama_kelompok: 'Kelompok Demo Pendaftaran 2026 B',
    jenis_sidang: 'proposal',
    tanggal: '2027-02-06',
    jam_mulai: '11:00',
    jam_selesai: '12:00',
    lokasi: 'https://www.zoom.com/en/lp/my-notes?',
    status: 'terjadwal',
    hasil: '',
    ketua_penguji_dosen_id: 2,
    penguji_dosen_ids: [2, 3, 4],
    sudah_dinilai_by: [],
  },
  {
    id: 6,
    mahasiswa_id: 8,
    peserta: 'Hendra Wijaya',
    nim: '2507411008',
    nama_kelompok: 'Pendaftaran Individu Hendra',
    jenis_sidang: 'skripsi',
    tanggal: '2027-06-17',
    jam_mulai: '09:00',
    jam_selesai: '11:00',
    lokasi: 'Ruang Sidang Skripsi TIK',
    status: 'terjadwal',
    hasil: '',
    ketua_penguji_dosen_id: 2,
    penguji_dosen_ids: [2, 3, 4],
    sudah_dinilai_by: [],
  },
];

const jadwalBimbinganData = [
  { id: 1, dosen_id: 1, tanggal: '2027-01-08', jam_mulai: '09:00', jam_selesai: '18:30', tempat: 'Ruang Bimbingan Proposal TIK', tahap: 'proposal', status: 'tersedia' },
  { id: 2, dosen_id: 1, tanggal: '2027-01-14', jam_mulai: '09:00', jam_selesai: '18:30', tempat: 'Ruang Bimbingan Proposal TIK', tahap: 'proposal', status: 'tersedia' },
  { id: 3, dosen_id: 1, tanggal: '2027-01-20', jam_mulai: '09:00', jam_selesai: '18:30', tempat: 'Ruang Bimbingan Proposal TIK', tahap: 'proposal', status: 'tersedia' },
  { id: 4, dosen_id: 2, tanggal: '2027-01-08', jam_mulai: '09:00', jam_selesai: '10:30', tempat: 'Ruang Bimbingan Proposal TIK', tahap: 'proposal', status: 'tersedia' },
  { id: 5, dosen_id: 2, tanggal: '2027-01-14', jam_mulai: '09:00', jam_selesai: '10:30', tempat: 'Ruang Bimbingan Proposal TIK', tahap: 'proposal', status: 'tersedia' },
  { id: 6, dosen_id: 2, tanggal: '2027-01-20', jam_mulai: '09:00', jam_selesai: '10:30', tempat: 'Ruang Bimbingan Proposal TIK', tahap: 'proposal', status: 'tersedia' },
  { id: 7, dosen_id: 1, tanggal: '2027-02-09', jam_mulai: '13:00', jam_selesai: '17:30', tempat: 'Ruang Bimbingan Skripsi TIK', tahap: 'skripsi', status: 'tersedia' },
  { id: 8, dosen_id: 1, tanggal: '2027-03-09', jam_mulai: '13:00', jam_selesai: '17:30', tempat: 'Ruang Bimbingan Skripsi TIK', tahap: 'skripsi', status: 'tersedia' },
  { id: 9, dosen_id: 1, tanggal: '2027-04-20', jam_mulai: '13:00', jam_selesai: '17:30', tempat: 'Ruang Bimbingan Skripsi TIK', tahap: 'skripsi', status: 'tersedia' },
  { id: 10, dosen_id: 1, tanggal: '2027-05-18', jam_mulai: '13:00', jam_selesai: '17:30', tempat: 'Ruang Bimbingan Skripsi TIK', tahap: 'skripsi', status: 'tersedia' },
];

// Auth methods
export function verifyLogin(identifier, password) {
  const idClean = String(identifier || '').trim().toLowerCase();
  const pw = String(password || '');
  if (!idClean || !pw) return null;

  let matchedAkun = null;

  for (const akun of akunMap.values()) {
    if (akun.email.toLowerCase() === idClean || akun.username.toLowerCase() === idClean) {
      matchedAkun = akun;
      break;
    }
  }

  if (!matchedAkun) {
    for (const dsn of dosenList) {
      if (String(dsn.nip || '').toLowerCase() === idClean) {
        matchedAkun = akunMap.get(dsn.akun_id) || null;
        break;
      }
    }
  }

  if (!matchedAkun) {
    for (const mhs of mahasiswaMap.values()) {
      if (mhs.nim.toLowerCase() === idClean) {
        matchedAkun = akunMap.get(mhs.akun_id) || null;
        break;
      }
    }
  }

  if (!matchedAkun) return null;
  if (matchedAkun.status === 'nonaktif') return null;

  if (matchedAkun.tipe_profil === 'mahasiswa') {
    for (const mhs of mahasiswaMap.values()) {
      if (mhs.akun_id === matchedAkun.id && mhs.status === 'nonaktif') {
        return null;
      }
    }
  }

  if (!bcrypt.compareSync(pw, matchedAkun.password)) return null;

  return {
    id: matchedAkun.id,
    email: matchedAkun.email,
    username: matchedAkun.username,
    tipe_profil: matchedAkun.tipe_profil,
    nama: matchedAkun.nama,
    password_must_change: matchedAkun.password_must_change || 0,
  };
}

export function changeUserPassword(akunId, newPassword) {
  const akun = akunMap.get(Number(akunId));
  if (!akun) return false;
  akun.password = bcrypt.hashSync(String(newPassword), 6);
  akun.password_must_change = 0;
  return true;
}

// Komite Dashboard
export function getKomiteDashboardData() {
  const activeDosen = dosenList.filter((d) => d.status === 'aktif').length;
  const activeMhs = Array.from(mahasiswaMap.values()).filter((m) => m.status === 'aktif').length;
  const kelompokNames = new Set(Array.from(mahasiswaMap.values()).map((m) => m.kelompok).filter(Boolean));
  const activePeriode = periodeAkademik.find((p) => p.status === 'aktif') || null;
  const periodeLabel = activePeriode
    ? `Tahun Ajaran ${activePeriode.tahun_ajaran} — Semester ${activePeriode.semester.charAt(0).toUpperCase() + activePeriode.semester.slice(1)}`
    : 'Periode Akademik Belum Aktif';

  const kegiatanList = Array.from(kegiatanMap.values())
    .slice(0, 5)
    .map((k) => ({
      nama: k.nama_kegiatan,
      tanggal_mulai: k.mulai,
      tanggal_selesai: k.selesai,
    }));

  const sidangList = [...sidangListData]
    .sort((a, b) => a.tanggal.localeCompare(b.tanggal))
    .slice(0, 5);

  const scheduledCount = sidangListData.filter((s) => s.status === 'terjadwal' || s.status === 'diterima').length;

  return {
    totalAktif: activeDosen,
    periodeLabel,
    stats: {
      total_dosen_aktif: activeDosen,
      total_mahasiswa_aktif: activeMhs,
      total_kelompok: kelompokNames.size,
      pengajuan_menunggu: 1,
      sidang_terjadwal: scheduledCount,
    },
    kegiatanList,
    sidangList,
  };
}

// Komite -> Manajemen Mahasiswa CRUD
export function getTahunAkademikList() {
  const years = new Set(['2026/2027', '2025/2026']);
  for (const m of mahasiswaMap.values()) {
    if (m.tahun_akademik) years.add(m.tahun_akademik);
  }
  return Array.from(years).sort().reverse();
}

export function listMahasiswa({ search = '', filter = '', page = 1, perPage = 10 } = {}) {
  const q = String(search || '').trim().toLowerCase();
  const f = String(filter || '').trim();

  let items = Array.from(mahasiswaMap.values());

  if (q) {
    items = items.filter((m) =>
      m.nama.toLowerCase().includes(q)
      || m.email.toLowerCase().includes(q)
      || m.nim.toLowerCase().includes(q)
    );
  }

  if (f) {
    if (f === 'aktif' || f === 'nonaktif') {
      items = items.filter((m) => m.status === f);
    } else if (f.startsWith('prodi:')) {
      const code = f.slice('prodi:'.length);
      items = items.filter((m) => m.prodi === code);
    } else if (f.startsWith('kelas:')) {
      const kls = f.slice('kelas:'.length).toLowerCase();
      items = items.filter((m) => m.kelas.toLowerCase() === kls);
    }
  }

  items.sort((a, b) => a.nim.localeCompare(b.nim));

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const offset = (currentPage - 1) * perPage;
  const rows = items.slice(offset, offset + perPage);
  const totalAktif = Array.from(mahasiswaMap.values()).filter((m) => m.status === 'aktif').length;

  return {
    rows,
    allFiltered: items,
    total,
    currentPage,
    totalPages,
    perPage,
    totalAktif,
    prodiList,
    kelasByProdi,
    tahunAkademikList: getTahunAkademikList(),
  };
}

export function validateMahasiswaData(data, excludeId = null) {
  const required = ['nama', 'nim', 'email', 'no_hp', 'prodi', 'kelas', 'semester', 'tahun_akademik', 'ortu_nama', 'ortu_no_hp'];
  for (const field of required) {
    if (!String(data[field] || '').trim()) {
      return 'Semua bidang bertanda bintang wajib diisi.';
    }
  }
  if (!/^[0-9]{5,25}$/.test(data.nim)) {
    return 'NIM hanya boleh berisi angka.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return 'Format email tidak valid.';
  }
  if (data.tanggal_lahir && !/^\d{4}-\d{2}-\d{2}$/.test(data.tanggal_lahir)) {
    return 'Format tanggal lahir tidak valid.';
  }
  const semNum = Number(data.semester);
  if (!Number.isInteger(semNum) || semNum < 1 || semNum > 14) {
    return 'Semester tidak valid (harus 1 sampai 14).';
  }
  if (!/^\d{4}\/\d{4}$/.test(data.tahun_akademik)) {
    return 'Format tahun akademik tidak valid (contoh: 2026/2027).';
  }
  if (!Object.prototype.hasOwnProperty.call(prodiList, data.prodi)) {
    return 'Program studi tidak valid.';
  }
  const validClasses = (kelasByProdi[data.prodi] || []).map((k) => k.toLowerCase());
  if (!validClasses.includes(String(data.kelas).toLowerCase())) {
    return 'Kelas tidak sesuai dengan program studi yang dipilih.';
  }
  if (!['aktif', 'nonaktif'].includes(data.status)) {
    return 'Status akun tidak valid.';
  }

  for (const m of mahasiswaMap.values()) {
    if (excludeId !== null && m.id === Number(excludeId)) continue;
    if (m.nim === data.nim || m.email.toLowerCase() === data.email.toLowerCase()) {
      return 'NIM atau email sudah terdaftar.';
    }
  }
  return null;
}

export function createMahasiswa(data) {
  const akunId = nextAkunId++;
  const mhsId = nextMahasiswaId++;

  akunMap.set(akunId, {
    id: akunId,
    username: `mhs${data.nim}`,
    email: data.email,
    password: PASSWORD_DEMO_HASH,
    tipe_profil: 'mahasiswa',
    nama: data.nama,
    status: data.status,
    password_must_change: 0,
  });

  const record = {
    id: mhsId,
    akun_id: akunId,
    nim: data.nim,
    nama: data.nama,
    email: data.email,
    no_hp: data.no_hp,
    tanggal_lahir: data.tanggal_lahir || '',
    alamat: data.alamat || '',
    prodi: data.prodi,
    kelas: data.kelas,
    semester: String(data.semester),
    tahun_akademik: data.tahun_akademik,
    status: data.status,
    ortu_nama: data.ortu_nama,
    ortu_no_hp: data.ortu_no_hp,
    pembimbing_dosen_id: 1,
    kelompok: `Pendaftaran Individu ${data.nama.split(' ')[0]}`,
    judul: 'Belum ada judul skripsi yang diajukan',
    tahap: 'proposal',
    sempro_lulus: false,
    skripsi_lulus: false,
  };
  mahasiswaMap.set(mhsId, record);
  return record;
}

export function updateMahasiswa(id, data) {
  const existing = mahasiswaMap.get(Number(id));
  if (!existing) return null;

  Object.assign(existing, {
    nim: data.nim,
    nama: data.nama,
    email: data.email,
    no_hp: data.no_hp,
    tanggal_lahir: data.tanggal_lahir || '',
    alamat: data.alamat || '',
    prodi: data.prodi,
    kelas: data.kelas,
    semester: String(data.semester),
    tahun_akademik: data.tahun_akademik,
    status: data.status,
    ortu_nama: data.ortu_nama,
    ortu_no_hp: data.ortu_no_hp,
  });

  const akun = akunMap.get(existing.akun_id);
  if (akun) {
    akun.nama = data.nama;
    akun.email = data.email;
    akun.status = data.status;
  }
  return existing;
}

export function deleteMahasiswa(id) {
  const existing = mahasiswaMap.get(Number(id));
  if (!existing) return false;
  mahasiswaMap.delete(Number(id));
  akunMap.delete(existing.akun_id);
  return true;
}

export function updateMahasiswaStatusBulk(ids, status) {
  let count = 0;
  for (const rawId of ids) {
    const m = mahasiswaMap.get(Number(rawId));
    if (m) {
      m.status = status;
      const akun = akunMap.get(m.akun_id);
      if (akun) akun.status = status;
      count++;
    }
  }
  return count;
}

// Komite -> Manajemen Kegiatan CRUD
function computeKegiatanStatus(mulai, selesai) {
  const today = todayJakarta();
  if (today < mulai) return 'terjadwal';
  if (today > selesai) return 'selesai';
  return 'berlangsung';
}

export function listKegiatan({ search = '', sort = '', page = 1, perPage = 10 } = {}) {
  const q = String(search || '').trim().toLowerCase();
  const allWithStatus = Array.from(kegiatanMap.values()).map((k) => ({
    ...k,
    status: computeKegiatanStatus(k.mulai, k.selesai),
  }));

  let filtered = allWithStatus;
  if (q) {
    filtered = filtered.filter((k) =>
      k.nama_kegiatan.toLowerCase().includes(q)
      || (k.deskripsi && k.deskripsi.toLowerCase().includes(q))
    );
  }

  filtered.sort((a, b) => a.mulai.localeCompare(b.mulai) || a.id - b.id);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const offset = (currentPage - 1) * perPage;
  const rows = filtered.slice(offset, offset + perPage);

  const berlangsung = allWithStatus.filter((k) => k.status === 'berlangsung');

  return {
    rows,
    search,
    sort,
    total,
    currentPage,
    totalPages,
    perPage,
    totalKegiatan: allWithStatus.length,
    totalAktif: berlangsung.length,
    kegiatanSaatIni: berlangsung[0] ? berlangsung[0].nama_kegiatan : '-',
    kegiatanKalender: allWithStatus,
  };
}

export function validateKegiatanData(data) {
  if (!data.nama_kegiatan || !data.mulai || !data.selesai) {
    return 'Semua bidang bertanda bintang wajib diisi.';
  }
  if (data.nama_kegiatan.length > 150) {
    return 'Nama kegiatan maksimal 150 karakter.';
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.mulai) || !/^\d{4}-\d{2}-\d{2}$/.test(data.selesai)) {
    return 'Format tanggal tidak valid.';
  }
  if (data.selesai < data.mulai) {
    return 'Tanggal selesai tidak boleh sebelum tanggal mulai.';
  }
  return null;
}

export function createKegiatan(data) {
  const id = nextKegiatanId++;
  const record = {
    id,
    nama_kegiatan: data.nama_kegiatan,
    mulai: data.mulai,
    selesai: data.selesai,
    deskripsi: data.deskripsi || '',
  };
  kegiatanMap.set(id, record);
  return record;
}

export function updateKegiatan(id, data) {
  const existing = kegiatanMap.get(Number(id));
  if (!existing) return null;
  Object.assign(existing, {
    nama_kegiatan: data.nama_kegiatan,
    mulai: data.mulai,
    selesai: data.selesai,
    deskripsi: data.deskripsi || '',
  });
  return existing;
}

export function deleteKegiatan(id) {
  return kegiatanMap.delete(Number(id));
}

// Mahasiswa Dashboard
export function getMahasiswaDashboardData(akunId) {
  const mhs = Array.from(mahasiswaMap.values()).find((m) => m.akun_id === Number(akunId));
  if (!mhs) return null;

  const canAccessSkripsi = Boolean(mhs.sempro_lulus);
  const inSeminarProposal = !canAccessSkripsi && sidangListData.some((s) => (
    s.mahasiswa_id === mhs.id &&
    s.jenis_sidang === 'proposal' &&
    s.status !== 'dibatalkan' &&
    !s.hasil
  ));
  const slotBlockReason = inSeminarProposal
    ? 'Pengajuan bimbingan skripsi baru dapat digunakan setelah Anda menyelesaikan Seminar Proposal dan dinyatakan lulus beserta revisinya.'
    : null;

  const isSkripsi = canAccessSkripsi && mhs.tahap === 'skripsi';
  const syaratMinimal = isSkripsi ? 10 : 3;
  const logbookSelesai = mhs.sempro_lulus ? (isSkripsi ? 10 : 3) : 3;

  const statusCap = mhs.status ? (mhs.status.charAt(0).toUpperCase() + mhs.status.slice(1)) : 'Aktif';
  const student = {
    nama: mhs.nama,
    nim: mhs.nim,
    prodi: prodiList[mhs.prodi] || mhs.prodi,
    status: `${mhs.kelas} (${statusCap})`,
    judul: mhs.judul || 'Belum ada judul skripsi yang diajukan',
    logbook_selesai: logbookSelesai,
    logbook_target: syaratMinimal,
  };

  const pembimbing = dosenList.find((d) => d.id === mhs.pembimbing_dosen_id);
  const matchingSlots = slotBlockReason === null
    ? jadwalBimbinganData
      .filter((j) => j.dosen_id === mhs.pembimbing_dosen_id && j.tahap === (isSkripsi ? 'skripsi' : 'proposal'))
      .slice(0, 5)
    : [];

  const availableSlots = matchingSlots.map((slot) => ({
    id: slot.id,
    tanggal_teks: formatTanggalIndo(slot.tanggal),
    waktu_teks: `${slot.jam_mulai} s.d ${slot.jam_selesai} WIB`,
    tempat: slot.tempat,
    nama_dosen: pembimbing ? pembimbing.nama : '',
  }));

  const upcomingSlot = matchingSlots[0] || null;
  const activePeriode = periodeAkademik.find((p) => p.status === 'aktif');
  const currentKeg = Array.from(kegiatanMap.values()).find((k) => computeKegiatanStatus(k.mulai, k.selesai) === 'berlangsung');

  let periodeNama = 'Belum ada periode aktif';
  let periodeRentang = '-';
  if (currentKeg) {
    periodeNama = currentKeg.nama_kegiatan;
    periodeRentang = formatRentangIndo(currentKeg.mulai, currentKeg.selesai);
  } else if (activePeriode) {
    periodeNama = `Tahun Akademik ${activePeriode.tahun_ajaran} (${activePeriode.semester.charAt(0).toUpperCase() + activePeriode.semester.slice(1)})`;
    periodeRentang = formatRentangIndo(activePeriode.tanggal_mulai, activePeriode.tanggal_selesai);
  }

  const stats = {
    tahap: isSkripsi ? 'skripsi' : 'proposal',
    tahap_label: isSkripsi ? 'SKRIPSI' : 'SEMINAR PROPOSAL',
    progres_sesi: logbookSelesai,
    syarat_minimal: syaratMinimal,
    bimbingan_tanggal: upcomingSlot ? formatTanggalIndo(upcomingSlot.tanggal) : 'Belum ada jadwal',
    bimbingan_waktu: upcomingSlot
      ? `${upcomingSlot.jam_mulai} s.d ${upcomingSlot.jam_selesai} WIB`
      : (slotBlockReason !== null ? 'Menunggu kelulusan seminar proposal' : 'Silakan ajukan jadwal di bawah'),
    bimbingan_ruang: upcomingSlot ? upcomingSlot.tempat : '-',
    periode_nama: periodeNama,
    periode_rentang: periodeRentang,
  };

  const calendarEvents = [];
  for (const s of sidangListData) {
    if (s.mahasiswa_id === mhs.id) {
      calendarEvents.push({
        date: s.tanggal,
        type: s.jenis_sidang === 'skripsi' ? 'sidang' : 'sempro',
        label: s.jenis_sidang === 'skripsi' ? 'Sidang Skripsi' : 'Seminar Proposal',
      });
    }
  }
  for (const k of kegiatanMap.values()) {
    calendarEvents.push({
      date: k.selesai,
      type: 'deadline',
      label: `Batas ${k.nama_kegiatan}`,
    });
  }

  return { student, stats, canAccessSkripsi, slotBlockReason, availableSlots, calendarEvents };
}

// Dosen Dashboard — Pembimbing
export function getDosenPembimbingDashboardData(akunId, page = 1, perPage = 5) {
  const dosen = dosenList.find((d) => d.akun_id === Number(akunId));
  if (!dosen) return null;

  const supervised = Array.from(mahasiswaMap.values()).filter((m) => m.pembimbing_dosen_id === dosen.id);
  const totalMahasiswa = supervised.length;
  const totalPages = Math.max(1, Math.ceil(totalMahasiswa / perPage));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const offset = (currentPage - 1) * perPage;

  const mahasiswaList = supervised.slice(offset, offset + perPage).map((m) => ({
    id: m.id,
    mahasiswa_id: m.id,
    nama: m.nama,
    nim: m.nim,
    prodi_kelas: `${m.prodi} - ${m.kelas.toUpperCase()}`,
    total_bimbingan: `${m.tahap === 'skripsi' ? 13 : 3} Terlaksana`,
    tahap: m.tahap,
    has_skripsi: m.tahap === 'skripsi' ? 1 : 0,
  }));

  const lulusSkripsi = supervised.filter((m) => m.skripsi_lulus).length;
  const semproLulus = supervised.filter((m) => m.sempro_lulus).length;
  const bimbinganSkripsiSelesai = supervised.filter((m) => m.tahap === 'skripsi').length;
  const siapSidang = supervised.filter((m) => m.tahap === 'skripsi' && m.sempro_lulus).length;
  const activePeriode = periodeAkademik.find((p) => p.status === 'aktif');

  const progressItems = [
    {
      title: 'Pengajuan Topik',
      count: totalMahasiswa,
      description: `${totalMahasiswa} dari ${totalMahasiswa} mahasiswa memiliki topik`,
    },
    {
      title: 'Seminar Proposal',
      count: semproLulus,
      description: `${semproLulus} mahasiswa telah lulus seminar proposal`,
    },
    {
      title: 'Bimbingan dan Draf',
      count: bimbinganSkripsiSelesai,
      description: `${bimbinganSkripsiSelesai} mahasiswa memiliki bimbingan skripsi selesai`,
    },
    {
      title: 'Siap Sidang Skripsi',
      count: siapSidang,
      description: `${siapSidang} mahasiswa memenuhi syarat sidang skripsi`,
    },
  ].map((item) => ({
    ...item,
    percentage: totalMahasiswa > 0 ? Math.round((item.count * 100) / totalMahasiswa) : 0,
  }));

  return {
    dosenNama: dosen.nama,
    stats: {
      mahasiswa_bimbingan: totalMahasiswa,
      lulus_skripsi: lulusSkripsi,
      menunggu_log: 0,
      jadwal_minggu_ini: `${jadwalBimbinganData.filter((j) => j.dosen_id === dosen.id).length} Sesi`,
    },
    progres: progressItems,
    mahasiswaList,
    totalMahasiswa,
    perPage,
    currentPage,
    totalPages,
    from: totalMahasiswa > 0 ? offset + 1 : 0,
    to: totalMahasiswa > 0 ? Math.min(totalMahasiswa, offset + mahasiswaList.length) : 0,
    tahunAjaran: activePeriode
      ? `T.A. ${activePeriode.tahun_ajaran} · Semester ${activePeriode.semester.charAt(0).toUpperCase() + activePeriode.semester.slice(1)}`
      : 'Periode akademik aktif belum ditetapkan',
    siklusLabel: activePeriode
      ? `Semester ${activePeriode.semester.charAt(0).toUpperCase() + activePeriode.semester.slice(1)} ${activePeriode.tahun_ajaran}`
      : 'Periode akademik aktif belum ditetapkan',
  };
}

// Dosen Dashboard — Penguji
export function getDosenPengujiDashboardData(akunId, page = 1, perPage = 5) {
  const dosen = dosenList.find((d) => d.akun_id === Number(akunId));
  if (!dosen) return null;

  const assigned = sidangListData.filter((s) => s.penguji_dosen_ids.includes(dosen.id));
  const totalMahasiswa = assigned.length;
  const totalPages = Math.max(1, Math.ceil(totalMahasiswa / perPage));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const offset = (currentPage - 1) * perPage;

  const totalSempro = assigned.filter((s) => s.jenis_sidang === 'proposal').length;
  const totalSkripsi = assigned.filter((s) => s.jenis_sidang === 'skripsi').length;
  const belumDinilai = assigned.filter((s) => !s.sudah_dinilai_by.includes(dosen.id) && s.status !== 'dibatalkan').length;
  const menungguRevisi = assigned.filter((s) => s.sudah_dinilai_by.includes(dosen.id) && s.status !== 'selesai' && s.hasil !== 'revisi').length;
  const revisiPerluAcc = assigned.filter((s) => s.hasil === 'revisi').length;
  const selesaiLulus = assigned.filter((s) => s.status === 'selesai' && s.hasil !== 'revisi').length;

  const jadwalList = assigned.slice(offset, offset + perPage).map((s) => {
    const mhs = mahasiswaMap.get(s.mahasiswa_id);
    const isGraded = s.sudah_dinilai_by.includes(dosen.id);
    const isProposal = s.jenis_sidang === 'proposal';

    let statusLabel = 'Menunggu Revisi';
    let statusKey = 'info';
    let aksiLabel = 'Cek Revisi';
    let aksiPath = isProposal ? 'dosen/revisi-proposal-penguji' : 'dosen/revisi-skripsi-penguji';

    if (s.status === 'dibatalkan') {
      statusLabel = 'Dibatalkan';
      statusKey = 'danger';
      aksiLabel = 'Lihat Detail';
      aksiPath = 'dosen/jadwal-penguji';
    } else if (!isGraded) {
      statusLabel = 'Belum Dinilai';
      statusKey = 'warning';
      aksiLabel = 'Input Nilai';
      aksiPath = isProposal ? 'dosen/penilaian-proposal' : 'dosen/penilaian-skripsi-penguji';
    } else if (s.hasil === 'revisi') {
      statusLabel = 'Revisi Perlu ACC';
      statusKey = 'primary';
    } else if (s.status === 'selesai') {
      statusLabel = 'Selesai & Lulus';
      statusKey = 'success';
      aksiLabel = 'Lihat Detail';
      aksiPath = 'dosen/jadwal-penguji';
    }

    return {
      sidang_id: s.id,
      mahasiswa_id: s.mahasiswa_id,
      nama: mhs ? mhs.nama : s.peserta,
      nim: mhs ? mhs.nim : s.nim,
      program_studi: mhs ? (prodiList[mhs.prodi] || mhs.prodi) : '-',
      prodi_kelas: mhs ? `${mhs.prodi} - ${mhs.kelas.toUpperCase()}` : '-',
      short_type: isProposal ? 'Sempro' : 'Skripsi',
      tanggal_short: formatTanggalShort(s.tanggal),
      jam_range: `${s.jam_mulai} - ${s.jam_selesai} WIB`,
      lokasi: s.lokasi,
      status_label: statusLabel,
      status_key: statusKey,
      aksi_label: aksiLabel,
      aksi_path: aksiPath,
    };
  });

  const progres = [
    { title: 'Belum Dinilai', count: belumDinilai },
    { title: 'Menunggu Revisi', count: menungguRevisi },
    { title: 'Revisi Perlu ACC', count: revisiPerluAcc },
    { title: 'Selesai & Lulus', count: selesaiLulus },
  ].map((item) => ({
    ...item,
    percentage: totalMahasiswa > 0 ? Math.round((item.count * 100) / totalMahasiswa) : 0,
    description: `${item.count} Mahasiswa`,
  }));

  const activePeriode = periodeAkademik.find((p) => p.status === 'aktif');

  return {
    stats: {
      total_mahasiswa: totalMahasiswa,
      total_sempro: totalSempro,
      total_skripsi: totalSkripsi,
      perlu_penilaian: belumDinilai + revisiPerluAcc,
      agenda_minggu_ini: 0,
      seminar_proposal: 0,
      sidang_skripsi: 0,
    },
    progres,
    jadwalList,
    totalMahasiswa,
    perPage,
    currentPage,
    totalPages,
    from: totalMahasiswa > 0 ? offset + 1 : 0,
    to: totalMahasiswa > 0 ? Math.min(totalMahasiswa, offset + jadwalList.length) : 0,
    academicPeriodLabel: activePeriode
      ? `T.A. ${activePeriode.tahun_ajaran} · Semester ${activePeriode.semester.charAt(0).toUpperCase() + activePeriode.semester.slice(1)}`
      : 'Periode akademik aktif belum ditetapkan',
  };
}

// Public Landing Page Summary Data (strictly from development store data)
export function getLandingPageData() {
  const activePeriode = periodeAkademik.find((p) => p.status === 'aktif') || periodeAkademik[0] || null;
  const activeMahasiswa = Array.from(mahasiswaMap.values()).filter((m) => m.status === 'aktif');
  const activeDosen = dosenList.filter((d) => d.status === 'aktif');
  const kelompokSet = new Set(activeMahasiswa.map((m) => m.kelompok).filter(Boolean));

  const kegiatanAktif = Array.from(kegiatanMap.values())
    .map((k) => ({
      id: k.id,
      nama_kegiatan: k.nama_kegiatan,
      rentang: formatRentangIndo(k.mulai, k.selesai),
      mulai: k.mulai,
      selesai: k.selesai,
      deskripsi: k.deskripsi,
      status: computeKegiatanStatus(k.mulai, k.selesai),
    }))
    .sort((a, b) => a.mulai.localeCompare(b.mulai));

  const prodiSummary = Object.entries(prodiList).map(([kode, nama]) => {
    const count = activeMahasiswa.filter((m) => m.prodi === kode).length;
    const classes = kelasByProdi[kode] || [];
    return {
      kode,
      nama: nama === 'Teknik Multimedia digital' ? 'Teknik Multimedia Digital' : nama,
      jumlahMahasiswa: count,
      jumlahKelas: classes.length,
      kelasList: classes,
    };
  });

  const dosenById = new Map(dosenList.map((d) => [d.id, d.nama]));

  const jadwalSidangPreview = [...sidangListData]
    .sort((a, b) => a.tanggal.localeCompare(b.tanggal))
    .map((s) => {
      const mhs = mahasiswaMap.get(s.mahasiswa_id);
      const isOnline = /^https?:\/\//i.test(String(s.lokasi || ''));
      return {
        id: s.id,
        peserta: mhs ? mhs.nama : s.peserta,
        nama_kelompok: s.nama_kelompok,
        jenis_sidang: s.jenis_sidang,
        jenis_label: s.jenis_sidang === 'proposal' ? 'Seminar Proposal' : 'Sidang Skripsi',
        tanggal_short: formatTanggalShort(s.tanggal),
        jam_range: `${s.jam_mulai}–${s.jam_selesai} WIB`,
        prodi: mhs ? mhs.prodi : 'TIK',
        judul: mhs ? mhs.judul : s.nama_kelompok,
        lokasi_label: isOnline ? 'Daring (Zoom)' : s.lokasi,
        ketua_penguji: dosenById.get(s.ketua_penguji_dosen_id) || '-',
        status: s.status === 'diterima' ? 'Diterima' : s.status === 'terjadwal' ? 'Terjadwal' : s.status,
      };
    });

  const jadwalBimbinganPreview = [...jadwalBimbinganData]
    .sort((a, b) => a.tanggal.localeCompare(b.tanggal))
    .slice(0, 5)
    .map((slot) => ({
      id: slot.id,
      tanggal_short: formatTanggalShort(slot.tanggal),
      tanggal_teks: formatTanggalIndo(slot.tanggal),
      jam_range: `${slot.jam_mulai}–${slot.jam_selesai} WIB`,
      tempat: slot.tempat,
      tahap: slot.tahap === 'proposal' ? 'Proposal' : 'Skripsi',
      nama_dosen: dosenById.get(slot.dosen_id) || 'Dosen Pembimbing',
      status: slot.status,
    }));

  return {
    periode: activePeriode
      ? {
          tahun_ajaran: activePeriode.tahun_ajaran,
          semester: activePeriode.semester.charAt(0).toUpperCase() + activePeriode.semester.slice(1),
          rentang: formatRentangIndo(activePeriode.tanggal_mulai, activePeriode.tanggal_selesai),
        }
      : {
          tahun_ajaran: '2026/2027',
          semester: 'Genap',
          rentang: '-',
        },
    stats: {
      totalMahasiswa: activeMahasiswa.length,
      totalDosen: activeDosen.length,
      totalProdi: prodiSummary.length,
      totalKelompok: kelompokSet.size,
      totalKegiatan: kegiatanAktif.length,
      totalSidang: sidangListData.length,
      totalJadwalBimbingan: jadwalBimbinganData.length,
    },
    prodiSummary,
    kegiatanAktif,
    jadwalSidangPreview,
    jadwalBimbinganPreview,
  };
}

