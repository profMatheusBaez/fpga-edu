// Módulo 13: a Tang Primer 20K (placa do núcleo encaixada na placa-base) e as cenas de mandar, guardar e cuidar.
// Desenho simplificado: as peças são as da placa de verdade; a posição de cada uma foi arrumada para caber na tela.
import { COR, ZONA } from './arte.js';
import { tx, etiqueta, tocavel, maoCena, pessoa } from './cenas.js';

export const PECAS = { fpga: 'chip FPGA', cristal: 'cristal do clock', usb: 'entrada USB', leds: 'LEDs', botoes: 'botões', hdmi: 'saída HDMI' };
const FAZ = { fpga: 'vira o circuito que você montou', cristal: 'bate 27 milhões de vezes por segundo', usb: 'recebe o circuito do computador', leds: 'acendem para mostrar a saída', botoes: 'você pressiona para dar entrada', hdmi: 'manda imagem para a TV' };
const LUGAR = {
  pc: { L: 900, H: 490, nucleo: [262, 78, 400, 232], fpga: [430, 116, 140, 140], cristal: [310, 150, 70, 36], usb: [10, 196, 84, 64], hdmi: [130, 10, 150, 60], botoes: [80, 392, 300, 46], leds: [610, 396, 212, 36] },
  cel: { L: 480, H: 610, nucleo: [80, 120, 384, 232], fpga: [250, 158, 140, 140], cristal: [112, 180, 70, 36], usb: [10, 400, 58, 64], hdmi: [250, 10, 150, 58], botoes: [30, 520, 250, 44], leds: [236, 420, 212, 36] },
};
export function desenharPlaca(op = {}) {
  const l = op.pe ? LUGAR.cel : LUGAR.pc, { L, H } = l, [nx, ny, nw, nh] = l.nucleo, alt = H + (op.descr ? 58 : 0);
  let c = `<rect x="10" y="10" width="${L - 20}" height="${H - 20}" rx="26" fill="#24553d" stroke="#173a29" stroke-width="6"/>` + [34, L - 34].flatMap(x => [34, H - 34].map(y => `<circle cx="${x}" cy="${y}" r="9" fill="#dfe6ee" stroke="#c9a227" stroke-width="4"/>`)).join('');
  // trilhas: do núcleo para as peças
  const meio = ([x, y, w, h]) => [x + w / 2, y + h / 2], [ux, uy] = meio(l.usb), [bx] = meio(l.botoes), [ex] = meio(l.leds), sy = ny + nh + 14;
  c += `<g fill="none" stroke="#3b8060" stroke-width="4">${[0, 1, 2].map(k => `<path d="M${nx + 50 + k * 12},${sy} V${l.botoes[1] - 30 + k * 6} H${bx + k * 12} V${l.botoes[1]}"/><path d="M${nx + nw - 70 + k * 12},${sy} V${l.leds[1] - 26 + k * 6} H${ex + k * 12} V${l.leds[1]}"/><path d="M${ux},${uy - 14 + k * 14} H${nx}"/>`).join('')}</g>`;
  // encaixe e placa do núcleo, com os contatos dourados
  c += `<rect x="${nx - 16}" y="${ny + nh - 4}" width="${nw + 32}" height="34" rx="7" fill="#1a1f29"/><rect x="${nx}" y="${ny}" width="${nw}" height="${nh + 10}" rx="10" fill="#123a5c" stroke="#0b2740" stroke-width="4"/>${Array.from({ length: Math.floor((nw - 24) / 13) }, (_, k) => `<rect x="${nx + 14 + k * 13}" y="${ny + nh - 10}" width="8" height="18" fill="#ffcc13"/>`).join('')}${tx(nx + 80, ny + nh - 22, 'placa do núcleo', 16, '#a9cbe8')}`;
  c += `<path d="M${l.cristal[0] + 70},${l.cristal[1] + 18} H${l.fpga[0]}" stroke="#ffcc13" stroke-width="4" stroke-dasharray="7 6"/>`;
  const arte = {
    fpga: ([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#1a1f29" stroke="#4a5868" stroke-width="3"/><circle cx="${x + 16}" cy="${y + 16}" r="5" fill="#4a5868"/>${tx(x + w / 2, y + h / 2 + 2, 'GOWIN', 25, '#e8edf3')}${tx(x + w / 2, y + h / 2 + 28, 'GW2A', 16, '#9fb6cc')}`,
    cristal: ([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="#e8edf3" stroke="#8a9bb0" stroke-width="4"/>${tx(x + w / 2, y + 24, '27M', 16, '#3d4754')}`,
    usb: ([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="#c3ccd6" stroke="#7d8b99" stroke-width="4"/><rect x="${x + 8}" y="${y + 20}" width="${w - 22}" height="${h - 40}" rx="11" fill="#1a1f29"/>`,
    hdmi: ([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#c3ccd6" stroke="#7d8b99" stroke-width="4"/><path d="M${x + 18},${y + 12} H${x + w - 18} L${x + w - 32},${y + h - 14} H${x + 32}z" fill="#1a1f29"/>`,
    botoes: ([x, y, w, h]) => [0, 1, 2, 3, 4].map(k => { const p = x + k * (w - h) / 4; return `<rect x="${p}" y="${y}" width="${h}" height="${h}" rx="7" fill="#c3ccd6" stroke="#7d8b99" stroke-width="3"/><circle cx="${p + h / 2}" cy="${y + h / 2}" r="13" fill="#1a1f29"/>`; }).join(''),
    leds: ([x, y, w, h]) => [0, 1, 2, 3, 4, 5].map(k => { const p = x + k * (w - 22) / 5, on = op.led && k === 4; return `${on ? `<circle class="fpisca" style="animation-duration:1s" cx="${p + 11}" cy="${y + 18}" r="26" fill="#ffd83d" opacity=".6"/>` : ''}<rect x="${p}" y="${y}" width="22" height="${h}" rx="5" fill="${on ? '#ffd83d' : '#f3f6f9'}" stroke="#8a9bb0" stroke-width="3"/>`; }).join(''),
  };
  const zonaDe = { botoes: 'entrada', cristal: 'entrada', fpga: 'regra', leds: 'saida' };
  Object.keys(PECAS).forEach(id => {
    const [x, y, w, h] = l[id], on = op.sel === id || (op.mostra && op.certo === id), z = op.zonas && zonaDe[id], nome = op.rotulos || (op.vistos && op.vistos.has(id)), t = z ? { entrada: 'ENTRADA', regra: 'REGRA', saida: 'SAÍDA' }[z] : PECAS[id], lw = t.length * 10.6 + 24;
    const lx = Math.max(16 + lw / 2, Math.min(L - 16 - lw / 2, x + w / 2)), ly = y + h + 24;
    c += `<g class="area${op.clicavel ? ' clicavel' : ''}" data-r="${id}" role="button" tabindex="${op.clicavel ? 0 : -1}" aria-label="${nome || on ? PECAS[id] : 'peça da placa'}"><rect x="${x - 10}" y="${y - 10}" width="${w + 20}" height="${h + 20}" rx="14" fill="${on ? '#fff4c2' : z ? ZONA[z].fundo : '#fff'}" fill-opacity="${on || z ? 1 : 0}" stroke="${on ? '#ff8a00' : z ? ZONA[z].cor : op.guia === id ? '#ffcc13' : 'transparent'}" stroke-width="6"${op.guia === id && !on ? ' stroke-dasharray="14 8" class="vdica"' : ''}/>${arte[id](l[id])}${(op.rotulos || nome || z) ? `<rect x="${lx - lw / 2}" y="${ly - 14}" width="${lw}" height="28" rx="14" fill="${z ? ZONA[z].cor : '#fff'}" stroke="#103765" stroke-width="${z ? 0 : 2}"/>${tx(lx, ly + 6, t, 18, z ? '#fff' : '#103765')}` : ''}</g>`;
  });
  if (op.descr) { const t = op.sel ? `${PECAS[op.sel]}: ${FAZ[op.sel]}` : op.pe ? 'Toque numa peça' : 'Clique numa peça'; c += `<rect x="10" y="${H - 2}" width="${L - 20}" height="52" rx="16" fill="#103765"/>${tx(L / 2, H + 32, t, op.pe ? Math.min(21, 820 / t.length) : 25, op.sel ? '#ffcc13' : '#fff')}`; }
  if (op.guia && op.mao) { const [x, y] = meio(l[op.guia]); c += maoCena(x, y); }
  return `<svg viewBox="0 0 ${L} ${alt}" class="mcirc mplaca${op.pe ? ' empe' : ''}" role="img" aria-label="Placa Tang Primer 20K">${c}</svg>`;
}

// ---------- grade de pinos: como na batalha naval ----------
export const LINHAS_BGA = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'R', 'T'];
export function desenharPinos(op = {}) {
  const n = op.n || 16, mar = n < 16, pe = op.pe, L = pe ? 460 : 900, dx = pe ? (mar ? 72 : 25.6) : mar ? 92 : 40, dy = pe ? (mar ? 76 : 25.6) : mar ? 76 : 25.6, r = mar ? 24 : 8.5, x0 = pe ? (mar ? 88 : 54) : 450 - (n - 1) * dx / 2 + 14, y0 = 40 + dy / 2 + 14, H = y0 + (n - 0.5) * dy + 48;
  const lin = LINHAS_BGA.slice(0, n), gl = op.guia ? lin.indexOf(op.guia[0]) : -1, gc = op.guia ? Number(op.guia.slice(1)) - 1 : -1, tam = mar ? 30 : pe ? 15 : 18;
  let c = `<rect x="${pe ? 4 : x0 - 80}" y="4" width="${pe ? L - 8 : (n - 1) * dx + 140}" height="${H - 8}" rx="22" fill="${mar ? '#0b6fa8' : '#1a1f29'}"/>`;
  // a faixa da linha e a faixa da coluna se cruzam no pino certo
  if (gl >= 0) c += `<rect x="${x0 - dx / 2 - (pe ? 24 : 36)}" y="${y0 + (gl - 0.5) * dy}" width="${n * dx + (pe ? 24 : 36)}" height="${dy}" rx="8" fill="#ffd83d" opacity=".32"/><rect x="${x0 + (gc - 0.5) * dx}" y="${y0 - dy / 2 - (mar ? 44 : 30)}" width="${dx}" height="${n * dy + (mar ? 44 : 30)}" rx="8" fill="#ffd83d" opacity=".32"/>`;
  for (let k = 0; k < n; k++) c += tx(x0 + k * dx, y0 - dy / 2 - 8, k + 1, tam, '#ffd83d') + tx(x0 - dx / 2 - (pe ? 12 : 18), y0 + k * dy + tam * 0.36, lin[k], tam, '#ffd83d');
  lin.forEach((l, i) => { for (let k = 0; k < n; k++) {
    const id = l + (k + 1), x = x0 + k * dx, y = y0 + i * dy, on = op.sel === id || (op.mostra && op.certo === id);
    c += `<g class="area${op.clicavel ? ' clicavel' : ''}" data-r="${id}"><rect x="${x - dx / 2}" y="${y - dy / 2}" width="${dx}" height="${dy}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${on ? r + (mar ? 6 : 3) : r}" fill="${on ? '#ff8a00' : mar ? '#4aa3d8' : '#cfd8e2'}" ${on ? 'stroke="#fff" stroke-width="3"' : ''}/>${mar && op.mostra && op.certo === id ? `<g transform="translate(${x},${y})"><path d="M-30,4 H30 L20,22 H-20z" fill="#fff"/><path d="M-12,4 V-12 H12 V4 M0,-12 V-26" stroke="#fff" stroke-width="6" fill="none"/></g>` : ''}</g>`;
  } });
  c += tx(pe ? L / 2 : 450, H - 22, op.fixo ? `pino ${op.sel}` : op.sel ? `você escolheu: linha ${op.sel[0]}, coluna ${op.sel.slice(1)}` : 'linha = letra, coluna = número', pe ? 19 : 21, op.sel ? '#ffb45c' : '#cfe2f3');
  return `<svg viewBox="0 0 ${L} ${H}" class="mcirc mpinos${pe ? ' empe' : ''}" role="img" aria-label="Pinos do chip">${c}</svg>`;
}

// ---------- cenas 640 x 340 ----------
const chao = (op, cor, mesa = '#d9b48c') => { const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640; return `<rect x="${x0}" y="-140" width="${W}" height="620" fill="${cor}"/><rect x="${x0}" y="232" width="${W}" height="260" fill="${mesa}"/>`; };
// plaquinha: 200 x 120, centro em (0,0). o LED pisca quando tem circuito e energia
const mini = (x, y, { pisca = false, quente = false, s = 1, nome = 'FPGA' } = {}) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-100" y="-60" width="200" height="120" rx="12" fill="${quente ? '#8a3d2d' : '#24553d'}" stroke="#173a29" stroke-width="4"/><rect x="-46" y="-46" width="96" height="74" rx="5" fill="#123a5c"/>${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${-38 + k * 14}" y="20" width="8" height="10" fill="#ffcc13"/>`).join('')}<rect x="-18" y="-38" width="50" height="50" rx="4" fill="${quente ? '#c0392b' : '#1a1f29'}"/>${tx(7, -8, nome, 15, '#fff')}<rect x="-104" y="-14" width="26" height="28" rx="5" fill="#c3ccd6"/>${pisca ? '<circle class="fpisca" style="animation-duration:1s" cx="74" cy="34" r="24" fill="#ffd83d" opacity=".75"/>' : ''}<rect x="66" y="24" width="16" height="20" rx="4" fill="${pisca ? '#ffd83d' : '#f3f6f9'}" stroke="#8a9bb0" stroke-width="2"/>${tx(74, 14, 'LED', 13, '#fff')}</g>`;
const notebook = (x, y, tela) => `<g transform="translate(${x},${y})"><rect x="-104" y="-132" width="208" height="140" rx="12" fill="#3d4754"/><rect x="-94" y="-122" width="188" height="118" rx="5" fill="#f4fbff"/>${tela}<path d="M-122,10 H122 L138,30 H-138z" fill="#8a96a3"/></g>`;
const plugue = (x, y) => `<rect x="${x - 34}" y="${y - 9}" width="34" height="18" rx="4" fill="#263445"/><rect x="${x}" y="${y - 6}" width="12" height="12" fill="#c3ccd6"/>`;
const botaoC = (op, k, x, y, w, cor = '#0097a7') => tocavel(op, k, x - 6, y - 6, w + 12, 62, `<rect x="${x}" y="${y + 5}" width="${w}" height="46" rx="14" fill="#0b5f6b"/><rect x="${x}" y="${y}" width="${w}" height="46" rx="14" fill="${cor}"/>${tx(x + w / 2, y + 31, k, 21, '#fff')}`);

// o caminho: montar, traduzir, mandar. op.e: I, M, T, G
export function cenaCaminho(_, sai, op = {}) {
  const e = op.e || 'I', circ = `<g transform="translate(0,-62)"><rect x="-82" y="-16" width="46" height="32" rx="7" fill="#2f80ed"/>${tx(-59, 6, 'clock', 13, '#fff')}<path d="M-36,0 H-24 M34,0 H48" stroke="#ff8a00" stroke-width="5"/><rect x="-24" y="-20" width="58" height="40" rx="7" fill="#8b4fd8"/>${tx(5, 5, 'conta', 14, '#fff')}<circle cx="62" r="14" fill="#ffd83d" stroke="#d9a400" stroke-width="3"/></g>`;
  const bits = ['1 0 1 1 0', '0 1 1 0 1', '1 1 0 0 1'].map((t, k) => tx(0, -84 + k * 30, t, 25, k % 2 ? '#2f80ed' : '#d97a00')).join('');
  let c = chao(op, '#dff0fb') + notebook(154, 218, e === 'I' ? tx(0, -52, 'tela vazia', 19, '#8aa0b6') : e === 'M' ? circ : bits);
  c += `<path d="M262,226 C310,226 330,196 372,196" stroke="#263445" stroke-width="9" fill="none"/>${plugue(382, 196)}`;
  if (e === 'G') c += [0, 0.4, 0.8, 1.2].map((b, k) => `<g><animateMotion dur="1.6s" begin="-${b}s" repeatCount="indefinite" path="M262,226 C310,226 330,196 372,196"/><circle r="11" fill="${k % 2 ? COR.zero : COR.um}"/>${tx(0, 5, k % 2, 14, '#fff')}</g>`).join('');
  if (op.esconde) c += `<circle cx="318" cy="212" r="24" fill="#fff" stroke="#1a8f45" stroke-width="4"/>${tx(318, 223, '?', 32, '#148a32')}`;
  c += mini(504, 196, { pisca: e === 'G', s: 1.15 }) + etiqueta(154, 66, 'computador', null, 15) + etiqueta(504, 108, 'placa', null, 15) + etiqueta(310, 176, 'cabo USB', null, 14);
  c += `<rect x="170" y="8" width="300" height="36" rx="18" fill="#103765"/>${tx(320, 33, op.esconde ? 'e agora?' : { I: 'nada pronto', M: 'circuito montado', T: 'traduzido em 0 e 1', G: 'circuito na placa!' }[e], 19, '#fff')}`;
  c += botaoC(op, 'montar', 40, 280, 164, '#2f80ed') + (op.oculta ? `<rect x="238" y="280" width="164" height="44" rx="22" fill="#8b4fd8"/>${tx(320, 311, '?', 26, '#fff')}` : botaoC(op, 'traduzir', 238, 280, 164, '#8b4fd8')) + botaoC(op, 'mandar', 436, 280, 164, '#1a8f45');
  if (op.guia) c += maoCena({ montar: 130, traduzir: 328, mandar: 526 }[op.guia], 306);
  return c;
}

// onde o circuito fica guardado: lousa (SRAM) ou caderno (Flash). op.e: V vazia, C com circuito, D desligada vazia, DC desligada com circuito
export function cenaGuarda(_, sai, op = {}) {
  const e = op.e || 'V', lousa = op.tipo !== 'flash', tem = e === 'C' || e === 'DC', liga = e === 'V' || e === 'C', esc = op.esconde, x = 154;
  const conteudo = esc ? tx(x, 138, '?', 66, lousa ? '#fff' : '#148a32') : tem ? tx(x, 116, '1 0 1 1', 32, lousa ? '#fff' : '#2f6db3') + tx(x, 156, '0 1 1 0', 32, lousa ? '#fff' : '#2f6db3') : tx(x, 136, lousa ? 'vazia' : 'vazio', 22, lousa ? '#8fc4a6' : '#b8c6d4');
  let c = chao(op, '#fdf3dc');
  c += lousa ? `<rect x="28" y="56" width="252" height="138" rx="8" fill="#2f6b4d" stroke="#8a5a2b" stroke-width="11"/><rect x="60" y="192" width="54" height="12" rx="4" fill="#e8edf3"/><rect x="190" y="192" width="40" height="8" rx="3" fill="#fff"/>` : `<rect x="38" y="50" width="232" height="152" rx="8" fill="#fff" stroke="#c9d6e3" stroke-width="4"/>${[0, 1, 2, 3].map(k => `<path d="M62,${88 + k * 30} H256" stroke="#d6e6f2" stroke-width="3"/>`).join('')}${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="42" cy="${68 + k * 24}" r="7" fill="none" stroke="#5d6874" stroke-width="4"/>`).join('')}`;
  c += conteudo + etiqueta(x, 24, lousa ? 'SRAM (como a lousa)' : 'Flash (como o caderno)', null, 16);
  c += mini(496, 152, { pisca: !esc && e === 'C', s: 1.2 }) + etiqueta(496, 62, liga ? 'placa ligada' : 'placa desligada', null, 15);
  c += tocavel(op, 'cabo', 296, 108, 96, 128, liga ? `<path d="M300,228 C300,176 316,152 346,152" stroke="#263445" stroke-width="9" fill="none"/>${plugue(364, 152)}${etiqueta(344, 200, 'cabo', null, 15)}` : `<path d="M300,228 C300,190 304,176 322,176" stroke="#263445" stroke-width="9" fill="none"/>${plugue(350, 176)}${etiqueta(344, 208, 'cabo', null, 15)}`);
  if (!op.semBotao) c += botaoC(op, 'mandar', 414, 268, 164, '#1a8f45');
  if (op.guia) c += op.guia === 'mandar' ? maoCena(500, 294) : maoCena(346, 164);
  return c;
}

// as duas memórias lado a lado; op.certo acende a escolhida depois da resposta
export function cenaMemorias(_, sai, op = {}) {
  const q = (x, k, arte) => `<rect x="${x - 134}" y="44" width="268" height="236" rx="22" fill="${op.certo === k ? '#fff4c2' : '#fff'}" stroke="${op.certo === k ? '#ff8a00' : '#c9d6e3'}" stroke-width="${op.certo === k ? 7 : 4}"/>${arte}`;
  return chao(op, '#fdf3dc') + q(170, 'sram', `<rect x="70" y="76" width="200" height="118" rx="6" fill="#2f6b4d" stroke="#8a5a2b" stroke-width="10"/>${tx(170, 146, '1 0 1 1', 32, '#fff')}${tx(170, 246, 'SRAM', 32)}`) + q(470, 'flash', `<rect x="380" y="72" width="180" height="126" rx="6" fill="#fff" stroke="#9fb0c2" stroke-width="4"/>${[0, 1, 2, 3, 4].map(k => `<circle cx="382" cy="${86 + k * 24}" r="7" fill="none" stroke="#5d6874" stroke-width="4"/>`).join('')}${tx(474, 146, '1 0 1 1', 32, '#2f6db3')}${tx(470, 246, 'Flash', 32)}`);
}
// controle de videogame: por fora e aberto, com a placa dentro
export function cenaControle(_, sai, op = {}) {
  const a = op.aberto, corpo = '<path d="M150,120 q60,-44 170,-44 t170,44 q56,96 38,164 q-26,44 -76,-8 l-42,-42 h-180 l-42,42 q-50,52 -76,8 q-18,-68 38,-164z"';
  let c = chao(op, '#dff0fb') + `${corpo} fill="${a ? '#c9d6e3' : '#4b3b8f'}" stroke="#33276b" stroke-width="7"/>`;
  if (a) c += mini(320, 158, { pisca: true, s: 1.3, nome: 'chip' });
  else c += `<path d="M196,140 h24 v-24 h26 v24 h24 v26 h-24 v24 h-26 v-24 h-24z" fill="#263445"/>${[[410, 128, '#e0475a'], [446, 154, '#2f80ed'], [410, 180, '#1fa463'], [374, 154, '#ffcc13']].map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="17" fill="${k}"/>`).join('')}<circle cx="320" cy="112" r="10" fill="#ffd83d"/>`;
  return c + etiqueta(320, 312, a ? 'placa dentro do controle' : 'controle de videogame', null, 17);
}

// cuidados: a cena mostra a situação; op.fez mostra o que acontece
const faisca = (x, y) => `<g transform="translate(${x},${y})"><path d="M0,-34 l9,20 l22,-8 l-10,20 l20,12 l-24,5 l2,24 l-19,-15 l-19,15 l2,-24 l-24,-5 l20,-12 l-10,-20 l22,8z" fill="#ffd83d" stroke="#e0475a" stroke-width="4"><animateTransform attributeName="transform" type="scale" values="1;1.25;1" dur=".5s" repeatCount="indefinite"/></path></g>`;
const aviso = (t, bom) => `<rect x="${320 - t.length * 5.6 - 24}" y="10" width="${t.length * 11.2 + 48}" height="38" rx="19" fill="${bom ? '#1a8f45' : '#c9303f'}" stroke="#fff" stroke-width="3"/>${tx(320, 36, t, 20, '#fff')}`;
const cabo = (liga = true) => liga ? `<path d="M-10,214 C90,214 110,170 196,170" stroke="#263445" stroke-width="10" fill="none"/>${plugue(214, 170)}` : `<path d="M-10,214 C60,214 80,214 120,214" stroke="#263445" stroke-width="10" fill="none"/>${plugue(150, 214)}`;
const maoP = (x, y, a = 0) => `<g transform="translate(${x},${y}) rotate(${a})"><rect x="-20" y="-88" width="40" height="66" rx="12" fill="#8b4fd8"/><rect x="-22" y="-30" width="44" height="42" rx="16" fill="#e8b98a"/><path d="M-14,8 v18 M0,8 v22 M14,8 v18" stroke="#e8b98a" stroke-width="12" stroke-linecap="round"/></g>`;
const prof = (x, y) => pessoa(x, y, '#103765', '#d9a066', 1.35) + etiqueta(x, y + 104, 'professor(a)', null, 14);
export function cenaCuidado(_, sai, op = {}) {
  const f = op.fez, k = op.caso; let c = chao(op, '#e6f4ea');
  if (k === 'regua') c += (f ? '' : cabo()) + `<rect x="150" y="238" width="380" height="34" rx="4" fill="#b9c3ce" stroke="#7d8b99" stroke-width="3"/>${Array.from({ length: 18 }, (_, i) => `<path d="M${164 + i * 20},238 v${i % 5 ? 9 : 16}" stroke="#5d6874" stroke-width="3"/>`).join('')}${etiqueta(480, 294, 'régua de metal', null, 15)}${mini(330, 170, { s: 1.15, quente: f })}${f ? cabo() + faisca(270, 238) + faisca(396, 238) + aviso('Curto! O metal ligou os pinos', false) : ''}`;
  else if (k === 'mesa') c += `${cabo()}${mini(330, 170, { s: 1.15, pisca: f })}${etiqueta(330, 288, 'mesa limpa e seca', null, 16)}${f ? aviso('Tudo certo: o LED pisca', true) : ''}`;
  else if (k === 'puxar') c += f ? `<path d="M-10,214 C40,214 60,190 92,176" stroke="#263445" stroke-width="10" fill="none"/><path d="M92,176 l14,-10 M92,176 l16,2 M92,176 l12,12" stroke="#d97a00" stroke-width="4"/><path d="M150,170 H196" stroke="#263445" stroke-width="10"/><path d="M150,170 l-14,-8 M150,170 l-16,3" stroke="#d97a00" stroke-width="4"/>${plugue(214, 170)}${mini(330, 170, { s: 1.15 })}${maoP(66, 168, -20)}${aviso('O fio soltou por dentro', false)}` : `${cabo()}${mini(330, 170, { s: 1.15 })}${maoP(110, 172, -20)}${etiqueta(110, 252, 'mão no fio', null, 15)}`;
  else if (k === 'fios') c += `${cabo(!f)}${mini(330, 170, { s: 1.15 })}<path d="M432,150 C520,110 550,150 590,120" stroke="#e2467f" stroke-width="7" fill="none"/>${etiqueta(562, 200, 'fio da placa', null, 15)}${maoP(572, 118, 12)}${f ? aviso('Sem energia: pode mexer', true) : ''}`;
  else if (k === 'driver') c += `${notebook(200, 230, `${tx(0, -76, 'placa não', 21, '#c9303f')}${tx(0, -48, 'encontrada', 21, '#c9303f')}`)}${f ? prof(480, 150) + aviso('O professor(a) resolve sem estragar', true) : pessoa(480, 150, '#1fa463', '#a9714b', 1.35) + tx(540, 110, '?', 60, '#c9303f')}`;
  else if (k === 'outra') c += `${mini(450, 180, { s: 1.15, pisca: !f })}<rect x="60" y="66" width="230" height="150" rx="8" fill="#fff" stroke="#c9d6e3" stroke-width="4"/>${etiqueta(175, 64, 'Flash da placa', null, 15)}${tx(175, 122, f ? 'circuito novo' : 'projeto da', 23, f ? '#c9303f' : '#2f6db3')}${tx(175, 154, f ? 'por cima!' : 'outra turma', 23, f ? '#c9303f' : '#2f6db3')}${f ? aviso('O projeto da outra turma sumiu', false) : ''}`;
  else if (k === 'agua') c += `${cabo()}${mini(330, 170, { s: 1.15, quente: f })}${f ? `<ellipse cx="452" cy="246" rx="110" ry="20" fill="#7fc4f0"/><g transform="translate(520,226) rotate(-78)"><path d="M-26,-44 H26 L20,40 H-20z" fill="#dff3ff" stroke="#8fb0d6" stroke-width="5"/></g>${faisca(414, 226)}${aviso('Água na placa: curto!', false)}` : `<g transform="translate(516,204)"><path d="M-26,-44 H26 L20,40 H-20z" fill="#dff3ff" stroke="#8fb0d6" stroke-width="5"/><path d="M-24,-18 H24 L19,37 H-19z" fill="#5bb4ea"/></g>`}${etiqueta(548, 288, 'copo de água', null, 15)}`;
  else if (k === 'pino') c += `<rect x="40" y="60" width="230" height="180" rx="14" fill="#1a1f29"/>${[0, 1, 2, 3, 4, 5].flatMap(i => [0, 1, 2, 3, 4].map(j => `<circle cx="${70 + i * 34}" cy="${90 + j * 32}" r="8" fill="#cfd8e2"/>`)).join('')}${etiqueta(155, 262, 'pinos do chip', null, 15)}<rect x="400" y="110" width="170" height="70" rx="16" fill="#fff" stroke="#8b4fd8" stroke-width="5"/>${tx(485, 158, 'Z99', 38, '#8b4fd8')}<path d="M400,146 H316" stroke="#8b4fd8" stroke-width="6" stroke-dasharray="10 8"/>${f ? `<path d="M296,128 l36,36 M332,128 l-36,36" stroke="#c9303f" stroke-width="10" stroke-linecap="round"/>${aviso('Z99 não existe no chip', false)}` : tx(300, 162, '?', 46, '#c9303f')}`;
  else if (k === 'quente') c += `${cabo(!f)}${mini(330, 170, { s: 1.15, quente: true })}${[0, 1, 2].map(i => `<path d="M${290 + i * 40},84 q-12,-14 0,-26 t0,-24" stroke="#e0475a" stroke-width="7" fill="none" stroke-linecap="round" opacity="${f ? 0.3 : 1}"/>`).join('')}${f ? prof(560, 130) + aviso('Sem cabo, ela esfria', true) : etiqueta(330, 288, 'placa muito quente', null, 16)}`;
  else { // as cinco regras, uma figura para cada
    const q = [['mesa limpa', `<rect x="-44" y="6" width="88" height="10" rx="4" fill="#c9905a"/><path d="M-34,16 V40 M34,16 V40" stroke="#c9905a" stroke-width="8"/>${mini(0, -14, { s: 0.36 })}`], ['pelo plugue', `<path d="M-50,10 H-20" stroke="#263445" stroke-width="8"/>${plugue(16, 10)}`], ['só do manual', tx(0, 0, 'H11', 26, '#2f80ed') + tx(0, 30, 'L14', 26, '#1a8f45')], ['testar na SRAM', `<rect x="-42" y="-26" width="84" height="56" rx="4" fill="#2f6b4d" stroke="#8a5a2b" stroke-width="6"/>${tx(0, 10, '1 0 1', 20, '#fff')}`], ['chamar ajuda', pessoa(0, -4, '#103765', '#d9a066', 0.62)]];
    c = chao(op, '#e6f4ea', '#e6f4ea') + q.map(([t, a], i) => { const x = [112, 320, 528, 216, 424][i], y = i < 3 ? 86 : 250; return `<g transform="translate(${x},${y})"><rect x="-94" y="-70" width="188" height="148" rx="20" fill="#fff" stroke="#1a8f45" stroke-width="4"/>${a}${tx(0, 66, t, 19)}</g>`; }).join('');
  }
  return c;
}

// o chip por cima e por baixo
export function cenaChip(_, sai, op = {}) {
  let c = chao(op, '#e8e4fb', '#cdbfe8');
  c += op.vira ? `<rect x="190" y="42" width="260" height="260" rx="14" fill="#2f6b4d" stroke="#1d4a33" stroke-width="6"/>${Array.from({ length: 256 }, (_, k) => `<circle cx="${207 + (k % 16) * 15.1}" cy="${59 + Math.floor(k / 16) * 15.1}" r="5" fill="#e8edf3"/>`).join('')}${etiqueta(546, 170, '256 pinos', null, 18)}`
    : `<rect x="190" y="42" width="260" height="260" rx="14" fill="#1a1f29" stroke="#4a5868" stroke-width="6"/><circle cx="216" cy="68" r="8" fill="#4a5868"/>${tx(320, 176, 'GOWIN', 48, '#e8edf3')}${tx(320, 214, 'GW2A', 28, '#9fb6cc')}${etiqueta(546, 170, 'chip FPGA', null, 18)}`;
  return c;
}
