// Sons curtos feitos na hora com Web Audio (nenhum arquivo de áudio).
let ctx = null;
const CHAVE = 'fpgaedu-mudo';
export const sons = { mudo: localStorage.getItem(CHAVE) === '1' };
export function alternarMudo() { sons.mudo = !sons.mudo; localStorage.setItem(CHAVE, sons.mudo ? '1' : '0'); return sons.mudo; }
function nota(freq, ini, dur, tipo = 'sine', vol = 0.18) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = tipo; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, ctx.currentTime + ini);
  g.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + ini + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ini + dur);
  o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + ini); o.stop(ctx.currentTime + ini + dur + 0.05);
}
export function tocar(nome) {
  if (sons.mudo) return;
  try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch { return; }
  if (nome === 'clique') nota(660, 0, 0.06, 'triangle', 0.08);
  else if (nome === 'liga') { nota(520, 0, 0.08, 'triangle', 0.1); nota(780, 0.06, 0.1, 'triangle', 0.1); }
  else if (nome === 'acerto') { nota(660, 0, 0.12, 'sine'); nota(880, 0.1, 0.12, 'sine'); nota(1320, 0.2, 0.22, 'sine', 0.14); }
  else if (nome === 'erro') { nota(220, 0, 0.18, 'square', 0.07); nota(180, 0.16, 0.25, 'square', 0.07); }
  else if (nome === 'fim') [523, 659, 784, 1047, 1319].forEach((f, i) => nota(f, i * 0.11, 0.3, 'triangle', 0.13));
}
