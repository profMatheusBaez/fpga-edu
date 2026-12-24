// Cenas do dia a dia que respondem aos 0 e 1. Cada uma desenha 640 x 340 a partir de (entradas, saída, opções).
// Entrada null = não existe nesta tela. Saída null = escondida ("?").
import { COR } from './arte.js';

export const tx = (x, y, t, tam, cor = COR.texto, anc = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anc}" style="font:900 ${tam}px var(--ui);fill:${cor}">${t}</text>`;
export const etiqueta = (x, y, t, on = null, tam = 16) => { const w = t.length * tam * 0.6 + 26; return `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="-14" width="${w}" height="28" rx="14" fill="${on === null ? '#fff' : on ? COR.um : COR.zero}" stroke="#fff" stroke-width="2.5"/>${tx(0, tam * 0.36, t, tam, on === null ? COR.texto : '#fff')}</g>`; };
export const alvo = (x, y, w, h, op, k) => `${op.dica === k ? `<rect class="vdica" x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="none" stroke="#ffcc13" stroke-width="7" stroke-dasharray="14 8"/>` : ''}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`;
export const parte = (op, k, nome, corpo) => `<g class="vent${op.clicavel ? ' clicavel' : ''}" data-i="${k}" ${op.clicavel ? `role="button" tabindex="0" aria-label="${nome}"` : ''}>${corpo}</g>`;

const cachorro = acordado => acordado
  ? `<g><animateTransform attributeName="transform" type="translate" values="0,0;0,-10;0,0" dur=".8s" repeatCount="indefinite"/><path d="M-48,-34 q-22,-10 -20,-34" fill="none" stroke="#c98d4a" stroke-width="11" stroke-linecap="round"/><path d="M-38,-14 V6 M-22,-14 V6 M14,-14 V6 M30,-14 V6" stroke="#b67a3a" stroke-width="12" stroke-linecap="round"/><rect x="-52" y="-52" width="92" height="42" rx="21" fill="#d99f5c"/><circle cx="44" cy="-62" r="27" fill="#d99f5c"/><path d="M26,-84 q-20,4 -14,34 q12,2 18,-12z" fill="#8a5a2e"/><ellipse cx="60" cy="-54" rx="17" ry="13" fill="#f3d9b5"/><circle cx="72" cy="-59" r="6" fill="#263445"/><circle cx="48" cy="-68" r="4.5" fill="#263445"/><path d="M56,-46 q6,16 12,2z" fill="#e2467f"/><path d="M26,-42 q14,10 30,4" stroke="#e2467f" stroke-width="7" fill="none"/></g>`
  : `<g><ellipse cx="0" cy="-10" rx="56" ry="24" fill="#d99f5c"/><circle cx="42" cy="-14" r="24" fill="#d99f5c"/><path d="M28,-32 q-18,8 -8,30 q14,-2 16,-16z" fill="#8a5a2e"/><ellipse cx="57" cy="-7" rx="14" ry="10" fill="#f3d9b5"/><circle cx="67" cy="-11" r="5" fill="#263445"/><path d="M40,-18 q6,5 12,0" stroke="#263445" stroke-width="3.5" fill="none" stroke-linecap="round"/>${[[74, -38, 20], [92, -60, 26], [114, -86, 32]].map(([x, y, s]) => tx(x, y, 'z', s, '#fff')).join('')}</g>`;

// casa das expressões. entradas: [porta aberta, noite, botão pressionado]; saída: luz da entrada ou o cachorro
export function cenaCasa([p, n, b], sai, op = {}) {
  const noite = n === 1, cao = op.saida === 'cao', luz = !cao && sai === 1, x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640;
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="${noite ? '#1d2b4a' : '#9fd8ff'}"/>`;
  c += noite ? [[30, 40], [150, 30], [190, 90], [560, 40], [610, 90], [520, 100], [-60, 60], [-100, 130], [700, 60], [760, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".85"/>`).join('') : [[170, 50, 1], [600, 70, 0.8], [-70, 90, 0.9], [730, 60, 0.9]].map(([x, y, s]) => `<g transform="translate(${x},${y}) scale(${s})" fill="#fff" opacity=".9"><circle r="18"/><circle cx="22" cy="-8" r="22"/><circle cx="46" r="17"/><rect x="-4" y="0" width="54" height="18" rx="9"/></g>`).join('');
  c += `<rect x="${x0}" y="296" width="${W}" height="190" fill="${noite ? '#2f6440' : '#6cc07a'}"/><path d="M270,340 L286,300 H362 L390,340 L430,480 H220z" fill="${noite ? '#8f866f' : '#d8c3a0'}"/>`;
  // casa
  c += `<rect x="212" y="120" width="300" height="184" fill="${noite ? '#c9b48f' : '#f6e6c8'}"/><path d="M188,126 L362,34 L536,126z" fill="${noite ? '#7d3d2d' : '#b85a42'}"/><rect x="212" y="292" width="300" height="12" fill="#a98f66"/>`;
  c += `<rect x="452" y="186" width="44" height="50" rx="4" fill="${noite ? '#ffd98a' : '#bfe3ff'}" stroke="#fff" stroke-width="5"/>`;
  // luz da entrada, em cima da porta
  if (!cao) c += `${luz ? '<circle cx="322" cy="150" r="66" fill="#ffd83d" opacity=".32"/><path d="M300,160 L236,304 H408 L344,160z" fill="#ffe680" opacity=".33"/>' : ''}<rect x="316" y="128" width="12" height="12" fill="#4a5663"/><path d="M302,140 h40 l8,14 h-56z" fill="#4a5663"/><ellipse cx="322" cy="158" rx="17" ry="11" fill="${sai === null ? '#cfd8e2' : luz ? '#ffe14d' : '#8d97a3'}" stroke="${luz ? '#d9a400' : '#5d6874'}" stroke-width="3"/>${sai === null ? tx(322, 165, '?', 20, '#148a32') : ''}`;
  // N: céu
  if (n !== null) c += parte(op, 1, noite ? 'noite' : 'dia', `${alvo(20, 22, 128, 134, op, 1)}${noite ? '<circle cx="84" cy="74" r="36" fill="#f4f1c9"/><circle cx="72" cy="64" r="7" fill="#dcd8a4"/><circle cx="96" cy="84" r="9" fill="#dcd8a4"/>' : `${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<path d="M${84 + Math.cos(k * 0.785) * 42},${74 + Math.sin(k * 0.785) * 42} L${84 + Math.cos(k * 0.785) * 54},${74 + Math.sin(k * 0.785) * 54}" stroke="#f2a900" stroke-width="6" stroke-linecap="round"/>`).join('')}<circle cx="84" cy="74" r="33" fill="#ffd34d" stroke="#f2a900" stroke-width="4"/>`}${etiqueta(84, 142, noite ? 'noite' : 'dia', n)}`);
  // P: porta
  if (p !== null) c += parte(op, 0, p ? 'porta aberta' : 'porta fechada', `${alvo(232, 170, 146, 166, op, 0)}<rect x="284" y="178" width="78" height="122" fill="#6e4a33"/>${p ? '<rect x="291" y="185" width="64" height="115" fill="#ffe08a"/><path d="M291,185 L252,197 V310 L291,300z" fill="#2f80ed" stroke="#1d5fc0" stroke-width="3"/><circle cx="260" cy="254" r="4" fill="#ffd34d"/>' : '<rect x="291" y="185" width="64" height="115" fill="#2f80ed"/><path d="M300,196 h46 v36 h-46z M300,244 h46 v44 h-46z" fill="none" stroke="#1d5fc0" stroke-width="4"/><circle cx="348" cy="240" r="4.5" fill="#ffd34d"/>'}${etiqueta(322, 320, p ? 'porta aberta' : 'porta fechada', p)}`);
  else c += '<rect x="284" y="178" width="78" height="122" fill="#6e4a33"/><rect x="291" y="185" width="64" height="115" fill="#2f80ed"/>';
  // B: botão
  if (b !== null && b !== undefined) c += parte(op, 2, b ? 'botão pressionado' : 'botão solto', `${alvo(384, 170, 72, 116, op, 2)}<rect x="396" y="196" width="42" height="56" rx="10" fill="#fff" stroke="#8a96a3" stroke-width="4"/><circle cx="417" cy="${b ? 226 : 222}" r="14" fill="${b ? COR.um : '#e2467f'}" stroke="${b ? '#b35c00' : '#a82a5c'}" stroke-width="${b ? 5 : 3}"/>${etiqueta(417, 274, b ? 'pressionado' : 'botão', b, 14)}`);
  if (cao) c += `<g transform="translate(560,262)"><path d="M-54,40 V-20 L0,-62 L54,-20 V40z" fill="#c0763e"/><path d="M-64,-16 L0,-68 L64,-16" fill="none" stroke="#8a4b22" stroke-width="10" stroke-linejoin="round"/><path d="M-24,40 V6 a24,24 0 0 1 48,0 V40z" fill="#4a2c18"/></g>${sai === null ? `<circle cx="150" cy="262" r="34" fill="#fff"/>${tx(150, 276, '?', 40, '#148a32')}` : `<g transform="translate(${sai ? 130 : 520},${sai ? 306 : 322}) scale(${sai ? 1 : 0.88})">${cachorro(sai)}</g>`}`;
  return c;
}

// ---------- cantina: dois pedidos (o comprido e o curto) lado a lado ----------
// entradas: [tem pão, tem suco, tem fruta]. op.pedidos: [{ e: 'P · P', f: ents => 0 ou 1, nome }]. op.saida: 'prato', 'bia' ou 'sino'
const barra = s => String(s).replace(/~\(([^)]*)\)/g, '<tspan text-decoration="overline">$1</tspan>').replace(/~(\w)/g, '<tspan text-decoration="overline">$1</tspan>');
const tamTexto = (s, larg, max) => Math.min(max, larg / (String(s).replace(/~/g, '').length * (/[A-Z]{2}|[a-z]/.test(s) ? 0.63 : 0.56)));
const paoArte = '<path d="M-34,8 q0,-32 34,-32 q34,0 34,32z" fill="#e0a052"/><path d="M-20,-12 l8,-6 M0,-16 l8,-4 M16,-8 l7,-3" stroke="#fff0d0" stroke-width="4" stroke-linecap="round"/><rect x="-36" y="8" width="72" height="12" rx="6" fill="#c98138"/>';
const sucoArte = '<path d="M-20,-26 h40 l-6,50 h-28z" fill="#ffb52e" stroke="#fff" stroke-width="3"/><rect x="-24" y="-32" width="48" height="8" rx="4" fill="#fff"/><path d="M4,-32 l10,-20 h12" stroke="#e2467f" stroke-width="5" fill="none" stroke-linecap="round"/>';
const frutaArte = '<path d="M0,-18 q-30,-16 -30,14 q2,28 22,28 q8,-4 16,0 q20,0 22,-28 q0,-30 -30,-14z" fill="#e23b3b"/><path d="M0,-18 q0,-12 8,-18" stroke="#6b3a1e" stroke-width="5" fill="none"/><path d="M8,-30 q16,-10 22,2 q-14,8 -22,-2z" fill="#4bb35f"/>';
const boloArte = '<path d="M-34,-6 L22,-30 L34,-6z" fill="#fff"/><rect x="-34" y="-6" width="68" height="28" rx="4" fill="#d98ab0"/><rect x="-34" y="6" width="68" height="6" fill="#fff"/><circle cx="20" cy="-34" r="7" fill="#e23b3b"/>';
const lancheArte = '<path d="M-38,-4 q0,-30 38,-30 q38,0 38,30z" fill="#e0a052"/><path d="M-42,-4 q10,10 21,0 q10,10 21,0 q10,10 21,0 q10,10 21,0 v6 h-84z" fill="#4bb35f"/><rect x="-38" y="2" width="76" height="8" fill="#ffd34d"/><rect x="-38" y="10" width="76" height="13" rx="6" fill="#c98138"/>';
const prato = (v, arte) => `<ellipse cx="0" cy="24" rx="54" ry="12" fill="#fff" stroke="#b9c7d5" stroke-width="3"/>${v === null ? tx(0, 14, '?', 46, '#148a32') : v ? `<g class="vpula">${arte || lancheArte}</g>` : '<ellipse cx="0" cy="22" rx="32" ry="6" fill="#e6edf4"/>'}`;
const biaRosto = v => `<path d="M-36,8 q-6,-50 36,-50 q42,0 36,50z" fill="#2a1a14"/><circle cx="0" cy="-46" r="14" fill="#2a1a14"/><circle r="32" fill="#a9714b"/><path d="M-32,-4 q0,-30 32,-30 q32,0 32,30 q-32,-18 -64,0z" fill="#2a1a14"/><circle cx="-11" cy="3" r="4.5" fill="#263445"/><circle cx="11" cy="3" r="4.5" fill="#263445"/>${v === null ? '' : v ? '<path d="M-13,13 Q0,30 13,13z" fill="#fff" stroke="#263445" stroke-width="3"/>' : '<path d="M-12,22 Q0,10 12,22" fill="none" stroke="#263445" stroke-width="4" stroke-linecap="round"/>'}${v === null ? tx(46, 8, '?', 36, '#148a32') : ''}`;
const sinoArte = v => `<g>${v ? '<animateTransform attributeName="transform" type="rotate" values="-14;14;-14" dur=".35s" repeatCount="indefinite"/>' : ''}<path d="M-28,14 q6,-6 6,-26 q0,-24 22,-24 q22,0 22,24 q0,20 6,26z" fill="${v ? '#ffcc13' : '#cfd8e2'}" stroke="${v ? '#d9a400' : '#93a1b0'}" stroke-width="3"/><circle cy="20" r="7" fill="${v ? '#d9a400' : '#93a1b0'}"/></g>${v === null ? tx(0, 8, '?', 30, '#148a32') : v ? '<path d="M-44,-22 q-10,14 0,28 M44,-22 q10,14 0,28" stroke="#ff8a00" stroke-width="5" fill="none" stroke-linecap="round"/>' : ''}`;
const FALA_SAIDA = { prato: ['sem lanche', 'lanche!'], bia: ['recusa', 'aceita'], sino: ['quieto', 'toca!'] };

export function cenaCantina(ents, sai, op = {}) {
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, saida = op.saida || 'prato';
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#fff3d6"/>`;
  for (let x = x0; x < x0 + W; x += 80) c += `<rect x="${x}" y="-140" width="40" height="430" fill="#ffe9bd"/>`;
  c += `<rect x="${x0}" y="286" width="${W}" height="200" fill="#a8683c"/><rect x="${x0}" y="278" width="${W}" height="18" fill="#c98d5f"/>`;
  c += [0, 1, 2, 3, 4, 5, 6, 7].map(k => `<path d="M${12 + k * 38},0 h38 v26 q-19,18 -38,0z" fill="${k % 2 ? '#fff' : '#e2467f'}"/>`).join('') + tx(164, 72, 'CANTINA', 26, '#a82a5c');
  const usados = ents.map((v, k) => [v, k]).filter(([v]) => v !== null && v !== undefined), itens = [['pão', paoArte], ['suco', sucoArte], ['fruta', frutaArte]];
  const total = usados.length + (op.sempre ? 1 : 0), larg = total > 2 ? 100 : 128, ini = 164 - (total - 1) * larg / 2;
  usados.forEach(([v, k], j) => {
    const x = ini + j * larg, [nome, arte] = itens[k];
    c += parte(op, k, v ? `tem ${nome}` : `sem ${nome}`, `${alvo(x - 48, 150, 96, 162, op, k)}<path d="M${x - 44},238 h88 l-10,44 h-68z" fill="#d9a566" stroke="#a8683c" stroke-width="3"/><path d="M${x - 40},252 h80 M${x - 37},267 h74" stroke="#b9803f" stroke-width="3"/>${v ? `<g transform="translate(${x},214)">${arte}</g>` : `<path d="M${x - 26},200 L${x + 26},226 M${x + 26},200 L${x - 26},226" stroke="#9fb0c2" stroke-width="7" stroke-linecap="round"/>`}${etiqueta(x, 304, v ? `tem ${nome}` : `sem ${nome}`, v, total > 2 ? 13 : 15)}`);
  });
  if (op.sempre) { // a parte que nunca muda: uma placa ou o bolo
    const { v, tipo } = op.sempre, x = ini + usados.length * larg;
    c += tipo === 'placa' ? `<path d="M${x - 30},150 L${x},128 L${x + 30},150" fill="none" stroke="#5d6874" stroke-width="4"/><rect x="${x - 58}" y="150" width="116" height="60" rx="12" fill="${v ? '#1fa463' : '#c23a3a'}" stroke="#fff" stroke-width="4"/>${tx(x, 187, v ? 'ABERTA' : 'FECHADA', 22, '#fff')}` : `<ellipse cx="${x}" cy="272" rx="50" ry="10" fill="#fff"/>${v ? `<g transform="translate(${x},242)">${boloArte}</g>` : `<path d="M${x - 24},228 L${x + 24},256 M${x + 24},228 L${x - 24},256" stroke="#9fb0c2" stroke-width="7" stroke-linecap="round"/>`}`;
    c += etiqueta(x, 304, `sempre ${v}`, v, 15);
  }
  const ped = op.pedidos || [], alt = ped.length > 1 ? 122 : 178, y0 = ped.length > 1 ? 14 : 62;
  ped.forEach((p, j) => {
    const y = y0 + j * (alt + 12), v = p.mostra === false || sai === null ? null : p.f ? p.f(ents) : sai, f = tamTexto(p.e, 158, 44);
    c += `<g transform="translate(332,${y})"><rect width="296" height="${alt}" rx="16" fill="#fff" stroke="${j ? '#1fa463' : '#8b4fd8'}" stroke-width="4"/><path d="M176,12 V${alt - 12}" stroke="#d6e2ee" stroke-width="3" stroke-dasharray="7 6"/>${tx(88, 28, p.nome || 'pedido', tamTexto(p.nome || 'pedido', 166, 16), '#6b7c93')}<text x="88" y="${alt / 2 + 6 + f * 0.36}" text-anchor="middle" style="font:900 ${f}px var(--ui);fill:#5b2ea6">${barra(p.e)}</text><g transform="translate(236,${alt / 2 - 10})">${saida === 'bia' ? `<g transform="scale(.92)">${biaRosto(v)}</g>` : saida === 'sino' ? sinoArte(v) : prato(v, op.sempre?.tipo === 'bolo' && ents[0] === 0 ? boloArte : null)}</g>${v === null ? '' : etiqueta(236, alt - 20, FALA_SAIDA[saida][v], v, 15)}</g>`;
  });
  if (op.igual) c += `<circle cx="480" cy="142" r="22" fill="#ffcc13" stroke="#fff" stroke-width="4"/><path d="M470,137 h20 M470,148 h20" stroke="#103765" stroke-width="5" stroke-linecap="round"/>`;
  return c;
}

// ---------- cofre: cada casa guarda só uma moeda; duas de 1 viram uma de 2 e mudam de casa ----------
const moeda = (v, r = 24) => `<circle r="${r}" fill="#ffd83d" stroke="#d9a400" stroke-width="4"/><circle r="${r - 7}" fill="none" stroke="#e9b82a" stroke-width="2"/>${tx(0, r * 0.36, v, r * 1.05, '#7a5600')}`;
const semMoeda = r => `<circle r="${r}" fill="none" stroke="#9fb0c2" stroke-width="3" stroke-dasharray="6 6"/>`;
const anaRosto = '<path d="M-36,-2 q0,-38 36,-38 q36,0 36,38 v36 q-8,8 -14,0 h-44 q-6,8 -14,0z" fill="#6b3a1e"/><circle r="31" fill="#f6c9a0"/><path d="M-31,-4 q2,-32 31,-32 q29,0 31,32 q-18,-2 -28,-16 q-10,14 -34,16z" fill="#6b3a1e"/><circle cx="-11" cy="3" r="4.5" fill="#263445"/><circle cx="11" cy="3" r="4.5" fill="#263445"/><path d="M-11,13 Q0,26 11,13z" fill="#fff" stroke="#263445" stroke-width="3"/>';
const casaCofre = (x, y, valor, v, esconde, larg = 100) => `<g transform="translate(${x},${y})"><rect x="${-larg / 2}" y="-44" width="${larg}" height="88" rx="16" fill="#22384f" stroke="#7fa3c4" stroke-width="4"/>${esconde ? tx(0, 16, '?', 44, '#ffd83d') : v ? `<g class="vpula">${moeda(valor, larg > 80 ? 30 : 25)}</g>` : semMoeda(larg > 80 ? 26 : 22)}${etiqueta(0, 60, larg > 95 ? `casa do ${valor}` : `vale ${valor}`, null, larg > 95 ? 14 : 12)}</g>`;
const fundoCofre = op => { const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640; return `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#dff3f5"/><path d="M${x0},300 H${x0 + W} V480 H${x0}z" fill="#b9dfe3"/>`; };
const setaVai = (x1, x2, y, on = true) => `<g class="vaium"><path d="M${x1},${y} C${x1 - 6},${y - 40} ${x2 + 6},${y - 40} ${x2 + 2},${y - 6}" fill="none" stroke="#ff8a00" stroke-width="7" stroke-linecap="round"/><path d="M${x2},${y + 4} l-10,-15 h22z" fill="#ff8a00"/>${etiqueta((x1 + x2) / 2, y - 36, 'vai 1', on ? 1 : null, 14)}</g>`;

// entradas: [moeda da Ana, moeda da Bia, moeda que vem da direita]
export function cenaCofre([a, b, vem], sai, op = {}) {
  const tres = vem !== null && vem !== undefined, s = (a || 0) + (b || 0) + (vem || 0), esc = sai === null, cx = tres ? 372 : 440;
  let c = fundoCofre(op);
  [[a, anaRosto, 'Ana', 74], [b, biaRosto(1), 'Bia', 190]].forEach(([v, r, nome, x], k) => {
    c += parte(op, k, v ? `${nome} põe uma moeda` : `${nome} sem moeda`, `${alvo(x - 52, 66, 104, 238, op, k)}<g transform="translate(${x},218)">${r}</g><g transform="translate(${x},122)">${op.leia ? tx(0, 14, '?', 40, '#2f4d6b') : v ? moeda(1, 30) : semMoeda(28)}</g>${etiqueta(x, 284, op.leia ? nome : `${nome}: ${v}`, op.leia ? null : v, 16)}`);
  });
  if (tres) c += parte(op, 2, vem ? 'vem uma moeda' : 'não vem moeda', `${alvo(530, 100, 104, 204, op, 2)}<path d="M622,184 H560" stroke="${vem ? '#ff8a00' : '#9fb0c2'}" stroke-width="7" stroke-linecap="round"/><path d="M544,184 l18,-11 v22z" fill="${vem ? '#ff8a00' : '#9fb0c2'}"/><g transform="translate(590,146)">${op.leia ? tx(0, 12, "?", 34, "#2f4d6b") : vem ? moeda(1, 26) : semMoeda(24)}</g>${op.leia ? etiqueta(582, 284, "vem") : etiqueta(582, 284, `vem: ${vem}`, vem, 16)}`);
  c += `<rect x="${cx - 128}" y="110" width="256" height="172" rx="26" fill="#48698a" stroke="#2f4d6b" stroke-width="6"/><circle cx="${cx - 104}" cy="272" r="0"/>${casaCofre(cx - 58, 180, 2, s >= 2, esc)}${casaCofre(cx + 58, 180, 1, s % 2, esc)}`;
  if (!esc && !op.leia && s >= 2) c += setaVai(cx + 56, cx - 56, 112);
  else c += tx(cx, 84, 'COFRE', 24, '#2f4d6b');
  if (!esc && !op.leia) c += `<rect x="${cx - 86}" y="294" width="172" height="38" rx="19" fill="#fff"/>${tx(cx, 321, `${s} = ${s >> 1}${s % 2}`, 24, '#d97a00')}`;
  return c;
}
// cofre de 4 casas (e a quinta, do 16): op.A e op.B são listas de bits, da casa do 8 para a do 1
export function cenaCofre4(_, __, op = {}) {
  const { A, B, esconde } = op, n = A.length, xs = Array.from({ length: n + 1 }, (_, j) => 156 + j * (404 / n)), larg = 404 / n - 12;
  const vai = Array(n + 1).fill(0); for (let j = n - 1; j >= 0; j--) vai[j] = (A[j] + B[j] + vai[j + 1]) >> 1;
  const num = l => l.reduce((t, v) => t * 2 + v, 0), r = num(A) + num(B);
  let c = fundoCofre(op);
  [[A, 'Ana', 46, anaRosto], [B, 'Bia', 122, biaRosto(1)]].forEach(([l, nome, y, rosto]) => { c += `<g transform="translate(44,${y}) scale(.62)">${rosto}</g>${op.semNum ? '' : tx(98, y + 9, num(l), 28)}` + l.map((v, j) => `<g transform="translate(${xs[j + 1]},${y})">${v ? moeda(2 ** (n - 1 - j), 25) : semMoeda(20)}</g>`).join(''); });
  c += `<rect x="${xs[0] - larg / 2 - 12}" y="196" width="${xs[n] - xs[0] + larg + 24}" height="124" rx="24" fill="#48698a" stroke="#2f4d6b" stroke-width="6"/>${tx(54, 246, 'cofre', 18, '#2f4d6b')}${tx(54, 280, esconde ? '?' : r, 36, '#d97a00')}`;
  xs.forEach((x, j) => { c += casaCofre(x, 248, 2 ** (n - j), (r >> (n - j)) & 1, esconde, larg); });
  if (!esconde) for (let j = 0; j < n; j++) if (vai[j]) c += `<g class="vaium"><path d="M${xs[j + 1]},196 Q${(xs[j] + xs[j + 1]) / 2},164 ${xs[j] + 6},190" fill="none" stroke="#ff8a00" stroke-width="6" stroke-linecap="round"/><path d="M${xs[j]},200 l-6,-15 l18,3z" fill="#ff8a00"/></g>`;
  return c;
}
// placar do jogo: a mesma dupla de números pode ser somada (gols no total) ou comparada (quem ganhou)
export function cenaPlacar(_, __, op = {}) {
  const { a, b, ordem, esconde } = op, x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, comp = ordem === 1, ganhou = v => comp && !esconde && v;
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#9fd8ff"/><rect x="${x0}" y="230" width="${W}" height="260" fill="#5dbb63"/>`;
  for (let x = x0; x < x0 + W; x += 120) c += `<rect x="${x}" y="230" width="60" height="260" fill="#54ad5a"/>`;
  c += `<path d="M150,250 V330 M490,250 V330" stroke="#5d6874" stroke-width="16"/><rect x="70" y="22" width="500" height="236" rx="24" fill="#22384f" stroke="#0f2236" stroke-width="6"/>`;
  [[a, 'TIME A', 190, '#e2467f', a > b], [b, 'TIME B', 450, '#8b4fd8', b > a]].forEach(([v, nome, x, cor, w]) => {
    c += `<g transform="translate(${x},62)"><rect x="-70" y="-20" width="140" height="38" rx="12" fill="${cor}"/>${tx(0, 9, nome, 24, '#fff')}</g><rect x="${x - 58}" y="92" width="116" height="92" rx="14" fill="#0b1826"/>${tx(x, 162, v, 68, '#ffd83d')}`;
    if (ganhou(w)) c += `<g class="vpula" transform="translate(${x + (x < 300 ? -84 : 84)},120)"><path d="M-26,-26 h52 q0,40 -26,44 q-26,-4 -26,-44z" fill="#ffcc13" stroke="#d9a400" stroke-width="4"/><path d="M0,18 v16 M-16,38 h32" stroke="#d9a400" stroke-width="8" stroke-linecap="round"/></g>`;
  });
  c += tx(320, 158, '×', 46, '#cfe2f3') + `<rect x="130" y="198" width="380" height="46" rx="14" fill="${comp ? '#8b4fd8' : '#0097a7'}"/>${tx(320, 230, esconde ? '?' : comp ? (a > b ? 'A GANHOU' : a < b ? 'B GANHOU' : 'EMPATE') : `TOTAL DE GOLS: ${a + b}`, 28, '#fff')}`;
  return c;
}

// ---------- TV: o videogame e a antena chegam juntos, o controle escolhe quem aparece ----------
// entradas: [videogame ligado, antena ligada, controle]
const telaJogo = `<rect x="-120" y="-76" width="240" height="152" fill="#2b2f77"/><path d="M-120,52 h240 v24 h-240z" fill="#4bb35f"/><path d="M-50,52 v-26 h44 v26z M34,14 h60 v12 h-60z" fill="#e07b39"/><g transform="translate(-84,34)"><rect x="-11" y="-20" width="22" height="26" rx="6" fill="#ffcc13"/><circle cx="4" cy="-10" r="3" fill="#263445"/><path d="M-8,6 v10 M8,6 v10" stroke="#263445" stroke-width="6"/><animateTransform attributeName="transform" type="translate" values="-84,34;-28,-12;20,34;64,-6;64,-6;-84,34" dur="3.4s" repeatCount="indefinite"/></g>${[[-28, 4], [48, -8], [78, -8]].map(([x, y]) => `<circle cx="${x}" cy="${y - 22}" r="7" fill="#ffd83d"/>`).join('')}`;
const telaTv = `<rect x="-120" y="-76" width="240" height="152" fill="#9fe0a8"/><rect x="-120" y="20" width="240" height="56" fill="#5dbb63"/><path d="M-100,20 v-50 h56 v50" fill="none" stroke="#fff" stroke-width="6"/><g><circle r="15" fill="#fff" stroke="#263445" stroke-width="3"/><path d="M0,-6 l6,5 l-3,7 h-6 l-3,-7z" fill="#263445"/><animateTransform attributeName="transform" type="translate" values="80,46;-10,10;-74,-4;-74,-4;80,46" dur="3s" repeatCount="indefinite"/></g>`;
const semSinal = `<rect x="-120" y="-76" width="240" height="152" fill="#27313d"/>${tx(0, 8, 'sem imagem', 26, '#9fb0c2')}`;
export function cenaTv([jogo, antena, ctrl], sai, op = {}) {
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, on = ctrl ? antena : jogo;
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#f3e9ff"/><rect x="${x0}" y="292" width="${W}" height="190" fill="#c9a77c"/><rect x="${x0}" y="284" width="${W}" height="12" fill="#b08a5c"/>`;
  const fio = (y, v, usa) => `<path d="M146,${y} C210,${y} 200,${y < 150 ? 120 : 176} 262,${y < 150 ? 130 : 160}" fill="none" stroke="${v ? COR.um : COR.zero}" stroke-width="${usa ? 11 : 6}" ${usa ? '' : 'stroke-dasharray="10 9" opacity=".6"'} stroke-linecap="round"/>`;
  c += fio(82, jogo, !ctrl) + fio(208, antena, ctrl);
  c += parte(op, 0, jogo ? 'videogame ligado' : 'videogame desligado', `${alvo(14, 24, 140, 120, op, 0)}<rect x="28" y="56" width="112" height="46" rx="10" fill="#3b4a78"/><circle cx="120" cy="79" r="7" fill="${jogo ? '#7dff9a' : '#6b7690'}"/><path d="M44,70 h40" stroke="#6f7fb5" stroke-width="5"/>${tx(84, 46, 'videogame', 17)}${etiqueta(84, 122, jogo ? 'ligado' : 'desligado', jogo, 14)}`);
  c += parte(op, 1, antena ? 'antena ligada' : 'antena desligada', `${alvo(14, 154, 140, 122, op, 1)}<path d="M84,226 V196 M84,196 L54,172 M84,196 L114,172" stroke="#5d6874" stroke-width="7" stroke-linecap="round"/><circle cx="54" cy="172" r="6" fill="#5d6874"/><circle cx="114" cy="172" r="6" fill="#5d6874"/><rect x="52" y="208" width="64" height="24" rx="8" fill="#3b4a78"/>${tx(84, 164, 'antena', 17)}${etiqueta(84, 254, antena ? 'ligada' : 'desligada', antena, 14)}`);
  c += `<path d="M330,262 h140 l14,24 h-168z" fill="#3d4754"/><rect x="258" y="44" width="284" height="196" rx="20" fill="#263445"/><svg x="280" y="66" width="240" height="152" viewBox="-120 -76 240 152">${sai === null ? `<rect x="-120" y="-76" width="240" height="152" fill="#eafff0"/>${tx(0, 24, '?', 72, '#148a32')}` : !on ? semSinal : ctrl ? telaTv : telaJogo}</svg>${tx(400, 34, 'tela', 17)}`;
  c += parte(op, 2, `controle em ${ctrl}`, `${alvo(554, 96, 80, 184, op, 2)}<rect x="562" y="112" width="64" height="150" rx="18" fill="#3d4754"/>${[0, 1].map(k => `<circle cx="594" cy="${148 + k * 56}" r="21" fill="${ctrl === k ? '#ffcc13' : '#6b7690'}" stroke="#fff" stroke-width="${ctrl === k ? 4 : 0}"/>${tx(594, 157 + k * 56, k, 24, ctrl === k ? '#263445' : '#fff')}`).join('')}${etiqueta(570, 310, `controle: ${ctrl}`, ctrl, 14)}`);
  return c;
}

// ---------- elevador: um número em binário leva a cabine ao andar ----------
// entradas (tela viva): [vale 2, vale 1]. op.andar/op.de: andar atual e anterior; op.painel: 'luzes' | 'teclas' | 'pedido'
let ultimoAndar = 0;
export function cenaElevador(ents, sai, op = {}) {
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, painel = op.painel || 'luzes', bits = ents.length > 1 && ents[0] !== null;
  const andar = op.andar ?? (bits ? ents[0] * 2 + ents[1] : 0), nA = op.andares || 4, h = 300 / nA, yDe = a => 24 + (nA - 1 - a) * h, de = op.de ?? (op.parado ? andar : ultimoAndar);
  if (!op.parado) ultimoAndar = andar;
  const esc = sai === null;
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#e4edf6"/><rect x="${x0}" y="324" width="${W}" height="160" fill="#b9c7d5"/><rect x="24" y="14" width="236" height="312" rx="12" fill="#c98d5f"/><rect x="112" y="24" width="84" height="300" fill="#3d4754"/><path d="M154,24 V324" stroke="#7a8796" stroke-width="3"/>`;
  for (let a = 0; a < nA; a++) { const y = yDe(a); if (a) c += `<path d="M24,${y + h} H260" stroke="#8a5a33" stroke-width="${nA > 8 ? 1.5 : 5}"/>`; if (nA <= 8 || a % 5 === 0) c += `<circle cx="68" cy="${y + h / 2}" r="${nA > 8 ? 13 : 20}" fill="#fff"/>${tx(68, y + h / 2 + (nA > 8 ? 6 : 9), a, nA > 8 ? 16 : 25)}`; if (nA <= 8) c += `<rect x="212" y="${y + h / 2 - 16}" width="34" height="32" rx="4" fill="#ffe9a8" stroke="#fff" stroke-width="3"/>`; }
  if (painel === 'pedido') { const y = yDe(op.pedido); c += `<rect x="112" y="${y + 2}" width="84" height="${h - 4}" fill="none" stroke="#ff8a00" stroke-width="4" stroke-dasharray="8 6"/>`; }
  const hc = Math.max(h - 8, 26), cab = `<rect x="118" y="0" width="72" height="${hc}" rx="8" fill="#cfe2f3" stroke="#fff" stroke-width="4"/>${nA <= 8 ? `<path d="M154,4 V${hc - 4}" stroke="#8fa6bd" stroke-width="3"/><circle cx="154" cy="${hc / 2 - 8}" r="11" fill="#f6c9a0"/><path d="M142,${hc / 2 - 8} q0,-14 12,-14 q12,0 12,14 q-12,-8 -24,0z" fill="#6b3a1e"/><path d="M139,${hc - 5} v-14 q0,-12 15,-12 q15,0 15,12 v14z" fill="#0097a7"/>` : ''}`;
  const yA = yDe(andar) + (h - hc) / 2, yB = yDe(de) + (h - hc) / 2;
  c += esc ? `<circle cx="154" cy="172" r="34" fill="#fff"/>${tx(154, 187, '?', 42, '#148a32')}` : `<g transform="translate(0,${yA})">${de !== andar ? `<animateTransform attributeName="transform" type="translate" values="0,${yB};0,${yA}" dur="${(0.35 + 0.25 * Math.min(4, Math.abs(de - andar))).toFixed(2)}s" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .2 1"/>` : ''}${cab}</g>`;
  if (painel === 'pedido') { // compara o andar pedido com o andar atual
    const s = Math.sign(op.pedido - andar), cor = s ? '#ff8a00' : '#1fa463';
    c += `<rect x="296" y="24" width="320" height="292" rx="26" fill="#fff" stroke="#9fb0c2" stroke-width="4"/>${[['A: pedido', op.pedido, 376], ['B: está no', andar, 536]].map(([t, v, x]) => `${tx(x, 62, t, 19, '#52749b')}<rect x="${x - 44}" y="76" width="88" height="68" rx="14" fill="#0b1826"/>${tx(x, 126, v, 46, '#ffd83d')}`).join('')}`;
    c += esc ? tx(456, 252, '?', 76, '#148a32') : s ? `<g transform="translate(400,226) scale(1,${s})"><path d="M0,-52 L42,2 H18 V46 H-18 V2 H-42z" fill="${cor}"/></g>${tx(520, 238, s > 0 ? 'SOBE' : 'DESCE', 36, cor)}` : `<circle cx="396" cy="222" r="42" fill="${cor}"/><path d="M376,222 l14,16 l28,-32" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${tx(520, 234, 'PARADO', 32, cor)}`;
    return c;
  }
  if (nA > 4) return c + tx(456, 180, op.andares + ' andares', 34, '#52749b');
  if (!bits && painel !== 'teclas') c += '<g transform="translate(80,0)">';
  c += `<rect x="296" y="24" width="${painel === 'teclas' ? 320 : 150}" height="292" rx="26" fill="#d6e0ea" stroke="#9fb0c2" stroke-width="4"/>`;
  if (painel === 'teclas') { // o aluno pressiona uma tecla e sai o número dela
    const t = op.tecla ?? null;
    c += tx(376, 60, 'teclas', 20, '#52749b') + [0, 1, 2, 3].map(k => { const x = 338 + (k % 2) * 76, y = 122 + (k < 2 ? 1 : 0) * 84, on = t === k; return `<circle cx="${x}" cy="${y}" r="31" fill="${on ? COR.um : '#fff'}" stroke="${on ? '#b35c00' : '#9fb0c2'}" stroke-width="5"/>${tx(x, y + 11, k, 32, on ? '#fff' : COR.texto)}`; }).join('');
    c += tx(532, 60, 'número', 20, '#52749b') + [0, 1].map(k => { const v = t === null ? 0 : (t >> (1 - k)) & 1, x = 500 + k * 66; return `<rect x="${x - 28}" y="110" width="56" height="56" rx="14" fill="${esc ? '#fff' : v ? COR.um : COR.zero}"/>${tx(x, 151, esc ? '?' : v, 36, esc ? '#148a32' : '#fff')}${tx(x, 196, k ? 'vale 1' : 'vale 2', 15, '#52749b')}`; }).join('') + (t === null ? '' : etiqueta(532, 246, `tecla ${t}`, 1, 18));
    return c;
  }
  c += tx(371, 56, 'painel', 20, '#52749b') + [3, 2, 1, 0].map((k, i) => { const y = 94 + i * 60, on = !esc && andar === k; return `<circle cx="371" cy="${y}" r="25" fill="${on ? '#ffd83d' : '#fff'}" stroke="${on ? '#d9a400' : '#9fb0c2'}" stroke-width="4"/>${on ? `<circle cx="371" cy="${y}" r="34" fill="none" stroke="#ffd83d" stroke-width="6" opacity=".5"/>` : ''}${tx(371, y + 9, k, 25)}`; }).join('') + (bits ? '' : '</g>');
  if (bits) c += ents.map((v, k) => parte(op, k, `vale ${k ? 1 : 2}: ${v}`, `${alvo(470, 36 + k * 142, 146, 126, op, k)}<rect x="482" y="${48 + k * 142}" width="122" height="102" rx="20" fill="#fff" stroke="#9fb0c2" stroke-width="4"/><rect x="512" y="${58 + k * 142}" width="62" height="56" rx="14" fill="${v ? COR.um : COR.zero}"/>${tx(543, 99 + k * 142, v, 38, '#fff')}${tx(543, 140 + k * 142, k ? 'vale 1' : 'vale 2', 18)}`)).join('');
  return c;
}

// ---------- micro-ondas: o relógio é feito de risquinhos. op.digito é o desenho pronto do número ----------
export function cenaMicro(_, sai, op = {}) {
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640;
  return `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#ffeede"/><rect x="${x0}" y="286" width="${W}" height="200" fill="#d9b48c"/><rect x="${x0}" y="280" width="${W}" height="12" fill="#c1966a"/><rect x="50" y="44" width="540" height="240" rx="24" fill="#eef2f6" stroke="#9fb0c2" stroke-width="5"/><path d="M86,284 v12 M554,284 v12" stroke="#5d6874" stroke-width="20"/><rect x="74" y="68" width="304" height="192" rx="18" fill="#2b3442"/><rect x="92" y="84" width="268" height="160" rx="12" fill="${op.ligado === false ? '#3a4656' : '#ffdf9a'}"/><ellipse cx="226" cy="222" rx="96" ry="13" fill="#cfe2f3"/><g transform="translate(226,192)"><path d="M-46,-22 h92 l-12,46 h-68z" fill="#e2467f"/><path d="M-46,-22 h92" stroke="#fff" stroke-width="7"/>${[[-26, -34], [-6, -42], [14, -36], [30, -30], [-14, -28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#fff8e0" stroke="#eac877" stroke-width="2"/>`).join('')}</g><rect x="366" y="96" width="12" height="136" rx="6" fill="#9fb0c2"/><rect x="404" y="70" width="166" height="152" rx="14" fill="#1d1414"/><g transform="translate(487,146) scale(.62)">${op.digito || ''}</g>${tx(487, 252, op.legenda || 'segundos', 18, '#52749b')}`;
}

// ---------- tempo: a onda que se desenha enquanto o aluno mexe ----------
// amostras: uma foto dos valores a cada toque. linhas: [[nome, campo, cor]]
export function ondaViva(x, y, W, amostras, linhas, passos = 14) {
  const hs = amostras.slice(-passos), x1 = x + 118, w = (W - 134) / passos, alt = linhas.length > 3 ? 23 : linhas.length > 2 ? 28 : 40;
  let c = `<rect x="${x}" y="${y}" width="${W}" height="${linhas.length * alt + 12}" rx="16" fill="#fff" stroke="#c9d6e3" stroke-width="3"/>`;
  linhas.forEach(([nome, campo, cor], k) => {
    const yb = y + 6 + (k + 1) * alt - 6, h = alt > 30 ? 25 : alt > 25 ? 17 : 14, Y = v => yb - (v ? h : 0);
    c += `${k % 2 ? '' : `<rect x="${x + 3}" y="${y + 4 + k * alt}" width="${W - 6}" height="${alt}" rx="10" fill="#eef4fa"/>`}${alt > 25 ? tx(x1 - 14, yb + 4, '0', 14, '#52749b') + tx(x1 - 14, yb - h + 6, '1', 14, '#52749b') : ''}`;
    c += tx(x + 14, yb - 4, nome, nome.length > 9 ? 13 : 16, '#52749b', 'start') + `<path d="M${x1},${yb} H${x + W - 12}" stroke="#e3ebf3" stroke-width="3"/>`;
    if (!hs.length) return;
    let d = `M${x1},${Y(hs[0][campo])}`;
    hs.forEach((a, i) => { d += ` V${Y(a[campo])} H${x1 + (i + 1) * w}`; });
    c += `<path d="${d}" fill="none" stroke="${cor}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x1 + hs.length * w}" cy="${Y(hs.at(-1)[campo])}" r="7" fill="${cor}" stroke="#fff" stroke-width="2.5"/>`;
  });
  return c;
}
export const maoCena = (x, y) => `<g class="mao-fantasma" style="--x:${x}px;--y:${y}px"><circle r="26" class="mao-anel"/><path d="M0,0 l24,58 l9,-24 l24,-6 z" class="mao-ponta"/></g>`;
// parte da cena que o aluno pode pressionar: op.toca[k] traz a classe e o nome que o jogo escuta
export const tocavel = (op, k, x, y, w, h, corpo) => { const t = op.toca && op.toca[k], g = op.guia === k; return `<g ${t || ''}>${g ? `<rect class="vdica" x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="none" stroke="#ff8a00" stroke-width="6" stroke-dasharray="14 8"/>` : ''}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>${corpo}</g>`; };

// quem dança: braço levantado = 1, abaixado = 0, null = escondido
const dancarino = (x, y, rosto, cor, v, s = 1) => { const c = v ? COR.um : COR.zero; return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14,96 V138 M14,96 V138" stroke="#3d4754" stroke-width="15" stroke-linecap="round"/><path d="M-28,44 q28,-16 56,0 l8,60 h-72z" fill="${cor}"/><path d="M-28,52 L-46,88" stroke="${cor}" stroke-width="15" stroke-linecap="round"/>${v === null ? '' : `<path d="${v ? 'M28,52 L58,8 V-34' : 'M28,52 L48,90'}" fill="none" stroke="${cor}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${v ? 58 : 50}" cy="${v ? -44 : 98}" r="17" fill="${c}" stroke="#fff" stroke-width="3"/>${tx(v ? 58 : 50, v ? -37 : 105, v, 20, '#fff')}`}${rosto}</g>`; };
const tambor = (x, y, bate) => `<g transform="translate(${x},${y})">${bate ? '<circle cy="-6" r="66" fill="#ffcc13" opacity=".35"/><path d="M-62,-52 l-14,-14 M62,-52 l14,-14 M0,-70 v-18" stroke="#ff8a00" stroke-width="7" stroke-linecap="round"/>' : ''}<path d="M-50,-18 V34 q50,26 100,0 V-18z" fill="#e2467f"/><path d="M-50,-10 L-25,42 L0,-4 L25,42 L50,-10" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><ellipse cy="-18" rx="50" ry="19" fill="#fff4dc" stroke="#b3305f" stroke-width="5"/><g transform="translate(0,${bate ? 0 : -16}) rotate(${bate ? 0 : -8})"><path d="M8,-26 L58,-66" stroke="#8a5a2e" stroke-width="8" stroke-linecap="round"/><circle cx="6" cy="-24" r="9" fill="#8a5a2e"/></g></g>`;
const oculos = '<g fill="none" stroke="#263445" stroke-width="3"><circle cx="-12" cy="3" r="9"/><circle cx="12" cy="3" r="9"/></g>';

// ---------- aula de dança: a Bia só copia a professora quando o tambor bate ----------
// entradas: [braço da professora, braço guardado pela Bia]; op.modo 'copia' | 'contrario' | 'conta'
export function cenaDanca([dado, q], sai, op = {}) {
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, modo = op.modo || 'copia', onda = op.onda, base = onda ? 230 : 300, esc = sai === null, s = onda ? 0.98 : 1.18, y = onda ? 74 : 100;
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#ffeef6"/><rect x="${x0}" y="${base - 38}" width="${W}" height="520" fill="#d9b48c"/><path d="M${x0},${base - 38} H${x0 + W}" stroke="#c1966a" stroke-width="6"/>`;
  c += `<rect x="24" y="10" width="592" height="${base - 74}" rx="14" fill="#e3f3fb" stroke="#b9d5e6" stroke-width="5"/><path d="M60,${base - 80} L190,20 M110,${base - 80} L240,20" stroke="#fff" stroke-width="12" opacity=".8"/>`;
  const nomeBia = (x, v, t) => etiqueta(x, base - 6, t, v, 15), braco = v => (v ? 'levantado' : 'abaixado');
  if (modo === 'copia') {
    c += tocavel(op, 'dado', 26, 12, 190, base + 2, dancarino(108, y, `${anaRosto}${oculos}`, '#8b4fd8', dado, s) + etiqueta(118, base - 6, `professora: ${dado}`, dado, 15));
    c += dancarino(514, y, biaRosto(1), '#0097a7', esc ? null : q, s) + (esc ? `<rect x="452" y="${y + 36 * s}" width="128" height="${106 * s}" rx="24" fill="#fff" stroke="#1fa463" stroke-width="4" stroke-dasharray="10 7"/>${tx(516, y + 36 * s + 82, '?', 74, '#148a32')}${etiqueta(520, base - 6, 'Bia', null, 15)}` : nomeBia(520, q, `Bia: ${q}`));
  } else if (modo === 'contrario') {
    if (!op.semBalao) c += `<g transform="translate(30,${onda ? 30 : 56})"><rect width="190" height="104" rx="24" fill="#fff" stroke="#e2467f" stroke-width="4"/><path d="M186,58 l34,14 l-36,8z" fill="#fff" stroke="#e2467f" stroke-width="4"/>${tx(95, 34, 'na próxima batida:', 17, '#6b7c93')}${tx(95, 62, 'o contrário!', 23, '#e2467f')}${tx(95, 90, `${q} vira ${esc ? '?' : 1 - q}`, 21)}</g>`;
    c += dancarino(514, y, biaRosto(1), '#0097a7', q, s) + nomeBia(520, q, `Bia: ${q}`);
  } else {
    const n = q; // duas dançarinas: vale 2 e vale 1
    c += [[84, anaRosto, '#e07b39', n >> 1, 'Ana: vale 2'], [500, biaRosto(1), '#0097a7', n & 1, 'Bia: vale 1']].map(([x, r, cor, v, t]) => dancarino(x, y, r, cor, esc ? null : v, s) + etiqueta(x + 8, base - 6, t, esc ? null : v, 15)).join('');
    c += `<g transform="translate(292,${onda ? 20 : 34})"><rect x="-74" width="148" height="54" rx="16" fill="#263445"/>${tx(0, 38, esc ? 'número ?' : `número ${n}`, 24, '#ffcc13')}</g>`;
  }
  const xt = modo === 'conta' ? 292 : modo === 'contrario' ? 330 : 312, permite = op.pode !== undefined;
  c += tocavel(op, 'pulso', xt - 84, base - 142, 168, 152, tambor(xt, base - 62, op.bate) + etiqueta(xt, base - 6, op.auto ? 'toca sozinho' : 'tambor', op.auto ? 1 : null, 15));
  if (permite) c += tocavel(op, 'pode', xt - 96, 14, 98, 82, `<rect x="${xt - 88}" y="18" width="82" height="58" rx="12" fill="${op.pode ? COR.um : COR.zero}" stroke="#fff" stroke-width="4"/>${tx(xt - 47, 46, op.pode ? 'PODE' : 'NÃO', 21, '#fff')}${tx(xt - 47, 65, 'copiar', 14, '#fff')}`)
    + tocavel(op, 'zera', xt + 4, 14, 98, 82, `<rect x="${xt + 12}" y="${op.zera ? 21 : 18}" width="82" height="58" rx="24" fill="${op.zera ? '#a82a5b' : '#e2467f'}" stroke="#fff" stroke-width="4"/>${tx(xt + 53, 46, 'APITO', 18, '#fff')}${tx(xt + 53, 65, 'abaixar', 14, '#fff')}${op.zera ? `<path d="M${xt + 100},30 l16,-8 M${xt + 102},46 h18 M${xt + 100},62 l16,8" stroke="#e2467f" stroke-width="5" stroke-linecap="round"/>` : ''}`);
  if (onda) c += ondaViva(14, 243, 612, onda, op.linhas);
  if (op.guia) c += op.guia === 'dado' ? maoCena(140, y + 70) : op.guia === 'pode' ? maoCena(xt - 47, 50) : op.guia === 'zera' ? maoCena(xt + 53, 50) : maoCena(xt + 10, base - 60);
  return c;
}

// ---------- tambor com velocidade: quantas batidas em 1 segundo ----------
export function cenaRitmo([hz], sai, op = {}) {
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, dur = 1 / hz, seg = 2, xa = 40, px = 280, passos = seg * hz, t = String(hz).replace('.', ',');
  const borrao = !!op.borrao; let d = `M${xa},296`;
  for (let k = 0; k < Math.max(1, passos); k++) { const a = xa + k * dur * px; d += ` V252 H${a + (op.led ? dur / 2 * px : Math.min(dur / 2 * px, 60))} V296 H${Math.min(xa + seg * px, a + dur * px)}`; }
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#ffeef6"/><rect x="${x0}" y="196" width="${W}" height="300" fill="#d9b48c"/>`;
  const vaivem = `dur="${dur}s" repeatCount="indefinite"`;
  c += op.placa ? `<rect x="60" y="24" width="280" height="160" rx="14" fill="#1f6b3a" stroke="#14522b" stroke-width="4"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<rect x="${84 + k * 30}" y="172" width="18" height="12" fill="#ffcc13"/>`).join('')}<path d="M136,92 H200" stroke="#ffcc13" stroke-width="6" stroke-dasharray="10 8" class="fluxo"/><rect x="82" y="68" width="58" height="44" rx="10" fill="#dfe6ee" stroke="#9fb0c2" stroke-width="3"/>${tx(111, 98, 'TUM', 16, '#e2467f')}${tx(111, 134, 'clock', 18, '#fff')}<rect x="200" y="48" width="108" height="92" rx="8" fill="#263445"/>${tx(254, 102, 'FPGA', 24, '#fff')}` : op.led ? `<rect x="120" y="30" width="180" height="160" rx="24" fill="#263445"/><g transform="translate(210,118) scale(1.5)"><g class="${borrao ? '' : 'fpisca'}" ${borrao ? 'opacity=".12"' : `style="animation-duration:${dur}s"`}><circle cy="-10" r="34" fill="#ffcc13" opacity=".35"/><path d="M-20,18 V-10 a20,20 0 0 1 40,0 V18z" fill="#ffd83d" stroke="#d9a400" stroke-width="3"/></g><path d="M-20,18 V-10 a20,20 0 0 1 40,0 V18z" fill="none" stroke="#7a8796" stroke-width="3"/><path d="M-10,22 v18 M10,22 v18" stroke="#9fb0c2" stroke-width="5"/>${borrao ? tx(0, 12, '?', 34, '#fff') : ''}</g>`
    : `<circle cx="210" cy="124" r="74" fill="#ffcc13" opacity="0"><animate attributeName="opacity" values=".55;0;0" keyTimes="0;.3;1" ${vaivem}/></circle><g transform="translate(210,138) scale(1.25)"><path d="M-50,-18 V34 q50,26 100,0 V-18z" fill="#e2467f"/><path d="M-50,-10 L-25,42 L0,-4 L25,42 L50,-10" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><ellipse cy="-18" rx="50" ry="19" fill="#fff4dc" stroke="#b3305f" stroke-width="5"/><g><animateTransform attributeName="transform" type="rotate" values="0 58 -66;-26 58 -66;0 58 -66" keyTimes="0;.5;1" ${vaivem}/><path d="M8,-26 L58,-66" stroke="#8a5a2e" stroke-width="8" stroke-linecap="round"/><circle cx="6" cy="-24" r="9" fill="#8a5a2e"/></g></g>`;
  c += `<rect x="372" y="34" width="216" height="140" rx="24" fill="#fff" stroke="#c9d6e3" stroke-width="4"/>${tx(480, 108, op.esconde ? '?' : op.numero || t, op.numero && op.numero.length > 3 ? 54 : 72, op.esconde ? '#148a32' : '#d97a00')}${op.nota ? `<rect x="374" y="3" width="212" height="28" rx="14" fill="#0097a7"/>${tx(480, 23, op.nota, 16, '#fff')}` : ''}${op.nome ? `<rect x="140" y="164" width="140" height="28" rx="14" fill="#fff" stroke="#c9d6e3" stroke-width="2"/>${tx(210, 184, op.nome, 17)}` : ''}${tx(480, 152, op.unidade || (op.led ? 'piscadas por segundo' : 'batidas por segundo'), 17, '#52749b')}`;
  if (borrao) return c + `<rect x="14" y="212" width="612" height="122" rx="16" fill="#fff" stroke="#c9d6e3" stroke-width="3"/><path d="${Array.from({ length: 70 }, (_, k) => `M${44 + k * 8},232 V296`).join('')}" stroke="#ff8a00" stroke-width="5"/>${tx(320, 322, op.neutro ? '1 segundo do clock' : '1 segundo: tantas batidas que vira um borrão', 17, '#52749b')}`;
  c += `<rect x="14" y="212" width="612" height="122" rx="16" fill="#fff" stroke="#c9d6e3" stroke-width="3"/>${[0, 1, 2].map(k => `<path d="M${xa + k * px},222 V306" stroke="#9fb0c2" stroke-width="3" stroke-dasharray="6 5"/>${tx(xa + k * px, 326, k + ' s', 16, '#52749b', k === 0 ? 'start' : k === 2 ? 'end' : 'middle')}`).join('')}<path d="${d}" fill="none" stroke="#c9d6e3" stroke-width="5" stroke-linejoin="round"/><svg x="${xa - 4}" y="220" width="${seg * px + 8}" height="86" viewBox="${xa - 4} 220 ${seg * px + 8} 86"><g><clipPath id="cr${op.id || 0}"><rect x="${xa - 4}" y="220" width="0" height="86"><animate attributeName="width" from="0" to="${seg * px + 8}" dur="${seg}s" repeatCount="indefinite"/></rect></clipPath><path d="${d}" clip-path="url(#cr${op.id || 0})" fill="none" stroke="#ff8a00" stroke-width="7" stroke-linejoin="round"/></g></svg>`;
  return c;
}

// ---------- ônibus: o botão PARE liga o aviso, a porta desliga ----------
// entradas: [botão PARE pressionado, porta aberta]; saída: aviso aceso
export function cenaOnibus([s, r], sai, op = {}) {
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, onda = op.onda, base = onda ? 232 : 316, y = onda ? 92 : 134, esc = sai === null;
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#ffd98a"/><rect x="${x0}" y="${base - 12}" width="${W}" height="500" fill="#5d6874"/><rect x="24" y="84" width="118" height="${base - 150}" rx="14" fill="#bfe3ff" stroke="#fff" stroke-width="6"/><path d="M40,${base - 80} L110,96" stroke="#fff" stroke-width="10" opacity=".7"/><path d="M${x0},70 H${x0 + W}" stroke="#b9c3ce" stroke-width="9"/>`;
  c += `<rect x="150" y="8" width="300" height="50" rx="12" fill="#1d1414" stroke="#3d4754" stroke-width="4"/>${tx(300, 41, esc ? '?' : 'PARADA SOLICITADA', esc ? 32 : 24, esc ? '#7dff9a' : sai ? '#ff9a1f' : '#5a3d28')}${sai ? '<rect x="144" y="2" width="312" height="62" rx="16" fill="none" stroke="#ff9a1f" stroke-width="4" opacity=".55"/>' : ''}`;
  if (!esc) c += etiqueta(544, 34, sai ? 'aviso: 1' : 'aviso: 0', sai, 17);
  // passageira com a mão no botão só enquanto pressiona
  c += `<path d="M330,66 V${base - 10}" stroke="#e8b400" stroke-width="13"/>`;
  c += `<g transform="translate(${onda ? 230 : 212},${y + (onda ? 22 : 6)}) scale(${onda ? 0.82 : 1})"><path d="M-14,92 V${onda ? 142 : base - y - 14} M14,92 V${onda ? 142 : base - y - 14}" stroke="#3d4754" stroke-width="15" stroke-linecap="round"/><path d="M-28,42 q28,-16 56,0 l8,56 h-72z" fill="#0097a7"/><path d="${s ? 'M28,52 L76,54 L98,40' : 'M28,52 L48,88'}" fill="none" stroke="#0097a7" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${s ? 102 : 50}" cy="${s ? 38 : 94}" r="11" fill="#a9714b"/>${biaRosto(1)}</g>`;
  c += tocavel(op, 's', 288, y - 10, 124, 104, `<rect x="304" y="${y + 4}" width="52" height="66" rx="12" fill="#e8b400" stroke="#b38900" stroke-width="3"/><circle cx="330" cy="${y + 38}" r="20" fill="${s ? '#12743f' : '#1fa463'}" stroke="#fff" stroke-width="3"/>${tx(330, y + 43, 'PARE', 12, '#fff')}${etiqueta(382, y + 76, s ? '1' : '0', s, 16)}`);
  const p = `<rect x="484" y="72" width="132" height="${base - 84}" rx="8" fill="${r ? '#9fe0a8' : '#8fa6bd'}" stroke="#3d4754" stroke-width="6"/>`;
  c += tocavel(op, 'r', 474, 62, 152, base - 60, p + (r ? `<path d="M487,${base - 40} h126 v26 h-126z" fill="#b9c3ce"/><rect x="487" y="75" width="18" height="${base - 90}" fill="#d9e6f2" stroke="#3d4754" stroke-width="3"/><rect x="595" y="75" width="18" height="${base - 90}" fill="#d9e6f2" stroke="#3d4754" stroke-width="3"/>` : `<path d="M550,72 V${base - 12}" stroke="#3d4754" stroke-width="5"/><rect x="498" y="88" width="42" height="${base - 150}" rx="6" fill="#d9efff"/><rect x="560" y="88" width="42" height="${base - 150}" rx="6" fill="#d9efff"/>`) + etiqueta(550, base - 28, r ? 'porta aberta: 1' : 'porta: 0', r, 14));
  if (onda) c += ondaViva(14, 243, 612, onda, op.linhas);
  if (op.guia) c += op.guia === 's' ? maoCena(330, y + 38) : maoCena(550, 150);
  return c;
}

// ---------- foto: o celular guarda o que estava na frente no momento do clique ----------
// entradas: [cachorro acordado, cachorro na foto]
export function cenaFoto([dado, q], sai, op = {}) {
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, onda = op.onda, chao = onda ? 190 : 246, esc = sai === null, fy = onda ? 18 : 40;
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#cfeeff"/><rect x="${x0}" y="${chao - 30}" width="${W}" height="600" fill="#8fd19a"/><circle cx="${x0 + W - 40}" cy="24" r="26" fill="#ffd83d"/>`;
  c += tocavel(op, 'dado', 14, onda ? 60 : 112, 190, onda ? 168 : 186, `<ellipse cx="100" cy="${chao + 6}" rx="84" ry="14" fill="#6cb87a"/><g transform="translate(98,${chao}) scale(1.12)">${dado ? cachorro(true) : cachorro(false).replaceAll('fill:#fff', 'fill:#52749b')}</g>${etiqueta(106, chao + 28, dado ? 'acordado: 1' : 'dormindo: 0', dado, 15)}`);
  // celular com o botão de tirar foto
  const cy = onda ? 114 : 158;
  c += tocavel(op, 'pulso', 232, cy - 92, 124, 196, `${op.bate ? `<path d="M226,${cy - 60} L132,${cy - 90} V${cy + 90} L226,${cy + 30}z" fill="#fffbe0" opacity=".85"/><circle cx="246" cy="${cy - 62}" r="30" fill="#fff" opacity=".9"/>` : ''}<rect x="248" y="${cy - 84}" width="92" height="164" rx="16" fill="#263445"/><rect x="256" y="${cy - 68}" width="76" height="92" rx="6" fill="#cfeeff"/><g transform="translate(288,${cy + 10}) scale(.5)">${dado ? cachorro(true) : cachorro(false).replaceAll('fill:#fff', 'fill:#52749b')}</g><circle cx="294" cy="${cy + 52}" r="19" fill="#fff"/><circle cx="294" cy="${cy + 52}" r="14" fill="${op.bate ? '#a82a5b' : '#e2467f'}"/>${etiqueta(294, cy + 94, 'clique', null, 15)}`);
  // foto guardada
  c += `<path d="M372,${cy - 10} h22" stroke="#52749b" stroke-width="7" stroke-linecap="round"/><path d="M406,${cy - 10} l-16,-11 v22z" fill="#52749b"/><g transform="translate(424,${fy}) rotate(2)"><rect width="190" height="${onda ? 176 : 204}" rx="8" fill="#fff" stroke="#c9d6e3" stroke-width="3"/><rect x="12" y="12" width="166" height="${onda ? 128 : 150}" fill="${esc ? '#eafff0' : '#cfeeff'}"/>${esc ? tx(95, onda ? 102 : 112, '?', 70, '#148a32') : `<rect x="12" y="${onda ? 104 : 124}" width="166" height="${onda ? 36 : 38}" fill="#8fd19a"/><g transform="translate(${q ? 88 : 72},${onda ? 124 : 146}) scale(${q ? 0.95 : 0.78})">${q ? cachorro(true) : cachorro(false).replaceAll('fill:#fff', 'fill:#52749b')}</g>`}</g>${etiqueta(516, fy + (onda ? 162 : 186), esc ? 'foto' : `foto guardada: ${q}`, esc ? null : q, 16)}`;
  if (onda) c += ondaViva(14, 243, 612, onda, op.linhas);
  if (op.guia) c += op.guia === 'dado' ? maoCena(112, chao - 40) : maoCena(296, cy + 52);
  return c;
}

const bola = (x, y, v, r = 24) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${v ? COR.um : COR.zero}" stroke="#fff" stroke-width="4"/>${tx(x, y + r * 0.42, v, r * 1.15, '#fff')}`;

// ---------- armário de 4 gavetas: um pulso guarda as quatro bolinhas juntas ----------
// op.d: bolinhas em cima; op.q: guardadas; op.cad: undefined ou 0/1 (cadeado aberto = carga)
export function cenaGavetas(_, sai, op = {}) {
  if (op.oito) return `<rect width="640" height="340" fill="#fff3de"/><rect y="290" width="640" height="60" fill="#d9b48c"/><rect x="12" y="84" width="616" height="212" rx="14" fill="#a9714b" stroke="#7d4f30" stroke-width="5"/>${tx(320, 54, '8 gavetas, todas com 1', 26, '#52749b')}${[128, 64, 32, 16, 8, 4, 2, 1].map((v, i) => `<rect x="${23 + i * 75}" y="100" width="69" height="130" rx="8" fill="#d99f5c" stroke="#7d4f30" stroke-width="4"/><circle cx="${57 + i * 75}" cy="148" r="25" fill="${COR.um}" stroke="#fff" stroke-width="4"/>${tx(57 + i * 75, 158, 1, 28, '#fff')}<rect x="${43 + i * 75}" y="198" width="28" height="9" rx="4" fill="#7d4f30"/>${tx(57 + i * 75, 268, v, 24, '#fff')}`).join('')}`;
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, d = [...op.d].map(Number), q = [...op.q].map(Number), esc = sai === null, n = q.reduce((t, b) => t * 2 + b, 0), tem = op.cad !== undefined;
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#fff3de"/><rect x="${x0}" y="300" width="${W}" height="190" fill="#d9b48c"/>`;
  c += `<rect x="24" y="132" width="${tem ? 404 : 404}" height="184" rx="14" fill="#a9714b" stroke="#7d4f30" stroke-width="5"/>${tx(226, 24, 'o que vai entrar', 17, '#52749b')}`;
  d.forEach((v, i) => {
    const x = 76 + i * 100;
    c += tocavel(op, 'd' + i, x - 42, 34, 84, 74, bola(x, 70, v, 27)) + `<path d="M${x},${op.bate ? 104 : 102} v${op.bate ? 24 : 16}" stroke="${v ? COR.um : COR.zero}" stroke-width="6" stroke-linecap="round"/><path d="M${x},130 l-9,-13 h18z" fill="${v ? COR.um : COR.zero}"/>`;
    c += `<rect x="${x - 43}" y="150" width="86" height="116" rx="8" fill="${op.bate && (!tem || op.cad) ? '#ffdf9a' : '#d99f5c'}" stroke="#7d4f30" stroke-width="4"/><rect x="${x - 32}" y="160" width="64" height="62" rx="8" fill="#fff8ec"/>${esc ? tx(x, 206, '?', 40, '#148a32') : bola(x, 191, q[i], 23)}<rect x="${x - 15}" y="236" width="30" height="10" rx="5" fill="#7d4f30"/>${tx(x, 294, `vale ${8 >> i}`, 17, '#fff')}`;
  });
  c += tocavel(op, 'pulso', 446, tem ? 118 : 96, 180, tem ? 84 : 106, `<g transform="translate(0,${op.bate ? 4 : 0})"><rect x="458" y="${tem ? 126 : 112}" width="156" height="70" rx="20" fill="#00737f"/><rect x="458" y="${tem ? 120 : 106}" width="156" height="66" rx="20" fill="#0097a7"/>${tx(536, tem ? 151 : 137, 'GUARDAR', 23, '#fff')}${tx(536, tem ? 173 : 159, 'um pulso', 15, '#d8f6fa')}</g>`);
  if (tem) c += tocavel(op, 'carga', 446, 14, 180, 98, `<g transform="translate(494,66)"><path d="M-20,-8 V-24 a20,20 0 0 1 40,0 ${op.cad ? '' : 'V-8'}" fill="none" stroke="#5d6874" stroke-width="9" ${op.cad ? 'transform="translate(0,-8) rotate(-20 -20 -8)"' : ''}/><rect x="-32" y="-10" width="64" height="46" rx="10" fill="${op.cad ? COR.um : COR.zero}"/>${tx(0, 23, op.cad, 28, '#fff')}</g>${tx(536, 60, op.cad ? 'aberto' : 'trancado', 19, '#52749b', 'start')}`);
  c += `<rect x="458" y="216" width="156" height="98" rx="18" fill="#263445"/>${tx(536, 246, 'número guardado', 15, '#cfe2f3')}${tx(536, 298, esc || op.semNum ? '?' : n, 48, '#ffcc13')}`;
  if (op.guia) c += op.guia === 'carga' ? maoCena(500, 70) : op.guia === 'pulso' ? maoCena(560, tem ? 152 : 140) : maoCena(80 + Number(op.guia.slice(1)) * 100, 72);
  return c;
}

// ---------- letreiro: as luzes andam uma casa a cada pulso ----------
// op.q: as 4 luzes; op.ent: quem vai entrar; op.sai: quem acabou de sair
export function cenaLetreiro(_, sai, op = {}) {
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, q = [...op.q].map(Number), esc = sai === null, X = i => 214 + i * 108;
  const luz = (v, r = 38) => `<circle r="${r + 12}" fill="#ffcc13" opacity="${v ? 0.28 : 0}"/><circle r="${r}" fill="${v ? COR.um : COR.zero}" stroke="${v ? '#ffe49a' : '#7fa6e8'}" stroke-width="5"/>${tx(0, 13, v, 36, '#fff')}`;
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#1d2b4a"/>${[[40, 30], [600, 26], [320, 16], [-80, 70], [720, 90], [180, 300], [500, 316]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".8"/>`).join('')}`;
  c += `<rect x="152" y="58" width="${4 * 108 + 24}" height="152" rx="26" fill="#0f1a30" stroke="#e2467f" stroke-width="7"/>`;
  c += [0, 1, 2, 3].map(i => tx(X(i), 88, `casa ${i + 1}`, 16, '#b8c6dd')).join('');
  c += q.map((v, i) => `<g transform="translate(${X(i)},148)">${esc ? `<circle r="38" fill="#eafff0" stroke="#1fa463" stroke-width="4"/>${tx(0, 14, '?', 40, '#148a32')}` : `<g>${op.bate ? '<animateTransform attributeName="transform" type="translate" from="-108,0" to="0,0" dur=".24s"/>' : ''}${luz(v)}</g>`}</g>${i < 3 ? `<path d="M${X(i) + 48},148 h8 l-4,-6 m4,6 l-4,6" stroke="#b8c6dd" stroke-width="3" fill="none"/>` : ''}`).join('');
  c += tocavel(op, 'ent', 18, 56, 122, 158, `${tx(78, 88, 'entra', 17, '#cfe2f3')}<g transform="translate(78,148)">${luz(op.ent || 0, 33)}</g>${tx(78, 208, 'a próxima', 13, '#9fb6cc')}<path d="M120,148 h18 M142,148 l-12,-9 v18z" stroke="#ffcc13" fill="#ffcc13" stroke-width="5"/>`);
  c += tocavel(op, 'pulso', 228, 228, 184, 88, `<g transform="translate(0,${op.bate ? 4 : 0})"><rect x="240" y="246" width="160" height="60" rx="20" fill="#00737f"/><rect x="240" y="240" width="160" height="58" rx="20" fill="#0097a7"/>${tx(320, 277, 'PULSO', 24, '#fff')}</g>`) + tx(424, 276, 'todas andam 1 casa', 16, '#cfe2f3', 'start');
  if (op.guia) c += op.guia === 'ent' ? maoCena(84, 152) : maoCena(340, 270);
  return c;
}

// ---------- catraca do show: cada pessoa que passa é um pulso e soma 1 ----------
// op.q: os 4 bits; op.bate: alguém está passando; op.zera: mostra o botão ZERAR; op.onda: história das 4 luzes
export const pessoa = (x, y, cor, pele, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-10,44 V72 M10,44 V72" stroke="#3d4754" stroke-width="11" stroke-linecap="round"/><path d="M-20,8 q20,-12 40,0 l5,42 h-50z" fill="${cor}"/><circle cy="-14" r="20" fill="${pele}"/><path d="M-20,-16 q0,-20 20,-20 q20,0 20,20 q-20,-10 -40,0z" fill="#3b2418"/><circle cx="3" cy="-11" r="2.6" fill="#263445"/><circle cx="13" cy="-11" r="2.6" fill="#263445"/><path d="M3,-3 q6,5 11,0" stroke="#263445" stroke-width="2.4" fill="none"/></g>`;
const CORES_P = ['#e07b39', '#0097a7', '#8b4fd8', '#1fa463', '#2f80ed', '#e2467f'], PELES = ['#f6c9a0', '#a9714b', '#d9a066', '#7d4f30'];
export function cenaCatraca(_, sai, op = {}) {
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, q = [...op.q].map(Number), n = q.reduce((t, b) => t * 2 + b, 0), onda = op.onda, base = onda ? 218 : 300, esc = sai === null, k0 = op.passou ?? n, py = base - 74;
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#2a1f4a"/>${[[60, 60], [330, 24], [220, 90], [-80, 40], [700, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".8"/>`).join('')}<rect x="${x0}" y="${base - 4}" width="${W}" height="480" fill="#4a3f6b"/>`;
  c += `<rect x="34" y="14" width="246" height="${onda ? 46 : 60}" rx="14" fill="#e2467f" stroke="#ffd83d" stroke-width="5"/>${tx(157, onda ? 46 : 54, 'SHOW HOJE', onda ? 26 : 30, '#fff')}`;
  // fila: quando alguém passa, todos andam um lugar
  const anda = op.bate ? '<animateTransform attributeName="transform" type="translate" from="-62,0" to="0,0" dur=".24s"/>' : '';
  c += `<g>${anda}${[0, 1, 2].map(i => pessoa(176 - i * 62, py, CORES_P[(k0 + i) % 6], PELES[(k0 + i) % 4])).join('')}</g>`;
  if (k0 > 0) c += `<g>${op.bate ? '<animateTransform attributeName="transform" type="translate" from="-90,0" to="0,0" dur=".24s"/>' : ''}${pessoa(330, py, CORES_P[(k0 + 5) % 6], PELES[(k0 + 3) % 4])}</g>`;
  c += tocavel(op, 'pulso', 206, base - 120, 106, 126, `<rect x="240" y="${base - 74}" width="42" height="74" rx="10" fill="#9fb0c2" stroke="#5d6874" stroke-width="4"/><g transform="translate(261,${base - 46}) rotate(${op.bate ? 60 : 0})"><path d="M0,0 V-46 M0,0 L-40,23 M0,0 L40,23" stroke="#e8edf3" stroke-width="9" stroke-linecap="round"/><circle r="11" fill="#5d6874"/></g>${etiqueta(261, base - 100, 'catraca', op.bate ? 1 : null, 15)}`);
  // painel com o número e as 4 luzes
  c += `<rect x="386" y="14" width="240" height="${onda ? 192 : 226}" rx="20" fill="#0f1a30" stroke="#52749b" stroke-width="5"/>${tx(506, 40, 'já entraram', 16, '#b8c6dd')}${tx(506, onda ? 98 : 104, esc ? '?' : n, onda ? 58 : 64, '#ffcc13')}`;
  q.forEach((v, i) => { const x = 422 + i * 56, y = onda ? 144 : 160; c += `${v && !esc ? `<circle cx="${x}" cy="${y}" r="29" fill="#ff8a00" opacity=".3"/>` : ''}<circle cx="${x}" cy="${y}" r="22" fill="${esc ? '#eafff0' : v ? COR.um : COR.zero}" stroke="#fff" stroke-width="3"/>${tx(x, y + 9, esc ? '?' : v, 25, esc ? '#148a32' : '#fff')}${tx(x, y + 46, `vale ${8 >> i}`, 14, '#b8c6dd')}`; });
  if (op.zera) c += tocavel(op, 'zera', 420, base - 56, 172, 58, `<rect x="430" y="${base - 48}" width="152" height="44" rx="16" fill="#e0475a" stroke="#fff" stroke-width="3"/>${tx(506, base - 19, 'ZERAR', 21, '#fff')}`);
  if (onda) c += ondaViva(14, 228, 612, onda, [['vale 1', 'b0', '#e2467f'], ['vale 2', 'b1', '#0f7f8c'], ['vale 4', 'b2', '#8a5a2b'], ['vale 8', 'b3', '#3d4754']], 17);
  if (op.guia) c += op.guia === 'zera' ? maoCena(520, base - 24) : maoCena(262, base - 44);
  return c;
}

// ---------- o caminho do clock até o LED: conta 13,5 milhões, troca o LED, começa de novo ----------
export function cenaDivisor(_, sai, op = {}) {
  const x0 = op.larga ? -140 : 0, W = op.larga ? 940 : 640, esc = op.esconde;
  let c = `<rect x="${x0}" y="-140" width="${W}" height="620" fill="#dff3e6"/><rect x="${x0 + 14}" y="${op.larga ? -20 : 14}" width="${W - 28}" height="${op.larga ? 372 : 312}" rx="22" fill="#1f6b3a" stroke="#14522b" stroke-width="5"/>`;
  c += `<path d="M150,126 H232 M416,126 H478" stroke="#ffcc13" stroke-width="7" stroke-dasharray="11 9" class="fluxo"/><path d="M232,126 l-14,-10 v20z M480,126 l-14,-10 v20z" fill="#ffcc13"/>`;
  c += `<rect x="30" y="76" width="124" height="100" rx="16" fill="#dfe6ee" stroke="#9fb0c2" stroke-width="4"/>${tx(92, 114, 'CLOCK', 22, '#0b7285')}${tx(92, 138, '27 milhões', 16)}${tx(92, 158, 'por segundo', 14, '#52749b')}`;
  c += `<rect x="232" y="60" width="184" height="132" rx="16" fill="#263445" stroke="#cfe2f3" stroke-width="4"/>${tx(324, 88, 'CONTADOR', 19, '#cfe2f3')}<rect x="250" y="104" width="148" height="30" rx="10" fill="#0f1a30"/><rect x="250" y="104" width="0" height="30" rx="10" fill="#ff8a00"><animate attributeName="width" values="0;148" dur="${op.bit24 ? 0.62 : 0.5}s" repeatCount="indefinite"/></rect>${tx(324, 156, esc ? 'conta até ?' : op.bit24 ? 'o bit 24 muda a cada' : 'conta até', 15, '#cfe2f3')}${esc ? '' : tx(324, 178, op.bit24 ? '16,8 milhões' : '13,5 milhões', 18, '#ffcc13')}`;
  c += `<rect x="484" y="52" width="126" height="148" rx="18" fill="#0f1a30"/><g transform="translate(547,128) scale(1.45)"><g class="fpisca" style="animation-duration:${op.bit24 ? 1.24 : 1}s"><circle cy="-10" r="32" fill="#ffcc13" opacity=".35"/><path d="M-20,18 V-10 a20,20 0 0 1 40,0 V18z" fill="#ffd83d"/></g><path d="M-20,18 V-10 a20,20 0 0 1 40,0 V18z" fill="none" stroke="#d9a400" stroke-width="3"/></g>${tx(547, 188, 'LED', 17, '#fff')}`;
  c += `<rect x="60" y="222" width="520" height="86" rx="16" fill="#fff"/><path d="M90,284 V244 H205 V284 H320 V244 H435 V284 H550" fill="none" stroke="#ff8a00" stroke-width="7" stroke-linejoin="round"/>${op.metades === false ? '' : `${tx(148, 272, op.bit24 ? '0,6 s' : 'meio s', 16, '#52749b')}${tx(262, 272, op.bit24 ? '0,6 s' : 'meio s', 16, '#52749b')}`}${tx(205, 302, op.bit24 ? '1,2 segundo' : '1 segundo', 15, '#148a32')}${tx(435, 302, op.bit24 ? '1,2 segundo' : '1 segundo', 15, '#148a32')}`;
  return c;
}
