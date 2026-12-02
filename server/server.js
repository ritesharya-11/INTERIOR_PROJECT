import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import connectDB, { getDbStatus } from './src/config/db.js';
import publicRoutes from './src/routes/publicRoutes.js';
import adminRoutes from './src/routes/adminRoutes.js';
import { notFound, errorHandler } from './src/middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '.env') });

const app = express();

// Trust Plesk / Nginx / Apache / IIS reverse proxy headers (X-Forwarded-For, X-Forwarded-Proto)
app.set('trust proxy', 1);

// Security headers configured for Cloudinary, Google Fonts & Google Maps embeds
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'blob:', 'https://res.cloudinary.com', 'https://*.googleusercontent.com'],
        frameSrc: ["'self'", 'https://www.google.com', 'https://maps.google.com'],
        connectSrc: ["'self'", 'https://res.cloudinary.com'],
      },
    },
  })
);

// Build allowed CORS origins from CLIENT_URL (comma-separated) + local dev
const parseOrigins = () => {
  const defaults = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:5000',
    'https://prikshitainteriors.com',
    'https://www.prikshitainteriors.com',
  ];
  const envList = (process.env.CLIENT_URL || '')
    .split(',')
    .map((s) => s.trim().replace(/\/$/, ''))
    .filter(Boolean);
  const serverUrl = (process.env.SERVER_URL || '').trim().replace(/\/$/, '');
  if (serverUrl) envList.push(serverUrl);
  return new Set([...defaults, ...envList]);
};

const allowedOrigins = parseOrigins();

// Dynamic CORS middleware that supports configured domains, subdomains, and same-host Plesk requests
app.use((req, res, next) => {
  const hostOriginHttps = req.headers.host ? `https://${req.headers.host}` : '';
  const hostOriginHttp = req.headers.host ? `http://${req.headers.host}` : '';

  const corsOptions = {
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const cleanOrigin = origin.replace(/\/$/, '');
      if (
        process.env.ALLOW_ALL_CORS === 'true' ||
        allowedOrigins.has(cleanOrigin) ||
        cleanOrigin === hostOriginHttps ||
        cleanOrigin === hostOriginHttp
      ) {
        return callback(null, true);
      }
      return callback(new Error(`CORS policy blocked origin: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  };

  return cors(corsOptions)(req, res, (err) => {
    if (err) {
      return res.status(403).json({ success: false, message: err.message });
    }
    next();
  });
});

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Serve uploaded & brand media
app.use(
  '/uploads',
  express.static(path.resolve(__dirname, 'uploads'), {
    setHeaders: (res) => {
      res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
      res.setHeader('Access-Control-Allow-Origin', '*');
    },
  })
);

const buildHealthPayload = () => ({
  success: true,
  status: 'ok',
  message: 'Prikshita Interiors CMS Backend is running',
  database: getDbStatus(),
  env: process.env.NODE_ENV || 'development',
  uptimeSeconds: Math.round(process.uptime()),
  timestamp: new Date().toISOString(),
});

// Confirmation & health check endpoints
app.get('/', (req, res, next) => {
  // Only serve frontend HTML if explicitly enabled via SERVE_FRONTEND=true
  if (process.env.SERVE_FRONTEND === 'true') return next();
  return res.json(buildHealthPayload());
});

app.get('/api/health', (_req, res) => {
  res.json(buildHealthPayload());
});

app.get('/health', (_req, res) => {
  res.json(buildHealthPayload());
});

app.get('/api', (_req, res) => {
  res.json(buildHealthPayload());
});

// Ensure MongoDB connection is attempted lazily if disconnected
app.use('/api', async (_req, _res, next) => {
  if (getDbStatus().readyState === 0) {
    await connectDB({ exitOnFailure: false });
  }
  next();
});

// API Routes (mounted at both /api/* and root /* in case Plesk strips an /api Application URL prefix)
app.use('/api/public', publicRoutes);
app.use('/api/admin', adminRoutes);
app.use('/public', publicRoutes);
app.use('/admin', adminRoutes);

// Optional single-server frontend hosting when SERVE_FRONTEND=true
if (process.env.SERVE_FRONTEND === 'true') {
  const clientDist = path.resolve(__dirname, '../client/dist');
  if (fs.existsSync(path.join(clientDist, 'index.html'))) {
    app.use(express.static(clientDist));
    app.get(/^\/(?!api|uploads|health).*/, (_req, res, next) => {
      res.sendFile(path.join(clientDist, 'index.html'), (err) => {
        if (err) next();
      });
    });
  }
}

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Start HTTP listener immediately (required by Phusion Passenger / iisnode on Plesk)
app.listen(PORT, () => {
  console.log(`Prikshita Interiors CMS Server is running and listening on port ${PORT}`);
});

// Connect to MongoDB asynchronously without blocking HTTP listener startup
connectDB({ exitOnFailure: false });

export default app;
