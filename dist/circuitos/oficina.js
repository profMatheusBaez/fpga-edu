// Interface da Oficina de circuitos (Módulo 0).
import { TIPOS, criarCircuito, ligar, desligar, removerPeca, simular, conferir, paraVerilog, peca, pulso, zerarMemorias, memorias, luzes } from './motor.js';
import { projetoGowin, motivoNaoExporta, zip } from './gowin.js';
import { pesos, somar, textoBinario, verilogBinario, dica } from './binario.js';
import { FIGURAS, led, tabelaBinaria } from './figuras.js';
import { FASES } from './fases.js';
import { icone, ledArte, bitArte, chaveArte, portaArte, memoriaArte, ANIM, COR, ZONA } from './arte.js';
import { CONCEITOS } from './conceitos.js';
import { GLOSSARIO, PALAVRAS } from './glossario.js';
import { GUIAS, guiaPadrao } from './guias.js';

const SVGNS = 'http://www.w3.org/2000/svg';
const W = 1000, H = 600;
const CHAVE_PROGRESSO = 'fpgaedu-oficina';
const $ = sel => document.querySelector(sel);

const lerProgresso = () => { try { return new Set(JSON.parse(localStorage.getItem(CHAVE_PROGRESSO)) || []); } catch { return new Set(); } };
const feitas = lerProgresso();
const salvar = () => localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify([...feitas]));

for (const f of FASES) { f.gaveta ??= []; f.pecas ??= []; f.fios ??= []; f.objetivo ??= {}; }
let bin = { bits: [], k: 0 };
let indice = 0, fase, circuito, selecionado = null, arrastando = null, contador = 0, gaveta = [], historico = [];

// Tamanho e posição dos terminais de cada tipo de peça.
const tamanho = tipo => ({ zero: [70, 70], um: [70, 70], chave: [90, 70], luz: [70, 70], ff: [130, 100] }[tipo] || [110, 90]);
const centro = p => [p.x / 100 * W, p.y / 100 * H];
function terminais(p) {
  const [x, y] = centro(p), [w] = tamanho(p.tipo), t = TIPOS[p.tipo];
  const ent = [];
  for (let i = 0; i < t.entradas; i++) {
    const dy = t.entradas === 1 ? 0 : (i === 0 ? -20 : 20);
    ent.push([x - w / 2 - 18, y + dy]);
  }
  return { ent, sai: t.saida ? [x + w / 2 + 18, y] : null };
}

// Cada peça mora numa zona e não sai dela: ENTRADA (chaves e bits), REGRA (portas e memórias), SAÍDA (luzes).
const ZONAS_X = { entrada: [0.8, 25], regra: [25.8, 74.2], saida: [75, 99.2] };
const zonaDe = tipo => (['chave', 'um', 'zero'].includes(tipo) ? 'entrada' : tipo === 'luz' ? 'saida' : 'regra');
function limitesX(tipo) {
  const [z0, z1] = ZONAS_X[zonaDe(tipo)], w = tamanho(tipo)[0], t = TIPOS[tipo];
  const esq = (w / 2 + (t.entradas ? 34 : 6)) / W * 100, dir = (w / 2 + (t.saida ? 34 : 6)) / W * 100;
  return [z0 + esq, z1 - dir];
}

function el(tag, attrs = {}, pai) {
  const e = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (pai) pai.appendChild(e);
  return e;
}

// Desenho de cada peça: ilustrações do arte.js.
function arteDaPeca(p, valor) {
  switch (p.tipo) {
    case 'zero': return bitArte(0);
    case 'um': return bitArte(1);
    case 'chave': return chaveArte(!!p.ligada) + `<text x="0" y="60" text-anchor="middle" class="rotulo">${esc(p.nome || p.id)} = ${p.ligada ? 1 : 0}</text>`;
    case 'luz': return `<g transform="translate(0,-6)">${ledArte(!!valor, 1.15)}</g><text x="0" y="66" text-anchor="middle" class="rotulo suave">${valor ? 'acesa' : 'apagada'}</text>`;
    case 'ff': return memoriaArte(p.q);
    default: return portaArte(p.tipo);
  }
}
function desenharCorpo(g, p, valor) { g.innerHTML = arteDaPeca(p, valor); }

function desenhar() {
  const svg = $('#tabuleiro');
  svg.innerHTML = '';
  let sim;
  try { sim = simular(circuito); } catch { sim = { valor: {}, soltas: [] }; }
  // zonas ENTRADA / REGRA / SAÍDA ao fundo
  const camadaZonas = el('g', {}, svg);
  const temEntrada = circuito.pecas.some(p => ['chave', 'um', 'zero'].includes(p.tipo)) || fase.gaveta.some(t => t === 'um' || t === 'zero');
  [[8, 250, 'entrada', 'ENTRADA: chaves e bits'], [258, 742, 'regra', 'REGRA (lógica): portas e memórias'], [750, 992, 'saida', 'SAÍDA: luzes']].forEach(([x0, x1, tipo, rot]) => {
    if (tipo === 'entrada' && !temEntrada) rot = circuito.pecas.some(p => p.tipo === 'ff') ? 'ENTRADA: o clock' : 'ENTRADA';
    const z = ZONA[tipo], g = el('g', { class: 'zona', 'data-z': tipo }, camadaZonas);
    el('rect', { x: x0, y: 8, width: x1 - x0, height: H - 16, rx: 18, fill: z.fundo, 'fill-opacity': .55, stroke: z.cor, 'stroke-opacity': .3, 'stroke-dasharray': '8 6' }, g);
    const w = rot.length * 9.2 + 26, m = (x0 + x1) / 2;
    el('rect', { x: m - w / 2, y: 16, width: w, height: 26, rx: 13, fill: z.cor }, g);
    const t = el('text', { x: m, y: 34, 'text-anchor': 'middle', class: 'zonatxt' }, g); t.textContent = rot;
    g.addEventListener('pointerenter', () => explicar('zona-' + tipo));
  });
  const camadaFios = el('g', {}, svg), camadaPecas = el('g', {}, svg);

  for (const f of circuito.fios) {
    const a = peca(circuito, f.de), b = peca(circuito, f.para);
    const [x1, y1] = terminais(a).sai, [x2, y2] = terminais(b).ent[f.entrada];
    const v = sim.valor[f.de];
    const mx = (x1 + x2) / 2;
    const d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
    const fio = el('path', { d, class: 'fio v' + v }, camadaFios);
    if (v === 1) el('path', { d, class: 'fluxo', 'stroke-width': 6, style: 'animation-delay:-' + (performance.now() % 900) / 1000 + 's' }, camadaFios);
    const toque = el('path', { d, class: 'fiotoque', tabindex: 0, role: 'button', 'aria-label': 'Fio com valor ' + v + '. Clique para remover.' }, camadaFios);
    if (v === 0 || v === 1) {
      const eg = el('g', { transform: `translate(${mx},${(y1 + y2) / 2})`, 'pointer-events': 'none' }, camadaFios);
      el('rect', { x: -13, y: -13, width: 26, height: 26, rx: 7, fill: v ? COR.um : COR.zero, stroke: '#fff', 'stroke-width': 2 }, eg);
      const t = el('text', { x: 0, y: 6, 'text-anchor': 'middle', class: 'fiotxt' }, eg); t.textContent = v;
    }
    const remover = () => { desligar(circuito, f.para, f.entrada); limparResultado(); desenhar(); circuitoMudou(); };
    toque.addEventListener('click', remover);
    toque.addEventListener('pointerenter', () => explicar('fio'));
    toque.addEventListener('focus', () => explicar('fio'));
    toque.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === 'Delete') remover(); });
    fio.dataset.v = v;
  }

  for (const p of circuito.pecas) {
    const [x, y] = centro(p);
    const g = el('g', { transform: `translate(${x},${y})`, class: 'peca', 'data-id': p.id, 'data-tipo': p.tipo }, camadaPecas);
    desenharCorpo(g, p, sim.valor[p.id]);
    g.addEventListener('pointerdown', e => { explicar(p.tipo); iniciarArrasto(e, p); });
    g.addEventListener('pointerenter', () => explicar(p.tipo));
    g.addEventListener('focus', () => explicar(p.tipo));
    if (p.tipo === 'chave') {
      g.setAttribute('tabindex', 0); g.setAttribute('role', 'switch');
      g.setAttribute('aria-checked', p.ligada ? 'true' : 'false');
      g.setAttribute('aria-label', 'Chave ' + (p.nome || p.id));
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alternar(p); } });
    }
    if (p.extra) {
      const x0 = tamanho(p.tipo)[0] / 2;
      const lixo = el('g', { transform: `translate(${x0},${-tamanho(p.tipo)[1] / 2})`, class: 'lixo', tabindex: 0, role: 'button', 'aria-label': 'Devolver peça para a gaveta' }, g);
      el('circle', { r: 13 }, lixo); const lx = el('text', { y: 5, 'text-anchor': 'middle' }, lixo); lx.textContent = '✕';
      const devolver = e => { e.stopPropagation(); removerPeca(circuito, p.id); gaveta.push(p.tipo); limparResultado(); desenharGaveta(); desenhar(); };
      lixo.addEventListener('pointerdown', e => e.stopPropagation());
      lixo.addEventListener('pointerenter', () => explicar('devolver'));
      lixo.addEventListener('click', devolver);
    }
    const tm = terminais(p);
    tm.ent.forEach(([tx, ty], i) => terminal(camadaPecas, tx, ty, x, y, p, 'ent', i, sim.soltas.some(s => s.id === p.id && s.entrada === i)));
    if (tm.sai) terminal(camadaPecas, tm.sai[0], tm.sai[1], x, y, p, 'sai', 0, false);
  }
  destacarAtual(false); atualizarDicas();
}

function terminal(pai, tx, ty, cx, cy, p, lado, i, solto) {
  el('line', { x1: lado === 'ent' ? tx : cx + tamanho(p.tipo)[0] / 2, y1: ty, x2: lado === 'ent' ? cx - tamanho(p.tipo)[0] / 2 : tx, y2: ty, class: 'perna' }, pai);
  const sel = selecionado && selecionado.id === p.id && selecionado.lado === lado && selecionado.i === i;
  const compat = selecionado && !sel && selecionado.id !== p.id && (selecionado.lado === 'sai') === (lado === 'ent');
  const c = el('circle', { cx: tx, cy: ty, r: 13, class: 'term' + (sel ? ' sel' : '') + (solto ? ' solto' : '') + (compat ? ' compat' : ''), tabindex: 0, role: 'button',
    'data-tipo': p.tipo, 'data-lado': lado === 'ent' ? 'recebe' : 'envia', 'data-peca': p.id,
    'aria-label': (lado === 'ent' ? 'Pino que recebe ' + (i + 1) : 'Pino que envia') + ' de ' + (TIPOS[p.tipo].nome) }, pai);
  const chaveDef = solto ? 'solta' : lado === 'ent' ? 'recebe' : 'envia';
  c.addEventListener('pointerenter', () => explicar(chaveDef));
  c.addEventListener('focus', () => explicar(chaveDef));
  if (indice < 3) { const r = el('text', { x: tx, y: ty - 20, 'text-anchor': 'middle', class: 'rotterm' }, pai); r.textContent = lado === 'ent' ? '▸ recebe' : 'envia ▸'; }
  const clicar = e => { e.stopPropagation(); explicar(chaveDef); clicarTerminal(p.id, lado, i); };
  c.addEventListener('pointerdown', e => e.stopPropagation());
  c.addEventListener('click', clicar);
  c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clicar(e); } });
}

function clicarTerminal(id, lado, i) {
  if (!selecionado) {
    selecionado = { id, lado, i };
    aviso(lado === 'sai' ? 'Agora clique no pino que vai receber o bit (a bolinha da esquerda da outra peça). Os pinos que piscam aceitam o fio.' : 'Agora clique no pino que envia (a bolinha da direita da outra peça). Os pinos que piscam aceitam o fio.');
    desenhar(); eventoGuia('selecionou'); return;
  }
  const a = selecionado; selecionado = null;
  if (a.id === id && a.lado === lado && a.i === i) { aviso(''); desenhar(); return; }
  if (a.lado === lado) { aviso(lado === 'sai' ? 'Ligue um pino que envia (direita) num pino que recebe (esquerda).' : 'Ligue um pino que recebe (esquerda) num pino que envia (direita).', true); desenhar(); return; }
  const [de, para, ent] = a.lado === 'sai' ? [a.id, id, i] : [id, a.id, a.i];
  const r = ligar(circuito, de, para, ent);
  aviso(r.ok ? '' : r.motivo, !r.ok);
  limparResultado();
  desenhar(); if (r.ok) { circuitoMudou(); eventoGuia('fio'); }
}

function alternar(p) { p.ligada = !p.ligada; limparResultado(); desenhar(); eventoGuia('chave'); }

// ----- clock -----
function registrarHistorico() {
  let sim; try { sim = simular(circuito); } catch { return; }
  historico.push(Object.fromEntries(luzes(circuito).map(l => [l.id, sim.valor[l.id]])));
  if (historico.length > 16) historico.shift();
}
function darPulso() {
  try { pulso(circuito); } catch (e) { aviso(e.message, true); return; }
  registrarHistorico(); limparResultado(); desenhar(); desenharOnda(); eventoGuia('pulso');
  const b = $('#pulso'); b.classList.remove('bate'); void b.offsetWidth; b.classList.add('bate');
}
function zerarRelogio() { zerarMemorias(circuito); historico = []; registrarHistorico(); limparResultado(); desenhar(); desenharOnda(); }

function desenharOnda() {
  const box = $('#onda');
  const temMem = memorias(circuito).length > 0;
  $('#relogio').hidden = !temMem;
  if (!temMem) return;
  const ls = luzes(circuito), passo = 44, alto = 26, esq = 70;
  const largura = esq + Math.max(historico.length, 1) * passo + 20;
  const altura = (ls.length + 1) * (alto + 18) + 6;
  let svg = `<svg width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}" role="img" aria-label="Forma de onda das luzes a cada pulso">`;
  // linha do clock
  let d = '', y0 = 8, yb = y0 + alto;
  historico.forEach((_, k) => { const x = esq + k * passo; d += (k ? `L${x},${yb} ` : `M${x},${yb} `) + (k ? `L${x},${y0} L${x + passo / 2},${y0} L${x + passo / 2},${yb} ` : ''); });
  svg += `<text x="4" y="${y0 + 18}" class="ondanome">clock</text><path d="${d}L${esq + historico.length * passo},${yb}" class="ondaclk"/>`;
  ls.forEach((l, i) => {
    const top = (i + 1) * (alto + 18) + 8, bot = top + alto;
    let p = '';
    historico.forEach((h, k) => { const x = esq + k * passo, y = h[l.id] ? top : bot; p += (k ? `L${x},${y} ` : `M${x},${y} `) + `L${x + passo},${y} `; });
    svg += `<text x="4" y="${top + 18}" class="ondanome">${esc(ls.length > 1 ? 'luz ' + l.id : 'luz')}</text><path d="${p}" class="ondasinal"/>`;
    historico.forEach((h, k) => { svg += `<text x="${esq + k * passo + passo / 2}" y="${top + 18}" text-anchor="middle" class="ondabit v${h[l.id]}">${h[l.id]}</text>`; });
  });
  box.innerHTML = svg + '</svg>';
  $('#npulsos').textContent = Math.max(0, historico.length - 1);
}

function pontoSvg(e) {
  const svg = $('#tabuleiro'), r = svg.getBoundingClientRect();
  return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100];
}

const avisoZona = tipo => ({ entrada: 'Chaves e bits ficam na zona de ENTRADA.', regra: 'Portas e memórias ficam na zona da REGRA.', saida: 'As luzes ficam na zona de SAÍDA.' }[zonaDe(tipo)]);
function iniciarArrasto(e, p) {
  const [mx, my] = pontoSvg(e);
  arrastando = { p, dx: p.x - mx, dy: p.y - my, moveu: false };
  e.currentTarget.setPointerCapture?.(e.pointerId);
}
document.addEventListener('pointermove', e => {
  if (!arrastando) return;
  const [mx, my] = pontoSvg(e);
  const [xa, xb] = limitesX(arrastando.p.tipo);
  const nx = Math.min(xb, Math.max(xa, mx + arrastando.dx)), ny = Math.min(86, Math.max(16, my + arrastando.dy));
  if (mx + arrastando.dx < xa - 3 || mx + arrastando.dx > xb + 3) aviso(avisoZona(arrastando.p.tipo));
  if (Math.abs(nx - arrastando.p.x) + Math.abs(ny - arrastando.p.y) > 0.5) arrastando.moveu = true;
  arrastando.p.x = nx; arrastando.p.y = ny;
  desenhar();
});
document.addEventListener('pointerup', () => {
  if (arrastando && !arrastando.moveu && arrastando.p.tipo === 'chave') alternar(arrastando.p);
  arrastando = null;
});

const miniPeca = t => {
  const vb = { zero: '-42 -42 84 84', um: '-42 -42 84 84', chave: '-50 -40 100 80', ff: '-72 -62 144 124' }[t] || '-60 -50 120 100';
  return `<svg viewBox="${vb}" aria-hidden="true">${arteDaPeca({ tipo: t, ligada: false, q: 0 }, 0)}</svg>`;
};
function desenharGaveta() {
  const box = $('#gaveta');
  box.innerHTML = '';
  if (!gaveta.length && !fase.gaveta.length) { box.hidden = true; return; }
  box.hidden = false;
  const h = document.createElement('div'); h.className = 'gavetatit'; h.textContent = 'Gaveta';
  box.appendChild(h);
  const tipos = [...new Set(fase.gaveta)];
  for (const t of tipos) {
    const ilimitado = t === 'zero' || t === 'um';
    const resta = ilimitado ? Infinity : gaveta.filter(x => x === t).length;
    const b = document.createElement('button');
    b.className = 'gavetaitem t-' + t;
    b.disabled = resta === 0;
    b.innerHTML = miniPeca(t) + '<span>' + (ilimitado ? 'bit ' + TIPOS[t].nome : TIPOS[t].nome) + '</span>' + (ilimitado ? '<small>à vontade</small>' : '<small>×' + resta + '</small>');
    b.setAttribute('aria-label', 'Colocar ' + TIPOS[t].nome + ' no tabuleiro');
    b.addEventListener('click', () => colocar(t));
    b.addEventListener('pointerenter', () => explicar(t));
    b.addEventListener('focus', () => explicar(t));
    box.appendChild(b);
  }
}

function colocar(tipo) {
  if (!(tipo === 'zero' || tipo === 'um')) gaveta.splice(gaveta.indexOf(tipo), 1);
  // procura um lugar livre, considerando o tamanho das peças e a folga para os terminais
  const [w0, h0] = tamanho(tipo);
  const ocupado = (x, y) => circuito.pecas.some(p => {
    const [w, h] = tamanho(p.tipo);
    return Math.abs(p.x - x) * W / 100 < (w + w0) / 2 + 60 && Math.abs(p.y - y) * H / 100 < (h + h0) / 2 + 30;
  });
  // bits vão para a zona de ENTRADA; portas e memórias, para a zona da REGRA
  const ehBit = tipo === 'zero' || tipo === 'um', [xa, xb] = limitesX(tipo).map(Math.round);
  let x = xa, y = 20, achou = false;
  outer: for (y = 18; y <= 85; y += 7) for (x = xa + 1; x <= xb; x += 4) if (!ocupado(x, y)) { achou = true; break outer; }
  if (!achou) { x = (xa + xb) / 2; y = 85; }
  circuito.pecas.push({ id: 'p' + (++contador), tipo, x, y, extra: true });
  limparResultado(); desenharGaveta(); desenhar(); eventoGuia('colocou');
}

function aviso(txt, ruim) {
  const a = $('#aviso'); a.textContent = txt; a.className = 'aviso' + (ruim ? ' ruim' : '');
}

function limparResultado() { $('#resultado').hidden = true; }
// Quando o circuito muda, a linha do tempo antiga deixa de valer.
function circuitoMudou() { if (!memorias(circuito).length) return; historico = []; registrarHistorico(); desenharOnda(); }

function tabelaHtml(r) {
  if (!r.tabela.length) return '';
  const cs = circuito.pecas.filter(p => p.tipo === 'chave');
  let h = '<table class="tv"><caption>Tabela-verdade testada pelo OK</caption><thead><tr>' +
    cs.map(c => '<th>' + esc(c.nome || c.id) + '</th>').join('') + '<th>esperado</th><th>sua luz</th><th></th></tr></thead><tbody>';
  for (const l of r.tabela)
    h += '<tr class="' + (l.certo ? 'certo' : 'errado') + '">' + l.bits.map(b => '<td>' + b + '</td>').join('') +
      '<td>' + l.esperado + '</td><td>' + l.obtido + '</td><td>' + (l.certo ? '✓' : '✗ confira') + '</td></tr>';
  return h + '</tbody></table>';
}

function tempoHtml(r) {
  if (!r.tempo) return '';
  const ids = Object.keys(r.tempo.esperado), n = r.tempo.esperado[ids[0]].length;
  let h = '<table class="tv"><caption>Luzes depois de cada pulso (começando com a memória zerada)</caption><thead><tr><th></th>';
  for (let k = 0; k < n; k++) h += '<th>' + (k === 0 ? 'início' : 'pulso ' + k) + '</th>';
  h += '</tr></thead><tbody>';
  for (const id of ids) {
    const nome = ids.length > 1 ? 'luz ' + id : 'luz';
    h += '<tr><th>' + esc(nome) + ' pedida</th>' + r.tempo.esperado[id].map(v => '<td>' + v + '</td>').join('') + '</tr>';
    h += '<tr><th>' + esc(nome) + ' sua</th>' + r.tempo.obtido[id].map((v, k) => '<td class="' + (v === r.tempo.esperado[id][k] ? 'tdok' : 'tderro') + '">' + v + '</td>').join('') + '</tr>';
  }
  return h + '</tbody></table>';
}

function exportarHtml() {
  if (!fase.exportar) return '';
  const motivo = motivoNaoExporta(circuito);
  if (motivo) return '<p class="miudo">' + esc(motivo) + '</p>';
  return '<div class="exportar"><h4>Levar para a Tang Primer 20K</h4><p>Baixe o projeto, abra no GOWIN e grave na SRAM. O LED da Dock vai piscar no ritmo do seu circuito, com 2 pulsos por segundo.</p>' +
    '<button class="primario" id="baixar">⬇ Baixar projeto GOWIN (.zip)</button><p class="miudo">O ZIP traz o Verilog, os pinos (clock H11, LED L14) e um LEIA-ME com o passo a passo. Gravação só em SRAM: ao desligar, a placa esquece.</p></div>';
}
function baixar() {
  const nome = fase.id.replace(/[^a-z0-9]/gi, '_');
  const dados = zip(projetoGowin(circuito, { nome }), nome + '/');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([dados], { type: 'application/zip' }));
  a.download = nome + '.zip'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ----- fases de números binários -----
function desenharBinario() {
  const box = $('#binario'), alvo = bin.numeros[bin.k];
  const ps = pesos(fase.bits), soma = somar(bin.bits);
  let h = '<div class="binalvo">Qual é a representação binária de <b>' + alvo + '</b>?</div><div class="binmeio"><div class="binesq"><div class="binlinha">';
  bin.bits.forEach((b, i) => {
    h += '<div class="bincol"><span class="binpeso">' + (fase.mostrarPesos ? ps[i] : '?') + '</span>' +
      '<button class="binlamp" data-i="' + i + '" role="switch" aria-checked="' + (b ? 'true' : 'false') +
      '" aria-label="Lâmpada que vale ' + (fase.mostrarPesos ? ps[i] : 'um peso escondido') + '"><svg viewBox="-36 -42 72 82">' + led(b) + '</svg></button><span class="binbit v' + b + '">' + b + '</span></div>';
  });
  h += '</div>';
  if (fase.soma) h += '<div class="binsoma" aria-live="polite"><span>soma</span><b>' + soma + '</b></div>';
  h += '<div class="binbin">Em binário: <code>' + textoBinario(bin.bits) + '</code></div></div>';
  if (fase.tabela) {
    const tb = Math.min(fase.bits, 4);
    h += '<aside class="bintab"><div class="bintabtit">Tabela ' + (fase.bits > 4 ? '(4 bits da direita)' : '') + '</div>' + tabelaBinaria(tb, fase.soma && soma < 2 ** tb ? soma : -1) + '</aside>';
  }
  h += '</div><div class="binprog">' + bin.acertos + '/' + bin.numeros.length + '</div>';
  box.innerHTML = h;
  box.querySelectorAll('.binlamp').forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.i; bin.bits[i] = 1 - bin.bits[i]; limparResultado(); desenharBinario(); eventoGuia('lampada');
    box.querySelector('.binlamp[data-i="' + i + '"]').focus();
  }));
  destacarAtual(false);
}

function okBinario() {
  const alvo = bin.numeros[bin.k], d = dica(bin.bits, alvo), box = $('#resultado');
  box.hidden = false;
  if (d) {
    box.className = 'resultado ruim';
    box.innerHTML = '<h3>' + icone('pergunta') + ' Ainda não</h3><p>' + esc(fase.soma ? d : (somar(bin.bits) < alvo ? 'A soma ficou menor que ' + alvo + '.' : 'A soma passou de ' + alvo + '.')) + '</p>';
    return;
  }
  const ultimo = bin.k === bin.numeros.length - 1;
  bin.acertos = bin.k + 1; desenharBinario();
  box.className = 'resultado bom';
  box.innerHTML = '<h3>' + icone('check') + ' Certo!</h3><p>' + alvo + ' em binário é <code>' + textoBinario(bin.bits) + '</code>. Em Verilog se escreve <code>' + verilogBinario(bin.bits) + '</code> (ou <code>' + fase.bits + "'d" + alvo + '</code> em decimal).</p>' +
    (ultimo ? (fase.depois ? '<p>' + fase.depois + '</p>' : '') + (indice < FASES.length - 1 ? '<button class="primario" id="proxima">Próxima fase →</button>' : '')
      : '<button class="primario" id="proxnum">Próximo número →</button>');
  if (ultimo) { const nova = !feitas.has(fase.id); feitas.add(fase.id); salvar(); desenharLista(); festejar(nova); }
  $('#proxima')?.addEventListener('click', () => abrir(indice + 1));
  $('#proxnum')?.addEventListener('click', () => { bin.k++; bin.bits = Array(fase.bits).fill(0); limparResultado(); desenharBinario(); });
}

function ok() {
  setTimeout(() => eventoGuia('ok'), 0);
  if (fase.tipo === 'binario') return okBinario();
  selecionado = null;
  const r = conferir(circuito, fase.objetivo);
  const box = $('#resultado');
  box.hidden = false;
  if (r.ok) {
    const nova = !feitas.has(fase.id);
    feitas.add(fase.id); salvar(); desenharLista(); festejar(nova);
    box.className = 'resultado bom';
    box.innerHTML = '<h3>' + icone('trofeu') + ' Muito bem!</h3>' + (fase.depois ? '<p>' + fase.depois + '</p>' : '') + tabelaHtml(r) + tempoHtml(r) +
      '<details open><summary>Seu circuito em Verilog</summary><pre><code>' + esc(paraVerilog(circuito)) + '</code></pre>' +
      '<p class="miudo">Essa é a mesma linguagem que a FPGA entende. Nas próximas missões você vai escrever código assim.</p></details>' + exportarHtml() +
      (indice < FASES.length - 1 ? '<button class="primario" id="proxima">Próxima fase →</button>' : '<p><b>Você terminou a Oficina!</b></p>');
    $('#proxima')?.addEventListener('click', () => abrir(indice + 1));
    $('#baixar')?.addEventListener('click', baixar);
  } else {
    box.className = 'resultado ruim';
    box.innerHTML = '<h3>' + icone('pergunta') + ' Ainda não</h3><p>' + esc(r.motivo) + '</p>' + tabelaHtml(r) + tempoHtml(r) +
      (r.tabela.length ? '<p class="miudo">As linhas marcadas com ✗ mostram as posições das chaves em que a luz fez o contrário do pedido.</p>' : '');
  }
  desenhar();
}

// ----- trilha, XP e medalhas -----
const SECOES = {
  'Bits e portas lógicas': { ico: 'porta', cor: COR.and, curto: 'Parte 1' },
  'Números binários': { ico: 'binario', cor: COR.um, curto: 'Parte 2' },
  'Tempo e memória': { ico: 'relogio', cor: COR.or, curto: 'Parte 3' },
};
const XP_EXTRA = { 'm0-alarme': 40, 'm0-contador': 40, 'm0-pisca': 30, 'm0-bin-8': 30 };
const xpDe = f => XP_EXTRA[f.id] || 20;
let s = '';
for (const f of FASES) { if (f.secao) s = f.secao; f.secaoReal = s; }
const fasesDaSecao = nome => FASES.filter(f => f.secaoReal === nome);
const secaoCompleta = nome => fasesDaSecao(nome).every(f => feitas.has(f.id));

function desenharPlacar() {
  const xp = FASES.filter(f => feitas.has(f.id)).reduce((t, f) => t + xpDe(f), 0);
  $('#nivel').textContent = 'Nível ' + (Math.floor(xp / 100) + 1);
  $('#xptxt').textContent = xp + ' XP';
  $('#xpbar').value = xp % 100;
  $('#medalhas').innerHTML = Object.entries(SECOES).map(([nome, m]) =>
    `<span class="medalha${secaoCompleta(nome) ? ' ganha' : ''}" title="Medalha: ${nome}${secaoCompleta(nome) ? ' (conquistada)' : ''}">${icone(m.ico)}</span>`).join('');
  const pct = Math.round(feitas.size / FASES.length * 100);
  $('#anel').style.setProperty('--p', pct + '%'); $('#anelTxt').textContent = pct + '%';
  $('#contagem').textContent = feitas.size + ' de ' + FASES.length + ' missões';
}

function entrarNa(i) { fecharMapa(); if (lidas.has(FASES[i].id)) abrir(i); else abrirLicao(i); }
function desenharLista() {
  const atual = FASES[indice], secAtual = atual.secaoReal, m0 = SECOES[secAtual] || { ico: 'chip', cor: COR.teal, curto: '' };
  // faixa fina no topo: só a parte atual, uma bolinha por missão
  $('#curIco').innerHTML = icone(m0.ico); $('#curIco').style.background = m0.cor;
  $('#secaoParte').textContent = m0.curto; $('#secaoNome').textContent = secAtual;
  $('#passos').innerHTML = '';
  fasesDaSecao(secAtual).forEach(f => {
    const i = FASES.indexOf(f), feita = feitas.has(f.id), lida = lidas.has(f.id), eu = i === indice;
    const li = document.createElement('li'), b = document.createElement('button');
    b.className = 'passo' + (feita ? ' feita' : '') + (eu ? ' atual' : '') + (!lida && !eu ? ' bloqueada' : '');
    b.innerHTML = feita ? icone('check') : String(i + 1);
    b.title = (i + 1) + '. ' + f.titulo + (feita ? ' (feita)' : !lida ? ' (comece pela lição)' : '');
    b.setAttribute('aria-label', 'Missão ' + b.title);
    if (eu) b.setAttribute('aria-current', 'step');
    b.addEventListener('click', () => entrarNa(i));
    li.appendChild(b); $('#passos').appendChild(li);
  });
  // trilha completa (gaveta lateral): uma linha por missão, com a lição e a missão juntas
  const box = $('#fases'); box.innerHTML = '';
  Object.entries(SECOES).forEach(([nome, m]) => {
    const fs = fasesDaSecao(nome), det = document.createElement('details');
    det.open = nome === secAtual;
    det.innerHTML = `<summary class="grupo" style="--cor:${m.cor}"><span class="gico">${icone(m.ico)}</span><div><small>${m.curto}</small><b>${esc(nome)}</b></div><span class="cnt">${fs.filter(x => feitas.has(x.id)).length}/${fs.length}</span></summary>`;
    const ol = document.createElement('ol'); ol.className = 'trilha';
    fs.forEach(f => {
      const i = FASES.indexOf(f), feita = feitas.has(f.id), lida = lidas.has(f.id), eu = i === indice;
      const li = document.createElement('li'), b = document.createElement('button');
      b.className = 'fase-item' + (eu ? ' atual' : '') + (feita ? ' feita' : '') + (!lida ? ' bloqueada' : '');
      b.innerHTML = `<span class="num">${feita ? icone('check') : i + 1}</span><span class="tit">${esc(f.titulo)}</span>` +
        `<span class="estado"><i class="${lida ? 'ok' : ''}">${icone(lida ? 'check' : 'livro')}Lição</i><i class="${feita ? 'ok' : ''}">${icone(feita ? 'check' : lida ? 'alvo' : 'cadeado')}Missão</i></span>`;
      b.setAttribute('aria-label', (i + 1) + '. ' + f.titulo + (feita ? ', concluída' : !lida ? ', comece pela lição' : ''));
      if (eu) b.setAttribute('aria-current', 'step');
      b.addEventListener('click', () => entrarNa(i));
      li.appendChild(b); ol.appendChild(li);
    });
    det.appendChild(ol); box.appendChild(det);
  });
  desenharPlacar();
}
function abrirMapa() { $('#mapa').hidden = false; $('#trilhaBt').setAttribute('aria-expanded', 'true'); $('#mapa .atual')?.scrollIntoView({ block: 'center' }); }
function fecharMapa() { $('#mapa').hidden = true; $('#trilhaBt').setAttribute('aria-expanded', 'false'); }

// ----- comemoração -----
function festejar(fez) {
  const box = $('#festa');
  const secao = fase.secaoReal, fechou = fez && secaoCompleta(secao);
  box.innerHTML = `<div class="selo"><div class="estrelas">${icone('estrela')}${icone('estrela')}${icone('estrela')}</div><b>Missão cumprida!</b><span>+${xpDe(fase)} XP</span>${fechou ? `<em>Medalha conquistada: ${esc(secao)}</em>` : ''}</div>`;
  const cores = [COR.um, COR.zero, COR.teal, '#ffcc13', COR.not, COR.or];
  for (let i = 0; i < 40; i++) {
    const c = document.createElement('i'); c.className = 'confete';
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = cores[i % cores.length];
    c.style.animationDelay = Math.random() * 0.5 + 's'; c.style.animationDuration = 1.4 + Math.random() + 's';
    box.appendChild(c);
  }
  box.hidden = false;
  clearTimeout(festejar.t);
  festejar.t = setTimeout(() => { box.hidden = true; box.innerHTML = ''; }, 2300);
  box.onclick = () => { box.hidden = true; };
}

// ----- carrossel de conceito -----
let animTimer = null;
function pararAnim() { clearInterval(animTimer); animTimer = null; }
let animAtiva = null;
const toqueTela = matchMedia('(pointer:coarse)').matches;
function rodarAnim(nome, alvo) {
  pararAnim(); animAtiva = null;
  const a = ANIM[nome]; if (!a || !alvo) return;
  // Slider de cenas controlado pelo aluno (nada passa sozinho), como no digitaBR:
  // setas ← → do teclado, as setas na tela, as bolinhas ou deslizar o dedo no celular.
  let t = 0, viuTudo = false;
  const n = a.passos;
  const tecla = (s, cls) => `<kbd class="tecla-dica ${cls}">${s}</kbd>`;
  alvo.innerHTML = '<div class="figquadro"></div>' + (n > 1 ? `<div class="figctl">
    <button class="figvolta" aria-label="Cena anterior">${icone('esq')}</button>
    <span class="figbolas">${Array.from({ length: n }, (_, k) => `<button class="figbola" aria-label="Cena ${k + 1} de ${n}"></button>`).join('')}</span>
    <button class="figpasso" aria-label="Próxima cena">${icone('dir')}</button></div>
    <p class="figdica" aria-live="polite"></p>` : '');
  const fq = alvo.querySelector('.figquadro'), dica = alvo.querySelector('.figdica');
  const quadro = () => {
    fq.innerHTML = a.svg(t);
    alvo.querySelectorAll('.figbola').forEach((b, k) => { b.classList.toggle('on', k === t); b.classList.toggle('vista', k < t); b.setAttribute('aria-current', k === t ? 'true' : 'false'); });
    if (!dica) return;
    const ultima = t === n - 1; if (ultima) viuTudo = true;
    alvo.querySelector('.figpasso').classList.toggle('chama', !ultima);
    dica.innerHTML = ultima
      ? `${icone('check')} Você viu as ${n} cenas! ${toqueTela ? 'Toque em' : 'Clique em'} <b>Próxima</b> para continuar.`
      : toqueTela ? `Deslize para o lado ou toque em ${icone('dir')} para ver a cena ${t + 2} de ${n}`
        : `Aperte ${tecla('→', 'dir')} para a próxima cena${t > 0 ? ` e ${tecla('←', 'esq')} para voltar` : ''} · cena ${t + 1} de ${n}`;
    dica.classList.toggle('fim', ultima);
    document.querySelector('#intronav .bt-ok, #intronav button:last-child')?.classList.toggle('chama', viuTudo && alvo.closest('#licao') !== null);
  };
  quadro();
  if (n < 2) return;
  const ir = k => { if (k < 0 || k >= n) return; t = k; fq.classList.remove('troca'); void fq.offsetWidth; fq.classList.add('troca'); quadro(); };
  const apertou = lado => { const b = alvo.querySelector(lado === 'dir' ? '.figpasso' : '.figvolta'); b.classList.add('apertado'); setTimeout(() => b.classList.remove('apertado'), 180); };
  animAtiva = { alvo, ir: d => { apertou(d > 0 ? 'dir' : 'esq'); ir(t + d); } };
  alvo.querySelector('.figpasso').addEventListener('click', () => ir(t + 1));
  alvo.querySelector('.figvolta').addEventListener('click', () => ir(t - 1));
  alvo.querySelectorAll('.figbola').forEach((b, k) => b.addEventListener('click', () => ir(k)));
  let x0 = null, y0 = 0;
  fq.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
  fq.addEventListener('pointerup', e => {
    if (x0 === null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) ir(t + (dx < 0 ? 1 : -1));
  });
  fq.addEventListener('pointercancel', () => { x0 = null; });
}
document.addEventListener('keydown', e => {
  if (!animAtiva || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || e.target.closest('input,textarea,select')) return;
  if (!animAtiva.alvo.isConnected || animAtiva.alvo.offsetParent === null) return;
  e.preventDefault(); animAtiva.ir(e.key === 'ArrowRight' ? 1 : -1);
});

function telasDaFase() {
  const c = CONCEITOS[fase.id];
  if (c) return c;
  return fase.telas.map(t => typeof t === 'string' ? { texto: t } : t);
}

// ----- lições: cada explicação é um item da trilha, antes da missão -----
// A missão só abre depois que o aluno passa por todas as telas da lição e aperta "Li e entendi".
const CHAVE_LIDAS = 'fpgaedu-lidas';
const lidas = (() => { try { return new Set(JSON.parse(localStorage.getItem(CHAVE_LIDAS)) || []); } catch { return new Set(); } })();
let modo = 'fase';
const LER_COM_TEMPO = false;
const tempoLeitura = html => { const n = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length; return Math.min(8000, Math.max(2500, n * 230)); };
const telasLicao = f => { const c = CONCEITOS[f.id]; return c ? c.filter(t => !t.missao) : f.telas.map(t => (typeof t === 'string' ? { texto: t } : t)); };
const tituloLicao = f => { const t = telasLicao(f)[0]; return (t && t.titulo) || f.titulo; };

function abrirLicao(i) {
  indice = Math.max(0, Math.min(FASES.length - 1, i));
  fase = FASES[indice]; modo = 'licao';
  encerrarGuia(); fecharAjuda(); pararAnim();
  $('#cartao').hidden = true; $('#resultado').hidden = true; $('#licao').hidden = false;
  history.replaceState(null, '', '#conceito-' + fase.id);
  desenharLista();
  const telas = telasLicao(fase), jaLida = lidas.has(fase.id);
  let k = 0, visto = jaLida ? Infinity : 0;
  const corpo = $('#introtxt'), nav = $('#intronav'), rod = $('#slideRodape');
  $('#slideIco').innerHTML = icone('livro');
  $('#licaoTit').firstChild.textContent = 'LIÇÃO ' + (indice + 1);
  $('#slideSecao').textContent = (fase.secaoReal || '') + ' · antes da Missão ' + (indice + 1);
  const total = telas.length + (fase.previsao ? 1 : 0);
  const pontos = () => { $('#pontos').innerHTML = Array.from({ length: total }, (_, i) => `<i class="${i === k ? 'on' : i < k ? 'lido' : ''}"></i>`).join(''); };
  const concluir = () => {
    lidas.add(fase.id); try { localStorage.setItem(CHAVE_LIDAS, JSON.stringify([...lidas])); } catch {}
    abrirFase(indice);
  };
  const rotuloFinal = 'Li e entendi: ir para a missão ' + icone('dir');
  // Tempo mínimo de leitura: desligado por enquanto, a pedido do professor (2026-12-18). Para religar, LER_COM_TEMPO = true.
  const avancar = (b, fn, html) => {
    if (!LER_COM_TEMPO || k < visto) return;
    const ms = tempoLeitura(html);
    b.disabled = true; b.classList.add('esperando'); b.style.setProperty('--ler', ms + 'ms');
    b.title = 'Leia a tela com calma. O botão libera em alguns segundos.';
    setTimeout(() => { b.disabled = false; b.classList.remove('esperando'); b.title = ''; }, ms);
  };
  const passo = () => {
    pararAnim(); nav.innerHTML = ''; rod.textContent = ''; pontos(); $('#defbox').hidden = true;
    const ultima = k === total - 1;
    if (k === 0 && indice > 0) botao(nav, icone('esq') + ' Missão anterior', () => abrirFase(indice - 1));
    if (k > 0) botao(nav, icone('esq') + ' Anterior', () => { k--; passo(); });
    if (k < telas.length) {
      const t = telas[k];
      if (t.blocos) {
        corpo.innerHTML = `<h2 class="slide-tit" id="slideTit">${t.titulo}</h2><div class="slide-grade"><div>${t.blocos.map(([h, p]) => `<div class="bloco"><h4>${h}</h4><p>${p}</p></div>`).join('')}</div><div class="slide-fig" id="figAlvo"></div></div>`;
        rodarAnim(t.anim, $('#figAlvo'));
        if (t.exemplo) rod.innerHTML = '<b>Exemplo:</b> ' + t.exemplo;
      } else {
        corpo.innerHTML = `<div class="slide-txt"><h2 class="slide-tit" id="slideTit">${esc(fase.titulo)}</h2><p>${t.texto}</p>${t.anim ? '<div class="slide-fig" id="figAlvo"></div>' : ''}${FIGURAS[t.figura] ? '<div class="introfig">' + FIGURAS[t.figura]() + '</div>' : ''}</div>`;
        if (t.anim) rodarAnim(t.anim, $('#figAlvo'));
      }
      marcarTermos(corpo);
      const b = botao(nav, ultima ? rotuloFinal : 'Próxima ' + icone('dir'), () => { if (ultima) return concluir(); visto = Math.max(visto, k + 1); k++; passo(); }, true);
      avancar(b, null, corpo.innerHTML + rod.innerHTML);
    } else {
      const pv = fase.previsao;
      corpo.innerHTML = `<div class="previsao"><span class="etq">${icone('ideia')} Antes da missão, faça sua previsão</span><p id="slideTit">${pv.pergunta}</p><div class="opcoes" id="opcoes"></div><p id="pvres" class="miudo"></p></div>`;
      const ops = $('#opcoes');
      pv.opcoes.forEach((o, i) => {
        const b = document.createElement('button'); b.textContent = o; ops.appendChild(b);
        b.addEventListener('click', () => {
          ops.querySelectorAll('button').forEach((x, j) => { x.disabled = true; if (j === pv.certa) x.classList.add('certa'); else if (j === i) x.classList.add('errada'); });
          $('#pvres').innerHTML = (i === pv.certa ? '<b>Isso mesmo!</b> ' : '<b>Quase.</b> A resposta é <b>' + pv.opcoes[pv.certa] + '</b>. ') + 'Agora vá para a missão e confira.';
          botao(nav, rotuloFinal, concluir, true);
        });
      });
    }
    window.scrollTo({ top: 0 });
  };
  passo();
}

// ----- botão Ajuda: popup com a dica da missão e um resumo do conceito -----
function fecharAjuda() { const p = $('#ajudaPop'); if (!p.hidden) { p.hidden = true; pararAnim(); } $('#ajuda').setAttribute('aria-expanded', 'false'); }
function abrirAjuda() {
  const p = $('#ajudaPop');
  if (!p.hidden) return fecharAjuda();
  const telas = telasLicao(fase), missao = (CONCEITOS[fase.id] || []).find(t => t.missao);
  const chave = [...telas].reverse().find(t => t.blocos) || telas[0];
  p.innerHTML = `<div class="ajuda-cab">${icone('ideia')}<b>Ajuda da missão</b><button class="ajuda-x" aria-label="Fechar ajuda">✕</button></div>
    <div class="ajuda-corpo">
      <div class="ajuda-bloco"><span class="etq">Dica</span><p>${missao ? missao.missao : esc(fase.objetivo.texto || 'Monte o circuito e aperte OK.')}</p></div>
      ${chave ? `<div class="ajuda-bloco"><span class="etq lembre">Relembre: ${chave.titulo || esc(fase.titulo)}</span>${chave.anim ? '<div class="slide-fig" id="figAjuda"></div>' : ''}${chave.blocos ? `<p>${chave.blocos[0][1]}</p>` : `<p>${chave.texto || ''}</p>`}</div>` : ''}
    </div>
    <div class="ajuda-nav"></div>`;
  const nav = p.querySelector('.ajuda-nav');
  botao(nav, icone('dedo') + ' Mostrar o passo a passo', () => { fecharAjuda(); iniciarGuia(); });
  botao(nav, icone('livro') + ' Ver a lição completa', () => { fecharAjuda(); abrirLicao(indice); });
  p.querySelector('.ajuda-x').addEventListener('click', fecharAjuda);
  p.hidden = false; $('#ajuda').setAttribute('aria-expanded', 'true');
  if (chave && chave.anim) rodarAnim(chave.anim, $('#figAjuda'));
  marcarTermos(p);
  const r = $('#ajuda').getBoundingClientRect(), w = Math.min(420, innerWidth - 24);
  p.style.width = w + 'px';
  p.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.right - w)) + scrollX + 'px';
  p.style.top = r.bottom + 10 + scrollY + 'px';
  p.querySelector('.ajuda-x').focus();
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharAjuda(); });
document.addEventListener('pointerdown', e => { const p = $('#ajudaPop'); if (!p.hidden && !p.contains(e.target) && !$('#ajuda').contains(e.target)) fecharAjuda(); });

// ----- balões guiados -----
let guia = null;
function iniciarGuia() {
  const g = GUIAS[fase.id] || guiaPadrao(fase);
  guia = { passos: g, i: 0 };
  mostrarPasso();
}
function encerrarGuia() { guia = null; limparDestaque(); $('#balao').hidden = true; atualizarDicas(); }
function limparDestaque() { document.querySelectorAll('.guia-alvo').forEach(e => e.classList.remove('guia-alvo')); }
function mostrarPasso() {
  limparDestaque();
  if (!guia || guia.i >= guia.passos.length) return encerrarGuia();
  const p = guia.passos[guia.i];
  if (typeof p.ate === 'function' && p.ate(circuito)) { guia.i++; return mostrarPasso(); }
  const alvos = [...document.querySelectorAll(p.alvo)].filter(e => !e.closest('[hidden]'));
  if (!alvos.length) { guia.i++; return mostrarPasso(); }
  $('#balaoTxt').innerHTML = `<span class="balao-num">${guia.i + 1}/${guia.passos.length}</span> ${p.texto}`;
  const nav = $('#balaoNav'); nav.innerHTML = '';
  if (!p.ate) botao(nav, 'Entendi ' + icone('check'), () => { guia.i++; mostrarPasso(); }, true);
  const fechar = document.createElement('button'); fechar.className = 'balao-fechar'; fechar.textContent = 'Fechar dicas';
  fechar.addEventListener('click', encerrarGuia); nav.appendChild(fechar);
  $('#balao').hidden = false;
  destacarAtual(true);
}
function destacarAtual(rolar) {
  if (!guia || guia.i >= guia.passos.length) return;
  const p = guia.passos[guia.i];
  const alvos = [...document.querySelectorAll(p.alvo)].filter(e => !e.closest('[hidden]'));
  alvos.forEach(e => e.classList.add('guia-alvo'));
  if (alvos[0]) posicionarBalao(alvos[0], rolar);
}
function posicionarBalao(alvo, rolar) {
  const b = $('#balao');
  if (rolar) { const r0 = alvo.getBoundingClientRect(); if (r0.top < 80 || r0.bottom > innerHeight - 160) alvo.scrollIntoView({ block: 'center', behavior: 'instant' }); }
  const r = alvo.getBoundingClientRect(), bw = Math.min(320, innerWidth - 24);
  b.style.width = bw + 'px';
  const bh = b.offsetHeight, embaixo = r.bottom + bh + 18 < innerHeight || r.top < bh + 30;
  const cx = r.left + r.width / 2;
  const left = Math.max(12, Math.min(innerWidth - bw - 12, cx - bw / 2));
  b.style.left = left + scrollX + 'px';
  b.style.top = (embaixo ? r.bottom + 14 : r.top - bh - 14) + scrollY + 'px';
  b.classList.toggle('acima', !embaixo);
  b.style.setProperty('--seta', Math.max(18, Math.min(bw - 18, cx - left)) + 'px');
}
addEventListener('resize', () => destacarAtual(false));
addEventListener('scroll', () => destacarAtual(false), { passive: true });
function eventoGuia(nome) {
  if (guia && guia.i < guia.passos.length) {
    const p = guia.passos[guia.i];
    const cumpriu = typeof p.ate === 'function' ? p.ate(circuito) : p.ate === nome;
    if (cumpriu) { guia.i++; setTimeout(mostrarPasso, 120); }
  }
  atualizarDicas();
}
// Destaques de orientação fora do guia: gaveta quando falta peça, OK quando o circuito está pronto.
function atualizarDicas() {
  if (!fase || modo !== 'fase') return;
  const semGuia = !guia;
  let sim; try { sim = simular(circuito); } catch { sim = null; }
  const ls = luzes(circuito);
  const pronto = sim && !sim.soltas.length && ls.length && ls.every(l => circuito.fios.some(f => f.para === l.id)) && $('#resultado').hidden;
  $('#ok').classList.toggle('chamar', !!(semGuia && pronto && fase.tipo !== 'binario'));
  const precisaPeca = fase.gaveta.length && !circuito.pecas.some(p => p.extra);
  $('#gaveta').classList.toggle('chamar', !!(semGuia && precisaPeca));
}

function botao(pai, html, fn, primario, cls = '') {
  const b = document.createElement('button'); b.innerHTML = html; b.className = (primario ? 'primario ' : 'bt-claro ') + cls;
  b.addEventListener('click', fn); pai.appendChild(b);
  return b;
}

// ----- "O que é isso?": definições no simulador e nas explicações -----
function termosDaFase() {
  const tipos = new Set([...fase.pecas.map(p => p.tipo), ...fase.gaveta]);
  if (fase.tipo === 'binario') return ['bit', 'binario', 'peso', 'byte'];
  const ts = [];
  if (fase.gaveta.length) ts.push('gaveta');
  ts.push('zona-entrada', 'zona-regra', 'zona-saida', 'energia', 'envia', 'recebe', 'fio', 'etiqueta');
  for (const t of ['um', 'zero', 'chave', 'not', 'and', 'or', 'xor', 'nand', 'nor', 'ff', 'luz']) if (tipos.has(t)) ts.push(t);
  if (tipos.has('ff')) ts.push('pulso');
  if (fase.objetivo.tipo === 'regra') ts.push('tabela');
  ts.push('ok');
  return ts;
}
const chip = k => `<button class="chip-termo" data-t="${k}">${esc(GLOSSARIO[k].nome)}</button>`;
let inspetorAtual = null;
function explicar(chaveDef) {
  const g = GLOSSARIO[chaveDef]; if (!g || inspetorAtual === chaveDef) return;
  inspetorAtual = chaveDef;
  const box = $('#inspetor'); box.classList.remove('inicial');
  box.innerHTML = `<span class="insp-ico">${icone('ideia')}</span><div><b>${esc(g.nome)}:</b> ${esc(g.def)}</div><button class="insp-todos" aria-label="Ver todos os nomes desta missão">${icone('livro')} Todos</button>`;
  box.querySelector('.insp-todos').addEventListener('click', inspetorInicial);
}
function inspetorInicial() {
  inspetorAtual = null;
  const box = $('#inspetor'); box.classList.add('inicial');
  box.innerHTML = `<span class="insp-ico">${icone('pergunta')}</span><div><b>O que é isso?</b> Passe o mouse ou toque numa peça, bolinha ou fio. Ou escolha um nome: <span class="chips">${termosDaFase().map(chip).join('')}</span></div>`;
  box.querySelectorAll('.chip-termo').forEach(b => b.addEventListener('click', () => explicar(b.dataset.t)));
}

function marcarTermos(raiz) {
  const usados = new Set();
  const alvos = raiz.querySelectorAll('.bloco p, .missao p, .slide-txt p, .previsao p, .ajuda-bloco p');
  for (const p of alvos) {
    const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    const nos = []; while (walker.nextNode()) nos.push(walker.currentNode);
    for (const no of nos) {
      for (const [palavra, chaveDef] of PALAVRAS) {
        if (usados.has(chaveDef) || !no.parentNode) continue;
        const re = new RegExp('(?<![\\p{L}-])' + palavra + '(?![\\p{L}-])', 'iu');
        const m = re.exec(no.nodeValue); if (!m) continue;
        usados.add(chaveDef);
        const depois = no.splitText(m.index); depois.nodeValue = depois.nodeValue.slice(m[0].length);
        const b = document.createElement('button'); b.className = 'termo'; b.dataset.t = chaveDef; b.textContent = m[0];
        b.title = GLOSSARIO[chaveDef].def;
        no.parentNode.insertBefore(b, depois);
        break;
      }
    }
  }
  raiz.querySelectorAll('.termo').forEach(b => {
    const mostrar = () => { const d = $('#defbox'); d.hidden = false; d.innerHTML = `${icone('ideia')}<div><b>${esc(GLOSSARIO[b.dataset.t].nome)}:</b> ${esc(GLOSSARIO[b.dataset.t].def)}</div>`; };
    b.addEventListener('click', mostrar); b.addEventListener('pointerenter', mostrar); b.addEventListener('focus', mostrar);
  });
}

function abrirFase(i) {
  indice = Math.max(0, Math.min(FASES.length - 1, i));
  fase = FASES[indice];
  if (!lidas.has(fase.id)) return abrirLicao(indice);
  modo = 'fase'; pararAnim(); fecharAjuda();
  $('#licao').hidden = true; $('#cartao').hidden = false;
  circuito = criarCircuito(fase.pecas, fase.fios);
  gaveta = fase.gaveta.filter(t => t !== 'zero' && t !== 'um');
  selecionado = null; historico = [];
  registrarHistorico();
  const ehBin = fase.tipo === 'binario';
  $('#tabuleiro').toggleAttribute('hidden', ehBin); $('#binario').hidden = !ehBin; $('.legenda').hidden = ehBin;
  if (ehBin) {
    const nums = [...fase.numeros];
    if (fase.embaralhar) for (let i = nums.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [nums[i], nums[j]] = [nums[j], nums[i]]; }
    bin = { bits: Array(fase.bits).fill(0), k: 0, numeros: nums, acertos: 0 }; desenharBinario();
  }
  const m = SECOES[fase.secaoReal] || { cor: COR.teal };
  $('#sobre').innerHTML = `<span class="pill" style="--cor:${m.cor}">Missão ${indice + 1}</span>${esc(fase.secaoReal || '')}`;
  $('#titulo').textContent = fase.titulo;
  const obj = ehBin ? 'acender as lâmpadas que somam o número pedido' : fase.objetivo.texto || (fase.objetivo.tipo === 'acender' ? 'acender a luz' : 'apagar a luz');
  $('#objetivo').innerHTML = icone('alvo') + '<span>Objetivo: <b>' + esc(obj) + '</b></span>';
  aviso(''); limparResultado(); desenharGaveta(); desenharLista(); desenhar(); desenharOnda(); inspetorInicial(); encerrarGuia(); iniciarGuia();
  history.replaceState(null, '', '#' + fase.id);
}
const abrir = abrirFase;

$('#trilhaBt').innerHTML = icone('menu') + '<span>Trilha</span>';
$('#trilhaBt').addEventListener('click', () => ($('#mapa').hidden ? abrirMapa() : fecharMapa()));
$('#mapaFechar').addEventListener('click', fecharMapa);
document.addEventListener('click', e => { if (!$('#mapa').hidden && !e.target.closest('#mapa,#trilhaBt')) fecharMapa(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharMapa(); });

// rótulos com ícones
$('#marcaIco').innerHTML = icone('chip');
$('#navInicio').innerHTML = icone('casa') + ' Módulos';
$('#ajuda').innerHTML = icone('pergunta') + ' Ajuda';
$('#reiniciar').innerHTML = icone('refazer') + ' Reiniciar';
$('#anterior').innerHTML = icone('livro') + ' Lição';
$('#seguinte').innerHTML = 'Próxima ' + icone('dir');
$('#ok').innerHTML = icone('check') + ' OK, testar';
$('#pulso').innerHTML = icone('relogio') + ' Pulso de clock';

$('#ok').addEventListener('click', ok);
$('#pulso').addEventListener('click', darPulso);
$('#zerarmem').addEventListener('click', zerarRelogio);
$('#reiniciar').addEventListener('click', () => abrir(indice));
$('#ajuda').addEventListener('click', abrirAjuda);
$('#anterior').addEventListener('click', () => abrirLicao(indice));
$('#seguinte').addEventListener('click', () => abrir(indice + 1));
$('#zerar').addEventListener('click', () => {
  if (confirm('Apagar o progresso da Oficina neste navegador?')) { feitas.clear(); lidas.clear(); localStorage.removeItem('fpgaedu-lidas'); salvar(); desenharLista(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && selecionado) { selecionado = null; aviso(''); desenhar(); } });

const hashLicao = FASES.findIndex(f => '#conceito-' + f.id === location.hash);
const inicial = FASES.findIndex(f => '#' + f.id === location.hash);
if (hashLicao >= 0) abrirLicao(hashLicao);
else abrir(inicial >= 0 ? inicial : Math.max(0, FASES.findIndex(f => !feitas.has(f.id))));
