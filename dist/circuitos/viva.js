// Tabela viva: cada linha da tabela verdade é uma cena que o aluno vê (amigos votando, casa com alarme).
// Primeiro a lógica (sem tela, para poder ser testada), depois os desenhos.
//
// modos:
//   'mexer'     → mexe nas entradas até a saída chegar no alvo
//   'descobrir' → acha todos os jeitos; cada jeito novo vira uma linha da tabela
//   'linha'     → uma linha por vez: a cena mostra a linha, o aluno diz o que sai
import { COR, ZONA } from './arte.js';
import { cenaCaminho, cenaGuarda, cenaCuidado, cenaChip, cenaMemorias, cenaControle } from './cenas-placa.js';
import { cenaGincana, cenaJornada } from './cenas-gincana.js';
import { cenaZap } from './cenas-codigo.js';
import { cenaQuarto, cenaPorta, cenaRua, cenaBau } from './cenas-estados.js';
import { cenaCasa, cenaCantina, cenaCofre, cenaCofre4, cenaPlacar, cenaTv, cenaElevador, cenaMicro, cenaDanca, cenaRitmo, cenaOnibus, cenaFoto, cenaGavetas, cenaLetreiro, cenaCatraca, cenaDivisor } from './cenas.js';

export const entsDe = (r, n) => Array.from({ length: n }, (_, k) => (r >> (n - 1 - k)) & 1);
export const linhaDe = ents => ents.reduce((t, v) => t * 2 + v, 0);

export function novaViva(t) {
  const total = 2 ** t.n, dadas = t.dadas || [];
  const fila = t.modo === 'linha' ? Array.from({ length: total }, (_, r) => r).filter(r => !dadas.includes(r)) : [];
  const ents = t.modo === 'linha' ? entsDe(fila[0], t.n) : [...(t.inicio || Array(t.n).fill(0))];
  const prontas = new Set(t.modo === 'linha' ? dadas : t.modo === 'descobrir' ? [linhaDe(ents)] : []);
  return { ents, fila, i: 0, prontas, nova: null, mostra: false, erro: false, mexeu: 0, repetidos: 0 };
}
export function mexerViva(t, st, k) {
  st.ents[k] = 1 - st.ents[k]; st.mexeu++;
  const r = linhaDe(st.ents); st.nova = null;
  if (t.modo === 'descobrir') { if (st.prontas.has(r)) st.repetidos++; else { st.prontas.add(r); st.nova = r; st.repetidos = 0; } }
}
export const venceuViva = (t, st) => (t.modo === 'mexer' ? t.alvo(st.ents, t.f(st.ents)) : t.modo === 'descobrir' ? st.prontas.size === 2 ** t.n : st.i >= st.fila.length);
export function responderViva(t, st, v) {
  if (v !== t.f(st.ents)) { st.erro = true; return false; }
  st.erro = false; st.mostra = true; st.nova = st.fila[st.i]; st.prontas.add(st.nova);
  return true;
}
export function avancarViva(t, st) {
  st.i++; st.nova = null;
  if (st.i < st.fila.length) { st.mostra = false; st.ents = entsDe(st.fila[st.i], t.n); }
}
// qual entrada mexer para chegar mais rápido num jeito que ainda falta
export function dicaViva(t, st) {
  const ini = linhaDe(st.ents), fila = [[ini, null]], vistos = new Set([ini]);
  while (fila.length) {
    const [r, k0] = fila.shift();
    if (k0 !== null && (t.modo === 'mexer' ? t.alvo(entsDe(r, t.n), t.f(entsDe(r, t.n))) : !st.prontas.has(r))) return k0;
    for (let k = 0; k < t.n; k++) { const v = r ^ (1 << (t.n - 1 - k)); if (!vistos.has(v)) { vistos.add(v); fila.push([v, k0 === null ? k : k0]); } }
  }
  return null;
}

// ---------- desenhos ----------
const tx = (x, y, t, tam, cor = COR.texto, anc = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anc}" style="font:900 ${tam}px var(--ui);fill:${cor}">${t}</text>`;
const chip = (x, y, v, tam = 44) => `<g transform="translate(${x},${y})"><rect x="${-tam / 2}" y="${-tam / 2}" width="${tam}" height="${tam}" rx="${tam / 4}" fill="${v === null ? '#fff' : v ? COR.um : COR.zero}" ${v === null ? 'stroke="#148a32" stroke-width="3" stroke-dasharray="6 5"' : ''}/>${tx(0, tam * 0.2, v === null ? '?' : v, tam * 0.58, v === null ? '#148a32' : '#fff')}</g>`;

const GENTE = [
  { nome: 'Ana', pele: '#f6c9a0', cabelo: '#6b3a1e', camisa: '#e2467f', calca: '#3b4a78', tipo: 'longo' },
  { nome: 'Bia', pele: '#a9714b', cabelo: '#2a1a14', camisa: '#1fa463', calca: '#5a4a8a', tipo: 'coque' },
  { nome: 'Caio', pele: '#eebd93', cabelo: '#d08a2e', camisa: '#0097a7', calca: '#3f4c5a', tipo: 'curto' },
];
// pessoa de pé, com os pés em (0,0). voto: 1 levanta a plaquinha, 0 deixa embaixo, null sem plaquinha
function pessoa(p, voto) {
  const cab = {
    longo: ['<path d="M-35,-166 q0,-38 35,-38 q35,0 35,38 v44 q-8,10 -16,2 h-38 q-8,8 -16,-2z" />', '<path d="M-31,-166 q2,-32 31,-32 q29,0 31,32 q-18,-2 -28,-16 q-10,14 -34,16z"/>'],
    coque: ['<circle cx="0" cy="-208" r="16"/><path d="M-34,-160 q-4,-44 34,-44 q38,0 34,44z"/>', '<path d="M-31,-166 q0,-32 31,-32 q31,0 31,32 q-31,-18 -62,0z"/>'],
    curto: ['<path d="M-33,-158 q-6,-46 33,-46 q39,0 33,46z"/>', '<path d="M-32,-164 q-2,-36 32,-37 q36,1 32,37 q-8,-14 -16,-18 q-20,8 -40,2 q-6,6 -8,16z"/>'],
  }[p.tipo];
  const braco = (d, extra = '') => `<path d="${d}" fill="none" stroke="${p.camisa}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>${extra}`;
  const plaquinha = (x, y, v) => `<g transform="translate(${x},${y})"><rect x="-4" y="0" width="8" height="42" rx="3" fill="#b98a5e"/><rect x="-43" y="-28" width="86" height="42" rx="10" fill="${v ? COR.um : COR.zero}" stroke="#fff" stroke-width="4"/>${tx(0, 1, v ? 'QUERO' : 'NÃO', v ? 20 : 22, '#fff')}</g>`;
  return `<ellipse cx="0" cy="2" rx="44" ry="8" fill="#000" opacity=".16"/><g fill="${p.cabelo}">${cab[0]}</g>
    <path d="M-15,-58 V-8 M15,-58 V-8" stroke="${p.calca}" stroke-width="22"/><path d="M-30,0 v-6 q2,-9 14,-9 h14 v15z M30,0 v-6 q-2,-9 -14,-9 h-14 v15z" fill="#fff" stroke="#9fb0c0" stroke-width="2"/>
    ${braco('M-26,-106 Q-42,-86 -36,-62', `<circle cx="-35" cy="-54" r="8.5" fill="${p.pele}"/>`)}
    <path d="M-32,-100 q0,-18 18,-18 h28 q18,0 18,18 l3,48 h-70z" fill="${p.camisa}"/><path d="M-11,-119 q11,14 22,0z" fill="${p.pele}"/><rect x="-9" y="-134" width="18" height="18" fill="${p.pele}"/>
    <circle cx="-31" cy="-160" r="7" fill="${p.pele}"/><circle cx="31" cy="-160" r="7" fill="${p.pele}"/><circle cx="0" cy="-160" r="31" fill="${p.pele}"/><g fill="${p.cabelo}">${cab[1]}</g>
    <g fill="#263445"><circle cx="-11" cy="-158" r="4"/><circle cx="11" cy="-158" r="4"/></g><circle cx="-19" cy="-148" r="5" fill="#e2467f" opacity=".25"/><circle cx="19" cy="-148" r="5" fill="#e2467f" opacity=".25"/>
    ${voto === 0 ? '<path d="M-7,-143 H7" stroke="#263445" stroke-width="3.5" stroke-linecap="round"/>' : '<path d="M-10,-147 Q0,-132 10,-147z" fill="#fff" stroke="#263445" stroke-width="3" stroke-linejoin="round"/>'}
    ${voto === 1 ? `<g class="vbraco">${plaquinha(56, -180, 1)}${braco('M26,-106 Q56,-104 56,-134', `<circle cx="56" cy="-141" r="9" fill="${p.pele}"/>`)}</g>`
    : voto === 0 ? `${braco('M26,-104 Q34,-70 52,-50')}${plaquinha(54, -78, 0)}<circle cx="54" cy="-46" r="9" fill="${p.pele}"/>`
    : braco('M26,-106 Q42,-86 36,-62', `<circle cx="35" cy="-54" r="8.5" fill="${p.pele}"/>`)}`;
}
const alvoToque = (x, y, w, h, op, k) => `${op.dica === k ? `<rect class="vdica" x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="none" stroke="#ffcc13" stroke-width="7" stroke-dasharray="14 8"/>` : ''}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`;
const clicavel = (op, k, nome, corpo) => `<g class="vent${op.clicavel ? ' clicavel' : ''}" data-i="${k}" ${op.clicavel ? `role="button" tabindex="0" aria-label="${nome}"` : ''}>${corpo}</g>`;

export function cenaCinema(ents, sai, op = {}) {
  const passo = op.passo || 190, X = k => 320 - 14 + (k - 1) * passo, on = sai === 1, placa = op.placa || ['HOJE NÃO', 'VÃO!'];
  const lampadas = Array.from({ length: 13 }, (_, i) => [118 + i * 33.7, 14]).concat(Array.from({ length: 13 }, (_, i) => [118 + i * 33.7, 82]));
  let c = `<rect x="-300" y="-60" width="1240" height="420" fill="#2a3566"/><rect x="-300" y="120" width="1240" height="180" fill="#3d4a86"/>
    ${[[-90, 40], [30, 24], [60, 90], [612, 34], [700, 80], [590, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".8"/>`).join('')}
    <rect x="-140" y="130" width="190" height="180" fill="#232c55"/><rect x="600" y="150" width="190" height="160" fill="#232c55"/>${[[-110, 160], [-60, 160], [0, 160], [-110, 210], [0, 210], [625, 180], [675, 180], [725, 230]].map(([x, y]) => `<rect x="${x}" y="${y}" width="26" height="30" rx="3" fill="#ffd98a" opacity=".75"/>`).join('')}
    <rect x="70" y="60" width="500" height="250" fill="#8e3148"/><rect x="70" y="60" width="500" height="50" fill="#6f2337"/>
    ${[[96, '#ffb020', '#e2467f'], [478, '#4cc3d9', '#8b4fd8']].map(([x, a, b]) => `<rect x="${x}" y="128" width="66" height="96" rx="4" fill="#fff"/><rect x="${x + 5}" y="133" width="56" height="86" fill="${a}"/><circle cx="${x + 33}" cy="168" r="17" fill="${b}"/><path d="M${x + 5},219 l22,-34 l14,18 l8,-10 l12,26z" fill="#263445" opacity=".7"/>`).join('')}
    <rect x="196" y="120" width="248" height="190" rx="6" fill="#4a1626"/>${[204, 326].map(x => `<rect x="${x}" y="128" width="110" height="182" rx="4" fill="${on ? '#ffe9a8' : '#7d93b5'}"/><path d="M${x + 14},300 L${x + 70},128 h22 L${x + 36},300z" fill="#fff" opacity=".25"/>`).join('')}
    <rect x="-300" y="306" width="1240" height="140" fill="#8a94a6"/><rect x="-300" y="306" width="1240" height="7" fill="#b9c1cf"/><path d="M204,313 L150,360 H490 L436,313z" fill="#c43b56"/>
    <rect x="100" y="4" width="440" height="88" rx="14" fill="#f2b632"/><rect x="128" y="24" width="384" height="48" rx="8" fill="${on ? '#fffbe8' : '#4a4152'}"/>
    <g class="${on ? 'vpisca' : ''}">${lampadas.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="${on ? '#fffbe0' : '#a87a1c'}" ${on ? `style="animation-delay:${(i % 2) * -0.4}s"` : ''}/>`).join('')}</g>
    ${tx(320, 58, sai === null ? (op.pergunta || '?') : placa[sai], 30, on ? '#c2185b' : '#e9dff0')}`;
  ents.forEach((v, k) => {
    const p = GENTE[k];
    c += clicavel(op, k, `${p.nome}: ${v ? 'quer' : 'não quer'}`, `${alvoToque(X(k) - 62, 100, 168, 242, op, k)}<g transform="translate(${X(k)},334)">${pessoa(p, v)}</g>`);
  });
  if (op.falas) op.falas.forEach(([k, t, atraso]) => { const w = t.length * 11 + 30; c += `<g opacity="0"><set attributeName="opacity" to="1" begin="${atraso}s" fill="freeze"/><g transform="translate(${X(k)},106)"><rect x="${-w / 2}" y="-22" width="${w}" height="40" rx="16" fill="#fff" stroke="#c9d6e3" stroke-width="3"/><path d="M-8,16 l8,13 l8,-13z" fill="#fff"/>${tx(0, 5, t, 19)}</g></g>`; });
  return c;
}

export function cenaAlarme(ents, sai, op = {}) {
  const [a, b, d] = ents, toca = sai === 1;
  let c = `<rect width="640" height="340" fill="#1d2b4a"/>${[[40, 40], [130, 90], [250, 30], [600, 60], [560, 130], [90, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".8"/>`).join('')}<path d="M585,24 a24,24 0 1 0 18,37 a19,19 0 1 1 -18,-37z" fill="#f4f1c9"/>
    <rect y="306" width="640" height="34" fill="#3f7d4c"/><path d="M250,340 L268,306 H352 L390,340z" fill="#b9ad95"/>
    <rect x="190" y="130" width="400" height="180" fill="#f0dfc0"/><rect x="190" y="296" width="400" height="14" fill="#bfa67d"/><path d="M165,136 L390,52 L615,136z" fill="#a0523c"/><path d="M165,136 L390,52 L615,136" fill="none" stroke="#7a3a28" stroke-width="8" stroke-linejoin="round"/>`;
  // sirene no telhado
  c += `<g transform="translate(390,56)">${toca ? [44, 66, 88].map((r, i) => `<circle class="vonda" style="animation-delay:${i * 0.2}s" cy="-14" r="${r}" fill="none" stroke="#ff5b5b" stroke-width="5"/>`).join('') : ''}<path d="M-22,0 v-14 a22,22 0 0 1 44,0 v14z" fill="${toca ? '#ff3b3b' : '#8a5a5a'}"/><rect x="-28" y="-2" width="56" height="12" rx="4" fill="#4a5663"/>${toca ? '<path d="M-9,-22 a11,11 0 0 1 9,-8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>' : ''}</g>`;
  c += `<g transform="translate(390,${toca ? 112 : 112})"><rect x="-74" y="-17" width="148" height="34" rx="17" fill="${toca ? '#ff3b3b' : '#fff'}"/>${tx(0, 7, sai === null ? 'sirene: ?' : toca ? 'sirene: TOCA!' : 'sirene: quieta', 19, toca ? '#fff' : COR.texto)}</g>`;
  // A: painel do alarme
  c += clicavel(op, 0, `Alarme ${a ? 'ligado' : 'desligado'}`, `${alvoToque(22, 128, 136, 200, op, 0)}<rect x="84" y="252" width="12" height="62" fill="#6f7b88"/><rect x="34" y="140" width="112" height="116" rx="14" fill="#e9eef4" stroke="#8a96a3" stroke-width="4"/>${tx(90, 164, 'ALARME', 17)}<rect x="56" y="176" width="68" height="34" rx="17" fill="${a ? COR.um : '#aab6c3'}"/><circle cx="${a ? 107 : 73}" cy="193" r="13" fill="#fff"/>${tx(90, 240, a ? 'LIGADO' : 'DESLIGADO', 16, a ? '#b35c00' : '#52749b')}`);
  // B: porta
  c += clicavel(op, 1, `Porta ${b ? 'aberta' : 'fechada'}`, `${alvoToque(224, 168, 164, 146, op, 1)}<rect x="262" y="180" width="86" height="128" fill="#6e4a33"/>${b ? '<rect x="270" y="188" width="70" height="120" fill="#ffe08a"/><path d="M270,188 L228,200 V318 L270,308z" fill="#2f80ed" stroke="#1d5fc0" stroke-width="3"/><circle cx="236" cy="262" r="4" fill="#ffd34d"/>' : '<rect x="270" y="188" width="70" height="120" fill="#2f80ed"/><path d="M280,200 h50 v38 h-50z M280,250 h50 v44 h-50z" fill="none" stroke="#1d5fc0" stroke-width="4"/><circle cx="332" cy="246" r="5" fill="#ffd34d"/>'}<rect x="239" y="147" width="132" height="27" rx="13" fill="#fff"/>${tx(305, 166, b ? 'porta aberta' : 'porta fechada', 16)}`);
  // C: janela
  c += clicavel(op, 2, `Janela ${d ? 'aberta' : 'fechada'}`, `${alvoToque(400, 142, 180, 134, op, 2)}<rect x="440" y="180" width="106" height="84" fill="#6e4a33"/><rect x="447" y="187" width="92" height="70" fill="${d ? '#ffe08a' : '#9cc6ee'}"/>${d ? '<path d="M447,187 L410,176 V268 L447,257z M539,187 L576,176 V268 L539,257z" fill="#bfe0ff" stroke="#fff" stroke-width="5"/>' : '<path d="M493,187 V257 M447,222 H539" stroke="#fff" stroke-width="6"/><path d="M456,214 l20,-20 M502,214 l20,-20" stroke="#fff" stroke-width="4" opacity=".6"/>'}<rect x="432" y="264" width="122" height="9" rx="3" fill="#8a5a3c"/><rect x="421" y="142" width="144" height="27" rx="13" fill="#fff"/>${tx(493, 161, d ? 'janela aberta' : 'janela fechada', 16)}`);
  return c;
}

const CENA = { cinema: cenaCinema, alarme: cenaAlarme, casa: cenaCasa, cantina: cenaCantina, cofre: cenaCofre, cofre4: cenaCofre4, placar: cenaPlacar, tv: cenaTv, elevador: cenaElevador, micro: cenaMicro, danca: cenaDanca, ritmo: cenaRitmo, onibus: cenaOnibus, foto: cenaFoto, gavetas: cenaGavetas, letreiro: cenaLetreiro, catraca: cenaCatraca, divisor: cenaDivisor, quarto: cenaQuarto, porta: cenaPorta, rua: cenaRua, bau: cenaBau, caminho: cenaCaminho, guarda: cenaGuarda, cuidado: cenaCuidado, chip: cenaChip, memorias: cenaMemorias, controle: cenaControle, zap: cenaZap, gincana: cenaGincana, jornada: cenaJornada };
export const desenhaCena = (nome, ents, sai, op) => CENA[nome](ents, sai, op);
// só a cena, sem a faixa: acompanha circuitos, perguntas e montagens
export const soCena = (nome, ents, sai, op = {}) => `<svg viewBox="0 0 640 340" class="mcenario" role="img" aria-label="cena"><defs><clipPath id="sclipe"><rect width="640" height="340" rx="24"/></clipPath></defs><g clip-path="url(#sclipe)">${CENA[nome](ents, sai, op)}</g></svg>`;
// ~N vira N com barra em cima (no SVG e no HTML)
export const barraSvg = s => String(s).replace(/~\(([^)]*)\)/g, '<tspan text-decoration="overline">$1</tspan>').replace(/~(\w)/g, '<tspan text-decoration="overline">$1</tspan>');
export const barraHtml = s => String(s).replace(/~\(([^)]*)\)/g, '<span class="nbar">$1</span>').replace(/~(\w)/g, '<span class="nbar">$1</span>');
// uma cena pode ter mais entradas do que a tela usa: t.mapa diz em qual entrada da cena cai cada entrada da tela
const naCena = (t, ents) => { if (!t.mapa) return ents; const c = [null, null, null]; t.mapa.forEach((i, k) => { c[i] = ents[k]; }); return c; };
// faixa ENTRADA → REGRA → SAÍDA embaixo da cena: a cena vira 0 e 1
function faixa(t, ents, sai, conta) {
  const cx = (x, w, z, corpo) => `<rect x="${x}" y="352" width="${w}" height="104" rx="14" fill="${ZONA[z].fundo}" stroke="${ZONA[z].cor}" stroke-width="2.5" stroke-dasharray="7 5"/><rect x="${x + w / 2 - 44}" y="342" width="88" height="22" rx="11" fill="${ZONA[z].cor}"/>${tx(x + w / 2, 358, { entrada: 'ENTRADA', regra: 'REGRA', saida: 'SAÍDA' }[z], 14, '#fff')}${corpo}`;
  const seta = x => `<path d="M${x},404 h14" stroke="#52749b" stroke-width="5"/><path d="M${x + 22},404 l-11,-8 v16z" fill="#52749b"/>`;
  return `<rect y="340" width="640" height="124" fill="#fff"/>` + cx(6, 256, 'entrada', ents.map((v, k) => { const x = 6 + 256 * (k + 0.5) / t.n; return chip(x, 394, v) + tx(x, 440, t.rot[k], 17); }).join('')) + seta(265)
    + cx(290, 182, 'regra', tx(381, conta ? 398 : 410, barraSvg(t.regra), t.regra.replace(/~/g, '').length > 13 ? 18 : 23, '#5b2ea6') + (conta ? tx(381, 432, conta, conta.length > 14 ? 17 : 19, '#5b2ea6') : '')) + seta(475)
    + cx(500, 134, 'saida', chip(567, 394, sai) + tx(567, 440, t.rot[t.n], 17));
}
// onde a mão-guia aponta em cada cena (por cima de tudo)
const MAO = { cinema: [[104, 292], [294, 292], [484, 292]], alarme: [[98, 200], [312, 270], [500, 238]], casa: [[300, 250], [84, 80], [430, 232]], cofre: [[74, 122], [190, 122], [590, 146]], tv: [[84, 80], [84, 200], [594, 204]], elevador: [[543, 88], [543, 230]] }
// na cantina as cestas mudam de lugar conforme a quantidade
const maoCantina = (n, k) => [164 - (n - 1) * (n > 2 ? 100 : 128) / 2 + k * (n > 2 ? 100 : 128), 214];
export function desenharViva(t, st, op = {}) {
  const esconde = t.modo === 'linha' && !st.mostra, sai = esconde ? null : t.f(st.ents), idx = op.dica === null || op.dica === undefined ? null : t.mapa ? t.mapa[op.dica] : op.dica;
  return `<svg viewBox="0 0 640 464" class="mviva" role="group" aria-label="${t.rot.slice(0, t.n).map((r, k) => `${r}: ${st.ents[k]}`).join(', ')}"><defs><clipPath id="vclipe"><path d="M0,340 V24 a24,24 0 0 1 24,-24 H616 a24,24 0 0 1 24,24 V340z"/></clipPath></defs><g clip-path="url(#vclipe)">${CENA[t.cena](naCena(t, st.ents), sai, { ...op, dica: idx, placa: t.placa, pergunta: t.pergunta, saida: t.saida, ...t.cenaOp })}</g>${op.mao && idx !== null ? op.mao(...(t.cena === 'cantina' ? maoCantina(t.n + (t.cenaOp?.sempre ? 1 : 0), idx) : MAO[t.cena][idx])) : ''}${faixa(t, st.ents, sai, t.conta && t.conta(st.ents))}</svg>`;
}
export function tabelaViva(t, st) {
  const bit = v => `<span class="bmini b${v}">${v}</span>`, atual = linhaDe(st.ents);
  const linhas = Array.from({ length: 2 ** t.n }, (_, r) => {
    const sabe = st.prontas.has(r), ver = t.modo === 'linha' || sabe, ents = entsDe(r, t.n);
    return `<div class="vl${r === atual ? ' agora' : ''}${r === st.nova ? ' nova' : ''}">${t.numeros ? `<i>${r}</i>` : ''}${ents.map(v => (ver ? bit(v) : '<span class="bmini vaz"></span>')).join('')}<b class="vsai">${sabe ? bit(t.f(ents)) : '<span class="bmini vaz">?</span>'}</b></div>`;
  });
  return `<div class="vtab"><div class="vl vcab">${t.numeros ? '<i></i>' : ''}${t.rot.map((x, k) => `<span class="${k === t.n ? 'vsai' : ''}">${x}</span>`).join('')}</div>${linhas.join('')}</div>`;
}

// ---------- figuras paradas ----------
const VOTO = e => (e[0] + e[1] + e[2] >= 2 ? 1 : 0);
export function figViva(nome) {
  const v = /^votos-([01]{3})$/.exec(nome);
  if (v) return `<svg viewBox="0 0 560 270" class="vfig" role="img" aria-label="votos ${v[1]}"><rect width="560" height="270" rx="26" fill="#e8f1ff"/>${[...v[1]].map((x, k) => `<g transform="translate(${82 + k * 180},252)">${pessoa(GENTE[k], Number(x))}</g>`).join('')}</svg>`;
  if (nome === 'dobra') return `<svg viewBox="0 0 560 300" class="vfig" role="img" aria-label="1 entrada: 2 linhas. 2 entradas: 4. 3 entradas: 8. 4 entradas: ?"><rect width="560" height="300" rx="26" fill="#fff"/>${[1, 2, 3, 4].map((n, i) => { const y = 42 + i * 72; return tx(24, y + 8, `${n} entrada${n > 1 ? 's' : ''}`, 23, COR.texto, 'start') + `<path d="M170,${y} h26" stroke="#9fb6cc" stroke-width="5"/><path d="M206,${y} l-13,-8 v16z" fill="#9fb6cc"/>` + (n < 4 ? Array.from({ length: 2 ** n }, (_, k) => `<rect x="${218 + k * 24}" y="${y - 14}" width="18" height="28" rx="5" fill="#8b4fd8"/>`).join('') + tx(480, y + 8, `${2 ** n} linhas`, 23, '#5b2ea6') : tx(236, y + 12, '?', 36, '#148a32')) + (n < 4 ? `<path d="M522,${y + 18} q20,18 0,36" fill="none" stroke="#d97a00" stroke-width="4"/><text x="500" y="${y + 43}" text-anchor="middle" style="font:900 17px var(--ui);fill:#d97a00">× 2</text>` : ''); }).join('')}</svg>`;
  if (nome === 'peso-011') return `<svg viewBox="0 0 420 220" class="vfig" role="img" aria-label="linha 011: 2 mais 1 é 3"><rect width="420" height="220" rx="26" fill="#fff3c4" stroke="#ffcc13" stroke-width="4"/>${[0, 1, 1].map((b, k) => tx(90 + k * 120, 62, [4, 2, 1][k], 38, '#d97a00') + chip(90 + k * 120, 134, b, 88)).join('')}</svg>`;
  if (nome === 'regras4') return `<svg viewBox="0 0 560 300" class="vfig" role="img" aria-label="quatro regras">${[['P · 1', 'P'], ['P · 0', '0'], ['P + 0', 'P'], ['P + 1', '1']].map(([a, z], i) => `<g transform="translate(${10 + (i % 2) * 280},${10 + (i > 1) * 146})"><rect width="260" height="130" rx="22" fill="#f3ebff" stroke="#8b4fd8" stroke-width="4"/>${tx(85, 80, a, 42, '#5b2ea6')}${tx(168, 78, '=', 38, '#7b8a9a')}${tx(212, 80, z, 46, '#148a32')}</g>`).join('')}</svg>`;
  if (nome === 'ordem' || nome === 'ordemp') {
    const p = nome === 'ordemp', cx = p ? 350 : 185, fora = p ? tx(100, 112, 'P', 60) + tx(175, 112, '·', 60, '#148a32') : tx(370, 112, '+', 60, '#148a32') + tx(455, 112, 'B', 60), larg = p ? 270 : 230;
    return `<svg viewBox="0 0 560 230" class="vfig" role="img" aria-label="${p ? 'primeiro N mais B, depois P vezes' : 'primeiro P ponto N, depois mais B'}"><rect width="560" height="230" rx="26" fill="#f3ebff"/><rect x="${cx - larg / 2}" y="46" width="${larg}" height="92" rx="22" fill="#fff3c4" stroke="#ffcc13" stroke-width="5"/>${tx(cx, 112, p ? '(N + B)' : 'P · N', 60)}${fora}${tx(cx, 180, '1º', 32, '#d97a00')}${tx(p ? 135 : 410, 180, '2º', 32, '#148a32')}</svg>`;
  }
  const tb = /^tab(viva|conta|erro)$/.exec(nome);
  if (!tb) return null;
  const x0 = tb[1] === 'conta' ? 84 : 40, anda = tb[1] !== 'erro';
  let c = `<rect width="400" height="372" rx="22" fill="#fff" stroke="#d6e2ee" stroke-width="3"/>${['Ana', 'Bia', 'Caio', 'vão?'].map((r, k) => tx(x0 + 28 + k * 72 + (k === 3 ? 24 : 0), 34, r, 18, k === 3 ? '#148a32' : '#2f80ed')).join('')}`;
  if (anda) c += `<rect x="${x0 - 32 - (x0 > 40 ? 24 : 0)}" y="44" width="${x0 > 40 ? 372 : 356}" height="38" rx="10" fill="#fff3c4" stroke="#ffcc13" stroke-width="3"><animate attributeName="y" calcMode="discrete" dur="8s" repeatCount="indefinite" values="${Array.from({ length: 8 }, (_, r) => 44 + r * 40).join(';')}"/></rect>`;
  for (let r = 0; r < 8; r++) { const e = entsDe(r, 3), y = 63 + r * 40; if (x0 > 40) c += tx(52, y + 8, r, 24, '#d97a00'); c += e.map((b, k) => chip(x0 + 28 + k * 72, y, b, 32)).join('') + chip(x0 + 28 + 240, y, tb[1] === 'erro' && r === 5 ? 0 : VOTO(e), 32); }
  return `<svg viewBox="0 0 400 372" class="vfig vfigtab" role="img" aria-label="tabela verdade da votação">${c}</svg>`;
}
