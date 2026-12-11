// Layout metadata & sidebar menus ported directly from views/layout/config.php and views/layout/menu.php

export const layoutConfig = {
  appName: 'SIDANG',
  appTagline: 'Sistem Penilaian Sempro dan Skripsi',
  logoApp: '/assets/img/logoTIK.png',
  logoInstansi: '/assets/img/logoPNJ.png',
  instansi: 'Politeknik Negeri Jakarta',
  tahunAjaran: '2026/2027',
  home: {
    komite: 'komite',
    mahasiswa: 'mahasiswa',
    dosen: 'dosen/dasbor-pembimbing',
  },
};

export const menusByRole = {
  komite: [
    { label: 'Dasbor', icon: 'bi-grid', url: 'komite', exact: true },
    {
      label: 'Manajemen Akun',
      icon: 'bi-person-gear',
      children: [
        { label: 'Manajemen Mahasiswa', url: 'komite/mahasiswa' },
        { label: 'Manajemen Dosen', url: 'komite/dosen' },
      ],
    },
    { label: 'Manajemen Role', icon: 'bi-shield-check', url: 'komite/role' },
    { label: 'Manajemen Kegiatan', icon: 'bi-calendar3', url: 'komite/kegiatan' },
    {
      label: 'Manajemen Akademik & Lokasi',
      icon: 'bi-buildings',
      children: [
        { label: 'Gedung', url: 'komite/gedung' },
        { label: 'Ruangan', url: 'komite/ruangan' },
        { label: 'Program Studi', url: 'komite/program-studi' },
        { label: 'Kelas Mahasiswa', url: 'komite/kelas' },
      ],
    },
    {
      label: 'Manajemen Nilai',
      icon: 'bi-bar-chart',
      children: [
        { label: 'Rubrik Proposal', url: 'komite/rubrik-proposal' },
        { label: 'Rubrik Skripsi', url: 'komite/rubrik-skripsi' },
      ],
    },
    {
      label: 'Manajemen Skripsi',
      icon: 'bi-mortarboard',
      children: [
        { label: 'Pengajuan Proposal', url: 'komite/pendaftaran-pembahasan' },
        { label: 'Approval Topik Dosen', url: 'komite/topik-dosen' },
        { label: 'Data Skripsi Mahasiswa', url: 'komite/pembahasan-skripsi' },
      ],
    },
    {
      label: 'Manajemen Bimbingan',
      icon: 'bi-book',
      children: [
        { label: 'Manajemen Pembagian Bimbingan', url: 'komite/pembagian-bimbingan' },
        { label: 'Bimbingan Proposal', url: 'komite/bimbingan-proposal' },
        { label: 'Bimbingan Skripsi', url: 'komite/bimbingan-skripsi' },
      ],
    },
    {
      label: 'Manajemen Seminar',
      icon: 'bi-person-workspace',
      children: [
        { label: 'Pengajuan Seminar', url: 'komite/pengajuan-seminar' },
        { label: 'Penjadwalan Seminar', url: 'komite/seminar' },
      ],
    },
    {
      label: 'Manajemen Sidang',
      icon: 'bi-people',
      children: [
        { label: 'Pengajuan Sidang', url: 'komite/pengajuan-sidang' },
        { label: 'Penjadwalan Sidang', url: 'komite/sidang' },
      ],
    },
  ],

  mahasiswa: [
    { label: 'Dasbor', icon: 'bi-grid', url: 'mahasiswa', exact: true },
    { label: 'Profil', icon: 'bi-person', url: 'mahasiswa/profile' },
    { label: 'Jadwal', icon: 'bi-calendar3', url: 'mahasiswa/jadwal' },
    { label: 'Pengajuan Materi', icon: 'bi-file-earmark-text', url: 'mahasiswa/pengajuan-materi' },
    {
      label: 'Bimbingan',
      icon: 'bi-book',
      children: [
        { label: 'Bimbingan Proposal', url: 'mahasiswa/bimbingan-proposal' },
        { label: 'Bimbingan Skripsi', url: 'mahasiswa/bimbingan-skripsi' },
      ],
    },
    {
      label: 'Seminar Proposal',
      icon: 'bi-card-checklist',
      children: [
        { label: 'Rekap Hasil Proposal', url: 'mahasiswa/rekap-hasil-proposal' },
        { label: 'Revisi Proposal', url: 'mahasiswa/revisi-proposal' },
      ],
    },
    {
      label: 'Sidang Skripsi',
      icon: 'bi-mortarboard',
      children: [
        { label: 'Rekap Hasil Skripsi', url: 'mahasiswa/rekap-hasil-skripsi' },
        { label: 'Revisi Skripsi', url: 'mahasiswa/revisi-skripsi' },
      ],
    },
  ],

  dosen: [
    { label: 'Dasbor Pembimbing', icon: 'bi-grid', url: 'dosen/dasbor-pembimbing', exact: true },
    { label: 'Dasbor Penguji', icon: 'bi-grid', url: 'dosen/dasbor-penguji', exact: true },
    { label: 'Jadwal Pembimbing', icon: 'bi-calendar3', url: 'dosen/jadwal-pembimbing' },
    { label: 'Jadwal Penguji', icon: 'bi-calendar3', url: 'dosen/jadwal-penguji' },
    { label: 'Topik Dosen', icon: 'bi-lightbulb', url: 'dosen/topik-dosen' },
    {
      label: 'Bimbingan',
      icon: 'bi-book',
      children: [
        { label: 'Mahasiswa Bimbingan', url: 'dosen/mahasiswa-bimbingan' },
        { label: 'Bimbingan Proposal', url: 'dosen/bimbingan-proposal' },
        { label: 'Bimbingan Skripsi', url: 'dosen/bimbingan-skripsi' },
      ],
    },
    {
      label: 'Seminar Proposal',
      icon: 'bi-card-checklist',
      children: [
        { label: 'Pengajuan Seminar Proposal', url: 'dosen/pengajuan-seminar-proposal' },
        { label: 'Penilaian Proposal', url: 'dosen/penilaian-proposal' },
        { label: 'Catatan Revisi Proposal (Pembimbing)', url: 'dosen/revisi-proposal-pembimbing' },
        { label: 'Catatan Revisi Proposal (Penguji)', url: 'dosen/revisi-proposal-penguji' },
      ],
    },
    {
      label: 'Sidang Skripsi',
      icon: 'bi-mortarboard',
      children: [
        { label: 'Pengajuan Sidang Skripsi', url: 'dosen/pengajuan-sidang-skripsi' },
        { label: 'Penilaian Skripsi (Pembimbing)', url: 'dosen/penilaian-skripsi-pembimbing' },
        { label: 'Penilaian Skripsi (Penguji)', url: 'dosen/penilaian-skripsi-penguji' },
        { label: 'Catatan Revisi Skripsi (Pembimbing)', url: 'dosen/revisi-skripsi-pembimbing' },
        { label: 'Catatan Revisi Skripsi (Penguji)', url: 'dosen/revisi-skripsi-penguji' },
      ],
    },
    {
      label: 'Rekap Hasil',
      icon: 'bi-bar-chart',
      children: [
        { label: 'Seminar Proposal (Pembimbing)', url: 'dosen/rekap-seminar-proposal' },
        { label: 'Sidang Skripsi (Pembimbing)', url: 'dosen/rekap-sidang-skripsi' },
        { label: 'Seminar Proposal (Penguji)', url: 'dosen/rekap-seminar-proposal-penguji' },
        { label: 'Sidang Skripsi (Penguji)', url: 'dosen/rekap-sidang-skripsi-penguji' },
      ],
    },
  ],
};

export function buildLayoutLocals({ user, slug = '', menuKey = '', breadcrumb = '' }) {
  const normalizedSlug = String(slug || '')
    .replace(/^\/+|\/+$/g, '')
    .replace(/(^|\/)dasbor$/, '');

  const sessionProfile = user && user.tipe_profil
    ? (String(user.tipe_profil).toLowerCase() === 'superadmin' ? 'komite' : String(user.tipe_profil).toLowerCase())
    : '';

  const requestedKey = sessionProfile || String(menuKey || '');
  const resolvedMenuKey = menusByRole[requestedKey] ? requestedKey : '';

  const findActive = (items) => {
    let best = null;
    for (const item of items) {
      const isGroup = Array.isArray(item.children) && item.children.length > 0;
      const targets = isGroup ? item.children : [item];
      for (const t of targets) {
        const u = String(t.url || '').replace(/^\/+|\/+$/g, '');
        if (!u || u === '#') continue;
        const hit = normalizedSlug === u || (!t.exact && normalizedSlug.startsWith(`${u}/`));
        if (hit && (!best || u.length > best.url.length)) {
          best = { url: u, item: t, group: isGroup ? item : null };
        }
      }
    }
    return best;
  };

  let active = null;
  let finalMenuKey = resolvedMenuKey;
  if (finalMenuKey) {
    active = findActive(menusByRole[finalMenuKey]);
  } else {
    for (const [k, items] of Object.entries(menusByRole)) {
      const found = findActive(items);
      if (found && (!active || found.url.length > active.url.length)) {
        active = found;
        finalMenuKey = k;
      }
    }
    if (!finalMenuKey) {
      const first = normalizedSlug.split('/')[0];
      if (menusByRole[first]) finalMenuKey = first;
    }
  }

  const menu = menusByRole[finalMenuKey] || [];
  const activeUrl = active ? active.url : null;
  const activeItem = active ? active.item : null;
  const activeGroup = active ? active.group : null;
  const homeUrl = '/' + (layoutConfig.home[finalMenuKey] || '');

  const labelUrl = {};
  for (const item of menu) {
    const targets = Array.isArray(item.children) && item.children.length > 0 ? item.children : [item];
    for (const t of targets) {
      const u = String(t.url || '').replace(/^\/+|\/+$/g, '');
      if (u && u !== '#' && !labelUrl[t.label]) {
        labelUrl[t.label] = u;
      }
    }
  }

  const extra = String(breadcrumb || '')
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);

  const crumbs = [];
  if (activeGroup) crumbs.push({ label: activeGroup.label, url: null });
  if (activeItem) crumbs.push({ label: activeItem.label, url: extra.length ? activeUrl : null });
  extra.forEach((part, idx) => {
    const isLast = idx === extra.length - 1;
    crumbs.push({ label: part, url: isLast ? null : (labelUrl[part] || null) });
  });

  const userName = (user && (user.nama || user.email)) ? String(user.nama || user.email).trim() : 'Pengguna';
  const initials = userName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join('') || 'PG';

  const profileHref = sessionProfile === 'dosen' || sessionProfile === 'mahasiswa'
    ? `/${sessionProfile}/profile`
    : null;

  return {
    layoutConfig,
    menu,
    menuKey: finalMenuKey,
    activeUrl,
    homeUrl,
    crumbs,
    userName,
    initials,
    profileHref,
  };
}
