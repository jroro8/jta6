// JTA6 cloud saves: one row per player, stored in Neon Postgres.
// Needs two environment variables on Vercel:
//   DATABASE_URL  (added automatically when you connect a Neon database)
//   FAMILY_CODE   (a secret word you choose; the game asks for it once per device)
import { neon } from '@neondatabase/serverless';

let ready = false;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const code = process.env.FAMILY_CODE;
  if (!process.env.DATABASE_URL || !code) {
    return res.status(503).json({ error: 'Cloud saves are not set up yet.' });
  }
  if (req.headers['x-family-code'] !== code) {
    return res.status(401).json({ error: 'Wrong family code.' });
  }
  const sql = neon(process.env.DATABASE_URL);
  try {
    if (!ready) {
      await sql`CREATE TABLE IF NOT EXISTS jta6_saves (
        name text PRIMARY KEY,
        data jsonb NOT NULL,
        updated_at timestamptz NOT NULL DEFAULT now()
      )`;
      ready = true;
    }
    if (req.method === 'GET') {
      const rows = await sql`SELECT name, data, (extract(epoch from updated_at) * 1000)::bigint AS t
                             FROM jta6_saves ORDER BY name`;
      return res.status(200).json({ saves: rows });
    }
    const name = String((req.query && req.query.name) || '').trim().slice(0, 16);
    if (!name) return res.status(400).json({ error: 'Missing player name.' });
    if (req.method === 'PUT') {
      let body = req.body;
      if (typeof body === 'string') body = JSON.parse(body);
      if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return res.status(400).json({ error: 'Save data must be an object.' });
      }
      const text = JSON.stringify(body);
      if (text.length > 100000) return res.status(413).json({ error: 'Save is too big.' });
      await sql`INSERT INTO jta6_saves (name, data, updated_at)
                VALUES (${name}, ${text}::jsonb, now())
                ON CONFLICT (name) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`;
      return res.status(200).json({ ok: true });
    }
    if (req.method === 'DELETE') {
      await sql`DELETE FROM jta6_saves WHERE name = ${name}`;
      return res.status(200).json({ ok: true });
    }
    res.setHeader('Allow', 'GET, PUT, DELETE');
    return res.status(405).json({ error: 'Method not allowed.' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Database error.' });
  }
}
