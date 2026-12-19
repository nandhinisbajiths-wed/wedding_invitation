import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3001);
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'rsvps.db');

fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new DatabaseSync(DB_PATH);
db.exec(`
  CREATE TABLE IF NOT EXISTS rsvps (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    attending TEXT NOT NULL CHECK(attending IN ('yes', 'no')),
    guest_count INTEGER NOT NULL DEFAULT 1,
    message TEXT,
    created_at TEXT NOT NULL
  );
`);

const insertStmt = db.prepare(`
  INSERT INTO rsvps (name, attending, guest_count, message, created_at)
  VALUES (?, ?, ?, ?, ?)
`);

const summaryStmt = db.prepare(`
  SELECT
    COUNT(*) AS total_responses,
    COALESCE(SUM(CASE WHEN attending = 'yes' THEN 1 ELSE 0 END), 0) AS attending_responses,
    COALESCE(SUM(CASE WHEN attending = 'yes' THEN guest_count ELSE 0 END), 0) AS total_guests,
    COALESCE(SUM(CASE WHEN attending = 'no' THEN 1 ELSE 0 END), 0) AS declined_responses
  FROM rsvps
`);

const recentStmt = db.prepare(`
  SELECT id, name, attending, guest_count, message, created_at
  FROM rsvps
  ORDER BY id DESC
  LIMIT 20
`);

const app = express();
app.use(cors());
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, database: 'sqlite', timestamp: new Date().toISOString() });
});

app.get('/api/rsvp/summary', (_req, res) => {
  try {
    const row = summaryStmt.get();
    res.json({
      totalResponses: Number(row?.total_responses ?? 0),
      attendingResponses: Number(row?.attending_responses ?? 0),
      totalGuests: Number(row?.total_guests ?? 0),
      declinedResponses: Number(row?.declined_responses ?? 0),
    });
  } catch (err) {
    console.error('Failed to read RSVP summary:', err);
    res.status(500).json({ error: 'Unable to fetch RSVP summary.' });
  }
});

app.get('/api/rsvp', (_req, res) => {
  try {
    const rows = recentStmt.all();
    res.json({ rsvps: rows });
  } catch (err) {
    console.error('Failed to list RSVPs:', err);
    res.status(500).json({ error: 'Unable to fetch RSVPs.' });
  }
});

app.post('/api/rsvp', (req, res) => {
  try {
    const rawName = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const attending = req.body?.attending === 'yes' ? 'yes' : req.body?.attending === 'no' ? 'no' : '';
    const rawGuestCount = req.body?.guestCount;
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (rawName.length < 2 || rawName.length > 100) {
      return res.status(400).json({ error: 'Please enter a guest name between 2 and 100 characters.' });
    }

    if (!attending) {
      return res.status(400).json({ error: 'Please indicate whether you will attend.' });
    }

    const parsedCount = attending === 'no' ? 0 : Number(rawGuestCount ?? 1);
    if (attending === 'yes' && (!Number.isInteger(parsedCount) || parsedCount < 1 || parsedCount > 12)) {
      return res.status(400).json({ error: 'Please enter between 1 and 12 guests.' });
    }

    if (rawMessage.length > 500) {
      return res.status(400).json({ error: 'Your blessing message must be 500 characters or fewer.' });
    }

    const createdAt = new Date().toISOString();
    const result = insertStmt.run(rawName, attending, parsedCount, rawMessage || null, createdAt);

    const summary = summaryStmt.get();
    return res.status(201).json({
      id: Number(result.lastInsertRowid),
      name: rawName,
      attending,
      guestCount: parsedCount,
      message: rawMessage || null,
      createdAt,
      summary: {
        totalResponses: Number(summary?.total_responses ?? 0),
        totalGuests: Number(summary?.total_guests ?? 0),
      },
    });
  } catch (err) {
    console.error('Failed to save RSVP:', err);
    return res.status(500).json({ error: 'Unable to save your RSVP right now. Please try again.' });
  }
});

// Serve built frontend in production
const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((_req, res, next) => {
    if (_req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Wedding RSVP API running at http://localhost:${PORT} (DB: ${DB_PATH})`);
});
