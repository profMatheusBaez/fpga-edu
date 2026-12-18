// Ilustrações próprias (SVG) usadas nas telas de explicação.
import { pesos } from './binario.js';

// LED desenhado: cúpula, base e duas pernas.
export function led(aceso, x = 0, y = 0, escala = 1) {
  const cor = aceso ? '#ffe14d' : '#7d7466', borda = aceso ? '#c9a400' : '#5b544a';
  return `<g transform="translate(${x},${y}) scale(${escala})">
    ${aceso ? '<circle cx="0" cy="-8" r="34" fill="#ffd00033"/>' : ''}
    <path d="M-22,10 V-14 A22,22 0 0 1 22,-14 V10 Z" fill="${cor}" stroke="${borda}" stroke-width="3"/>
    <rect x="-27" y="10" width="54" height="8" rx="2" fill="${cor}" stroke="${borda}" stroke-width="3"/>
    <rect x="-11" y="18" width="5" height="18" fill="#6b6b6b"/><rect x="6" y="18" width="5" height="18" fill="#6b6b6b"/>
    ${aceso ? '<circle cx="-8" cy="-16" r="5" fill="#fff9"/>' : ''}
  </g>`;
}

const svg = (w, h, corpo) => `<svg viewBox="0 0 ${w} ${h}" class="figura" role="img" aria-hidden="true">${corpo}</svg>`;
const texto = (x, y, t, tam = 22, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${tam}" class="figtxt" ${extra}>${t}</text>`;

export function tabelaBinaria(bits = 4, destaque = -1) {
  const n = 2 ** bits, metade = Math.ceil(n / 2);
  const linha = v => `<tr${v === destaque ? ' class="destaque"' : ''}><td>${v}</td><td>=</td><td><code>${v.toString(2).padStart(bits, '0')}</code></td></tr>`;
  const coluna = vs => '<table class="tabbin">' + vs.map(linha).join('') + '</table>';
  const a = [...Array(metade).keys()], b = [...Array(n - metade).keys()].map(i => i + metade);
  return '<div class="tabbinbox">' + coluna(a) + (b.length ? coluna(b) : '') + '</div>';
}

function fileira(bitsAcesos, { mostrarPesos = false, setas = false, soma = false } = {}) {
  const n = bitsAcesos.length, passo = 76, x0 = 50, w = x0 * 2 + (n - 1) * passo;
  let c = '';
  const ps = pesos(n);
  bitsAcesos.forEach((b, i) => {
    const x = x0 + i * passo;
    c += led(b, x, 110);
    c += texto(x, 178, b ? '1' : '0', 24, 'font-weight="700"');
    if (mostrarPesos) c += texto(x, 60, ps[i], 22, 'font-weight="700"');
    if (soma && b) c += texto(x, 60, ps[i], 22, 'font-weight="700"');
    if (setas && i < n - 1) c += `<g transform="translate(${x + passo / 2},34)"><path d="M18,0 H-12 M-4,-8 L-14,0 L-4,8" stroke="#ef5a4c" stroke-width="5" fill="none" stroke-linecap="round"/>${texto(8, -10, '×2', 16, 'fill="#ef5a4c" font-weight="800"')}</g>`;
  });
  if (soma) {
    const acesos = bitsAcesos.map((b, i) => (b ? i : -1)).filter(i => i >= 0);
    for (let k = 0; k < acesos.length - 1; k++) c += texto(x0 + ((acesos[k] + acesos[k + 1]) / 2) * passo, 60, '+', 22);
  }
  return svg(w, 195, c);
}

export const FIGURAS = {
  tabela4: () => tabelaBinaria(4),
  transistor: () => svg(520, 200,
    texto(70, 130, '0', 80, 'font-weight="700"') +
    `<g transform="translate(260,90)"><rect x="-36" y="-50" width="72" height="62" rx="18" fill="#3c4048"/><rect x="-36" y="-50" width="72" height="22" rx="10" fill="#4c5058"/>
      <rect x="-22" y="12" width="7" height="70" fill="#b9bec7"/><rect x="-3" y="12" width="7" height="70" fill="#b9bec7"/><rect x="16" y="12" width="7" height="70" fill="#b9bec7"/></g>` +
    texto(450, 130, '1', 80, 'font-weight="700"') + texto(70, 180, 'desligado', 16) + texto(450, 180, 'ligado', 16)),
  lampadas01: () => svg(520, 200, texto(70, 130, '0', 80, 'font-weight="700"') + led(false, 190, 100, 1.4) + led(true, 330, 100, 1.4) + texto(450, 130, '1', 80, 'font-weight="700"')),
  oito: () => '<p class="figleg">0 a 255 com 8 bits</p>' + fileira([0, 0, 0, 0, 0, 0, 0, 0]),
  pesos: () => '<p class="figleg">cada lâmpada vale o dobro da vizinha da direita</p>' + fileira([0, 0, 0, 0, 0, 0, 0, 0], { mostrarPesos: true, setas: true }),
  cinco: () => '<p class="figleg">5 = 4 + 1</p>' + fileira([0, 0, 0, 0, 0, 1, 0, 1], { soma: true }),
  cinco101: () => '<p class="figleg">5 = 101</p>' + fileira([0, 0, 0, 0, 0, 1, 0, 1], { soma: true }),
};
