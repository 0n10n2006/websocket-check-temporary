import http from 'node:http';
import fs from 'node:fs';
import { WebSocketServer } from 'ws';
import pg from 'pg';
const boot = Date.now();
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const server = http.createServer(async (req, res) => {
  if (['/index.html','/pawn.glb','/sf.wasm'].includes(req.url)) return fs.createReadStream('dist' + req.url).pipe(res);
  let db = 'ok';
  try { await pool.query('select 1'); } catch (e) { db = 'error ' + (e.code || e.name); }
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify({ up: Date.now() - boot, node: process.version, pid: process.pid, db }));
});
new WebSocketServer({ server, path: '/ws' }).on('connection', ws => {
  ws.send(JSON.stringify({ hello: process.pid, boot }));
  ws.on('message', m => ws.send(String(m)));
});
server.listen(process.env.PORT || 3000, '0.0.0.0');
