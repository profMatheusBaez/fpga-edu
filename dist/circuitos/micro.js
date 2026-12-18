// Motor das microlições (estilo Duolingo) + home dos módulos + caminho das fases.
import { COR, icone, chaveArte, simbolo, ledArte, fioArte, faixaZona } from './arte.js';
import { CAPAS } from './capas.js';
import { MODULO_NOT } from './licoes-not.js';
import { MODULO_BIT } from './licoes-bit.js';
const UNIDADES = [MODULO_BIT, MODULO_NOT];
import { tocar, sons, alternarMudo } from './sons.js';

const $ = s => document.querySelector(s);
const app = $('#app');
const em = (x, y, s, c) => `<g transform="translate(${x},${y}) scale(${s})">${c}</g>`;
const toqueTela = matchMedia('(pointer:coarse)').matches;
const RP = toqueTela ? 26 : 14; // pinos maiores no celular, para o dedo acertar
const kbd = s => `<kbd class="k">${s}</kbd>`;

// ---------- progresso ----------
const CHAVE = 'fpgaedu-micro';
const prog = (() => { try { return JSON.parse(localStorage.getItem(CHAVE)) || { fases: {}, xp: 0 }; } catch { return { fases: {}, xp: 0 }; } })();
const salvar = () => localStorage.setItem(CHAVE, JSON.stringify(prog));
const feitasOficina = (() => { try { return new Set(JSON.parse(localStorage.getItem('fpgaedu-oficina')) || []); } catch { return new Set(); } })();

// ---------- módulos da home ----------
const MODULOS = [
  { id: 'portas', tag: 'MÓDULO 1', cor: '#2f80ed', fundo: '#e8f1ff', titulo: 'Bits e portas lógicas', txt: 'O bit é energia no fio. As portas decidem o que acende.', unidades: UNIDADES },
  { id: 'binario', tag: 'MÓDULO 2', cor: '#d97a00', fundo: '#fff1dd', titulo: 'Números binários', txt: 'Conte com luzes: cada lâmpada vale 8, 4, 2 ou 1.', oficina: 'm0-bin-1' },
  { id: 'tempo', tag: 'MÓDULO 3', cor: '#148a32', fundo: '#e1f9e9', titulo: 'Tempo e memória', txt: 'O clock bate, a memória guarda, o LED pisca.', oficina: 'm0-memoria' },
  { id: 'cpu', tag: 'EM BREVE', cor: '#8b4fd8', fundo: '#f1ecfb', titulo: 'O processador', txt: 'Juntar tudo e montar uma CPU de verdade.', breve: true },
];
const feitasDe = u => u.fases.filter((_, i) => prog.fases[u.id + '/' + i]).length;

function topoApp(voltar) {
  return `<header class="mtopo">${voltar ? `<a class="mvoltar" href="${voltar}">${icone('esq')} Voltar</a>` : ''}<a class="mmarca" href="#"><span class="mlogo">${icone('chip')}</span><b>FPGA <em>EDU</em></b></a>
    <div class="mplacar"><span>${icone('estrela')} <b>${prog.xp}</b> XP</span><button class="msom" aria-label="Som ligado ou desligado">${icone(sons.mudo ? 'pausa' : 'play')} Som ${sons.mudo ? 'desligado' : 'ligado'}</button></div></header>`;
}
function ligarSom() { const b = $('.msom'); if (b) b.addEventListener('click', () => { alternarMudo(); b.innerHTML = `${icone(sons.mudo ? 'pausa' : 'play')} Som ${sons.mudo ? 'desligado' : 'ligado'}`; tocar('clique'); }); }

function home() {
  app.innerHTML = topoApp() + `<section class="mhero"><small>OFICINA DE CIRCUITOS</small><h1>Do bit ao processador</h1><p>Escolha um módulo. Um passo de cada vez.</p></section>
  <section class="mmods">${MODULOS.map((m, i) => {
    const total = m.unidades ? m.unidades.reduce((t, u) => t + u.fases.length, 0) : 0, feitas = m.unidades ? m.unidades.reduce((t, u) => t + feitasDe(u), 0) : 0;
    const bt = m.breve ? 'Em breve' : feitas ? 'Continuar' : 'Explorar';
    return `<a class="mmod${i === 0 ? ' atual' : ''}${m.breve ? ' trava' : ''}" ${m.breve ? 'aria-disabled="true"' : `href="${m.oficina ? 'oficina.html#' + m.oficina : '#m/' + m.id}"`}>
      <span class="mtag" style="background:${m.fundo};color:${m.cor}">${m.tag}</span>${CAPAS[m.id]()}<h2>${m.titulo}</h2><p>${m.txt}</p>
      ${m.unidades ? `<div class="mmeta">${total} fases · ${feitas}/${total}</div><div class="mpb"><i style="width:${total ? feitas / total * 100 : 0}%;background:${m.cor}"></i></div>` : `<div class="mmeta">${m.breve ? 'em construção' : 'no simulador da Oficina'}</div><div class="mpb"></div>`}
      <span class="mbt" style="background:${m.breve ? '#a9b6c3' : m.cor}">${bt}${icone('dir')}</span></a>`;
  }).join('')}</section>`;
  ligarSom();
}

function modulo(id) {
  const m = MODULOS.find(x => x.id === id); if (!m || !m.unidades) return home();
  let html = topoApp('#') + `<section class="mcab" style="--cor:${m.cor}"><div class="mcapa">${CAPAS[m.id]()}</div><div><span class="mtag" style="background:${m.fundo};color:${m.cor}">${m.tag}</span><h1>${m.titulo}</h1><p>${m.txt}</p></div></section>`;
  m.unidades.forEach((u, ui) => {
    const anteriorFeita = ui === 0 || feitasDe(m.unidades[ui - 1]) === m.unidades[ui - 1].fases.length;
    let prox = u.fases.findIndex((_, i) => !prog.fases[u.id + '/' + i]);
    if (!anteriorFeita && feitasDe(u) === 0) prox = -2;
    html += `<section class="munid"><h2>${u.titulo}: <span>${u.historia}</span></h2><ol class="caminho">${u.fases.map((f, i) => {
      const feita = prog.fases[u.id + '/' + i], aberta = feita || i === prox || prox === -1, atual = i === prox;
      return `<li style="--desvio:${[0, 70, 0, -70, 0][i % 5]}px"><a class="no${feita ? ' feita' : ''}${atual ? ' atual' : ''}${aberta ? '' : ' trava'}" ${aberta ? `href="#f/${u.id}/${i}"` : 'aria-disabled="true"'} aria-label="Fase ${i + 1}: ${f.nome}">${feita ? icone('check') : aberta ? icone(i === u.fases.length - 1 ? 'trofeu' : 'estrela') : icone('cadeado')}</a>
        <div class="noinfo"><b>Fase ${i + 1} · ${f.nome}</b><small>${f.micro}</small>${atual ? `<a class="mbt pequeno" href="#f/${u.id}/${i}" style="background:${m.cor}">${feita ? 'Repetir' : 'Começar'}${icone('dir')}</a>` : ''}</div></li>`;
    }).join('')}</ol>${prox === -2 ? `<p class="mtrava">${icone('cadeado')} Abre depois de: ${m.unidades[ui - 1].titulo}</p>` : ''}</section>`;
  });
  html += `<section class="munid outras"><h2>Treino livre no simulador</h2><p>As missões de montar circuitos da Oficina continuam lá, para praticar mais: <a href="oficina.html#m0-and-1">abrir a Oficina</a> (${feitasOficina.size} missões feitas).</p></section>`;
  app.innerHTML = html; ligarSom();
  $('.no.atual')?.focus();
}

// ---------- circuito interativo ----------
function pinos(n) {
  const s = n.s || 1;
  if (n.tipo === 'chave') return { sai: [n.x + 56 * s, n.y] };
  if (n.tipo === 'not') return { entra: [n.x - 48 * s, n.y], sai: [n.x + 48 * s, n.y] };
  return { entra: [n.x - 46, n.y] };
}
function avaliar(circ) {
  const val = {};
  const de = id => circ.fios.find(f => f[1] === id);
  const v = id => {
    if (id in val) return val[id];
    const n = circ.nos.find(x => x.id === id); let r = 0;
    if (n.tipo === 'chave') r = n.v; else { const f = de(id); const e = f ? v(f[0]) : 0; r = n.tipo === 'not' ? (f ? 1 - e : 0) : e; }
    return (val[id] = r);
  };
  circ.nos.forEach(n => v(n.id));
  return val;
}
function desenharCirc(circ, op = {}) {
  const val = avaliar(circ), por = id => circ.nos.find(n => n.id === id);
  const temLuz = circ.nos.some(n => n.tipo === 'luz');
  let c = faixaZona(10, 290, 10, 350, 'entrada', 'ENTRADA: sentir') + faixaZona(310, 590, 10, 350, 'regra', 'REGRA: decidir') + faixaZona(610, 890, 10, 350, 'saida', 'SAÍDA: agir');
  if (op.zona) { const x = { entrada: 10, regra: 310, saida: 610 }[op.zona]; c += `<rect x="${x}" y="10" width="280" height="340" rx="14" class="zdestaque"/>`; }
  for (const [a, b] of circ.fios) {
    const p = pinos(por(a)).sai, q = pinos(por(b)).entra, mx = (p[0] + q[0]) / 2;
    c += fioArte(`M${p[0]},${p[1]} C${mx},${p[1]} ${mx},${q[1]} ${q[0]},${q[1]}`, val[a], 9);
  }
  for (const n of circ.nos) {
    const s = n.s || 1, esc = op.esconde && op.esconde.includes(n.id);
    if (n.tipo === 'chave') c += `<g class="no-chave${op.clicavel ? ' clicavel' : ''}" data-id="${n.id}" tabindex="${op.clicavel ? 0 : -1}" role="button" aria-label="Chave em ${n.v}">${em(n.x, n.y, 1.25 * s, `<rect x="-52" y="-46" width="104" height="92" rx="20" fill="transparent"/>` + chaveArte(n.v))}</g>` + (n.rotulo ? `<text x="${n.x}" y="${n.y + 70}" text-anchor="middle" class="mrot">${n.rotulo} = ${n.v}</text>` : '');
    else if (n.tipo === 'not') c += em(n.x, n.y, s, `<rect x="-48" y="-38" width="96" height="76" rx="16" fill="#fff" stroke="${COR.not}" stroke-width="3"/>` + em(-2, 0, 1.5, simbolo('not', COR.not)) + `<text y="58" text-anchor="middle" class="mrot" style="fill:${COR.not}">NOT</text>`);
    else c += esc ? `<text x="${n.x}" y="${n.y + 22}" text-anchor="middle" class="mpergunta">?</text>` : em(n.x, n.y - 4, 1.3, ledArte(val[n.id])) + (n.rotulo ? `<text x="${n.x}" y="${n.y + 70}" text-anchor="middle" class="mrot">${n.rotulo}</text>` : '');
  }
  if (op.montar) for (const n of circ.nos) {
    const pn = pinos(n);
    if (pn.sai) c += `<circle class="pino sai${op.sel === n.id ? ' sel' : ''}" data-id="${n.id}" data-lado="sai" cx="${pn.sai[0]}" cy="${pn.sai[1]}" r="${RP}"/>`;
    if (pn.entra && !circ.fios.some(f => f[1] === n.id)) c += `<circle class="pino entra${op.sel ? ' alvo' : ''}" data-id="${n.id}" data-lado="entra" cx="${pn.entra[0]}" cy="${pn.entra[1]}" r="${RP}"/>`;
  }
  if (op.mao) c += op.mao;
  if (!temLuz && op.interrogacao !== false && !op.montar) c += `<text x="750" y="212" text-anchor="middle" class="mpergunta">?</text>`;
  return `<svg viewBox="0 0 900 360" class="mcirc" role="img" aria-label="Circuito">${c}</svg>`;
}
const maoEm = (x, y) => `<g class="mao-fantasma" style="--x:${x}px;--y:${y}px"><circle r="30" class="mao-anel"/><path d="M0,0 l24,58 l9,-24 l24,-6 z" class="mao-ponta"/></g>`;
const maoArrasta = (p, q) => `<g class="mao-fantasma arrasta" style="--x:${p[0]}px;--y:${p[1]}px;--x2:${q[0]}px;--y2:${q[1]}px"><circle r="22" class="mao-anel"/><path d="M0,0 l24,58 l9,-24 l24,-6 z" class="mao-ponta"/></g>`;

// ---------- circuito de energia (pilha, interruptor, lâmpada) ----------
function lampada(x, y, acesa, s = 1) {
  return em(x, y, s, `${acesa ? '<circle cx="0" cy="-6" r="46" class="brilho-led"/>' : ''}<path d="M0,-38 a24,24 0 0 1 14,43 c-3,3 -4,6 -4,10 h-20 c0,-4 -1,-7 -4,-10 a24,24 0 0 1 14,-43z" fill="${acesa ? '#ffd83d' : '#e6e2da'}" stroke="${acesa ? '#d9a400' : '#a59f94'}" stroke-width="3"/><rect x="-11" y="16" width="22" height="7" rx="2" fill="#8a96a3"/><rect x="-9" y="24" width="18" height="6" rx="2" fill="#6f7c89"/>${acesa ? '<path d="M-36,-30 l-8,-6 M36,-30 l8,-6 M0,-48 v-9 M-40,-4 h-9 M40,-4 h9" stroke="#f2b600" stroke-width="4" stroke-linecap="round"/>' : ''}`);
}
function circuitoEnergia(on, op = {}) {
  const laco = 'M200,110 H700 V300 H200 Z', W = op.mini ? 0.5 : 1;
  let c = `<path d="${laco}" fill="none" stroke="${on ? COR.um : '#9fb6cc'}" stroke-width="12" stroke-linejoin="round"/>` + (on ? `<path d="${laco}" fill="none" class="fluxo" stroke-width="10"/>` : '');
  c += `<g transform="translate(200,205)"><rect x="-30" y="-50" width="60" height="100" rx="10" fill="#3c4a59"/><rect x="-30" y="-50" width="60" height="34" rx="10" fill="${COR.um}"/><rect x="-10" y="-60" width="20" height="12" rx="3" fill="#8a96a3"/><text y="-25" text-anchor="middle" class="mbitq" style="font-size:26px">+</text><text y="38" text-anchor="middle" class="mbitq" style="font-size:26px">−</text></g>`;
  c += `<g class="interruptor${op.clicavel ? ' clicavel' : ''}" tabindex="${op.clicavel ? 0 : -1}" role="button" aria-label="Interruptor ${on ? 'fechado' : 'aberto'}"><rect x="370" y="40" width="160" height="110" fill="transparent"/><rect x="385" y="96" width="130" height="28" fill="#f4fbff"/><circle cx="392" cy="110" r="11" fill="#5d6b79"/><circle cx="508" cy="110" r="11" fill="#5d6b79"/><path d="M392,110 L${on ? '508,110' : '488,48'}" stroke="#5d6b79" stroke-width="12" stroke-linecap="round"/></g>`;
  c += `<text x="450" y="150" text-anchor="middle" class="mrot">${on ? 'caminho fechado' : 'caminho aberto'}</text>`;
  c += lampada(700, 200, on, 1.3);
  if (op.mostraBit) c += `<g transform="translate(450,215)"><rect x="-46" y="-46" width="92" height="92" rx="20" fill="${on ? COR.um : COR.zero}"/><text y="26" text-anchor="middle" class="mbitq" style="font-size:72px">${on ? 1 : 0}</text></g>`;
  if (op.legenda) c += `<g class="legenda-cena"><rect x="60" y="322" width="780" height="50" rx="14" fill="#103765"/><text x="450" y="355" text-anchor="middle" style="font:800 24px var(--ui);fill:#fff">${op.legenda}</text></g>`;
  if (op.mao) c += maoEm(470, 70);
  return `<svg viewBox="0 0 900 ${op.legenda !== undefined ? 380 : 330}" class="mcirc${op.mini ? ' mini' : ''}" role="img" aria-label="Circuito com pilha, interruptor e lâmpada">${c}</svg>`;
}

// ---------- figuras dos cartões e opções ----------
const bitQ = (v) => `<rect x="-32" y="-32" width="64" height="64" rx="15" fill="${v ? COR.um : COR.zero}"/><text y="14" text-anchor="middle" class="mbitq">${v}</text>`;
const notBox = `<rect x="-44" y="-34" width="88" height="68" rx="14" fill="#fff" stroke="${COR.not}" stroke-width="3"/>` + em(-2, 0, 1.4, simbolo('not', COR.not));
const FIG = {
  energia1: () => circuitoEnergia(1, { mini: true }), energia0: () => circuitoEnergia(0, { mini: true }),
  bit1: () => `<svg viewBox="-50 -50 100 100">${bitQ(1)}</svg>`, bit0: () => `<svg viewBox="-50 -50 100 100">${bitQ(0)}</svg>`,
  fios10: () => `<svg viewBox="0 0 560 200">${fioArte('M40,60 H520', 1, 12)}${fioArte('M40,150 H520', 0, 12)}<text x="280" y="38" text-anchor="middle" class="mrot">1: energia passando</text><text x="280" y="190" text-anchor="middle" class="mrot">0: sem energia</text></svg>`,
  not10: () => `<svg viewBox="0 0 560 160">${em(60, 80, 1, bitQ(1))}${fioArte('M95,80 H225', 1, 8)}${em(280, 80, 1.1, notBox)}${fioArte('M335,80 H465', 0, 8)}${em(500, 80, 1, bitQ(0))}</svg>`,
  pinos: () => `<svg viewBox="0 0 560 170">${em(280, 80, 1.6, notBox)}<circle cx="205" cy="80" r="13" class="pino entra"/><circle cx="355" cy="80" r="13" class="pino sai"/>${fioArte('M60,80 H192', 1, 8)}${fioArte('M368,80 H500', 0, 8)}<text x="120" y="130" text-anchor="middle" class="mrot">recebe</text><text x="440" y="130" text-anchor="middle" class="mrot">envia</text><path d="M90,150 H470" stroke="#9fb6cc" stroke-width="4"/><path d="M470,150 l-14,-8 v16 z" fill="#9fb6cc"/></svg>`,
  notnot: () => `<svg viewBox="0 0 640 150">${em(45, 75, 0.9, bitQ(1))}${fioArte('M75,75 H140', 1, 7)}${em(195, 75, 0.95, notBox)}${fioArte('M245,75 H330', 0, 7)}${em(385, 75, 0.95, notBox)}${fioArte('M435,75 H560', 1, 7)}${em(595, 75, 0.9, bitQ(1))}<text x="287" y="55" text-anchor="middle" class="mrot">0</text></svg>`,
  dois: () => `<svg viewBox="0 0 560 210">${em(60, 105, 1, bitQ(1))}${fioArte('M95,105 C180,105 180,45 330,45', 1, 7)}${fioArte('M95,105 C180,105 180,165 230,165', 1, 7)}${em(280, 165, 0.9, notBox)}${fioArte('M325,165 H400', 0, 7)}${em(430, 40, 0.9, ledArte(1))}${em(430, 160, 0.9, ledArte(0))}<text x="500" y="50" class="mrot">varanda</text><text x="500" y="170" class="mrot">quarto</text></svg>`,
  luz1: () => `<svg viewBox="-60 -70 120 130">${ledArte(1, 1.3)}</svg>`,
  luz0: () => `<svg viewBox="-60 -70 120 130">${ledArte(0, 1.3)}</svg>`,
  'seta-esq': () => `<svg viewBox="-80 -50 160 100">${em(0, 0, 0.9, notBox)}<circle cx="-40" cy="0" r="13" class="pino entra"/><path d="M-78,0 H-58" stroke="${COR.um}" stroke-width="7" stroke-linecap="round"/></svg>`,
  'seta-dir': () => `<svg viewBox="-80 -50 160 100">${em(0, 0, 0.9, notBox)}<circle cx="40" cy="0" r="13" class="pino entra"/><path d="M58,0 H78" stroke="${COR.um}" stroke-width="7" stroke-linecap="round"/></svg>`,
  'c-1not': () => `<svg viewBox="0 0 300 100">${em(35, 50, 0.6, bitQ(1))}${fioArte('M55,50 H110', 1, 6)}${em(150, 50, 0.7, notBox)}${fioArte('M182,50 H240', 0, 6)}${em(265, 48, 0.6, ledArte(0))}</svg>`,
  'c-2not': () => `<svg viewBox="0 0 300 100">${em(25, 50, 0.55, bitQ(1))}${fioArte('M43,50 H75', 1, 6)}${em(103, 50, 0.6, notBox)}${fioArte('M130,50 H152', 0, 6)}${em(180, 50, 0.6, notBox)}${fioArte('M207,50 H245', 1, 6)}${em(270, 48, 0.6, ledArte(1))}</svg>`,
};
const CENAS = {
  casaApagada: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#1d2b4a"/><path d="M300,330 V190 L450,90 L600,190 V330 Z" fill="#2b3d63"/><rect x="420" y="250" width="60" height="80" rx="6" fill="#22324f"/><rect x="340" y="210" width="50" height="50" rx="6" fill="#22324f"/><rect x="510" y="210" width="50" height="50" rx="6" fill="#22324f"/>${[[90, 60], [200, 110], [700, 50], [780, 140], [150, 200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity=".7"/>`).join('')}<circle cx="770" cy="80" r="34" fill="#f4f1c9"/></svg>`,
  quarto: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#1d2b4a"/><circle cx="770" cy="80" r="40" fill="#f4f1c9"/><circle cx="790" cy="68" r="34" fill="#1d2b4a"/>${[[90, 60], [200, 110], [620, 50], [700, 140], [330, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity=".7"/>`).join('')}<rect x="70" y="250" width="280" height="90" rx="14" fill="#2b3d63"/><rect x="90" y="222" width="90" height="40" rx="12" fill="#3a5080"/><rect x="600" y="180" width="150" height="160" rx="10" fill="#2b3d63"/>${em(675, 150, 1, ledArte(0))}</svg>`,
  varanda: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#1d2b4a"/><rect x="80" y="120" width="360" height="220" rx="12" fill="#2b3d63"/><text x="260" y="320" text-anchor="middle" class="mrot" style="fill:#cfe2f3">varanda</text>${em(260, 200, 1.2, ledArte(1))}<rect x="470" y="120" width="360" height="220" rx="12" fill="#22324f"/><text x="650" y="320" text-anchor="middle" class="mrot" style="fill:#cfe2f3">quarto</text>${em(650, 200, 1.2, ledArte(0))}</svg>`,
};

// ---------- tocador de fase ----------
let estado = null;
function abrirFase(uid, fi) {
  const u = UNIDADES.find(x => x.id === uid); const f = u && u.fases[fi]; if (!f) return home();
  estado = { u, fi, f, i: 0, combo: 0, acertos: 0, tentativas: 0, primeira: true };
  tela();
}
function barra() {
  const { f, i, combo } = estado;
  return `<div class="ptopo"><a class="pfechar" href="#m/portas" aria-label="Sair da fase">✕</a><div class="pbarra" role="progressbar" aria-valuenow="${i}" aria-valuemax="${f.telas.length}"><i style="width:${i / f.telas.length * 100}%"></i></div>${combo > 1 ? `<span class="pcombo">🔥 ${combo} acertos seguidos</span>` : ''}</div><div class="pfase">FASE ${estado.fi + 1} · ${f.nome.toUpperCase()}</div>`;
}
function rodape(html, cls = '') { return `<footer class="prod ${cls}">${html}</footer>`; }
function botaoP(txt, cls = '', dis = false) { return `<button class="pbt ${cls}" id="pbt" ${dis ? 'disabled' : ''}>${txt}</button>`; }

function tela() {
  const { f, i } = estado; const t = f.telas[i];
  if (!t) return fimFase();
  estado.t = t; estado.resp = null; estado.mexeu = 0; estado.sel = null; estado.dica = false; estado.primeira = true;
  estado.circ = t.circ ? JSON.parse(JSON.stringify(t.circ)) : null;
  estado.on = t.inicio || 0; estado.etapa = 0; estado.vistos = new Set(); estado.legenda = ''; estado.bloqueio = false;
  render();
}
function instr(t) { return `<h1 class="pinstr">${t}</h1>`; }
function render() {
  const t = estado.t; let corpo = '', rod = '';
  const continuar = `<span class="pdica">${toqueTela ? '' : `Aperte ${kbd('Enter')} para continuar`}</span>` + botaoP('CONTINUAR');
  if (t.tipo === 'historia') {
    corpo = `<div class="ppalco">${CENAS[t.cena]()}<div class="phist"><p>${t.texto}</p><b>${t.destaque}</b></div></div>`;
    rod = rodape(continuar);
  } else if (t.tipo === 'energia') {
    const et = t.etapas[estado.etapa] || t.etapas.at(-1), visto = estado.vistos;
    corpo = instr(estado.resp ? 'Você descobriu!' : et.instr) + `<div class="ppalco">${circuitoEnergia(estado.on, { clicavel: !estado.resp, mostraBit: visto.has(estado.on), legenda: estado.legenda || '', mao: !t.semMao && !estado.resp && !estado.bloqueio ? true : estado.dica })}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque no interruptor' : `Clique no interruptor ou aperte ${kbd('Espaço')}`}</span><span class="pdica">etapa ${Math.min(estado.etapa + 1, t.etapas.length)} de ${t.etapas.length}</span>`);
  } else if (t.tipo === 'conceito') {
    corpo = instr('Novo conceito') + `<div class="ppalco"><div class="pcartao"><div class="pfig">${FIG[t.figura]()}</div><div><span class="petq">${icone('ideia')} ${t.nome}</span><p>${t.frase}</p></div></div></div>`;
    rod = rodape(continuar);
  } else if (t.tipo === 'toque') {
    const ch = estado.circ.nos.find(n => n.tipo === 'chave'), p = pinos(ch);
    const mao = (t.mao && estado.mexeu === 0) || estado.dica ? maoEm(ch.x + 10, ch.y + 20) : '';
    corpo = instr(t.instr) + `<div class="ppalco">${desenharCirc(estado.circ, { clicavel: true, zona: t.zona, mao })}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque na chave' : `Clique na chave ou aperte ${kbd('Espaço')}`}</span>`);
  } else if (t.tipo === 'escolha') {
    corpo = instr(t.instr) + `<div class="ppalco plado">${estado.circ ? `<div class="pmini">${desenharCirc(estado.circ, { esconde: t.esconde })}</div>` : t.figura ? `<div class="pmini">${FIG[t.figura]()}</div>` : ''}<div class="pops">${t.ops.map(([rot, fig], k) =>
      `<button class="pop${estado.sel === k ? ' sel' : ''}" data-k="${k}">${fig !== 'txt' ? `<span class="popfig">${FIG[fig]()}</span>` : ''}<b>${rot}</b>${toqueTela ? '' : kbd(k + 1)}</button>`).join('')}</div></div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque numa resposta' : `Clique ou aperte ${t.ops.map((_, k) => kbd(k + 1)).join(' ')}`}</span>` + botaoP('VERIFICAR', estado.sel === null ? 'cinza' : '', estado.sel === null));
  } else if (t.tipo === 'simnao') {
    corpo = instr(t.instr) + `<div class="ppalco plado"><div class="pmini">${desenharCirc(estado.circ, { zona: t.zona, esconde: t.esconde })}</div><div class="pops col">${[['SIM', '↑', true], ['NÃO', '↓', false]].map(([rot, k, v]) =>
      `<button class="pop sn${estado.sel === v ? ' sel' : ''}" data-v="${v}"><b>${rot}</b>${toqueTela ? '' : kbd(k)}</button>`).join('')}</div></div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque em SIM ou NÃO' : `Aperte ${kbd('↑')} para SIM ou ${kbd('↓')} para NÃO`}</span>` + botaoP('VERIFICAR', estado.sel === null ? 'cinza' : '', estado.sel === null));
  } else if (t.tipo === 'montar') {
    const falta = t.alvoFios.find(([a, b]) => !estado.circ.fios.some(f => f[0] === a && f[1] === b));
    let mao = '';
    if ((t.mao || estado.dica) && falta) { const por = id => estado.circ.nos.find(n => n.id === id); mao = maoArrasta(pinos(por(falta[0])).sai, pinos(por(falta[1])).entra); }
    corpo = instr(t.instr) + `<div class="ppalco">${desenharCirc(estado.circ, { montar: true, sel: estado.sel, mao })}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${estado.sel ? 'Agora clique no pino que RECEBE (bolinha da esquerda)' : `Clique no pino que ENVIA (bolinha da direita) ${toqueTela ? '' : `· ${kbd('Esc')} cancela`}`}</span>`);
  }
  if (estado.resp) {
    const ok = estado.resp === 'ok';
    rod = rodape(`<div class="pmsg"><span class="pselo">${icone(ok ? 'check' : 'pergunta')}</span><div><b>${ok ? ['Isso!', 'Muito bem!', 'Mandou bem!'][estado.i % 3] : 'Quase!'}</b><span>${ok ? t.ok : t.erro}</span></div></div>` + botaoP(ok ? 'CONTINUAR' : 'TENTAR DE NOVO', ok ? 'verde' : 'vermelho'), ok ? 'ok' : 'erro');
  }
  app.innerHTML = `<div class="pjogo">${barra()}${corpo}${rod}</div>`;
  ligarTela();
}
function responder(ok) {
  estado.resp = ok ? 'ok' : 'erro';
  if (ok) { tocar('acerto'); if (estado.primeira) { estado.combo++; estado.acertos++; } estado.tentativas++; }
  else { tocar('erro'); estado.combo = 0; estado.primeira = false; estado.tentativas++; estado.dica = true; }
  render();
  if (!ok) { const p = $('.ppalco'); p && p.classList.add('treme'); }
}
function verificar() {
  const t = estado.t;
  if (t.tipo === 'escolha' && estado.sel !== null) responder(estado.sel === t.certa);
  else if (t.tipo === 'simnao' && estado.sel !== null) responder(estado.sel === t.certa);
}
function principal() {
  const t = estado.t;
  if (estado.resp === 'ok' || t.tipo === 'historia' || t.tipo === 'conceito') { tocar('clique'); estado.i++; return tela(); }
  if (estado.resp === 'erro') { estado.resp = null; estado.sel = null; if (t.tipo === 'montar' || t.tipo === 'toque') estado.circ = JSON.parse(JSON.stringify(t.circ)); return render(); }
  verificar();
}
function mexerChave(id) {
  const n = estado.circ.nos.find(x => x.id === id); if (!n || estado.resp) return;
  n.v = 1 - n.v; estado.mexeu++; tocar('liga');
  const val = avaliar(estado.circ);
  if (estado.t.alvo({ mexeu: estado.mexeu, val })) { render(); setTimeout(() => responder(true), 350); } else render();
}
function mexerInterruptor() {
  const t = estado.t; if (estado.resp || estado.bloqueio) return;
  estado.on = 1 - estado.on; tocar('liga');
  const et = t.etapas[estado.etapa];
  if (et && estado.on === et.quer) {
    estado.vistos.add(estado.on); estado.legenda = et.legenda; estado.etapa++;
    if (estado.etapa >= t.etapas.length) { estado.bloqueio = true; render(); setTimeout(() => responder(true), 1300); return; }
  }
  render();
}
function clicarPino(id, lado) {
  if (estado.resp) return;
  const t = estado.t;
  if (lado === 'sai') { estado.sel = estado.sel === id ? null : id; tocar('clique'); return render(); }
  if (!estado.sel) return;
  const novo = [estado.sel, id]; estado.sel = null;
  if (!t.alvoFios.some(([a, b]) => a === novo[0] && b === novo[1])) return responder(false);
  estado.circ.fios.push(novo); tocar('liga');
  const completo = t.alvoFios.every(([a, b]) => estado.circ.fios.some(f => f[0] === a && f[1] === b));
  render(); if (completo) setTimeout(() => responder(true), 350);
}
function ligarTela() {
  $('#pbt')?.addEventListener('click', principal);
  app.querySelectorAll('.interruptor.clicavel').forEach(g => g.addEventListener('click', mexerInterruptor));
  app.querySelectorAll('.no-chave.clicavel').forEach(g => g.addEventListener('click', () => mexerChave(g.dataset.id)));
  app.querySelectorAll('.pop').forEach(b => b.addEventListener('click', () => {
    if (estado.resp) return; tocar('clique');
    estado.sel = b.dataset.k !== undefined ? Number(b.dataset.k) : b.dataset.v === 'true'; render();
  }));
  app.querySelectorAll('.pino').forEach(c => c.addEventListener('click', () => clicarPino(c.dataset.id, c.dataset.lado)));
}
function fimFase() {
  const { u, fi, f, acertos, tentativas } = estado;
  const chave = u.id + '/' + fi, nova = !prog.fases[chave], xp = nova ? 10 + acertos * 2 : 0;
  prog.fases[chave] = true; prog.xp += xp; salvar(); tocar('fim');
  const pct = tentativas ? Math.round(acertos / tentativas * 100) : 100, ultima = fi === u.fases.length - 1;
  app.innerHTML = `<div class="pjogo">${barra().replace(/width:[\d.]+%/, 'width:100%')}<div class="pfim"><h1>${ultima ? `${u.titulo}: completo!` : 'Fase completa!'}</h1>
    <div class="pganho">${icone(ultima ? 'medalha' : 'estrela')}<span>${f.ganho}</span></div>
    <div class="pstats"><div style="--c:#e6a800"><b>XP</b><span>+${xp}</span></div><div style="--c:#ff8a00"><b>COMBO</b><span>🔥 ${estado.combo}</span></div><div style="--c:#1fa463"><b>ACERTOS</b><span>${pct}%</span></div></div></div>
    ${rodape(`<span class="pdica">${ultima ? 'Você venceu as 5 fases!' : `Próxima: Fase ${fi + 2} · ${u.fases[fi + 1].nome}`}</span>` + botaoP('CONTINUAR'))}</div>`;
  for (let k = 0; k < 40; k++) { const c = document.createElement('i'); c.className = 'confete'; c.style.left = Math.random() * 100 + 'vw'; c.style.background = [COR.um, COR.zero, COR.teal, '#ffcc13', COR.not][k % 5]; c.style.animationDelay = Math.random() * 0.5 + 's'; app.appendChild(c); }
  estado = { fim: true };
  $('#pbt').addEventListener('click', () => { location.hash = ultima ? '#m/portas' : `#f/${u.id}/${fi + 1}`; });
}

// ---------- teclado ----------
document.addEventListener('keydown', e => {
  if (!estado || e.target.closest('input,textarea')) return;
  if (estado.fim) { if (e.key === 'Enter') $('#pbt')?.click(); return; }
  const t = estado.t; if (!t) return;
  if (e.key === 'Enter' || (e.key === 'ArrowRight' && (estado.resp === 'ok' || t.tipo === 'historia' || t.tipo === 'conceito'))) { e.preventDefault(); const b = $('#pbt'); if (b && !b.disabled) principal(); return; }
  if (estado.resp) return;
  if (t.tipo === 'energia' && (e.key === ' ' || e.code === 'Space')) { e.preventDefault(); mexerInterruptor(); }
  if (t.tipo === 'toque' && (e.key === ' ' || e.code === 'Space')) { e.preventDefault(); const ch = estado.circ.nos.find(n => n.tipo === 'chave'); mexerChave(ch.id); }
  if (t.tipo === 'escolha' && /^[1-9]$/.test(e.key) && Number(e.key) <= t.ops.length) { estado.sel = Number(e.key) - 1; tocar('clique'); render(); }
  if (t.tipo === 'simnao' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); estado.sel = e.key === 'ArrowUp'; tocar('clique'); render(); }
  if (t.tipo === 'montar' && e.key === 'Escape') { estado.sel = null; render(); }
});

// ---------- rotas ----------
function rota() {
  const h = location.hash.slice(1).split('/');
  window.scrollTo(0, 0);
  if (h[0] === 'f') return abrirFase(h[1], Number(h[2]));
  estado = null;
  if (h[0] === 'm') return modulo(h[1]);
  home();
}
addEventListener('hashchange', rota);
rota();
