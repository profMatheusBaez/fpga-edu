// Módulo 14: contar um circuito por mensagem, só com palavras. O desenho não chega; as palavras chegam.
import { COR } from './arte.js';
import { tx, etiqueta, pessoa } from './cenas.js';
const balao = (x, y, w, linhas, meu, tam = 19) => `<rect x="${x}" y="${y}" width="${w}" height="${linhas.length * 27 + 20}" rx="16" fill="${meu ? '#d8f5c8' : '#fff'}" stroke="#c9d6e3" stroke-width="2"/>${linhas.map((l, i) => tx(x + 16, y + 31 + i * 27, l, tam, '#103765', 'start')).join('')}`;
const circ = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-62,-26 H-26 M-62,26 H-26 M34,0 H62" stroke="${COR.um}" stroke-width="7"/><rect x="-92" y="-42" width="34" height="32" rx="8" fill="${COR.um}"/>${tx(-75, -19, 'a', 19, '#fff')}<rect x="-92" y="10" width="34" height="32" rx="8" fill="${COR.um}"/>${tx(-75, 33, 'b', 19, '#fff')}<rect x="-32" y="-44" width="68" height="88" rx="12" fill="#fff" stroke="#8b4fd8" stroke-width="5"/>${tx(2, 9, 'E', 28, '#8b4fd8')}<circle cx="80" r="19" fill="#ffd83d" stroke="#d9a400" stroke-width="4"/></g>`;
export function cenaZap(_, sai, op = {}) {
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, k = op.k || 1;
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#dff0fb"/><rect x="${x0}" y="296" width="${W}" height="200" fill="#bcd9ea"/>`;
  c += pessoa(72, 206, '#8b4fd8', '#a9714b', 1.4) + etiqueta(72, 318, 'você', null, 15) + pessoa(570, 206, '#1fa463', '#f6c9a0', 1.4) + etiqueta(570, 318, 'Caio', null, 15);
  c += `<rect x="142" y="10" width="356" height="322" rx="28" fill="#263445"/><rect x="154" y="22" width="332" height="298" rx="18" fill="#efe7dc"/>`;
  if (k === 1) c += balao(166, 34, 250, ['Que circuito é esse', 'que você montou?'], false) + `<rect x="232" y="122" width="242" height="116" rx="16" fill="#d8f5c8" stroke="#c9d6e3" stroke-width="2"/><g opacity=".22">${circ(352, 180, 0.95)}</g><path d="M330,158 l44,44 M374,158 l-44,44" stroke="#c9303f" stroke-width="8" stroke-linecap="round"/>` + balao(166, 254, 250, ['A imagem não abriu!'], false);
  if (k === 2) c += balao(224, 34, 250, ['Entra: a', 'Entra: b', 'Sai: led', 'Regra: led = a E b'], true) + balao(166, 176, 210, ['Entendi! Montei:'], false) + `<rect x="166" y="232" width="236" height="82" rx="16" fill="#fff" stroke="#c9d6e3" stroke-width="2"/>${circ(288, 273, 0.78)}`;
  if (k === 3) c += balao(224, 34, 250, ['led = a E b'], true, 24) + `<path d="M320,96 V136 M320,146 l-13,-14 h26z" stroke="#8b4fd8" stroke-width="6" fill="#8b4fd8"/>` + balao(224, 154, 250, ['led = a & b'], true, 24) + `<rect x="196" y="228" width="248" height="76" rx="14" fill="#fff" stroke="#9fb0c2" stroke-width="4"/>${tx(320, 256, 'uma tecla só', 16, '#52749b')}${tx(320, 293, '&', 34, '#8b4fd8')}`;
  return c;
}
