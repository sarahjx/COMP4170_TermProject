import express from 'express';
import path from 'path';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import cors from 'cors';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3003;

// Middleware
app.use(helmet());
app.use(compression());
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
  res.render('layouts/base', {
    contentPartial: 'pages/home',
    title: 'Home',
  });
});

// Placeholder routes for Days 3–5 (font preview, dashboard, browse)
app.get('/browse', (req, res) => {
  res.render('layouts/base', {
    contentPartial: 'pages/browse',
    title: 'Browse pairings',
  });
});
app.get('/preview', (req, res) => {
  res.render('layouts/base', {
    contentPartial: 'pages/preview',
    title: 'Font preview',
  });
});
app.get('/dashboard', (req, res) => {
  res.render('layouts/base', {
    contentPartial: 'pages/dashboard',
    title: 'Dashboard',
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
