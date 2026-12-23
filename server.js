import http from 'node:http';
import { WebSocketServer } from 'ws';
import pg from 'pg';
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const server = http.createServer(async (req, res) => {
  const r = await pool.query('select 1::bigint as big, 1.5::numeric as num, 2::int as int, 1.5::float8 as dbl').catch((e) => ({ rows: [e.code] }));
  res.setHeader('content-type', 'text/html');
  res.end('<!doctype html><title>check</title><pre>' + JSON.stringify(r.rows[0]) + '</pre>');
});
const mask = (s) => String(s).split(',').map((x) => x.trim().replace(/[0-9a-f]+$/i, 'x')).join(', ');
new WebSocketServer({ server, path: '/ws' }).on('connection', (ws, req) => {
  const h = req.headers;
  ws.send(JSON.stringify({ host: h.host, origin: h.origin, xfh: h['x-forwarded-host'], xfproto: h['x-forwarded-proto'], xff: mask(h['x-forwarded-for']), realip: mask(h['x-real-ip']), socket: req.socket.remoteAddress, names: Object.keys(h) }));
});
server.listen(process.env.PORT || 3000, '0.0.0.0');
