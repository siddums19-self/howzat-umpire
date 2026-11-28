import compression from 'compression';
import cookieParser from 'cookie-parser';
import express from 'express';
import http from 'http';
import path from 'path';
import { ensureSeedUser } from './auth';
import { authRouter } from './routes/auth';
import { careerRouter } from './routes/career';
import { statsRouter } from './routes/stats';
import { MultiplayerServer } from './ws/MultiplayerServer';

export function createApp() {
  const app = express();
  app.set('trust proxy', 1);

  const allowedOrigins = new Set([
    'https://localhost',
    'capacitor://localhost',
    'http://localhost:5173',
  ]);

  app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (origin && allowedOrigins.has(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Credentials', 'true');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    }
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.use(compression());
  app.use(express.json());
  app.use(cookieParser());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, time: new Date().toISOString() });
  });

  app.use('/api/auth', authRouter);
  app.use('/api/career', careerRouter);
  app.use('/api/stats', statsRouter);

  const clientDist = path.resolve(process.cwd(), 'dist/client');
  app.use(
    '/assets',
    express.static(path.join(clientDist, 'assets'), {
      maxAge: '1y',
      immutable: true,
    })
  );
  app.use(express.static(clientDist, { maxAge: 0 }));

  app.get('*', (_req, res, next) => {
    if (_req.path.startsWith('/api/') || _req.path.startsWith('/ws')) {
      next();
      return;
    }
    res.sendFile(path.join(clientDist, 'index.html'));
  });

  return app;
}

async function start() {
  // Local dev: pick up .env (seed user etc.). Production gets env vars from the platform.
  if (process.env.NODE_ENV !== 'production') {
    try {
      process.loadEnvFile('.env');
    } catch {
      // no .env file: fine
    }
  }
  await ensureSeedUser();
  const app = createApp();
  const server = http.createServer(app);
  new MultiplayerServer(server);
  // Local dev defaults to 8787 (8080 is often taken by other local servers, e.g. Tomcat);
  // Docker / Cloud Run set PORT=8080 explicitly.
  const port = Number(process.env.PORT) || 8787;
  server.on('error', (err: NodeJS.ErrnoException) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`[Server] Port ${port} is already in use by another program. Stop it or run with PORT=<free port> (and API_PORT=<same> for Vite).`);
      process.exit(1);
    }
    throw err;
  });
  server.listen(port, '0.0.0.0', () => {
    console.log(`[Server] Listening on http://0.0.0.0:${port}`);
  });
}

if (process.env.NODE_ENV !== 'test') {
  start().catch((err) => {
    console.error('[Server] Startup failed:', err);
    process.exit(1);
  });
}
