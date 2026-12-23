import fs from 'node:fs';
fs.copyFileSync('assets/pawn.glb','dist/pawn.glb');
fs.copyFileSync('node_modules/stockfish/bin/stockfish-19-lite-single.wasm','dist/sf.wasm');
