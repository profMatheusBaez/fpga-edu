// Identidade visual da Oficina: ícones, peças ilustradas e figuras animadas dos conceitos.
// Tudo é SVG feito à mão para o FPGA EDU (nada copiado do GCompris).

export const COR = {
  um: '#ff8a00', zero: '#3d7bff', teal: '#0097a7', tealEsc: '#007d8b',
  not: '#e2467f', and: '#2f80ed', or: '#1fa463', xor: '#8b4fd8', nand: '#d9822b', nor: '#5a6b7d', xnor: '#c2185b',
  mem: '#263445', texto: '#103765', suave: '#52749b',
};
export const NOME_PORTA = { not: 'NOT', and: 'AND', or: 'OR', xor: 'XOR', nand: 'NAND', nor: 'NOR', xnor: 'XNOR' };
export const APELIDO = { not: 'inverte', and: 'os dois', or: 'basta um', xor: 'diferentes', nand: 'não-E', nor: 'não-OU' };

// ---------------- ícones de interface (traço, no estilo do MIDE EDU) ----------------
const I = {
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/>',
  livro: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M19 19v2H6"/>',
  refazer: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v5h5"/>',
  alvo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  trofeu: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a4 4 0 0 1-4 4M7 5H4v2a4 4 0 0 0 4 4"/>',
  estrela: '<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  esq: '<path d="m15 5-7 7 7 7"/>', dir: '<path d="m9 5 7 7-7 7"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  pausa: '<path d="M8 5v14M16 5v14"/>',
  cadeado: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  relogio: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  porta: '<path d="M4 6h7a6 6 0 0 1 0 12H4z"/><path d="M17 12h4M1 9h3M1 15h3"/>',
  binario: '<rect x="3" y="5" width="7" height="14" rx="3.5"/><path d="M16 5v14M14 7l2-2"/>',
  memoria: '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 4v16M2 8h3M2 12h3M2 16h3M19 8h3M19 12h3M19 16h3"/>',
  lampada: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  ideia: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/><path d="M12 7v4"/>',
  pergunta: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17.5v.01"/>',
  casa: '<path d="m3 11 9-7 9 7M5 9.5V20h14V9.5"/>',
  baixar: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
  medalha: '<circle cx="12" cy="15" r="6"/><path d="m8 3 2.5 7M16 3l-2.5 7M12 12.5v5"/>',
  dedo: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V12m0-.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L4.6 15a1.5 1.5 0 0 1 2.5-1.7L8 14.5"/>',
};
export const icone = (nome, cls = '') => `<svg class="ui-icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[nome] || ''}</svg>`;

// ---------------- peças ilustradas (centradas em 0,0) ----------------
export function ledArte(aceso, escala = 1) {
  const cor = aceso ? '#ffd83d' : '#c9c1b4', borda = aceso ? '#d9a400' : '#8f877a';
  return `<g transform="scale(${escala})">
    ${aceso ? '<circle cx="0" cy="-10" r="40" class="brilho-led"/>' : ''}
    <path d="M-22,10 V-14 A22,22 0 0 1 22,-14 V10 Z" fill="${cor}" stroke="${borda}" stroke-width="3"/>
    <rect x="-27" y="9" width="54" height="9" rx="3" fill="${cor}" stroke="${borda}" stroke-width="3"/>
    <rect x="-12" y="18" width="5" height="18" rx="1" fill="#8a96a3"/><rect x="7" y="18" width="5" height="24" rx="1" fill="#8a96a3"/>
    <path d="M-13,-17 a12,12 0 0 1 9,-10" stroke="#fff" stroke-opacity=".75" stroke-width="5" fill="none" stroke-linecap="round"/>
  </g>`;
}

export function bitArte(v) {
  return v
    ? `<rect x="-35" y="-35" width="70" height="70" rx="16" fill="#fff1dd" stroke="${COR.um}" stroke-width="4"/>
       <text x="-4" y="16" text-anchor="middle" class="bit-num" fill="#7a3d00">1</text>
       <path d="M20,-27 l-9,13 h7 l-5,11 l12,-15 h-7 l5,-9 z" fill="${COR.um}"/>`
    : `<rect x="-35" y="-35" width="70" height="70" rx="16" fill="#e8efff" stroke="${COR.zero}" stroke-width="4"/>
       <text x="-4" y="16" text-anchor="middle" class="bit-num" fill="#183c8c">0</text>
       <circle cx="20" cy="-20" r="6" fill="none" stroke="${COR.zero}" stroke-width="3"/>`;
}

export function chaveArte(ligada) {
  return `<rect x="-45" y="-35" width="90" height="70" rx="16" fill="#fff" stroke="#bcd3e7" stroke-width="3"/>
    <text x="-30" y="-18" class="chave-mini" text-anchor="middle">0</text><text x="30" y="-18" class="chave-mini" text-anchor="middle">1</text>
    <rect x="-34" y="-9" width="68" height="34" rx="17" fill="${ligada ? COR.um : '#c5d3e0'}" class="chave-trilho"/>
    <circle cx="${ligada ? 17 : -17}" cy="8" r="13" fill="#fff" stroke="#00000022" stroke-width="2" class="chave-bola"/>`;
}

// Símbolo clássico de cada porta, centrado em 0,0, com cerca de 60 x 40.
export function simbolo(tipo, cor, preenchimento = '#fff') {
  const s = `fill="${preenchimento}" stroke="${cor}" stroke-width="3.5" stroke-linejoin="round"`;
  const bolinha = x => `<circle cx="${x}" cy="0" r="5" fill="${preenchimento}" stroke="${cor}" stroke-width="3"/>`;
  const and = `<path d="M-24,-19 H2 A19,19 0 0 1 2,19 H-24 Z" ${s}/>`;
  const or = `<path d="M-26,-19 Q2,-19 22,0 Q2,19 -26,19 Q-15,0 -26,-19 Z" ${s}/>`;
  switch (tipo) {
    case 'not': return `<path d="M-20,-17 L14,0 L-20,17 Z" ${s}/>` + bolinha(19);
    case 'and': return and;
    case 'nand': return `<g transform="translate(-4,0)">${and}${bolinha(26)}</g>`;
    case 'or': return or;
    case 'nor': return `<g transform="translate(-4,0)">${or}${bolinha(27)}</g>`;
    case 'xor': return `<g transform="translate(3,0)">${or}<path d="M-33,-19 Q-22,0 -33,19" fill="none" stroke="${cor}" stroke-width="3.5" stroke-linecap="round"/></g>`;
    case 'xnor': return `<g transform="translate(-1,0)">${or}<path d="M-33,-19 Q-22,0 -33,19" fill="none" stroke="${cor}" stroke-width="3.5" stroke-linecap="round"/>${bolinha(27)}</g>`;
    default: return `<rect x="-22" y="-18" width="44" height="36" rx="6" ${s}/>`;
  }
}

export function portaArte(tipo) {
  const cor = COR[tipo] || COR.nor;
  return `<rect x="-55" y="-45" width="110" height="90" rx="18" fill="#fff" stroke="${cor}" stroke-width="3.5"/>
    <rect x="-55" y="-45" width="110" height="90" rx="18" fill="${cor}" opacity=".08"/>
    <g transform="translate(0,-13)">${simbolo(tipo, cor)}</g>
    <text x="0" y="24" text-anchor="middle" class="porta-nome" fill="${cor}">${NOME_PORTA[tipo] || tipo}</text>
    <text x="0" y="38" text-anchor="middle" class="porta-apelido">${APELIDO[tipo] || ''}</text>`;
}

export function memoriaArte(q) {
  let pinos = '';
  for (let i = -2; i <= 2; i++) pinos += `<rect x="${i * 22 - 4}" y="-58" width="8" height="10" rx="2" fill="#9aa8b6"/><rect x="${i * 22 - 4}" y="48" width="8" height="10" rx="2" fill="#9aa8b6"/>`;
  return `${pinos}<rect x="-65" y="-50" width="130" height="100" rx="12" fill="${COR.mem}"/>
    <circle cx="-65" cy="0" r="9" fill="#18222e"/>
    <text x="0" y="-26" text-anchor="middle" class="mem-tit">MEMÓRIA</text>
    <rect x="-22" y="-14" width="44" height="40" rx="9" fill="${q ? '#fff1dd' : '#e8efff'}" stroke="${q ? COR.um : COR.zero}" stroke-width="3"/>
    <text x="0" y="17" text-anchor="middle" class="mem-bit">${q ? 1 : 0}</text>
    <path d="M-11,50 L0,38 L11,50" fill="none" stroke="#5fd3c2" stroke-width="3"/>`;
}

// ---------------- figuras dos conceitos ----------------
// Cada figura: { passos, ms, svg(t) }. A Oficina redesenha a cada "ms" com t = 0, 1, 2...
// Zonas ENTRADA / REGRA / SAÍDA: o mesmo modelo usado no tabuleiro.
export const ZONA = {
  entrada: { nome: 'ENTRADA', cor: '#2f80ed', fundo: '#e8f1ff' },
  regra: { nome: 'REGRA (lógica)', cor: '#8b4fd8', fundo: '#f3ebff' },
  saida: { nome: 'SAÍDA', cor: '#148a32', fundo: '#e1f9e9' },
};
export function faixaZona(x0, x1, y0, y1, tipo, rotulo = ZONA[tipo].nome) {
  const z = ZONA[tipo], m = (x0 + x1) / 2, lw = Math.min(x1 - x0 - 8, rotulo.length * 8.4 + 22);
  return `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="14" fill="${z.fundo}" stroke="${z.cor}" stroke-opacity=".35" stroke-dasharray="6 5"/>` +
    `<rect x="${m - lw / 2}" y="${y0 + 4}" width="${lw}" height="22" rx="11" fill="${z.cor}"/><text x="${m}" y="${y0 + 19.5}" text-anchor="middle" class="fzona">${rotulo}</text>`;
}
const fig = (w, h, corpo, zonas) => {
  if (!zonas) return `<svg viewBox="0 0 ${w} ${h}" class="figanim" role="img" aria-hidden="true">${corpo}</svg>`;
  const tipos = ['entrada', 'regra', 'saida'];
  const faixas = zonas.map((z, i) => (z ? faixaZona(z[0], z[1], 2, h + 30, z[2] || tipos[i], z[3]) : '')).join('');
  return `<svg viewBox="0 0 ${w} ${h + 34}" class="figanim" role="img" aria-hidden="true">${faixas}<g transform="translate(0,32)">${corpo}</g></svg>`;
};
const T = (x, y, txt, cls = 'ft', extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" class="${cls}" ${extra}>${txt}</text>`;
const em = (x, y, s, corpo) => `<g transform="translate(${x},${y}) scale(${s})">${corpo}</g>`;
// Fio com o valor: laranja com "corrente andando" quando vale 1, azul parado quando vale 0.
const atraso = () => `style="animation-delay:-${(performance.now() % 900) / 1000}s"`;
export function fioArte(d, v, largura = 6) {
  return `<path d="${d}" fill="none" stroke="${v ? COR.um : COR.zero}" stroke-width="${largura}" stroke-linecap="round"/>` +
    (v ? `<path d="${d}" fill="none" class="fluxo" stroke-width="${largura}" ${atraso()}/>` : '');
}
const etiquetaBit = (x, y, v) => `<g transform="translate(${x},${y})"><rect x="-13" y="-13" width="26" height="26" rx="7" fill="${v ? COR.um : COR.zero}"/>${T(0, 6, v, 'fbit')}</g>`;

function lampadaCasa(x, y, acesa, s = 1) {
  return em(x, y, s, `${acesa ? '<circle cx="0" cy="-6" r="42" class="brilho-led"/>' : ''}
    <path d="M0,-38 a24,24 0 0 1 14,43 c-3,3 -4,6 -4,10 h-20 c0,-4 -1,-7 -4,-10 a24,24 0 0 1 14,-43z" fill="${acesa ? '#ffd83d' : '#e6e2da'}" stroke="${acesa ? '#d9a400' : '#a59f94'}" stroke-width="3"/>
    <rect x="-11" y="16" width="22" height="7" rx="2" fill="#8a96a3"/><rect x="-9" y="24" width="18" height="6" rx="2" fill="#6f7c89"/>
    ${acesa ? '<path d="M-36,-30 l-8,-6 M36,-30 l8,-6 M0,-48 v-9 M-40,-4 h-9 M40,-4 h9" stroke="#f2b600" stroke-width="4" stroke-linecap="round"/>' : ''}`);
}
function interruptorParede(x, y, ligado, s = 1) {
  return em(x, y, s, `<rect x="-26" y="-38" width="52" height="76" rx="10" fill="#fff" stroke="#bcd3e7" stroke-width="3"/>
    <rect x="-12" y="-24" width="24" height="48" rx="6" fill="#eef4fa" stroke="#9fb6cc" stroke-width="2"/>
    <rect x="-10" y="${ligado ? -22 : 2}" width="20" height="20" rx="5" fill="${ligado ? COR.um : '#9fb6cc'}"/>`);
}

// Ciclo genérico de uma porta: chaves entrando, porta, luz e tabela com a linha atual acesa.
const REGRA = { id: a => a, not: a => 1 - a, and: (a, b) => a & b, or: (a, b) => a | b, xor: (a, b) => a ^ b, nand: (a, b) => 1 - (a & b), nor: (a, b) => 1 - (a | b) };
function cicloPorta(tipo) {
  const n = tipo === 'not' || tipo === 'id' ? 1 : 2, linhas = 2 ** n;
  return {
    passos: linhas, ms: 1700,
    svg(t) {
      const bits = n === 1 ? [t] : [t >> 1, t & 1], s = REGRA[tipo](...bits);
      let c = '';
      const ys = n === 1 ? [120] : [75, 165];
      ys.forEach((y, i) => {
        c += em(70, y, 0.75, chaveArte(bits[i])) + T(70, y + 42, (n === 1 ? 'chave' : 'chave ' + 'AB'[i]) + ' = ' + bits[i], 'fsub');
        c += fioArte(tipo === 'id' ? `M105,${y} H300` : `M105,${y} C150,${y} 150,${n === 1 ? 120 : 120 + (i ? 14 : -14)} 190,${n === 1 ? 120 : 120 + (i ? 14 : -14)}`, bits[i]);
      });
      if (tipo !== 'id') {
        c += fioArte('M262,120 H330', s);
        c += em(226, 120, 1, simbolo(tipo, COR[tipo] || COR.nor)) + T(226, 168, NOME_PORTA[tipo], 'fnome', `fill="${COR[tipo]}"`);
        c += etiquetaBit(296, 98, s);
      }
      c += em(370, 118, 1, ledArte(s)) + T(370, 178, s ? 'acesa (1)' : 'apagada (0)', 'fsub');
      // tabela-verdade
      const x0 = 450, lh = 30, y0 = 120 - (linhas * lh) / 2;
      c += `<rect x="${x0}" y="${y0 - 34}" width="${n === 1 ? 140 : 170}" height="${linhas * lh + 44}" rx="12" fill="#f0f7fc" stroke="#bcd3e7"/>`;
      const cab = n === 1 ? ['A', 'luz'] : ['A', 'B', 'luz'];
      cab.forEach((h, k) => { c += T(x0 + 35 + k * 50, y0 - 12, h, 'ftab-cab'); });
      for (let r = 0; r < linhas; r++) {
        const b = n === 1 ? [r] : [r >> 1, r & 1], o = REGRA[tipo](...b), y = y0 + r * lh;
        if (r === t) c += `<rect x="${x0 + 6}" y="${y}" width="${n === 1 ? 128 : 158}" height="${lh - 4}" rx="7" fill="#ffe680"/>`;
        [...b, o].forEach((v, k) => { c += T(x0 + 35 + k * 50, y + 19, v, 'ftab' + (k === b.length ? ' fsai' : '')); });
      }
      return fig(640, 240, c, [[8, 140], tipo === 'id' ? null : [150, 316], [322, 428]]);
    },
  };
}

const caixaRegra2 = (x, tipo, txt) => em(x, 105, 1, `<rect x="-46" y="-40" width="92" height="80" rx="14" fill="#fff" stroke="${COR[tipo]}" stroke-width="3"/>`) + em(x, 92, 0.75, simbolo(tipo, COR[tipo])) + T(x, 132, txt, 'fnome', `fill="${COR[tipo]}"`);
function cofre(t) {
  const a = t >> 1, b = t & 1, abre = a & b;
  const chaveIcone = (x, y, girada, rot) => em(x, y, 1, `<g transform="rotate(${girada ? 90 : 0})" class="giro"><circle cx="-16" cy="0" r="11" fill="none" stroke="#c78f00" stroke-width="6"/><path d="M-5,0 H24 M14,0 v9 M21,0 v7" stroke="#c78f00" stroke-width="6" stroke-linecap="round"/></g>`) + T(x, y + 40, rot + (girada ? ' girou' : ' parada'), 'fsub');
  let c = chaveIcone(70, 80, a, 'chave A') + chaveIcone(70, 180, b, 'chave B') + caixaRegra2(205, 'and', 'A E B') + fioArte('M120,80 C150,80 140,95 160,95', a, 5) + fioArte('M120,180 C150,180 140,118 160,118', b, 5) + fioArte('M252,105 H285', abre, 5);
  c += `<g transform="translate(110,0)"><rect x="200" y="40" width="200" height="170" rx="16" fill="#5d6b79"/><rect x="214" y="54" width="172" height="142" rx="10" fill="#2f3b47"/>`;
  c += abre ? `<g><rect x="226" y="66" width="148" height="118" rx="6" fill="#1d2630"/>${T(300, 140, '★', 'festrela')}</g><path d="M214,54 L170,36 L170,214 L214,196 Z" fill="#7d8a97" stroke="#4b5763" stroke-width="3"/>`
    : `<circle cx="300" cy="125" r="34" fill="#7d8a97" stroke="#c9d3dc" stroke-width="5"/><path d="M300,98 v10 M300,142 v10 M273,125 h10 M317,125 h10" stroke="#c9d3dc" stroke-width="4"/>`;
  c += T(300, 232, abre ? 'cofre ABERTO = 1' : 'cofre fechado = 0', 'fnome', `fill="${abre ? '#148a32' : '#52749b'}"`) + '</g>';
  return fig(570, 250, c, [[8, 140], [150, 262], [272, 562]]);
}
function campainha(t) {
  const a = t >> 1, b = t & 1, toca = a | b;
  const botao = (x, y, ap, nome) => `<rect x="${x - 30}" y="${y - 30}" width="60" height="60" rx="12" fill="#fff" stroke="#bcd3e7" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${ap ? 13 : 16}" fill="${ap ? COR.um : '#c5d3e0'}" stroke="#00000022" stroke-width="2"/>` + T(x, y + 50, nome + (ap ? ': apertou' : ''), 'fsub');
  let c = botao(70, 70, a, 'frente') + botao(70, 180, b, 'fundos') + caixaRegra2(205, 'or', 'A OU B') + fioArte('M100,70 C140,70 140,95 160,95', a, 5) + fioArte('M100,180 C140,180 140,118 160,118', b, 5) + fioArte('M252,105 H315', toca, 5);
  c += `<g transform="translate(110,0)"><path d="M210,215 V105 L300,45 L390,105 V215 Z" fill="#fff" stroke="#bcd3e7" stroke-width="4"/>`;
  c += em(300, 140, 1, `<g class="${toca ? 'balanca' : ''}"><path d="M-30,20 Q-30,-30 0,-32 Q30,-30 30,20 L38,28 H-38 Z" fill="${toca ? '#ffd83d' : '#d8dee5'}" stroke="${toca ? '#d9a400' : '#9aa8b6'}" stroke-width="3"/><circle cx="0" cy="34" r="7" fill="#9aa8b6"/></g>
    ${toca ? '<path d="M44,-16 q12,16 0,32 M56,-26 q20,26 0,52 M-44,-16 q-12,16 0,32 M-56,-26 q-20,26 0,52" stroke="#f2b600" stroke-width="4" fill="none" stroke-linecap="round"/>' : ''}`);
  c += T(300, 238, toca ? 'campainha TOCA = 1' : 'silêncio = 0', 'fnome', `fill="${toca ? '#148a32' : '#52749b'}"`) + '</g>';
  return fig(570, 250, c, [[8, 140], [150, 262], [272, 562]]);
}
const pilula = (x, y, tipo, txt = ZONA[tipo].nome) => { const w = txt.length * 8.4 + 22; return `<rect x="${x - w / 2}" y="${y - 11}" width="${w}" height="22" rx="11" fill="${ZONA[tipo].cor}"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" class="fzona">${txt}</text>`; };
function escada(t) {
  const a = t >> 1, b = t & 1, acesa = a ^ b;
  let c = '<path d="M60,220 H130 V180 H190 V140 H250 V100 H310 V60 H400" fill="none" stroke="#9fb6cc" stroke-width="6" stroke-linejoin="round"/>';
  c += interruptorParede(60, 160, a, 0.8) + T(60, 210, 'embaixo = ' + a, 'fsub');
  c += interruptorParede(400, 110, b, 0.8) + T(400, 160, 'em cima = ' + b, 'fsub');
  c += lampadaCasa(240, 52, acesa, 0.85);
  c += T(240, 245, acesa ? 'diferentes: luz ACESA' : 'iguais: luz apagada', 'fnome', `fill="${acesa ? '#148a32' : '#52749b'}"`);
  c += pilula(60, 108, 'entrada') + pilula(400, 58, 'entrada') + pilula(330, 22, 'saida') + `<g transform="translate(115,6)">${pilula(0, 16, 'regra', 'REGRA: XOR')}</g>`;
  return fig(460, 255, c);
}
function alarme(t) {
  const armado = t >> 1, fechada = t & 1, toca = armado & (1 - fechada);
  let c = `<rect x="30" y="40" width="120" height="170" rx="6" fill="#e8eef4" stroke="#9fb6cc" stroke-width="4"/>`;
  c += fechada ? '<rect x="40" y="50" width="100" height="160" rx="4" fill="#b07a46"/><circle cx="125" cy="130" r="6" fill="#f2c94c"/>'
    : '<path d="M40,50 L95,62 L95,222 L40,210 Z" fill="#b07a46"/><circle cx="85" cy="140" r="5" fill="#f2c94c"/>';
  c += T(90, 235, fechada ? 'porta fechada = 1' : 'porta aberta = 0', 'fsub');
  c += em(230, 110, 1, `<path d="M0,-42 L34,-28 V2 C34,26 18,40 0,48 C-18,40 -34,26 -34,2 V-28 Z" fill="${armado ? '#2f80ed' : '#d8dee5'}" stroke="${armado ? '#1b5fbf' : '#9aa8b6'}" stroke-width="3"/>
    <path d="M-12,2 l9,10 l17,-20" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${armado ? 1 : 0.4}"/>`) + T(230, 180, armado ? 'armado = 1' : 'desarmado = 0', 'fsub');
  c += caixaRegra2(355, 'and', 'armado E') + T(355, 160, 'NÃO fechada', 'fnome', `fill="${COR.and}"`) + fioArte('M275,110 H305', armado, 5) + fioArte('M405,105 H440', toca, 5);
  c += `<g transform="translate(120,0)">` + em(370, 110, 1, `<g class="${toca ? 'pisca-sirene' : ''}"><path d="M-30,30 V-6 A30,30 0 0 1 30,-6 V30 Z" fill="${toca ? '#ff4d4d' : '#e6c9c9'}" stroke="${toca ? '#b81f1f' : '#b9a0a0'}" stroke-width="3"/><rect x="-38" y="30" width="76" height="12" rx="4" fill="#5d6b79"/></g>
    ${toca ? '<path d="M-48,-22 l-12,-10 M48,-22 l12,-10 M0,-48 v-14" stroke="#ff4d4d" stroke-width="5" stroke-linecap="round"/>' : ''}`) + T(370, 180, toca ? 'SIRENE TOCA' : 'sirene quieta', 'fnome', `fill="${toca ? '#d93025' : '#52749b'}"`) + '</g>';
  return fig(580, 250, c, [[8, 285], [295, 418], [428, 572]]);
}

function caixaRegra(t) {
  const ins = [[1, 0], [1, 1], [0, 0]][t];
  let c = '';
  ins.forEach((v, i) => { const y = 85 + i * 70; c += em(60, y, 0.7, bitArte(v)) + fioArte(`M88,${y} H170`, v); });
  c += `<rect x="170" y="50" width="140" height="140" rx="20" fill="${COR.teal}"/><rect x="185" y="65" width="110" height="110" rx="12" fill="#fff" opacity=".15"/>`;
  c += `<g class="engrenagem" style="transform-origin:240px 105px"><circle cx="240" cy="105" r="20" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="9 6"/></g>`;
  c += T(240, 165, 'REGRA', 'fbranco');
  c += fioArte('M310,120 H380', t !== 2 ? 1 : 0) + em(410, 118, 0.9, ledArte(t !== 2));
  c += T(100, 228, 'bits entram', 'fsub') + T(240, 228, 'a porta calcula', 'fsub') + T(410, 228, 'sai 1 bit', 'fsub');
  return fig(470, 240, c, [[8, 160], [162, 318], [350, 462]]);
}

function fpgaChip(t) {
  let c = '<rect x="90" y="20" width="280" height="200" rx="18" fill="#1d2b3a"/>';
  for (let i = 0; i < 9; i++) c += `<rect x="${108 + i * 29}" y="6" width="10" height="16" rx="2" fill="#a9b6c3"/><rect x="${108 + i * 29}" y="218" width="10" height="16" rx="2" fill="#a9b6c3"/>`;
  let semente = (t + 1) * 9301;
  const rnd = () => (semente = (semente * 49297 + 233280) % 233280) / 233280;
  for (let r = 0; r < 6; r++) for (let k = 0; k < 9; k++) {
    const on = rnd() > 0.55;
    c += `<rect x="${110 + k * 28}" y="${38 + r * 28}" width="20" height="20" rx="4" fill="${on ? COR.um : '#34475b'}"/>`;
  }
  c += T(230, 252, 'cada quadradinho guarda bits e segue uma regra', 'fsub');
  return fig(460, 262, c);
}

// Circuito de verdade: pilha, interruptor e lâmpada. Fechado = energia passando = 1; aberto = sem energia = 0.
function energia(t) {
  const on = t === 1, laco = 'M110,70 H370 V170 H110 Z';
  let c = `<path d="${laco}" fill="none" stroke="${on ? COR.um : '#9fb6cc'}" stroke-width="8" stroke-linejoin="round"/>`;
  if (on) c += `<path d="${laco}" fill="none" class="fluxo" stroke-width="7" ${atraso()}/>`;
  // pilha
  c += `<g transform="translate(110,120)"><rect x="-22" y="-38" width="44" height="76" rx="8" fill="#3c4a59"/><rect x="-22" y="-38" width="44" height="26" rx="8" fill="${COR.um}"/><rect x="-8" y="-46" width="16" height="9" rx="2" fill="#8a96a3"/>
    <text x="0" y="-18" text-anchor="middle" class="fbit">+</text><text x="0" y="28" text-anchor="middle" class="fbit">−</text></g>`;
  // interruptor (faca) no fio de cima
  c += `<rect x="200" y="60" width="80" height="20" fill="#f7fbff"/><circle cx="205" cy="70" r="7" fill="#5d6b79"/><circle cx="275" cy="70" r="7" fill="#5d6b79"/>
    <path d="M205,70 L${on ? '275,70' : '262,28'}" stroke="#5d6b79" stroke-width="7" stroke-linecap="round"/>`;
  c += T(240, on ? 46 : 22, on ? 'caminho fechado' : 'caminho aberto', 'fsub');
  c += lampadaCasa(370, 112, on, 0.8);
  c += `<rect x="150" y="196" width="180" height="40" rx="12" fill="${on ? COR.um : COR.zero}"/>` + T(240, 223, on ? '1 = passa energia' : '0 = sem energia', 'fbranco');
  return fig(460, 245, c);
}

function fioBit(t) {
  const v = t === 0 ? 1 : 0;
  let c = em(80, 100, 1, bitArte(v)) + fioArte('M118,100 C200,100 220,100 330,100', v, 8) + etiquetaBit(225, 72, v);
  c += em(380, 96, 1.1, ledArte(v)) + T(380, 170, v ? 'acesa' : 'apagada', 'fsub');
  c += T(225, 160, v ? 'energia passando: bit 1' : 'sem energia: bit 0', 'fnome', `fill="${v ? COR.um : COR.zero}"`);
  return fig(460, 200, c, [[8, 150], null, [320, 452]]);
}

function comoLigar(t) {
  let c = em(90, 100, 1, bitArte(1)) + `<line x1="125" y1="100" x2="143" y2="100" stroke="#8ea2c0" stroke-width="4"/>`;
  c += em(370, 98, 1.1, ledArte(t === 2)) + `<line x1="310" y1="100" x2="328" y2="100" stroke="#8ea2c0" stroke-width="4"/>`;
  c += `<circle cx="146" cy="100" r="12" class="${t === 0 ? 'term-pisca' : ''}" fill="${t > 0 ? COR.teal : '#556580'}" stroke="#fff" stroke-width="3"/>`;
  c += `<circle cx="306" cy="100" r="12" class="${t === 1 ? 'term-pisca' : ''}" fill="${t > 1 ? COR.teal : '#556580'}" stroke="#fff" stroke-width="3"/>`;
  if (t === 1) c += '<path d="M146,100 H260" stroke="#9fb6cc" stroke-width="6" stroke-dasharray="4 8" stroke-linecap="round"/>';
  if (t === 2) c += fioArte('M146,100 H306', 1, 8);
  const mao = t === 0 ? [150, 110] : [310, 110];
  c += `<g transform="translate(${mao[0]},${mao[1]})"><svg x="0" y="0" width="44" height="44" viewBox="0 0 24 24" class="mao">${I.dedo}</svg></g>`;
  c += T(230, 185, ['1º clique: no pino que ENVIA (à direita da peça)', '2º clique: no pino que RECEBE (à esquerda da outra)', 'pronto: o fio leva o bit!'][t], 'fnome', `fill="${COR.texto}"`);
  return fig(460, 200, c);
}

function cascata(t) {
  const a = (t >> 2) & 1, b = (t >> 1) & 1, cc = t & 1, ab = a & b, s = ab & cc;
  let c = '';
  [a, b, cc].forEach((v, i) => { const y = 50 + i * 70; c += em(55, y, 0.62, chaveArte(v)) + T(55, y + 34, 'ABC'[i] + '=' + v, 'fsub'); });
  c += fioArte('M85,50 C130,50 130,78 165,78', a) + fioArte('M85,120 C130,120 130,102 165,102', b) + fioArte('M85,190 C230,190 250,152 285,152', cc);
  c += em(198, 90, 0.85, simbolo('and', COR.and)) + fioArte('M220,90 C250,90 255,128 285,128', ab) + etiquetaBit(250, 68, ab);
  c += em(318, 140, 0.85, simbolo('and', COR.and)) + fioArte('M340,140 H380', s);
  c += em(415, 136, 0.95, ledArte(s));
  c += T(250, 232, 'o bit que sai de uma porta chega na outra', 'fnome', `fill="${COR.texto}"`);
  return fig(470, 245, c, [[4, 108], [112, 378], [382, 466]]);
}

function onda(xs, valores, y, alto, cor, ate) {
  let d = '';
  valores.slice(0, ate).forEach((v, k) => { const x = xs + k * 34, yy = v ? y : y + alto; d += (k ? `L${x},${yy} ` : `M${x},${yy} `) + `L${x + 34},${yy} `; });
  return `<path d="${d}" fill="none" stroke="${cor}" stroke-width="3.5" stroke-linejoin="round"/>`;
}
function clockTambor(t) {
  const bate = t % 2 === 0;
  let c = em(90, 110, 1, `<ellipse cx="0" cy="-20" rx="50" ry="16" fill="#f4e3c3" stroke="#a5682a" stroke-width="3"/><path d="M-50,-20 V30 A50,16 0 0 0 50,30 V-20" fill="#e2464c" stroke="#a5682a" stroke-width="3"/><path d="M-50,0 L-25,30 L0,0 L25,30 L50,0" fill="none" stroke="#ffd83d" stroke-width="3"/>
    <g class="baqueta" transform="rotate(${bate ? 0 : -28} 40 -70)"><path d="M40,-70 L4,-26" stroke="#a5682a" stroke-width="6" stroke-linecap="round"/><circle cx="4" cy="-26" r="7" fill="#f4e3c3"/></g>
    ${bate ? '<path d="M-60,-48 l-10,-10 M60,-48 l10,-10 M0,-50 v-14" stroke="#f2b600" stroke-width="4" stroke-linecap="round"/>' : ''}`) + T(90, 178, bate ? 'TUM!' : '...', 'fnome', `fill="${bate ? '#d93025' : '#52749b'}"`);
  const clk = []; for (let k = 0; k < 10; k++) clk.push(k % 2 === 0 ? 1 : 0);
  c += T(200, 76, 'clock', 'fsub', 'text-anchor="start"') + `<line x1="250" y1="104" x2="590" y2="104" stroke="#dcecf7" stroke-width="2"/>` + `<g opacity=".25">${onda(250, clk, 60, 44, COR.teal, 10)}</g>` + onda(250, clk, 60, 44, COR.teal, t + 1);
  c += `<circle cx="${250 + t * 34 + 17}" cy="${clk[t] ? 60 : 104}" r="7" fill="${COR.um}"/>`;
  c += T(420, 150, 'cada subida = 1 batida = 1 pulso', 'fnome', `fill="${COR.texto}"`);
  return fig(620, 200, c);
}

const SEQ_MEM = [[0, 0, 0], [1, 0, 0], [1, 1, 1], [0, 0, 1], [0, 1, 0], [0, 0, 0]];
function memoria(t) {
  const [ent, pul, q] = SEQ_MEM[t];
  let c = em(60, 100, 0.8, chaveArte(ent)) + T(60, 145, 'chave = ' + ent, 'fsub') + fioArte('M96,100 H175', ent);
  c += em(255, 100, 0.9, memoriaArte(q)) + fioArte('M314,100 H370', q) + em(405, 96, 1, ledArte(q));
  c += em(255, 196, 1, `<rect x="-62" y="-16" width="124" height="32" rx="16" fill="${pul ? '#5fd3c2' : '#e4eef5'}"/>`) + T(255, 202, pul ? 'PULSO! copia' : 'esperando pulso', 'fsub', pul ? 'font-weight="800" fill="#0b4f45"' : '');
  if (pul) c += `<path d="M255,180 V158" stroke="#5fd3c2" stroke-width="5" stroke-linecap="round"/>`;
  c += T(230, 238, t === 1 ? 'a chave mudou, mas a memória ainda não copiou' : pul ? 'no pulso, a memória copia o bit que chega' : t === 3 ? 'a chave voltou a 0, a memória continua com 1' : 'a memória guarda o valor', 'fnome', `fill="${COR.texto}"`);
  return fig(470, 250, c, [[4, 118], [170, 340], [360, 466]]);
}

function pisca(t) {
  const q = t % 2;
  let c = em(190, 100, 0.85, memoriaArte(q)) + fioArte('M245,100 H340', q) + em(380, 96, 1, ledArte(q));
  c += fioArte('M290,100 V185 H230', q) + em(195, 185, 0.8, simbolo('not', COR.not)) + fioArte('M165,185 H90 V100 H135', 1 - q);
  c += etiquetaBit(110, 150, 1 - q);
  c += `<line x1="470" y1="40" x2="470" y2="200" stroke="#dcecf7" stroke-width="2"/>`;
  const vals = []; for (let k = 0; k <= t; k++) vals.push(k % 2);
  const todos = [0, 1, 0, 1, 0, 1, 0, 1];
  c += T(530, 40, 'luz no tempo', 'fsub') + `<g opacity=".2">${onda(480, todos, 70, 40, COR.um, 8).replace(/34/g, '19')}</g>`;
  c += vals.map((v, k) => `<rect x="${480 + k * 19}" y="${v ? 70 : 104}" width="19" height="${v ? 40 : 6}" fill="${v ? COR.um : COR.zero}" opacity=".85"/>`).join('');
  c += T(530, 160, 'pulso ' + t, 'fnome', `fill="${COR.texto}"`);
  return fig(640, 230, c, [null, [70, 300], [330, 440]]);
}

function contador(t) {
  const n = t % 4, l1 = n >> 1, l0 = n & 1;
  let c = em(150, 90, 1.1, ledArte(l1)) + T(150, 30, 'vale 2', 'fsub') + T(150, 160, l1, 'fgrande');
  c += em(270, 90, 1.1, ledArte(l0)) + T(270, 30, 'vale 1', 'fsub') + T(270, 160, l0, 'fgrande');
  c += `<rect x="350" y="60" width="90" height="80" rx="14" fill="${COR.teal}"/>` + T(395, 118, n, 'fbranco-g');
  c += T(240, 205, `${l1}${l0} em binário = ${n}`, 'fnome', `fill="${COR.texto}"`);
  return fig(470, 220, c);
}

function contar4(t) {
  const ps = [8, 4, 2, 1];
  let c = '';
  ps.forEach((p, i) => { const on = (t >> (3 - i)) & 1, x = 70 + i * 90; c += T(x, 30, p, 'fsub') + em(x, 90, 1, ledArte(on)) + T(x, 160, on, 'fgrande'); });
  c += `<rect x="420" y="55" width="100" height="80" rx="14" fill="${COR.teal}"/>` + T(470, 113, t, 'fbranco-g');
  return fig(540, 190, c);
}

function missao() {
  return fig(300, 170, em(150, 85, 1, `<circle r="70" fill="#e4f3ff"/><circle r="52" fill="#fff" stroke="${COR.teal}" stroke-width="10"/><circle r="30" fill="${COR.teal}"/><circle r="12" fill="#fff"/>
    <path d="M58,-58 L6,-6" stroke="${COR.um}" stroke-width="7" stroke-linecap="round"/><path d="M58,-58 l4,-20 l12,8 z M58,-58 l20,-4 l-8,12 z" fill="${COR.um}"/>`));
}


// ---------------- Arduino x FPGA: do código até a placa funcionar ----------------
// Mesmo cenário nas duas: computador -> cabo -> placa -> botão (sensor) e LED.
const txt = (x, y, s, tam, cor, peso = 700, anc = 'middle', fam = 'var(--ui)') =>
  `<text x="${x}" y="${y}" text-anchor="${anc}" style="font:${peso} ${tam}px ${fam};fill:${cor}">${s}</text>`;
const halo = (x, y, w, h, r = 10) => `<rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" rx="${r + 4}" fill="none" stroke="#ffd83d" stroke-width="5" class="halo"/>`;
function barraPassos(nomes, atual, W) {
  const n = nomes.length, gap = 5, w = (W - 12 - gap * (n - 1)) / n;
  return nomes.map((s, i) => {
    const x = 6 + i * (w + gap), on = i === atual, feito = i < atual;
    return `<rect x="${x}" y="4" width="${w}" height="24" rx="12" fill="${on ? COR.teal : feito ? '#bfe6ea' : '#e6eef6'}"/>` +
      txt(x + w / 2, 21, `${i + 1} ${s}`, 12, on ? '#fff' : feito ? COR.tealEsc : COR.suave, 800);
  }).join('');
}
function legenda(linhas, W, y) {
  const h = 14 + linhas.length * 19;
  return `<rect x="6" y="${y}" width="${W - 12}" height="${h}" rx="12" fill="${COR.texto}"/>` +
    linhas.map((l, i) => txt(W / 2, y + 23 + i * 19, l, 14.5, '#fff', 700)).join('');
}
function computador(tela, destaque) {
  return (destaque ? halo(10, 52, 140, 96) : '') +
    `<rect x="10" y="52" width="140" height="96" rx="10" fill="#263445"/><rect x="18" y="60" width="124" height="76" rx="5" fill="#0f1b28"/>` +
    `<rect x="66" y="148" width="28" height="13" fill="#5d6b79"/><rect x="44" y="160" width="72" height="7" rx="3" fill="#5d6b79"/>` +
    txt(80, 186, 'computador', 13, COR.suave) + tela;
}
const telaCodigo = linhas => linhas.map((l, i) => txt(24, 78 + i * 15, l.replace(/ /g, '\u00a0'), 11.5, '#9fe3ff', 600, 'start', 'var(--mono)')).join('');
const telaBits = rotulo => ['10110010', '01101110', '11000101'].map((l, i) => txt(80, 82 + i * 17, l, 14, i % 2 ? '#7fb0ff' : '#ffb04d', 800, 'middle', 'var(--mono)')).join('') + txt(80, 131, rotulo, 11, '#cfe2f3', 700);
function botaoPlaca(x, y, apertado, nome, s = 1) {
  return em(x, y, s, `<rect x="-18" y="-18" width="36" height="36" rx="7" fill="#3c4a59"/><circle r="${apertado ? 10 : 12}" fill="${apertado ? '#c22d63' : '#ff6f9f'}" stroke="#fff" stroke-width="${apertado ? 4 : 2}"/>`) +
    (nome ? txt(x, y + 30 * s + 4, nome, 12, '#fff', 700) : '');
}
// placa do Arduino Uno (desenho simplificado)
const PASSOS_ARD = ['Escrever', 'Compilar', 'Enviar', 'CH340', 'Gravar', 'Rodar'];
const RECEITA = ['ler o botão', 'é 1?', 'acender LED', 'voltar ao 1'];
const LEG_ARD = [
  ['Você escreve o programa no computador,', 'em C++: "se o botão for 1, acende o LED".'],
  ['O computador traduz o texto para 0 e 1 (compilar).', 'Agora o programa é uma fila de bits: o arquivo .hex.'],
  ['Os bits viajam pelo cabo USB', 'como energia: passa (1), não passa (0).'],
  ['O CH340 é um tradutor de "tomada": muda USB para serial.', 'Ele não muda os bits: eles saem iguais.'],
  ['O ATmega guarda o programa na memória,', 'uma instrução em cada prateleira. Agora é a receita.'],
  ['A setinha lê UMA instrução de cada vez.', 'Instrução 1: ler o sensor. O botão está pressionado: chega 1.'],
  ['Instrução 2: comparar. "O bit é 1?"', 'Sim! Então o processador decide acender.'],
  ['Instrução 3: fazer. O ATmega manda 1 para o LED.', 'Energia no fio, o LED acende.'],
  ['Instrução 4: voltar ao começo (o loop).', 'Ele repete a receita para sempre, muito rápido.'],
];
function arduinoEnvio(t) {
  const W = 540, passo = Math.min(t, 5), rodando = t >= 5, ptr = t - 5;
  let c = barraPassos(PASSOS_ARD, passo, W);
  const tela = t === 0 ? telaCodigo(['void loop() {', ' if (botao == 1)', '   acende(LED);', '}']) : telaBits(t === 1 ? 'arquivo .hex' : t <= 3 ? 'enviando...' : 'enviado ✓');
  c += computador(tela, t <= 1);
  // placa
  c += `<rect x="196" y="44" width="336" height="206" rx="14" fill="#0b7f8f"/>`;
  for (let i = 0; i < 9; i++) c += `<rect x="${330 + i * 10}" y="48" width="6" height="8" fill="#1d2b3a"/>`;
  c += txt(257, 236, 'Arduino Uno', 13, '#d8f5f8', 800);
  c += `<rect x="188" y="86" width="28" height="28" rx="3" fill="#b8c4cf"/>`;
  // cabo
  const caboV = t === 2 || t === 3 ? 1 : 0;
  c += (t === 2 ? halo(150, 92, 46, 16, 6) : '') + fioArte('M150,100 H188', caboV, 8);
  if (t === 2) c += etiquetaBit(169, 75, 1);
  // CH340
  c += (t === 3 ? halo(230, 80, 60, 40, 6) : '') + `<rect x="230" y="80" width="60" height="40" rx="6" fill="#263445"/>` + txt(260, 105, 'CH340', 12.5, '#fff', 800) + txt(260, 138, 'tradutor USB', 12, '#fff', 700);
  c += fioArte('M216,100 H230', t === 3 ? 1 : 0, 5) + fioArte('M290,100 H318', t === 3 ? 1 : 0, 5);
  // ATmega com a memória (prateleiras)
  c += (t === 4 ? halo(318, 58, 128, 170) : '') + `<rect x="318" y="58" width="128" height="170" rx="10" fill="#1d2b3a"/>` + txt(382, 78, 'ATmega328P', 12.5, '#fff', 800);
  RECEITA.forEach((r, k) => {
    const y = 90 + k * 33, cheio = t >= 4, atual = rodando && ptr === k;
    c += `<rect x="338" y="${y}" width="100" height="27" rx="5" fill="${atual ? '#ffd83d' : cheio ? '#fff' : '#34475b'}"/>`;
    if (cheio) c += txt(388, y + 18, `${k + 1}. ${r}`, 12, COR.texto, 800);
  });
  if (rodando) { const y = 103 + ptr * 33; c += `<path d="M323,${y - 8} L335,${y} L323,${y + 8} Z" fill="#ffd83d"/>`; }
  if (t === 8) c += `<path d="M444,${103 + 3 * 33} q14,-50 0,-99" fill="none" stroke="#ffd83d" stroke-width="3" stroke-dasharray="5 4"/>` + `<path d="M438,98 l8,6 l3,-9 z" fill="#ffd83d"/>`;
  // sensor e LED
  const apertado = t >= 5, ledOn = t >= 7;
  c += fioArte('M446,100 H472', apertado ? 1 : 0, 5) + botaoPlaca(490, 100, apertado, 'botão') + txt(490, 146, '(sensor)', 11, '#d8f5f8', 700);
  c += fioArte('M446,190 H470', ledOn ? 1 : 0, 5) + em(490, 192, 0.6, ledArte(ledOn)) + txt(490, 228, 'LED', 12, '#fff', 800);
  if (t === 6) c += `<circle cx="459" cy="66" r="15" fill="#fff"/>` + txt(459, 72, '1?', 14, COR.texto, 900);
  c += legenda(LEG_ARD[t], W, 256);
  return fig(W, 312, c);
}

// FPGA: o código vira um circuito montado dentro do chip
const PASSOS_FPGA = ['Desenhar', 'Sintetizar', 'Encaixar', 'Enviar', 'Montar', 'Funcionar'];
const LEG_FPGA = [
  ['Você desenha o circuito (como na Oficina) ou escreve', 'em Verilog: "LED = A E B".'],
  ['O computador transforma o desenho em portas lógicas', '(sintetizar). Aqui: uma porta E (AND).'],
  ['O computador escolhe QUAIS pecinhas da FPGA vão ser usadas', 'e POR ONDE os fios vão passar.'],
  ['Vai pelo cabo a "planta" do circuito: o bitstream.', 'Cada bit diz: "liga este fio" (1) ou "deixa solto" (0).'],
  ['Dentro da FPGA as chavinhas vão se fechando', 'e os fios aparecem um a um...'],
  ['...até o circuito ficar MONTADO dentro do chip.', 'Agora a placa É o circuito que você desenhou.'],
  ['Ninguém lê instrução nenhuma. Aperte A e B:', 'a energia corre pelo caminho montado e o LED acende na hora.'],
  ['Soltou o B? A porta E recebe 0', 'e o LED apaga no mesmo instante.'],
];
function fpgaEnvio(t) {
  const W = 540, passo = Math.min(t, 5);
  let c = barraPassos(PASSOS_FPGA, passo, W);
  let tela;
  if (t === 0) tela = telaCodigo(['// Verilog', 'assign LED =', '     A & B;']) + txt(80, 128, 'ou o desenho da Oficina', 10.5, '#cfe2f3', 700);
  else if (t === 1) tela = txt(34, 84, 'A', 13, '#fff', 800) + txt(34, 116, 'B', 13, '#fff', 800) + `<path d="M42,80 H62 M42,112 H62" stroke="#9fe3ff" stroke-width="3"/>` + em(80, 96, 0.55, simbolo('and', COR.and)) + `<path d="M97,96 H116" stroke="#9fe3ff" stroke-width="3"/>` + txt(128, 101, 'LED', 11, '#fff', 800);
  else if (t === 2) {
    tela = '';
    for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) tela += `<rect x="${30 + k * 21}" y="${68 + r * 21}" width="15" height="15" rx="3" fill="${r === 1 && k === 2 ? COR.xor : '#34475b'}"/>`;
    tela += `<path d="M126,75 H75 V96 M126,96 H82 M66,96 H40 V117 H126" fill="none" stroke="#ffb04d" stroke-width="2.5"/>`;
  } else tela = txt(80, 86, 'bitstream', 12, '#cfe2f3', 700) + ['1101 0011', '0110 1100'].map((l, i) => txt(80, 106 + i * 17, l, 13.5, i ? '#7fb0ff' : '#ffb04d', 800, 'middle', 'var(--mono)')).join('');
  c += computador(tela, t <= 2);
  // placa (Tang Primer 20K, simplificada)
  c += `<rect x="196" y="44" width="336" height="206" rx="14" fill="#4b3a8c"/>` + txt(257, 236, 'placa FPGA', 13, '#ece6ff', 800);
  c += `<rect x="188" y="86" width="28" height="28" rx="3" fill="#b8c4cf"/>`;
  c += (t === 3 ? halo(150, 92, 46, 16, 6) : '') + fioArte('M150,100 H188', t === 3 ? 1 : 0, 8);
  if (t === 3) c += etiquetaBit(169, 75, 1);
  c += `<rect x="232" y="82" width="52" height="36" rx="6" fill="#263445"/>` + txt(258, 105, 'USB', 12, '#fff', 800);
  c += fioArte('M216,100 H232', t === 3 ? 1 : 0, 5) + fioArte('M284,100 H318', t === 3 ? 1 : 0, 5);
  // chip FPGA: grade de pecinhas
  c += ((t === 4 || t === 5) ? halo(318, 58, 128, 170) : '') + `<rect x="318" y="58" width="128" height="170" rx="10" fill="#1d2b3a"/>` + txt(382, 76, 'FPGA', 12.5, '#fff', 800);
  for (let r = 0; r < 5; r++) for (let k = 0; k < 4; k++) c += `<rect x="${330 + k * 28}" y="${84 + r * 28}" width="22" height="22" rx="4" fill="#34475b"/>`;
  const A = t === 6 || t === 7 ? 1 : 0, B = t === 6 ? 1 : 0, S = A & B;
  const montado = t >= 5, metade = t >= 4;
  if (metade) c += fioArte('M446,95 H372 V138', t >= 6 ? A : 0, 4) + fioArte('M446,151 H382', t >= 6 ? B : 0, 4);
  if (montado) c += fioArte('M356,151 H344 V207 H446', t >= 6 ? S : 0, 4) + `<rect x="356" y="138" width="26" height="26" rx="5" fill="${COR.xor}" stroke="#fff" stroke-width="2"/>` + txt(369, 156, 'E', 13, '#fff', 900);
  const chav = [[372, 95, metade], [446, 151, metade], [344, 151, montado], [344, 207, montado]];
  if (t === 4 || t === 5) chav.forEach(([x, y, on]) => { c += `<circle cx="${x}" cy="${y}" r="5" fill="${on ? '#ffd83d' : '#8a96a3'}" stroke="#1d2b3a" stroke-width="2"/>`; });
  // botões e LED
  c += fioArte('M446,95 H472', A, 5) + botaoPlaca(490, 95, A, 'A', 0.8);
  c += fioArte('M446,151 H472', B, 5) + botaoPlaca(490, 151, B, 'B', 0.8);
  c += fioArte('M446,207 H470', S, 5) + em(490, 205, 0.5, ledArte(S)) + txt(490, 238, 'LED', 12, '#fff', 800);
  c += legenda(LEG_FPGA[t], W, 256);
  return fig(W, 312, c);
}

// Os dois lado a lado: 3 botões pressionados ao mesmo tempo
const LEG_CMP = [
  ['Mesma tarefa nas duas placas:', 'cada botão acende o seu LED.'],
  ['Os 3 botões são pressionados JUNTOS. O Arduino olha o botão 1.', 'A FPGA acende os 3 de uma vez: cada um tem seu caminho.'],
  ['O Arduino passa para a próxima instrução: botão 2.', 'A FPGA não espera nada.'],
  ['Só agora o Arduino chega no botão 3.', '(Na vida real ele é tão rápido que parece junto.)'],
  ['O Arduino SEGUE uma receita, uma instrução por vez.', 'A FPGA VIRA o circuito, e tudo funciona ao mesmo tempo.'],
];
function comparaPlacas(t) {
  const W = 540, apert = t >= 1, ardOn = k => t >= 4 || (apert && k < t);
  let c = '';
  const linha = (y0, nome, cor) => `<rect x="196" y="${y0}" width="148" height="112" rx="10" fill="#1d2b3a"/><rect x="214" y="${y0 - 11}" width="112" height="22" rx="11" fill="${cor}"/>` + txt(270, y0 + 4.5, nome, 12, '#fff', 900);
  // Arduino
  c += linha(16, 'ARDUINO', '#0b7f8f');
  [0, 1, 2].forEach(k => {
    const y = 40 + k * 32, atual = apert && t < 4 && k === t - 1;
    c += botaoPlaca(78, y, apert, '', 0.7) + fioArte(`M95,${y} H196`, apert ? 1 : 0, 4);
    c += `<rect x="222" y="${y - 12}" width="114" height="24" rx="5" fill="${atual ? '#ffd83d' : '#fff'}"/>` + txt(279, y + 4.5, `olha botão ${k + 1}`, 11.5, COR.texto, 800);
    if (atual) c += `<path d="M204,${y - 7} L216,${y} L204,${y + 7} Z" fill="#ffd83d"/>`;
    c += fioArte(`M344,${y} H440`, ardOn(k) ? 1 : 0, 4) + em(462, y + 3, 0.42, ledArte(ardOn(k)));
  });
  // FPGA
  c += linha(158, 'FPGA', '#4b3a8c');
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) c += `<rect x="${212 + k * 32}" y="${172 + r * 32}" width="20" height="20" rx="4" fill="#34475b"/>`;
  [0, 1, 2].forEach(k => {
    const y = 182 + k * 32;
    c += botaoPlaca(78, y, apert, '', 0.7) + fioArte(`M95,${y} H440`, apert ? 1 : 0, 4) + em(462, y + 3, 0.42, ledArte(apert));
  });
  c += legenda(LEG_CMP[t], W, 280);
  return fig(W, 340, c, [[6, 150], [154, 386], [390, 534]]);
}

export const ANIM = {
  arduinoEnvio: { passos: 9, ms: 3200, svg: arduinoEnvio },
  fpgaEnvio: { passos: 8, ms: 3200, svg: fpgaEnvio },
  comparaPlacas: { passos: 5, ms: 3000, svg: comparaPlacas },
  interruptor: { passos: 2, ms: 1500, svg: t => fig(460, 210, interruptorParede(110, 100, t) + lampadaCasa(300, 100, t) + T(110, 175, t ? 'ligado' : 'desligado', 'fsub') + `<rect x="380" y="55" width="70" height="80" rx="14" fill="${t ? COR.um : COR.zero}"/>` + T(415, 113, t, 'fbranco-g'), [[40, 180, 'entrada'], null, [220, 456, 'saida']]) },
  fpga: { passos: 6, ms: 900, svg: fpgaChip },
  energia: { passos: 2, ms: 2200, svg: energia },
  fioBit: { passos: 2, ms: 1800, svg: fioBit },
  comoLigar: { passos: 3, ms: 1500, svg: comoLigar },
  chaveLuz: cicloPorta('id'),
  regra: { passos: 3, ms: 1500, svg: caixaRegra },
  'porta:not': cicloPorta('not'), 'porta:and': cicloPorta('and'), 'porta:or': cicloPorta('or'), 'porta:xor': cicloPorta('xor'),
  cofre: { passos: 4, ms: 1600, svg: cofre },
  campainha: { passos: 4, ms: 1600, svg: campainha },
  escada: { passos: 4, ms: 1600, svg: escada },
  alarme: { passos: 4, ms: 1700, svg: alarme },
  cascata: { passos: 8, ms: 1300, svg: cascata },
  clock: { passos: 10, ms: 700, svg: clockTambor },
  memoria: { passos: SEQ_MEM.length, ms: 1700, svg: memoria },
  pisca: { passos: 8, ms: 1000, svg: pisca },
  contador: { passos: 4, ms: 1300, svg: contador },
  contar4: { passos: 16, ms: 900, svg: contar4 },
  missao: { passos: 1, ms: 0, svg: missao },
};
