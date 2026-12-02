import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createServer as createViteServer } from 'vite';
import 'dotenv/config';

const PORT = 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const GALLERY_FILE = path.join(DATA_DIR, 'gallery.json');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');
const SECRET_FILE = path.join(DATA_DIR, 'secret.key');

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

export type ImageSlot = 'hero' | 'about' | 'gallery' | 'franchise';

export interface SiteImageRecord {
  id: string;
  slot: ImageSlot;
  title: string;
  caption: string;
  filename: string;
  url: string;
  createdAt: string;
}

interface AdminAuthRecord {
  salt: string;
  passwordHash: string;
  updatedAt: string;
}

function getSessionSecret(): string {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16) {
    return process.env.SESSION_SECRET;
  }
  if (fs.existsSync(SECRET_FILE)) {
    return fs.readFileSync(SECRET_FILE, 'utf8').trim();
  }
  const generated = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(SECRET_FILE, generated, { mode: 0o600 });
  return generated;
}

const SESSION_SECRET = getSessionSecret();

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  const actual = Buffer.from(hashPassword(password, salt), 'hex');
  const expected = Buffer.from(expectedHash, 'hex');
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

function signToken(payload: { role: 'owner'; exp: number }): string {
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token: string): boolean {
  if (!token || !token.includes('.')) return false;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return false;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    if (parsed.role !== 'owner' || !parsed.exp || Date.now() > parsed.exp) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function getAdminConfig(): AdminAuthRecord | null {
  if (process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0) {
    const salt = 'env-salt-speed-acai';
    return {
      salt,
      passwordHash: hashPassword(process.env.ADMIN_PASSWORD.trim(), salt),
      updatedAt: new Date().toISOString(),
    };
  }
  if (!fs.existsSync(ADMIN_FILE)) return null;
  try {
    return JSON.parse(fs.readFileSync(ADMIN_FILE, 'utf8')) as AdminAuthRecord;
  } catch {
    return null;
  }
}

function readGallery(): SiteImageRecord[] {
  if (!fs.existsSync(GALLERY_FILE)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(GALLERY_FILE, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeGallery(items: SiteImageRecord[]): void {
  fs.writeFileSync(GALLERY_FILE, JSON.stringify(items, null, 2));
}

function extractBearerToken(req: Request): string {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return '';
}

function requireOwner(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);
  if (!verifyToken(token)) {
    res.status(401).json({ error: 'Acesso restrito ao proprietário.' });
    return;
  }
  next();
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  // Public: list site custom images
  app.get('/api/site-images', (_req, res) => {
    const items = readGallery();
    res.json({ images: items });
  });

  // Public: serve validated uploaded image files safely
  app.get('/api/media/:filename', (req, res) => {
    const { filename } = req.params;
    if (!/^[a-zA-Z0-9._-]+$/.test(filename)) {
      res.status(400).send('Invalid filename');
      return;
    }
    const filePath = path.join(UPLOADS_DIR, filename);
    if (!filePath.startsWith(UPLOADS_DIR) || !fs.existsSync(filePath)) {
      res.status(404).send('Not found');
      return;
    }
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.sendFile(filePath);
  });

  // Owner auth status
  app.get('/api/admin/status', (req, res) => {
    const config = getAdminConfig();
    const token = extractBearerToken(req);
    res.json({
      configured: Boolean(config),
      authenticated: verifyToken(token),
    });
  });

  // First-time setup (only works if not configured yet)
  app.post('/api/admin/setup', (req, res) => {
    if (getAdminConfig()) {
      res.status(403).json({ error: 'A senha do proprietário já foi configurada.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (password.length < 6) {
      res.status(400).json({ error: 'Use uma senha com pelo menos 6 caracteres.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const record: AdminAuthRecord = {
      salt,
      passwordHash: hashPassword(password, salt),
      updatedAt: new Date().toISOString(),
    };
    fs.writeFileSync(ADMIN_FILE, JSON.stringify(record, null, 2), { mode: 0o600 });

    const token = signToken({
      role: 'owner',
      exp: Date.now() + 1000 * 60 * 60 * 12, // 12 hours
    });
    res.json({ token });
  });

  // Owner login
  app.post('/api/admin/login', (req, res) => {
    const config = getAdminConfig();
    if (!config) {
      res.status(400).json({ error: 'Configure sua senha primeiro.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (!verifyPassword(password, config.salt, config.passwordHash)) {
      res.status(401).json({ error: 'Senha incorreta.' });
      return;
    }

    const token = signToken({
      role: 'owner',
      exp: Date.now() + 1000 * 60 * 60 * 12,
    });
    res.json({ token });
  });

  // Owner password update
  app.post('/api/admin/change-password', requireOwner, (req, res) => {
    if (process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0) {
      res.status(400).json({ error: 'A senha é gerenciada pela variável de ambiente.' });
      return;
    }
    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword.trim() : '';
    if (newPassword.length < 6) {
      res.status(400).json({ error: 'A nova senha deve ter pelo menos 6 caracteres.' });
      return;
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const record: AdminAuthRecord = {
      salt,
      passwordHash: hashPassword(newPassword, salt),
      updatedAt: new Date().toISOString(),
    };
    fs.writeFileSync(ADMIN_FILE, JSON.stringify(record, null, 2), { mode: 0o600 });
    res.json({ ok: true });
  });

  // Owner: upload a new image
  app.post('/api/admin/images', requireOwner, (req, res) => {
    const slot = req.body?.slot as ImageSlot;
    const allowedSlots: ImageSlot[] = ['hero', 'about', 'gallery', 'franchise'];
    if (!allowedSlots.includes(slot)) {
      res.status(400).json({ error: 'Local da imagem inválido.' });
      return;
    }

    const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 120) : '';
    const caption = typeof req.body?.caption === 'string' ? req.body.caption.trim().slice(0, 280) : '';
    const imageData = typeof req.body?.imageData === 'string' ? req.body.imageData : '';

    const match = imageData.match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/);
    if (!match) {
      res.status(400).json({ error: 'Envie uma imagem válida (PNG, JPG, WEBP ou GIF).' });
      return;
    }

    const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.length > 8 * 1024 * 1024) {
      res.status(400).json({ error: 'A imagem deve ter no máximo 8MB.' });
      return;
    }

    const id = crypto.randomUUID();
    const filename = `${slot}-${id}.${ext}`;
    fs.writeFileSync(path.join(UPLOADS_DIR, filename), buffer);

    const record: SiteImageRecord = {
      id,
      slot,
      title: title || 'Speed Açaí',
      caption,
      filename,
      url: `/api/media/${filename}`,
      createdAt: new Date().toISOString(),
    };

    const current = readGallery();
    // For single-slot spots (hero, about), replace previous custom image cleanly or prepend
    let updated = current;
    if (slot === 'hero' || slot === 'about') {
      const removed = current.filter((item) => item.slot === slot);
      for (const old of removed) {
        const oldPath = path.join(UPLOADS_DIR, old.filename);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      updated = current.filter((item) => item.slot !== slot);
    }

    updated = [record, ...updated];
    writeGallery(updated);

    res.status(201).json({ image: record });
  });

  // Owner: delete an image
  app.delete('/api/admin/images/:id', requireOwner, (req, res) => {
    const { id } = req.params;
    const current = readGallery();
    const target = current.find((item) => item.id === id);
    if (!target) {
      res.status(404).json({ error: 'Imagem não encontrada.' });
      return;
    }

    const filePath = path.join(UPLOADS_DIR, target.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    const updated = current.filter((item) => item.id !== id);
    writeGallery(updated);
    res.json({ ok: true });
  });

  // Vite dev middleware or production static build
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Speed Açaí server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
