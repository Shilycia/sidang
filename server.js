import express from 'express';
import session from 'express-session';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import routes from './src/routes/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET || 'sidang-dev-session-secret-pnj-tik';

app.set('trust proxy', 1);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.use(
  session({
    name: 'sidang.sid',
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    proxy: true,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: 'auto',
      maxAge: 1000 * 60 * 60 * 8,
    },
  })
);

app.use((req, _res, next) => {
  if (req.secure && req.session && req.session.cookie) {
    req.session.cookie.sameSite = 'none';
    req.session.cookie.secure = true;
  }
  next();
});

// Template helpers matching original PHP view helpers
const BULAN_INDO = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
const BULAN_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

app.locals.baseUrl = '';
app.locals.tglIndo = (tanggal) => {
  if (!tanggal || !/^\d{4}-\d{2}-\d{2}/.test(String(tanggal))) return '';
  const [y, m, d] = String(tanggal).slice(0, 10).split('-').map(Number);
  return `${d} ${BULAN_INDO[m - 1] || ''} ${y}`;
};
app.locals.tglShort = (tanggal) => {
  if (!tanggal || !/^\d{4}-\d{2}-\d{2}/.test(String(tanggal))) return String(tanggal || '');
  const [y, m, d] = String(tanggal).slice(0, 10).split('-').map(Number);
  const dd = d < 10 ? `0${d}` : String(d);
  return `${dd} ${BULAN_SHORT[m - 1] || ''} ${y}`;
};

app.use('/', routes);

app.use((_req, res) => {
  res.status(404).send('404 - Halaman tidak ditemukan');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`SIDANG server listening on http://0.0.0.0:${PORT}`);
});
