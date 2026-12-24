// Cenas do módulo 12: cada estado da máquina é um momento que o aluno reconhece.
// op.e: estado de agora; op.nada: a última ação não mudou nada
import { tx, etiqueta, tocavel, maoCena, pessoa } from './cenas.js';

const fundo = (op, cor) => { const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640; return [x0, W, `<rect x="${x0}" y="-140" width="${W}" height="620" fill="${cor}"/>`]; };
const selo = (op, t, cor) => `<rect x="${320 - t.length * 7.5 - 22}" y="8" width="${t.length * 15 + 44}" height="38" rx="19" fill="${cor}" stroke="#fff" stroke-width="3"/>${tx(320, 35, t, 22, '#fff')}`;

// ---------- quarto com ventilador: PARADO, FRACO, FORTE ----------
export function cenaQuarto(_, sai, op = {}) {
  const [x0, W, f] = fundo(op, '#ffe9c9'), v = { P: 0, FR: 1, FO: 2 }[op.e] || 0, dur = [0, 1, 0.28][v], esc = op.esconde;
  let c = f + `<rect x="${x0}" y="286" width="${W}" height="200" fill="#c9905a"/><rect x="${x0}" y="280" width="${W}" height="8" fill="#a9713e"/>`;
  c += `<rect x="560" y="60" width="60" height="96" rx="6" fill="#bfe3ff" stroke="#fff" stroke-width="7"/><path d="M590,60 V156 M560,108 H620" stroke="#fff" stroke-width="5"/>`;
  // ventilador
  c += `<rect x="146" y="190" width="18" height="86" fill="#52749b"/><rect x="82" y="268" width="146" height="44" rx="14" fill="#3f5f85"/><circle cx="155" cy="132" r="84" fill="#eaf3fb" stroke="#7d93aa" stroke-width="6"/>`;
  c += `<g transform="translate(155,132)"><g>${dur ? `<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${dur}s" repeatCount="indefinite"/>` : ''}${[0, 120, 240].map(a => `<ellipse cy="-42" rx="19" ry="38" fill="#2f80ed" opacity="${v === 2 ? 0.6 : 1}" transform="rotate(${a})"/>`).join('')}</g><circle r="14" fill="#263445"/></g><path d="M71,132 H239 M155,48 V216" stroke="#7d93aa" stroke-width="2" opacity=".6"/>`;
  c += tocavel(op, 'botão', 92, 258, 126, 74, `<circle cx="155" cy="288" r="17" fill="#e2467f" stroke="#fff" stroke-width="4"/>${etiqueta(155, 320, 'botão', null, 15)}`);
  // vento
  if (v) c += Array.from({ length: v === 1 ? 2 : 5 }, (_, k) => `<path d="M262,${v === 1 ? 110 + k * 50 : 74 + k * 32} q22,-14 44,0 t44,0" fill="none" stroke="#7fb3ff" stroke-width="${v === 1 ? 5 : 7}" stroke-linecap="round" opacity=".8"><animateTransform attributeName="transform" type="translate" from="-10,0" to="40,0" dur="${v === 1 ? 1.4 : 0.5}s" repeatCount="indefinite"/></path>`).join('');
  // criança: o cabelo e as folhas contam a força do vento
  c += pessoa(450, 176, '#8b4fd8', '#a9714b', 1.5);
  c += v ? `<g fill="none" stroke="#3b2418" stroke-width="9" stroke-linecap="round">${[0, 1, 2].map(k => `<path d="M472,${134 + k * 10} q${v * 16},${v === 2 ? -10 : 6} ${v * 30},${v === 2 ? 0 : 16}"><animateTransform attributeName="transform" type="translate" values="0,0;0,-4;0,0" dur="${v === 1 ? 0.8 : 0.25}s" repeatCount="indefinite"/></path>`).join('')}</g>` : `<circle cx="478" cy="138" r="5" fill="#58b7f0"/><circle cx="488" cy="160" r="5" fill="#58b7f0"/>`;
  c += v === 2 ? [[540, 190], [580, 226], [520, 244]].map(([x, y], k) => `<rect x="${x}" y="${y}" width="34" height="24" rx="3" fill="#fff" stroke="#c9d6e3" stroke-width="2"><animateTransform attributeName="transform" type="rotate" values="-14 ${x} ${y};16 ${x} ${y};-14 ${x} ${y}" dur="${0.5 + k * 0.1}s" repeatCount="indefinite"/></rect>`).join('') : `<rect x="540" y="272" width="60" height="7" fill="#fff" stroke="#c9d6e3"/><rect x="544" y="265" width="56" height="7" fill="#fff" stroke="#c9d6e3"/>`;
  c += selo(op, esc ? '?' : ['PARADO', 'FRACO', 'FORTE'][v], esc ? '#148a32' : '#103765');
  if (op.guia) c += maoCena(160, 290);
  return c;
}

// ---------- porta com tranca: ABERTA, FECHADA, TRANCADA ----------
export function cenaPorta(_, sai, op = {}) {
  const [x0, W, f] = fundo(op, '#cfe9d8'), e = op.e;
  let c = f + `<rect x="${x0}" y="290" width="${W}" height="200" fill="#b8a07c"/><rect x="${x0}" y="282" width="${W}" height="10" fill="#8fae97"/>`;
  c += `<rect x="60" y="80" width="104" height="80" rx="6" fill="#fff" stroke="#d9a400" stroke-width="7"/><path d="M70,150 l30,-38 l22,24 l14,-14 l20,28z" fill="#1fa463"/><circle cx="138" cy="102" r="10" fill="#ffcc13"/>`;
  c += `<rect x="226" y="58" width="152" height="234" rx="6" fill="#7a5a3a"/>`;
  c += tocavel(op, 'porta', 216, 50, 176, 250, e === 'A'
    ? `<rect x="238" y="70" width="128" height="222" fill="#ffe9a8"/><path d="M238,240 H366 V292 H238z" fill="#8fd08a"/><circle cx="332" cy="112" r="18" fill="#ffcc13"/><path d="M238,70 L176,94 V318 L238,292z" fill="#c0763e" stroke="#7a5a3a" stroke-width="4"/><circle cx="188" cy="206" r="8" fill="#ffd34d"/>`
    : `<rect x="238" y="70" width="128" height="222" fill="#c0763e"/><rect x="256" y="90" width="92" height="76" rx="6" fill="#a9632f"/><rect x="256" y="196" width="92" height="76" rx="6" fill="#a9632f"/><circle cx="348" cy="182" r="10" fill="#ffd34d" stroke="#a97d12" stroke-width="3"/>${op.nada ? '<animateTransform attributeName="transform" type="translate" values="0,0;-5,0;5,0;0,0" dur=".18s" repeatCount="2"/>' : ''}`);
  c += etiqueta(302, 312, 'porta', null, 15);
  if (e === 'T') c += `<g transform="translate(302,176)"><path d="M-20,0 V-18 a20,20 0 0 1 40,0 V0" fill="none" stroke="#5d6874" stroke-width="10"/><rect x="-32" y="-4" width="64" height="52" rx="10" fill="#e0475a" stroke="#fff" stroke-width="4"/><circle cy="18" r="7" fill="#fff"/><rect x="-3" y="18" width="6" height="15" fill="#fff"/></g>`;
  // chave na parede
  c += tocavel(op, 'chave', 412, 96, 92, 122, `<rect x="420" y="104" width="76" height="84" rx="14" fill="#fff" stroke="#9fb0c2" stroke-width="4"/><g transform="translate(458,146) rotate(${e === 'T' ? 90 : 0})"><circle cy="-14" r="14" fill="none" stroke="#d99a00" stroke-width="8"/><path d="M0,0 V32 M0,20 H12 M0,30 H10" stroke="#d99a00" stroke-width="8" stroke-linecap="round"/></g>${etiqueta(458, 204, 'chave', null, 15)}`);
  c += pessoa(562, 196, '#0097a7', '#f6c9a0', 1.4);
  c += selo(op, op.esconde ? '?' : { A: 'ABERTA', F: 'FECHADA', T: 'TRANCADA' }[e], op.esconde ? '#148a32' : '#103765');
  if (op.guia) c += op.guia === 'chave' ? maoCena(462, 150) : maoCena(322, 200);
  return c;
}

// ---------- rua com semáforo e faixa: VERDE, AMARELO, VERMELHO ----------
const carro = (x, y, cor, freio) => `<g transform="translate(${x},${y})"><path d="M-62,18 V-6 q0,-10 12,-12 l14,-22 q5,-8 15,-8 h36 q10,0 16,8 l14,22 q17,3 17,16 V18z" fill="${cor}"/><path d="M-28,-18 l9,-16 q3,-5 9,-5 h8 v21z M6,-18 v-21 h8 q6,0 9,5 l9,16z" fill="#dff3ff"/><circle cx="-34" cy="20" r="13" fill="#263445"/><circle cx="34" cy="20" r="13" fill="#263445"/><circle cx="-34" cy="20" r="5" fill="#cfd8e2"/><circle cx="34" cy="20" r="5" fill="#cfd8e2"/><rect x="-66" y="-4" width="9" height="12" rx="3" fill="${freio ? '#ff3b3b' : '#8a2f2f'}"/></g>`;
export function cenaRua(_, sai, op = {}) {
  const [x0, W, f] = fundo(op, '#9fd8ff'), e = op.e, esc = op.esconde, xf = 424;
  let c = f + `<rect x="${x0}" y="150" width="${W}" height="40" fill="#cfc4b0"/>${[[-90, 90, '#e8b98a'], [40, 70, '#f3d39a'], [560, 96, '#e8b98a'], [700, 80, '#d9a5a0']].map(([x, h, k]) => `<rect x="${x - 40}" y="${150 - h}" width="86" height="${h}" fill="${k}"/><rect x="${x - 24}" y="${166 - h}" width="18" height="20" fill="#fff"/><rect x="${x + 12}" y="${166 - h}" width="18" height="20" fill="#fff"/>`).join('')}`;
  c += `<rect x="${x0}" y="188" width="${W}" height="112" fill="#5d6874"/><path d="M${x0},244 H${xf - 10} M${xf + 96},244 H${x0 + W}" stroke="#fff" stroke-width="5" stroke-dasharray="26 20"/><rect x="${x0}" y="300" width="${W}" height="180" fill="#cfc4b0"/>`;
  c += [0, 1, 2, 3].map(k => `<rect x="${xf}" y="${196 + k * 26}" width="86" height="15" fill="#fff"/>`).join('');
  // verde: os carros passam. amarelo: o carro freia. vermelho: o carro espera e as pessoas atravessam
  const mov = (de, ate, dur, fim = 'repeatCount="indefinite"') => `<animateTransform attributeName="transform" type="translate" from="${de},0" to="${ate},0" dur="${dur}s" ${fim}/>`;
  if (esc) c += carro(200, 250, '#e2467f', false);
  else if (e === 'V') c += `<g>${mov(-300, 640, 2.4)}${carro(100, 250, '#e2467f', false)}</g><g>${mov(-560, 640, 3)}${carro(60, 216, '#2f80ed', false)}</g>`;
  else if (e === 'AM') c += `<g>${mov(-150, 0, 1.4, 'fill="freeze"')}${carro(320, 250, '#e2467f', true)}</g>`;
  else c += carro(320, 250, '#e2467f', true) + carro(170, 250, '#2f80ed', true) + `<g><animateTransform attributeName="transform" type="translate" from="0,-40" to="0,86" dur="2.6s" repeatCount="indefinite"/>${pessoa(452, 190, '#e07b39', '#f6c9a0', 0.72)}${pessoa(486, 172, '#1fa463', '#7d4f30', 0.72)}</g>`;
  if (e !== 'VM' || esc) c += pessoa(526, 128, '#e07b39', '#f6c9a0', 0.72) + pessoa(560, 128, '#1fa463', '#7d4f30', 0.72);
  // semáforo grande
  c += `<rect x="361" y="150" width="10" height="40" fill="#3d4754"/><rect x="334" y="10" width="64" height="146" rx="18" fill="#263445" stroke="#fff" stroke-width="3"/>${[['VM', '#ff3b3b'], ['AM', '#ffcc13'], ['V', '#20d34a']].map(([k, cor], i) => `${!esc && k === e ? `<circle cx="366" cy="${36 + i * 46}" r="27" fill="${cor}" opacity=".35"/>` : ''}<circle cx="366" cy="${36 + i * 46}" r="19" fill="${esc ? '#4a5868' : k === e ? cor : '#4a5868'}"/>`).join('')}${esc ? tx(366, 92, '?', 34, '#7dff9a') : ''}${etiqueta(260, 34, 'semáforo', null, 15)}`;
  // relógio do tempo
  c += tocavel(op, 'tempo', 16, 8, 120, 142, `<circle cx="76" cy="66" r="48" fill="#fff" stroke="#0097a7" stroke-width="8"/>${[0, 90, 180, 270].map(a => `<path d="M76,26 v9" stroke="#0097a7" stroke-width="5" transform="rotate(${a} 76 66)"/>`).join('')}<path d="M76,66 V36" stroke="#e2467f" stroke-width="7" stroke-linecap="round" transform="rotate(${(op.passos || 0) * 90} 76 66)"/><circle cx="76" cy="66" r="6" fill="#263445"/>${etiqueta(76, 132, op.cont ? `tempo: ${op.cont} de 3` : 'tempo', null, 15)}`);
  if (op.pede) c += tocavel(op, 'botão', 566, 34, 72, 152, `<rect x="604" y="100" width="12" height="90" fill="#3d4754"/><rect x="588" y="70" width="44" height="50" rx="10" fill="#ffcc13" stroke="#263445" stroke-width="3"/><circle cx="610" cy="94" r="13" fill="#e0475a" stroke="#fff" stroke-width="3"/>${etiqueta(602, 52, 'botão', null, 15)}`);
  if (op.guia) c += op.guia === 'botão' ? maoCena(612, 96) : maoCena(82, 70);
  return c;
}

// ---------- baú do jogo com senha: cada tecla certa acende uma luz ----------
export function cenaBau(_, sai, op = {}) {
  const [x0, W, f] = fundo(op, '#3a2b57'), n = op.n || 2, ok = { I: 0, T3: 1, T37: 2, AB: n }[op.e] || 0, ab = op.e === 'AB', esc = op.esconde;
  let c = f + `<rect x="${x0}" y="276" width="${W}" height="210" fill="#5a4478"/>${[[40, 50], [250, 30], [330, 70], [-70, 60], [720, 40]].map(([x, y]) => `<path d="M${x},${y} l5,12 l12,5 l-12,5 l-5,12 l-5,-12 l-12,-5 l12,-5z" fill="#ffd83d" opacity=".5"/>`).join('')}`;
  // baú
  c += ab ? `<ellipse cx="186" cy="150" rx="150" ry="90" fill="#ffd83d" opacity=".25"/><path d="M76,140 L92,56 q94,-38 188,0 L296,140z" fill="#8a4b22" stroke="#d9a400" stroke-width="7"/><ellipse cx="186" cy="168" rx="100" ry="34" fill="#ffcc13"/>${[[120, 158], [160, 144], [206, 146], [248, 158], [186, 162]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#ffd83d" stroke="#d9a400" stroke-width="4"/>`).join('')}<path d="M186,104 l22,22 l-22,26 l-22,-26z" fill="#4fd8e8"/>`
    : `<path d="M76,172 V130 q0,-56 56,-56 h108 q56,0 56,56 V172z" fill="#a35a2a" stroke="#d9a400" stroke-width="7"/>`;
  c += `<rect x="70" y="172" width="232" height="122" rx="10" fill="#a35a2a" stroke="#d9a400" stroke-width="7"/><path d="M120,172 V294 M252,172 V294" stroke="#d9a400" stroke-width="9"/><rect x="154" y="160" width="64" height="60" rx="10" fill="${ab ? '#1fa463' : '#e0475a'}" stroke="#fff" stroke-width="4"/><path d="M186,180 v18" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`;
  c += etiqueta(186, 318, esc ? 'baú: ?' : ab ? 'baú aberto' : 'baú fechado', null, 16);
  // teclado e luzes dos acertos
  c += `<rect x="350" y="16" width="270" height="286" rx="22" fill="#263445" stroke="#8fb0d6" stroke-width="5"/>${tx(485, 44, 'teclas certas seguidas', 16, '#cfe2f3')}`;
  c += Array.from({ length: n }, (_, i) => { const x = 485 + (i - (n - 1) / 2) * 60, on = !esc && i < ok; return `${on ? `<circle cx="${x}" cy="76" r="26" fill="#20d34a" opacity=".3"/>` : ''}<circle cx="${x}" cy="76" r="18" fill="${esc ? '#eafff0' : on ? '#20d34a' : '#4a5868'}" stroke="#fff" stroke-width="3"/>${esc ? tx(x, 84, '?', 22, '#148a32') : on ? `<path d="M${x - 8},76 l6,7 l11,-13" fill="none" stroke="#fff" stroke-width="5"/>` : ''}`; }).join('');
  [['3', 386, 112, 62], ['7', 454, 112, 62], ['1', 522, 112, 62], ['fechar', 386, 206, 198]].forEach(([k, x, y, w]) => { c += tocavel(op, k, x - 4, y - 4, w + 8, 82, `<rect x="${x}" y="${y + 6}" width="${w}" height="68" rx="14" fill="#0b7285"/><rect x="${x}" y="${y}" width="${w}" height="68" rx="14" fill="#0097a7"/>${tx(x + w / 2, y + (k.length > 1 ? 43 : 48), k, k.length > 1 ? 26 : 38, '#fff')}`); });
  if (op.guia) { const p = { 3: [420, 150], 7: [488, 150], 1: [556, 150], fechar: [500, 244] }[op.guia]; if (p) c += maoCena(...p); }
  return c;
}
