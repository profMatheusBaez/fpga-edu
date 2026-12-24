// Módulo 15: Bia marca os pontos da gincana seguindo uma lista, linha por linha. A CPU faz igual.
// lista = RAM, dedo na linha = PC, Bia = CONTROLE, bilhetes = A e B, calculadora = ULA, placar = OUT, apito = CLOCK
import { tx, etiqueta, pessoa } from './cenas.js';
const LISTA = ['anote 2 no A', 'anote 3 no B', 'some no A', 'mostre o A'];
const anel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#fff4c2" stroke="#ff8a00" stroke-width="6"/>`;
const cai = `<animateTransform attributeName="transform" type="scale" values="1.7;1" dur=".6s"/>`;
const bilhete = (x, y, nome, v, brilha) => `${brilha ? anel(x - 54, y - 62, 108, 126) : ''}<g transform="translate(${x},${y}) rotate(-2)"><rect x="-42" y="-44" width="84" height="84" rx="6" fill="#ffe58a" stroke="#d9a400" stroke-width="3"/><circle cy="-44" r="8" fill="#e2467f"/><g transform="translate(0,2)"><g>${brilha ? cai : ''}${tx(0, 18, v ?? '', 50, '#103765')}</g></g></g>${etiqueta(x, y + 60, 'bilhete ' + nome, null, 15)}`;

export function cenaGincana(_, sai, op = {}) {
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, lin = op.lin || LISTA, l = op.l ?? null, foco = new Set(op.foco || []);
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#e3f4ff"/><rect x="${x0}" y="286" width="${W}" height="220" fill="#e6c79c"/>`;
  c += `${foco.has('lista') ? anel(6, 20, 222, 250) : ''}<rect x="16" y="30" width="202" height="230" rx="12" fill="#fff" stroke="#9fb0c2" stroke-width="4"/>${tx(117, 58, op.titulo || 'lista da Bia', 18, '#52749b')}`;
  lin.forEach((t, k) => { const y = 72 + k * 45, on = l === k; c += `<rect x="24" y="${y}" width="186" height="38" rx="9" fill="${on ? '#ffe2bd' : '#f3f7fb'}" stroke="${on ? '#ff8a00' : '#d6e2ee'}" stroke-width="${on ? 4 : 2}"/>${tx(40, y + 26, k, 18, '#8a9bb0')}${tx(56, y + 26, t || '...', 19, t ? '#103765' : '#8a9bb0', 'start')}`; });
  c += pessoa(280, 204, '#8b4fd8', '#a9714b', 1.45) + etiqueta(280, 318, 'Bia', null, 15);
  if (l !== null) c += `<path d="M254,${240} Q236,${91 + l * 45 + 20} 214,${91 + l * 45}" stroke="#a9714b" stroke-width="11" fill="none" stroke-linecap="round"/>`;
  if (op.fala) c += `<path d="M276,152 l-8,-20 h22z" fill="#fff"/><rect x="224" y="${op.fala.length > 1 ? 74 : 94}" width="112" height="${op.fala.length * 24 + 14}" rx="16" fill="#fff" stroke="#c9d6e3" stroke-width="2"/>${op.fala.map((f, i) => tx(280, (op.fala.length > 1 ? 98 : 118) + i * 24, f, 18, '#5b2fa8')).join('')}`;
  const dx = 380, k = op.calc;
  c += bilhete(dx, 86, 'A', op.a, foco.has('a')) + bilhete(dx + 104, 86, 'B', op.b, foco.has('b'));
  if (k) c += `<path d="M${dx},164 V196 M${dx + 104},164 V196" stroke="#ff8a00" stroke-width="6" stroke-dasharray="9 8" class="fluxo"/>`;
  c += `${foco.has('calc') ? anel(dx - 34, 182, 172, 104) : ''}<rect x="${dx - 24}" y="192" width="152" height="84" rx="14" fill="#263445"/><rect x="${dx - 12}" y="202" width="128" height="40" rx="8" fill="#c8f2d4"/>${tx(dx + 52, 231, op.esc ? `${k[0]} + ${k[1]} = ?` : k ? `${k[0]} + ${k[1]} = ${k[0] + k[1]}` : 'A + B', 23, '#103765')}${[0, 1, 2, 3, 4].map(i => `<rect x="${dx - 10 + i * 26}" y="250" width="20" height="16" rx="4" fill="${i === 4 ? '#ff8a00' : '#8aa0b6'}"/>`).join('')}${etiqueta(dx + 52, 304, 'calculadora', null, 15)}`;
  c += `${foco.has('placar') ? anel(538, 26, 90, 132) : ''}<rect x="544" y="34" width="78" height="96" rx="12" fill="#1d1414" stroke="#7a8796" stroke-width="4"/>${tx(583, 104, op.out ?? '–', 62, op.out === undefined ? '#6a4a4a' : '#ff5a4a')}${etiqueta(583, 146, 'placar', null, 15)}`;
  c += `<g transform="translate(590,222)"><path d="M-30,-14 H16 V2 H2 A20,20 0 1 1 -30,4z" fill="#2f80ed" stroke="#1d5fb8" stroke-width="3"/><circle cx="-14" cy="10" r="8" fill="#fff"/>${l !== null ? '<path d="M22,-22 l10,-10 M26,-8 h14 M4,-24 v-12" stroke="#ff8a00" stroke-width="5" stroke-linecap="round" class="fluxo"/>' : ''}</g>${etiqueta(590, 276, 'apito', null, 15)}`;
  return c;
}

// tudo o que o aluno montou, em ordem
export function cenaJornada(_, sai, op = {}) {
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, D = 'M-26,-24 H-4 A24,24 0 0 1 -4,24 H-26z';
  const ic = [`<path d="${D}" fill="#fff" stroke="#2f80ed" stroke-width="6"/>`, tx(0, 20, '+', 58, '#8b4fd8'), `<rect x="-36" y="-20" width="32" height="42" rx="7" fill="#ff8a00"/><rect x="4" y="-20" width="32" height="42" rx="7" fill="#2f80ed"/>${tx(-20, 10, 1, 26, '#fff')}${tx(20, 10, 0, 26, '#fff')}`, tx(0, 10, '1 2 3', 27, '#1a8f45')];
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#e3f4ff"/>`;
  [['portas', 80, 80], ['somador', 240, 80], ['registradores', 80, 236], ['contador', 240, 236]].forEach(([n, x, y], i) => { c += `<rect x="${x - 58}" y="${y - 50}" width="116" height="100" rx="20" fill="#fff" stroke="#9fb0c2" stroke-width="4"/><g transform="translate(${x},${y})">${ic[i]}</g>${etiqueta(x, y + 66, n, null, 16)}`; });
  c += `<path d="M310,80 C360,80 350,140 392,152 M310,236 C360,236 350,186 392,176" stroke="#ff8a00" stroke-width="8" fill="none" stroke-dasharray="12 9" class="fluxo"/>`;
  c += [0, 1, 2, 3].map(k => `<path d="M${440 + k * 36},66 V260 M396,${108 + k * 36} H600" stroke="#ffcc13" stroke-width="8"/>`).join('') + `<rect x="412" y="82" width="172" height="162" rx="18" fill="#263445" stroke="#8b4fd8" stroke-width="6"/>${tx(498, 180, 'CPU', 50, '#fff')}${etiqueta(498, 286, 'sua CPU', null, 17)}`;
  return c;
}
