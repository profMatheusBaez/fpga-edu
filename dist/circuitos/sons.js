// Sons curtos feitos na hora com Web Audio (nenhum arquivo de áudio).
let ctx = null;
const CHAVE = 'fpgaedu-mudo';
export const sons = { mudo: localStorage.getItem(CHAVE) === '1' };
export function alternarMudo() { sons.mudo = !sons.mudo; localStorage.setItem(CHAVE, sons.mudo ? '1' : '0'); return sons.mudo; }
function nota(freq, ini, dur, tipo = 'sine', vol = 0.18, ate) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = tipo; o.frequency.setValueAtTime(freq, ctx.currentTime + ini);
  if (ate) o.frequency.exponentialRampToValueAtTime(ate, ctx.currentTime + ini + dur);
  g.gain.setValueAtTime(0.0001, ctx.currentTime + ini);
  g.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + ini + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ini + dur);
  o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + ini); o.stop(ctx.currentTime + ini + dur + 0.05);
}
export function chiado(ini, dur, vol = 0.05, de = 800, ate = 3000) {
  // "fuuu" de vento: ruído filtrado que sobe (zoom, mensagem voando)
  const n = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t0 = ctx.currentTime + ini;
  src.buffer = buf; f.type = 'bandpass'; f.Q.value = 1.2;
  f.frequency.setValueAtTime(de, t0); f.frequency.exponentialRampToValueAtTime(ate, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + dur * 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f).connect(g).connect(ctx.destination); src.start(t0); src.stop(t0 + dur + 0.05);
}
export function tocar(nome, nivel = 0) {
  if (sons.mudo) return;
  try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch { return; }
  if (nome === 'clique') nota(660, 0, 0.06, 'triangle', 0.08);
  else if (nome === 'liga') { nota(520, 0, 0.08, 'triangle', 0.1); nota(780, 0.06, 0.1, 'triangle', 0.1); }
  else if (nome === 'acerto') {
    // a cada acerto seguido o "plim" fica um tom mais agudo (até 6 degraus)
    const k = 2 ** (Math.min(nivel, 6) * 2 / 12);
    nota(660 * k, 0, 0.12, 'sine'); nota(880 * k, 0.1, 0.12, 'sine'); nota(1320 * k, 0.2, 0.22, 'sine', 0.14);
  }
  else if (nome === 'campainha') [[659, 0, 1], [523, 0.42, 1.3]].forEach(([f, i, d]) => { nota(f, i, d, 'sine', 0.16); nota(f * 2, i, d * 0.6, 'sine', 0.05); nota(f * 3.01, i, d * 0.3, 'sine', 0.025); }); // ding-dong
  else if (nome === 'erro') { nota(330, 0, 0.16, 'triangle', 0.12); nota(247, 0.14, 0.28, 'triangle', 0.12); }
  else if (nome === 'desliga') { nota(700, 0, 0.08, 'triangle', 0.09); nota(440, 0.06, 0.12, 'triangle', 0.09); }
  else if (nome === 'tecla') { nota(1800, 0, 0.03, 'square', 0.03); nota(1200, 0.012, 0.03, 'triangle', 0.05); }
  else if (nome === 'brilho') [1568, 2093, 2637].forEach((f, i) => nota(f, i * 0.06, 0.18, 'sine', 0.06));
  else if (nome === 'envia') { chiado(0, 0.45, 0.07, 600, 4000); nota(500, 0, 0.35, 'sine', 0.08, 1400); }
  else if (nome === 'zoom') { chiado(0, 0.55, 0.06, 400, 2600); nota(300, 0, 0.5, 'sine', 0.05, 900); }
  else if (nome === 'tique') { nota(1200, 0, 0.04, 'square', 0.04); nota(600, 0.01, 0.05, 'sine', 0.06); }
  else if (nome === 'abre') { nota(392, 0, 0.12, 'triangle', 0.09); nota(523, 0.09, 0.12, 'triangle', 0.09); nota(659, 0.18, 0.2, 'triangle', 0.1); }
  else if (nome === 'vaium') { nota(880, 0, 0.08, 'sine', 0.1, 1760); }
  else if (nome === 'fim') [523, 659, 784, 1047, 1319].forEach((f, i) => nota(f, i * 0.11, 0.3, 'triangle', 0.13));
}
