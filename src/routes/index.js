import { Router } from 'express';
import {
  verifyLogin,
  changeUserPassword,
  getKomiteDashboardData,
  listMahasiswa,
  validateMahasiswaData,
  createMahasiswa,
  updateMahasiswa,
  deleteMahasiswa,
  updateMahasiswaStatusBulk,
  listKegiatan,
  validateKegiatanData,
  createKegiatan,
  updateKegiatan,
  deleteKegiatan,
  getMahasiswaDashboardData,
  getDosenPembimbingDashboardData,
  getDosenPengujiDashboardData,
} from '../data/store.js';
import { buildLayoutLocals } from '../layout/menuConfig.js';
import {
  dashboardRouteForRole,
  requireAuth,
  requireRole,
  popFlash,
  setFlash,
} from '../middleware/auth.js';

const router = Router();

function renderWithLayout(res, req, viewName, data = {}, options = {}) {
  const slug = options.slug ?? data.slug ?? '';
  const menuKey = options.menuKey ?? data.menuKey ?? '';
  const breadcrumb = options.breadcrumb ?? data.breadcrumb ?? '';
  const layoutLocals = buildLayoutLocals({
    user: req.session?.user || null,
    slug,
    menuKey,
    breadcrumb,
  });

  return res.render(viewName, {
    ...layoutLocals,
    ...data,
    baseUrl: '',
    slug,
  });
}

// Public Landing Routes (ported from development branch)
router.get('/', (req, res) => {
  if (req.session?.user) {
    return res.redirect(dashboardRouteForRole(req.session.user.tipe_profil));
  }
  return res.render('landing/index');
});

router.get('/tentang', (_req, res) => {
  return res.render('landing/tentang');
});

router.get('/fitur', (_req, res) => {
  return res.render('landing/fitur');
});

// ======================== AUTH ROUTES ========================
router.get('/auth', (req, res) => {
  if (req.session?.user) {
    return res.redirect(dashboardRouteForRole(req.session.user.tipe_profil));
  }
  return res.render('auth/index', {
    error_message: null,
    identifierValue: '',
  });
});

router.post('/auth/login', (req, res) => {
  const identifier = String(req.body?.identifier ?? req.body?.email ?? '').trim();
  const password = String(req.body?.password ?? '');
  const user = verifyLogin(identifier, password);

  if (!user) {
    return res.status(401).render('auth/index', {
      error_message: 'Email / NIM / NIP atau kata sandi salah.',
      identifierValue: identifier,
    });
  }

  req.session.regenerate((err) => {
    if (err) {
      return res.status(500).render('auth/index', {
        error_message: 'Gagal memulai sesi login.',
        identifierValue: identifier,
      });
    }
    req.session.user = user;
    if (user.password_must_change === 1) {
      return res.redirect('/auth/change-password');
    }
    return res.redirect(dashboardRouteForRole(user.tipe_profil));
  });
});

router.get('/auth/change-password', (req, res) => {
  if (!req.session?.user) return res.redirect('/auth');
  if (req.session.user.password_must_change !== 1) {
    return res.redirect(dashboardRouteForRole(req.session.user.tipe_profil));
  }
  return res.render('auth/change-password', { error_message: null });
});

function validatePasswordPolicy(password) {
  if (typeof password !== 'string') return 'Password tidak valid.';
  if (Array.from(password).length < 12) return 'Password minimal 12 karakter.';
  if (!/\p{Lu}/u.test(password) || !/\p{Ll}/u.test(password)) {
    return 'Password harus mengandung huruf besar dan huruf kecil.';
  }
  if (!/\p{Nd}/u.test(password)) return 'Password harus mengandung setidaknya satu angka.';
  if (!/[\p{P}\p{S}]/u.test(password)) return 'Password harus mengandung setidaknya satu simbol.';
  return null;
}

router.post('/auth/change-password', (req, res) => {
  if (!req.session?.user) return res.redirect('/auth');
  const password = String(req.body?.password ?? '');
  const confirmation = String(req.body?.password_confirmation ?? '');

  const policyError = validatePasswordPolicy(password);
  if (policyError) {
    return res.render('auth/change-password', { error_message: policyError });
  }
  if (password !== confirmation) {
    return res.render('auth/change-password', { error_message: 'Konfirmasi password tidak sama.' });
  }

  changeUserPassword(req.session.user.id, password);
  req.session.user.password_must_change = 0;
  return res.redirect(dashboardRouteForRole(req.session.user.tipe_profil));
});

const handleLogout = (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('sidang.sid');
    res.redirect('/auth');
  });
};
router.get('/auth/logout', handleLogout);
router.post('/auth/logout', handleLogout);

// ======================== KOMITE ROUTES ========================
router.get('/komite', requireAuth, requireRole('komite'), (req, res) => {
  const data = getKomiteDashboardData();
  const flash = popFlash(req);
  return renderWithLayout(res, req, 'komite/dasbor/index', {
    ...data,
    flash,
  }, { slug: 'komite/dasbor', menuKey: 'komite' });
});

router.get('/komite/dasbor', requireAuth, requireRole('komite'), (req, res) => {
  return res.redirect('/komite');
});

// Komite -> Manajemen Mahasiswa CRUD
router.get('/komite/mahasiswa', requireAuth, requireRole('komite'), (req, res) => {
  const search = String(req.query.q ?? '').trim();
  const filter = String(req.query.filter ?? '').trim();
  const page = Number(req.query.page ?? 1) || 1;
  const result = listMahasiswa({ search, filter, page, perPage: 10 });
  const flash = popFlash(req);

  return renderWithLayout(res, req, 'komite/mahasiswa/index', {
    ...result,
    search,
    filter,
    flash,
  }, { slug: 'komite/mahasiswa', menuKey: 'komite' });
});

router.post('/komite/mahasiswa/store', requireAuth, requireRole('komite'), (req, res) => {
  const data = {
    nama: String(req.body?.nama ?? '').trim(),
    nim: String(req.body?.nim ?? '').trim(),
    email: String(req.body?.email ?? '').trim(),
    no_hp: String(req.body?.no_hp ?? '').trim(),
    tanggal_lahir: String(req.body?.tanggal_lahir ?? '').trim(),
    alamat: String(req.body?.alamat ?? '').trim(),
    prodi: String(req.body?.prodi ?? '').trim(),
    kelas: String(req.body?.kelas ?? '').trim(),
    semester: String(req.body?.semester ?? '').trim(),
    tahun_akademik: String(req.body?.tahun_akademik ?? '').trim(),
    status: String(req.body?.status ?? 'aktif').trim(),
    ortu_nama: String(req.body?.ortu_nama ?? '').trim(),
    ortu_no_hp: String(req.body?.ortu_no_hp ?? '').trim(),
  };

  const error = validateMahasiswaData(data);
  if (error) {
    setFlash(req, 'danger', error);
    return res.redirect('/komite/mahasiswa');
  }

  createMahasiswa(data);
  setFlash(req, 'success', 'Data mahasiswa berhasil ditambahkan dan akun login otomatis dibuat (password default: Demo123!).');
  return res.redirect('/komite/mahasiswa');
});

router.post('/komite/mahasiswa/status/update', requireAuth, requireRole('komite'), (req, res) => {
  let ids = req.body?.ids ?? req.body?.['ids[]'] ?? [];
  if (!Array.isArray(ids)) ids = [ids];
  const status = String(req.body?.status ?? '').trim();

  if (ids.length === 0) {
    setFlash(req, 'warning', 'Pilih minimal satu mahasiswa terlebih dahulu.');
    return res.redirect('/komite/mahasiswa');
  }
  if (!['aktif', 'nonaktif'].includes(status)) {
    setFlash(req, 'danger', 'Status akun tidak valid.');
    return res.redirect('/komite/mahasiswa');
  }

  const updated = updateMahasiswaStatusBulk(ids, status);
  if (updated === 0) {
    setFlash(req, 'warning', 'Tidak ada data mahasiswa valid yang dipilih.');
    return res.redirect('/komite/mahasiswa');
  }
  const label = status === 'aktif' ? 'Aktif' : 'Nonaktif';
  setFlash(req, 'success', `Status ${updated} akun mahasiswa berhasil diubah menjadi ${label}.`);
  return res.redirect('/komite/mahasiswa');
});

router.post('/komite/mahasiswa/:id/update', requireAuth, requireRole('komite'), (req, res) => {
  const id = Number(req.params.id);
  const data = {
    nama: String(req.body?.nama ?? '').trim(),
    nim: String(req.body?.nim ?? '').trim(),
    email: String(req.body?.email ?? '').trim(),
    no_hp: String(req.body?.no_hp ?? '').trim(),
    tanggal_lahir: String(req.body?.tanggal_lahir ?? '').trim(),
    alamat: String(req.body?.alamat ?? '').trim(),
    prodi: String(req.body?.prodi ?? '').trim(),
    kelas: String(req.body?.kelas ?? '').trim(),
    semester: String(req.body?.semester ?? '').trim(),
    tahun_akademik: String(req.body?.tahun_akademik ?? '').trim(),
    status: String(req.body?.status ?? 'aktif').trim(),
    ortu_nama: String(req.body?.ortu_nama ?? '').trim(),
    ortu_no_hp: String(req.body?.ortu_no_hp ?? '').trim(),
  };

  const error = validateMahasiswaData(data, id);
  if (error) {
    setFlash(req, 'danger', error);
    return res.redirect('/komite/mahasiswa');
  }

  const updated = updateMahasiswa(id, data);
  if (!updated) {
    setFlash(req, 'warning', 'Data mahasiswa tidak ditemukan.');
    return res.redirect('/komite/mahasiswa');
  }

  setFlash(req, 'success', 'Data mahasiswa berhasil diperbarui.');
  return res.redirect('/komite/mahasiswa');
});

router.post('/komite/mahasiswa/:id/delete', requireAuth, requireRole('komite'), (req, res) => {
  const deleted = deleteMahasiswa(req.params.id);
  if (!deleted) {
    setFlash(req, 'warning', 'Data mahasiswa tidak ditemukan.');
    return res.redirect('/komite/mahasiswa');
  }
  setFlash(req, 'success', 'Data akun mahasiswa berhasil dihapus.');
  return res.redirect('/komite/mahasiswa');
});

router.get('/komite/mahasiswa/export', requireAuth, requireRole('komite'), (req, res) => {
  const search = String(req.query.q ?? '').trim();
  const filter = String(req.query.filter ?? '').trim();
  const { allFiltered } = listMahasiswa({ search, filter, page: 1, perPage: 10000 });

  const escCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const headers = [
    'No', 'NIM', 'Nama Lengkap', 'Email', 'No. HP', 'Tanggal Lahir', 'Alamat',
    'Program Studi', 'Kelas', 'Semester', 'Tahun Akademik', 'Status Mahasiswa',
    'Nama Orang Tua / Wali', 'No. HP Orang Tua / Wali',
  ];
  const lines = [headers.map(escCsv).join(',')];
  allFiltered.forEach((row, idx) => {
    lines.push([
      idx + 1,
      row.nim,
      row.nama,
      row.email,
      row.no_hp || '-',
      row.tanggal_lahir || '-',
      row.alamat || '-',
      row.prodi || '-',
      row.kelas || '-',
      row.semester || '-',
      row.tahun_akademik || '-',
      row.status === 'aktif' ? 'Aktif' : 'Nonaktif',
      row.ortu_nama || '-',
      row.ortu_no_hp || '-',
    ].map(escCsv).join(','));
  });

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="Data_Mahasiswa.csv"');
  return res.send('\uFEFF' + lines.join('\r\n'));
});

router.get('/komite/mahasiswa/template', requireAuth, requireRole('komite'), (_req, res) => {
  const headers = [
    'NIM', 'Nama Lengkap', 'Email', 'No HP', 'Tanggal Lahir (YYYY-MM-DD)', 'Alamat',
    'Program Studi', 'Kelas', 'Semester', 'Tahun Akademik', 'Status',
    'Nama Orang Tua / Wali', 'No HP Wali',
  ];
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="Template_Import_Mahasiswa.csv"');
  return res.send('\uFEFF' + headers.join(',') + '\r\n');
});

// Komite -> Manajemen Kegiatan CRUD
router.get('/komite/kegiatan', requireAuth, requireRole('komite'), (req, res) => {
  const search = String(req.query.q ?? '').trim();
  const sort = String(req.query.sort ?? '').trim();
  const page = Number(req.query.page ?? 1) || 1;
  const result = listKegiatan({ search, sort, page, perPage: 10 });
  const flash = popFlash(req);

  return renderWithLayout(res, req, 'komite/kegiatan/index', {
    ...result,
    flash,
  }, { slug: 'komite/kegiatan', menuKey: 'komite' });
});

router.post('/komite/kegiatan/store', requireAuth, requireRole('komite'), (req, res) => {
  const data = {
    nama_kegiatan: String(req.body?.nama_kegiatan ?? '').trim(),
    mulai: String(req.body?.mulai ?? '').trim(),
    selesai: String(req.body?.selesai ?? '').trim(),
    deskripsi: String(req.body?.deskripsi ?? '').trim(),
  };

  const error = validateKegiatanData(data);
  if (error) {
    setFlash(req, 'danger', error);
    return res.redirect('/komite/kegiatan');
  }

  createKegiatan(data);
  setFlash(req, 'success', 'Data kegiatan berhasil ditambahkan.');
  return res.redirect('/komite/kegiatan');
});

router.post('/komite/kegiatan/:id/update', requireAuth, requireRole('komite'), (req, res) => {
  const data = {
    nama_kegiatan: String(req.body?.nama_kegiatan ?? '').trim(),
    mulai: String(req.body?.mulai ?? '').trim(),
    selesai: String(req.body?.selesai ?? '').trim(),
    deskripsi: String(req.body?.deskripsi ?? '').trim(),
  };

  const error = validateKegiatanData(data);
  if (error) {
    setFlash(req, 'danger', error);
    return res.redirect('/komite/kegiatan');
  }

  const updated = updateKegiatan(req.params.id, data);
  if (!updated) {
    setFlash(req, 'warning', 'Data kegiatan tidak ditemukan.');
    return res.redirect('/komite/kegiatan');
  }

  setFlash(req, 'success', 'Data kegiatan berhasil diperbarui.');
  return res.redirect('/komite/kegiatan');
});

router.post('/komite/kegiatan/:id/delete', requireAuth, requireRole('komite'), (req, res) => {
  const deleted = deleteKegiatan(req.params.id);
  if (!deleted) {
    setFlash(req, 'warning', 'Data kegiatan tidak ditemukan.');
    return res.redirect('/komite/kegiatan');
  }
  setFlash(req, 'success', 'Data kegiatan berhasil dihapus.');
  return res.redirect('/komite/kegiatan');
});

// ======================== MAHASISWA ROUTES ========================
router.get('/mahasiswa', requireAuth, requireRole('mahasiswa'), (req, res) => {
  const dash = getMahasiswaDashboardData(req.session.user.id);
  if (!dash) {
    return renderWithLayout(res, req, 'mahasiswa/dasbor/index', {
      student: {
        nama: 'Profil mahasiswa tidak tersedia',
        nim: '-',
        prodi: '-',
        status: '-',
        judul: 'Tidak ada profil mahasiswa yang terhubung ke akun ini',
        logbook_selesai: 0,
        logbook_target: 0,
      },
      stats: {
        tahap: 'proposal',
        tahap_label: 'SEMINAR PROPOSAL',
        progres_sesi: 0,
        syarat_minimal: 0,
        bimbingan_tanggal: 'Belum ada profil mahasiswa',
        bimbingan_waktu: '-',
        bimbingan_ruang: '-',
        periode_nama: 'Tidak tersedia',
        periode_rentang: '-',
      },
      canAccessSkripsi: false,
      slotBlockReason: null,
      availableSlots: [],
      calendarEvents: [],
      dashboardNotice: 'Akun ini belum terhubung ke profil Mahasiswa.',
    }, { slug: 'mahasiswa/dasbor', menuKey: 'mahasiswa' });
  }

  return renderWithLayout(res, req, 'mahasiswa/dasbor/index', {
    ...dash,
    dashboardNotice: null,
  }, { slug: 'mahasiswa/dasbor', menuKey: 'mahasiswa' });
});

router.get('/mahasiswa/dasbor', requireAuth, requireRole('mahasiswa'), (req, res) => {
  return res.redirect('/mahasiswa');
});

// ======================== DOSEN ROUTES ========================
router.get('/dosen', requireAuth, requireRole('dosen'), (_req, res) => {
  return res.redirect('/dosen/dasbor-pembimbing');
});

router.get('/dosen/dasbor-pembimbing', requireAuth, requireRole('dosen'), (req, res) => {
  const page = Number(req.query.page ?? 1) || 1;
  const dash = getDosenPembimbingDashboardData(req.session.user.id, page, 5);
  const flash = popFlash(req);

  if (!dash) {
    return renderWithLayout(res, req, 'dosen/dasborPembimbing/index', {
      stats: { mahasiswa_bimbingan: 0, lulus_skripsi: 0, menunggu_log: 0, jadwal_minggu_ini: '0 Sesi' },
      progres: [],
      mahasiswaList: [],
      totalMahasiswa: 0,
      perPage: 5,
      currentPage: 1,
      totalPages: 1,
      from: 0,
      to: 0,
      tahunAjaran: 'Profil dosen tidak tersedia',
      siklusLabel: 'Profil dosen tidak tersedia',
      dashboardNotice: 'Akun ini belum terhubung ke profil Dosen.',
      flash,
    }, { slug: 'dosen/dasbor-pembimbing', menuKey: 'dosen' });
  }

  return renderWithLayout(res, req, 'dosen/dasborPembimbing/index', {
    ...dash,
    dashboardNotice: null,
    flash,
  }, { slug: 'dosen/dasbor-pembimbing', menuKey: 'dosen' });
});

router.get('/dosen/dasbor-penguji', requireAuth, requireRole('dosen'), (req, res) => {
  const page = Number(req.query.page ?? 1) || 1;
  const dash = getDosenPengujiDashboardData(req.session.user.id, page, 5);

  if (!dash) {
    return renderWithLayout(res, req, 'dosen/dasborPenguji/index', {
      stats: { total_mahasiswa: 0, total_sempro: 0, total_skripsi: 0, perlu_penilaian: 0, agenda_minggu_ini: 0, seminar_proposal: 0, sidang_skripsi: 0 },
      progres: [],
      jadwalList: [],
      totalMahasiswa: 0,
      perPage: 5,
      currentPage: 1,
      totalPages: 1,
      from: 0,
      to: 0,
      academicPeriodLabel: 'Profil dosen tidak tersedia',
      dashboardNotice: 'Akun ini belum terhubung ke profil Dosen.',
    }, { slug: 'dosen/dasbor-penguji', menuKey: 'dosen' });
  }

  return renderWithLayout(res, req, 'dosen/dasborPenguji/index', {
    ...dash,
    dashboardNotice: null,
  }, { slug: 'dosen/dasbor-penguji', menuKey: 'dosen' });
});

// ======================== STUBS FOR REMAINING ROUTES ========================
router.use('/komite', requireAuth, requireRole('komite'), (_req, res) => {
  return res.status(501).json({ error: 'Not yet migrated' });
});

router.use('/mahasiswa', requireAuth, requireRole('mahasiswa'), (_req, res) => {
  return res.status(501).json({ error: 'Not yet migrated' });
});

router.use('/dosen', requireAuth, requireRole('dosen'), (_req, res) => {
  return res.status(501).json({ error: 'Not yet migrated' });
});

export default router;
