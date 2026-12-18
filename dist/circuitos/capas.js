// Ilustração de capa de cada módulo (quadrado), para a home da Oficina.
import { COR, ledArte, chaveArte, simbolo, memoriaArte, fioArte } from './arte.js';
const em = (x, y, s, c) => `<g transform="translate(${x},${y}) scale(${s})">${c}</g>`;
const T = (x, y, s, tam, cor, peso = 800) => `<text x="${x}" y="${y}" text-anchor="middle" style="font:${peso} ${tam}px var(--ui,system-ui);fill:${cor}">${s}</text>`;
const quadro = (fundo, corpo) => `<svg viewBox="0 0 300 220" class="capa-svg" aria-hidden="true"><rect width="300" height="220" rx="18" fill="${fundo}"/>${corpo}</svg>`;

export const CAPAS = {
  portas: () => quadro('#e8f1ff',
    em(58, 82, 0.62, chaveArte(1)) + em(58, 150, 0.62, chaveArte(1)) +
    fioArte('M86,82 C112,82 112,100 132,100', 1, 6) + fioArte('M86,150 C112,150 112,124 132,124', 1, 6) +
    em(160, 112, 1, simbolo('and', COR.and)) + fioArte('M190,112 H222', 1, 6) + em(246, 110, 0.85, ledArte(true))),
  binario: () => quadro('#fff4e4',
    [8, 4, 2, 1].map((p, i) => { const on = [1, 0, 1, 1][i], x = 52 + i * 52; return T(x, 48, p, 16, '#b35f00') + em(x, 104, 0.72, ledArte(on)) + `<rect x="${x - 17}" y="148" width="34" height="34" rx="9" fill="${on ? COR.um : COR.zero}"/>` + T(x, 172, on, 18, '#fff', 900); }).join('') +
    `<rect x="226" y="196" width="0" height="0"/>` + T(150, 210, '8 + 2 + 1 = 11', 15, '#7a3d00')),
  tempo: () => quadro('#e4f8ec',
    `<path d="M24,70 h22 v-34 h22 v34 h22 v-34 h22 v34 h22 v-34 h22 v34" fill="none" stroke="${COR.teal}" stroke-width="5" stroke-linejoin="round"/>` + T(100, 26, 'clock', 13, COR.tealEsc) +
    em(96, 150, 0.9, memoriaArte(1)) + fioArte('M150,150 H200', 1, 6) + em(232, 146, 0.85, ledArte(true)) +
    `<path d="M96,78 V104" stroke="${COR.teal}" stroke-width="4" stroke-dasharray="4 4"/>`),
  cpu: () => quadro('#f1ecfb',
    `<rect x="90" y="50" width="120" height="120" rx="16" fill="#2b2f4a"/>` +
    Array.from({ length: 5 }, (_, i) => `<rect x="${102 + i * 22}" y="36" width="8" height="16" rx="2" fill="#a9b6c3"/><rect x="${102 + i * 22}" y="168" width="8" height="16" rx="2" fill="#a9b6c3"/><rect x="76" y="${62 + i * 22}" width="16" height="8" rx="2" fill="#a9b6c3"/><rect x="208" y="${62 + i * 22}" width="16" height="8" rx="2" fill="#a9b6c3"/>`).join('') +
    [['ULA', 104, 64, '#8b4fd8'], ['PC', 158, 64, '#2f80ed'], ['RAM', 104, 116, '#ff8a00'], ['CTRL', 158, 116, '#1fa463']].map(([s, x, y, c]) => `<rect x="${x}" y="${y}" width="40" height="40" rx="8" fill="${c}"/>` + T(x + 20, y + 25, s, 11, '#fff')).join('')),
  hexa: () => quadro('#f1ecfb',
    [1, 0, 1, 0, 0, 1, 0, 1].map((v, i) => `<rect x="${30 + i * 30 + (i > 3 ? 12 : 0)}" y="40" width="24" height="24" rx="6" fill="${v ? COR.um : COR.zero}"/>` + T(42 + i * 30 + (i > 3 ? 12 : 0), 58, v, 14, '#fff', 900)).join('') +
    `<path d="M30,76 v8 H144 v-8 M186,76 v8 H300 v-8" fill="none" stroke="#8b4fd8" stroke-width="3" transform="translate(-6,0)"/>` +
    `<rect x="62" y="104" width="70" height="70" rx="16" fill="#8b4fd8"/>` + T(97, 155, 'A', 48, '#fff', 900) + `<rect x="168" y="104" width="70" height="70" rx="16" fill="#8b4fd8"/>` + T(203, 155, '5', 48, '#fff', 900) + T(150, 204, 'apelidos curtos', 15, '#5b2ea6')),
  nandnor: () => quadro('#fff1e4',
    em(92, 80, 1.5, simbolo('nand', COR.nand)) + T(92, 135, 'NAND', 18, COR.nand, 900) + em(212, 80, 1.5, simbolo('nor', COR.nor)) + T(212, 135, 'NOR', 18, COR.nor, 900) + T(150, 185, 'as portas do contrário', 15, '#8a4b10')),
};
// capa simples para módulos ainda em construção: um ícone grande e o nome curto
export const capaBreve = (txt, cor, fundo, desenho = '') => quadro(fundo, desenho + T(150, 196, txt, 18, cor, 900));
