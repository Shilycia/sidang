import { buildLayoutLocals } from '../layout/menuConfig.js';

export function dashboardRouteForRole(profile) {
  const role = String(profile || '').toLowerCase();
  if (role === 'superadmin' || role === 'komite') return '/komite';
  if (role === 'dosen') return '/dosen/dasbor-pembimbing';
  if (role === 'mahasiswa') return '/mahasiswa';
  return '/auth';
}

export function requireAuth(req, res, next) {
  if (!req.session || !req.session.user) {
    return res.redirect('/auth');
  }
  if (req.session.user.password_must_change === 1 && !req.path.startsWith('/auth/change-password') && !req.path.startsWith('/auth/logout')) {
    return res.redirect('/auth/change-password');
  }
  return next();
}

export function requireRole(...allowedRoles) {
  const normalized = allowedRoles.map((r) => String(r).toLowerCase());
  return (req, res, next) => {
    if (!req.session || !req.session.user) {
      return res.redirect('/auth');
    }
    const role = String(req.session.user.tipe_profil || '').toLowerCase();
    const effectiveRole = role === 'superadmin' ? 'komite' : role;

    if (!normalized.includes(effectiveRole)) {
      const slug = req.path.replace(/^\/+/, '');
      const layoutLocals = buildLayoutLocals({ user: req.session.user, slug, breadcrumb: 'Akses Ditolak' });
      return res.status(403).render('errors/403', {
        ...layoutLocals,
        forbiddenMessage: 'Anda tidak memiliki izin untuk mengakses halaman ini.',
        forbiddenHomeUrl: dashboardRouteForRole(role).replace(/^\/+/, ''),
      });
    }
    return next();
  };
}

export function popFlash(req) {
  if (!req.session || !req.session.flash) return null;
  const flash = req.session.flash;
  delete req.session.flash;
  return flash;
}

export function setFlash(req, type, message) {
  if (req.session) {
    req.session.flash = { type, message };
  }
}
