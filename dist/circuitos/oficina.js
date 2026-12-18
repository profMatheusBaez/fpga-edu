// Interface da Oficina de circuitos (Módulo 0).
try { document.body.classList.toggle('light', !!JSON.parse(localStorage.getItem('fpgaedu-light'))); } catch {}
import { TIPOS, criarCircuito, ligar, desligar, removerPeca, simular, conferir, paraVerilog, peca, pulso, zerarMemorias, memorias, luzes } from './motor.js';
import { projetoGowin, motivoNaoExporta, zip } from './gowin.js';
import { pesos, somar, textoBinario, verilogBinario, dica } from './binario.js';
import { FIGURAS, led, tabelaBinaria } from './figuras.js';
import { FASES } from './fases.js';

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
const tamanho = tipo => ({ zero: [70, 70], um: [70, 70], chave: [90, 70], luz: [70, 70], ff: [130, 100] }[tipo] || [110, 80]);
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

function el(tag, attrs = {}, pai) {
  const e = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (pai) pai.appendChild(e);
  return e;
}

// Desenho de cada peça: formas próprias do FPGA EDU.
function desenharCorpo(g, p, valor) {
  const [w, h] = tamanho(p.tipo);
  const x = -w / 2, y = -h / 2;
  const portaCor = 'var(--porta)';
  switch (p.tipo) {
    case 'zero': case 'um': {
      el('rect', { x, y, width: w, height: h, rx: 12, class: 'bit bit' + (p.tipo === 'um' ? 1 : 0) }, g);
      const t = el('text', { x: 0, y: 14, 'text-anchor': 'middle', class: 'bittxt' }, g);
      t.textContent = p.tipo === 'um' ? '1' : '0';
      break;
    }
    case 'chave': {
      const lig = !!p.ligada;
      el('rect', { x, y, width: w, height: h, rx: 35, class: 'chave' + (lig ? ' on' : '') }, g);
      el('circle', { cx: lig ? w / 2 - 35 : -w / 2 + 35, cy: 0, r: 26, class: 'chavebola' }, g);
      const t = el('text', { x: 0, y: h / 2 + 24, 'text-anchor': 'middle', class: 'rotulo' }, g);
      t.textContent = (p.nome || p.id) + ' = ' + (lig ? 1 : 0);
      break;
    }
    case 'luz': {
      el('circle', { cx: 0, cy: 0, r: 34, class: 'luz' + (valor ? ' acesa' : '') }, g);
      el('circle', { cx: -10, cy: -12, r: 7, class: 'brilho' }, g);
      const t = el('text', { x: 0, y: 60, 'text-anchor': 'middle', class: 'rotulo' }, g);
      t.textContent = valor ? 'acesa' : 'apagada';
      break;
    }
    case 'ff': {
      el('rect', { x, y, width: w, height: h, rx: 14, class: 'mem' }, g);
      const t = el('text', { x: 0, y: -22, 'text-anchor': 'middle', class: 'memtit' }, g);
      t.textContent = 'MEMÓRIA';
      el('rect', { x: -22, y: -10, width: 44, height: 44, rx: 8, class: 'membit v' + (p.q ? 1 : 0) }, g);
      const v = el('text', { x: 0, y: 23, 'text-anchor': 'middle', class: 'membittxt' }, g);
      v.textContent = p.q ? '1' : '0';
      // triângulo do clock na borda de baixo
      el('path', { d: `M-12,${h / 2} L0,${h / 2 - 12} L12,${h / 2}`, class: 'memclk' }, g);
      break;
    }
    default: {
      // Corpo das portas: caixa arredondada com símbolo e nome, mais fácil de ler que o símbolo ANSI.
      el('rect', { x, y, width: w, height: h, rx: 16, class: 'porta', style: '--c:' + portaCor }, g);
      const t = el('text', { x: 0, y: 9, 'text-anchor': 'middle', class: 'portatxt' }, g);
      t.textContent = TIPOS[p.tipo].nome;
      const s = el('text', { x: 0, y: 30, 'text-anchor': 'middle', class: 'portasub' }, g);
      s.textContent = { not: 'inverte', and: 'os dois', or: 'basta um', xor: 'diferentes', nand: 'não-E', nor: 'não-OU' }[p.tipo];
    }
  }
}

function desenhar() {
  const svg = $('#tabuleiro');
  svg.innerHTML = '';
  let sim;
  try { sim = simular(circuito); } catch { sim = { valor: {}, soltas: [] }; }
  const camadaFios = el('g', {}, svg), camadaPecas = el('g', {}, svg);

  for (const f of circuito.fios) {
    const a = peca(circuito, f.de), b = peca(circuito, f.para);
    const [x1, y1] = terminais(a).sai, [x2, y2] = terminais(b).ent[f.entrada];
    const v = sim.valor[f.de];
    const mx = (x1 + x2) / 2;
    const d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
    const fio = el('path', { d, class: 'fio v' + v }, camadaFios);
    const toque = el('path', { d, class: 'fiotoque', tabindex: 0, role: 'button', 'aria-label': 'Fio com valor ' + v + '. Clique para remover.' }, camadaFios);
    const t = el('text', { x: mx, y: (y1 + y2) / 2 - 8, 'text-anchor': 'middle', class: 'fiotxt v' + v }, camadaFios);
    t.textContent = v;
    const remover = () => { desligar(circuito, f.para, f.entrada); limparResultado(); desenhar(); circuitoMudou(); };
    toque.addEventListener('click', remover);
    toque.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === 'Delete') remover(); });
    fio.dataset.v = v;
  }

  for (const p of circuito.pecas) {
    const [x, y] = centro(p);
    const g = el('g', { transform: `translate(${x},${y})`, class: 'peca', 'data-id': p.id }, camadaPecas);
    desenharCorpo(g, p, sim.valor[p.id]);
    g.addEventListener('pointerdown', e => iniciarArrasto(e, p));
    if (p.tipo === 'chave') {
      g.setAttribute('tabindex', 0); g.setAttribute('role', 'switch');
      g.setAttribute('aria-checked', p.ligada ? 'true' : 'false');
      g.setAttribute('aria-label', 'Chave ' + (p.nome || p.id));
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alternar(p); } });
    }
    if (p.extra) {
      const x0 = tamanho(p.tipo)[0] / 2;
      const lixo = el('text', { x: x0 - 4, y: -tamanho(p.tipo)[1] / 2 - 6, class: 'lixo', tabindex: 0, role: 'button', 'aria-label': 'Devolver peça para a gaveta' }, g);
      lixo.textContent = '✕';
      const devolver = e => { e.stopPropagation(); removerPeca(circuito, p.id); gaveta.push(p.tipo); limparResultado(); desenharGaveta(); desenhar(); };
      lixo.addEventListener('pointerdown', e => e.stopPropagation());
      lixo.addEventListener('click', devolver);
    }
    const tm = terminais(p);
    tm.ent.forEach(([tx, ty], i) => terminal(camadaPecas, tx, ty, x, y, p, 'ent', i, sim.soltas.some(s => s.id === p.id && s.entrada === i)));
    if (tm.sai) terminal(camadaPecas, tm.sai[0], tm.sai[1], x, y, p, 'sai', 0, false);
  }
}

function terminal(pai, tx, ty, cx, cy, p, lado, i, solto) {
  el('line', { x1: lado === 'ent' ? tx : cx + tamanho(p.tipo)[0] / 2, y1: ty, x2: lado === 'ent' ? cx - tamanho(p.tipo)[0] / 2 : tx, y2: ty, class: 'perna' }, pai);
  const sel = selecionado && selecionado.id === p.id && selecionado.lado === lado && selecionado.i === i;
  const c = el('circle', { cx: tx, cy: ty, r: 13, class: 'term' + (sel ? ' sel' : '') + (solto ? ' solto' : ''), tabindex: 0, role: 'button',
    'aria-label': (lado === 'ent' ? 'Entrada ' + (i + 1) : 'Saída') + ' de ' + (TIPOS[p.tipo].nome) }, pai);
  const clicar = e => { e.stopPropagation(); clicarTerminal(p.id, lado, i); };
  c.addEventListener('pointerdown', e => e.stopPropagation());
  c.addEventListener('click', clicar);
  c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clicar(e); } });
}

function clicarTerminal(id, lado, i) {
  if (!selecionado) { selecionado = { id, lado, i }; aviso('Agora clique no terminal onde o fio deve chegar.'); desenhar(); return; }
  const a = selecionado; selecionado = null;
  if (a.id === id && a.lado === lado && a.i === i) { aviso(''); desenhar(); return; }
  if (a.lado === lado) { aviso(lado === 'sai' ? 'Ligue uma saída numa entrada.' : 'Ligue uma entrada numa saída.', true); desenhar(); return; }
  const [de, para, ent] = a.lado === 'sai' ? [a.id, id, i] : [id, a.id, a.i];
  const r = ligar(circuito, de, para, ent);
  aviso(r.ok ? '' : r.motivo, !r.ok);
  limparResultado();
  desenhar(); if (r.ok) circuitoMudou();
}

function alternar(p) { p.ligada = !p.ligada; limparResultado(); desenhar(); }

// ----- clock -----
function registrarHistorico() {
  let sim; try { sim = simular(circuito); } catch { return; }
  historico.push(Object.fromEntries(luzes(circuito).map(l => [l.id, sim.valor[l.id]])));
  if (historico.length > 16) historico.shift();
}
function darPulso() {
  try { pulso(circuito); } catch (e) { aviso(e.message, true); return; }
  registrarHistorico(); limparResultado(); desenhar(); desenharOnda();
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

function iniciarArrasto(e, p) {
  const [mx, my] = pontoSvg(e);
  arrastando = { p, dx: p.x - mx, dy: p.y - my, moveu: false };
  e.currentTarget.setPointerCapture?.(e.pointerId);
}
document.addEventListener('pointermove', e => {
  if (!arrastando) return;
  const [mx, my] = pontoSvg(e);
  const nx = Math.min(92, Math.max(8, mx + arrastando.dx)), ny = Math.min(88, Math.max(10, my + arrastando.dy));
  if (Math.abs(nx - arrastando.p.x) + Math.abs(ny - arrastando.p.y) > 0.5) arrastando.moveu = true;
  arrastando.p.x = nx; arrastando.p.y = ny;
  desenhar();
});
document.addEventListener('pointerup', () => {
  if (arrastando && !arrastando.moveu && arrastando.p.tipo === 'chave') alternar(arrastando.p);
  arrastando = null;
});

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
    b.innerHTML = '<span>' + TIPOS[t].nome + '</span>' + (ilimitado ? '' : '<small>×' + resta + '</small>');
    b.setAttribute('aria-label', 'Colocar ' + TIPOS[t].nome + ' no tabuleiro');
    b.addEventListener('click', () => colocar(t));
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
  let x = 30, y = 20, achou = false;
  outer: for (y = 15; y <= 85; y += 7) for (x = 25; x <= 70; x += 5) if (!ocupado(x, y)) { achou = true; break outer; }
  if (!achou) { x = 50; y = 85; }
  circuito.pecas.push({ id: 'p' + (++contador), tipo, x, y, extra: true });
  limparResultado(); desenharGaveta(); desenhar();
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
    const i = +b.dataset.i; bin.bits[i] = 1 - bin.bits[i]; limparResultado(); desenharBinario();
    box.querySelector('.binlamp[data-i="' + i + '"]').focus();
  }));
}

function okBinario() {
  const alvo = bin.numeros[bin.k], d = dica(bin.bits, alvo), box = $('#resultado');
  box.hidden = false;
  if (d) {
    box.className = 'resultado ruim';
    box.innerHTML = '<h3>Ainda não</h3><p>' + esc(fase.soma ? d : (somar(bin.bits) < alvo ? 'A soma ficou menor que ' + alvo + '.' : 'A soma passou de ' + alvo + '.')) + '</p>';
    return;
  }
  const ultimo = bin.k === bin.numeros.length - 1;
  bin.acertos = bin.k + 1; desenharBinario();
  box.className = 'resultado bom';
  box.innerHTML = '<h3>Certo!</h3><p>' + alvo + ' em binário é <code>' + textoBinario(bin.bits) + '</code>. Em Verilog se escreve <code>' + verilogBinario(bin.bits) + '</code> (ou <code>' + fase.bits + "'d" + alvo + '</code> em decimal).</p>' +
    (ultimo ? (fase.depois ? '<p>' + fase.depois + '</p>' : '') + (indice < FASES.length - 1 ? '<button class="primario" id="proxima">Próxima fase →</button>' : '')
      : '<button class="primario" id="proxnum">Próximo número →</button>');
  if (ultimo) { feitas.add(fase.id); salvar(); desenharLista(); }
  $('#proxima')?.addEventListener('click', () => abrir(indice + 1));
  $('#proxnum')?.addEventListener('click', () => { bin.k++; bin.bits = Array(fase.bits).fill(0); limparResultado(); desenharBinario(); });
}

function ok() {
  if (fase.tipo === 'binario') return okBinario();
  selecionado = null;
  const r = conferir(circuito, fase.objetivo);
  const box = $('#resultado');
  box.hidden = false;
  if (r.ok) {
    feitas.add(fase.id); salvar(); desenharLista();
    box.className = 'resultado bom';
    box.innerHTML = '<h3>Muito bem!</h3>' + (fase.depois ? '<p>' + fase.depois + '</p>' : '') + tabelaHtml(r) + tempoHtml(r) +
      '<details open><summary>Seu circuito em Verilog</summary><pre><code>' + esc(paraVerilog(circuito)) + '</code></pre>' +
      '<p class="miudo">Essa é a mesma linguagem que a FPGA entende. Nas próximas missões você vai escrever código assim.</p></details>' + exportarHtml() +
      (indice < FASES.length - 1 ? '<button class="primario" id="proxima">Próxima fase →</button>' : '<p><b>Você terminou a Oficina!</b></p>');
    $('#proxima')?.addEventListener('click', () => abrir(indice + 1));
    $('#baixar')?.addEventListener('click', baixar);
  } else {
    box.className = 'resultado ruim';
    box.innerHTML = '<h3>Ainda não</h3><p>' + esc(r.motivo) + '</p>' + tabelaHtml(r) + tempoHtml(r) +
      (r.tabela.length ? '<p class="miudo">As linhas marcadas com ✗ mostram as posições das chaves em que a luz fez o contrário do pedido.</p>' : '');
  }
  desenhar();
}

function desenharLista() {
  const ul = $('#fases');
  ul.innerHTML = '';
  FASES.forEach((f, i) => {
    if (f.secao && f.secao !== FASES[i - 1]?.secao) {
      const h = document.createElement('li'); h.className = 'secao'; h.textContent = f.secao; ul.appendChild(h);
    }
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.textContent = (i + 1) + '. ' + f.titulo;
    b.className = (i === indice ? 'atual ' : '') + (feitas.has(f.id) ? 'feita' : '');
    if (feitas.has(f.id)) b.setAttribute('aria-label', f.titulo + ', concluída');
    b.addEventListener('click', () => abrir(i));
    li.appendChild(b); ul.appendChild(li);
  });
  $('#contagem').textContent = feitas.size + '/' + FASES.length;
}

// Telas de introdução e pergunta de previsão antes de mexer no tabuleiro.
function mostrarIntro() {
  const telas = [...fase.telas];
  let k = 0;
  const box = $('#intro'), txt = $('#introtxt'), nav = $('#intronav');
  box.hidden = false;
  const passo = () => {
    nav.innerHTML = '';
    if (k < telas.length) {
      const t = telas[k];
      txt.innerHTML = typeof t === 'string' ? '<p>' + t + '</p>' : '<p>' + t.texto + '</p>' + (FIGURAS[t.figura] ? '<div class="introfig">' + FIGURAS[t.figura]() + '</div>' : '');
      if (k > 0) botao(nav, 'Anterior', () => { k--; passo(); });
      botao(nav, k === telas.length - 1 && !fase.previsao ? 'Começar' : 'Próxima', () => { k++; passo(); }, true);
      botao(nav, 'Pular', fechar);
    } else if (fase.previsao) {
      const pv = fase.previsao;
      txt.innerHTML = '<p><span class="etiqueta">Antes de testar, faça sua previsão</span><br>' + pv.pergunta + '</p>';
      pv.opcoes.forEach((o, i) => botao(nav, o, () => {
        txt.innerHTML = '<p>' + (i === pv.certa ? '<b>Isso mesmo!</b> ' : '<b>Quase.</b> ') + 'A resposta é <b>' + pv.opcoes[pv.certa] + '</b>. Agora monte o circuito e confira.</p>';
        nav.innerHTML = ''; botao(nav, 'Começar', fechar, true);
      }));
    } else fechar();
  };
  const fechar = () => { box.hidden = true; $('#tabuleiro').focus?.(); };
  passo();
}
function botao(pai, txt, fn, primario) {
  const b = document.createElement('button'); b.textContent = txt; if (primario) b.className = 'primario';
  b.addEventListener('click', fn); pai.appendChild(b); if (primario) setTimeout(() => b.focus(), 0);
}

function abrir(i) {
  indice = Math.max(0, Math.min(FASES.length - 1, i));
  fase = FASES[indice];
  circuito = criarCircuito(fase.pecas, fase.fios);
  gaveta = fase.gaveta.filter(t => t !== 'zero' && t !== 'um');
  selecionado = null; historico = [];
  registrarHistorico();
  const ehBin = fase.tipo === 'binario';
  $('#tabuleiro').toggleAttribute('hidden', ehBin); $('#binario').hidden = !ehBin;
  if (ehBin) {
    const nums = [...fase.numeros];
    if (fase.embaralhar) for (let i = nums.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [nums[i], nums[j]] = [nums[j], nums[i]]; }
    bin = { bits: Array(fase.bits).fill(0), k: 0, numeros: nums, acertos: 0 }; desenharBinario();
  }
  $('#titulo').textContent = (indice + 1) + '. ' + fase.titulo;
  $('#objetivo').innerHTML = ehBin ? 'Objetivo: <b>acender as lâmpadas que somam o número pedido</b>' : fase.objetivo.texto ? 'Objetivo: <b>' + esc(fase.objetivo.texto) + '</b>' : (fase.objetivo.tipo === 'acender' ? 'Objetivo: <b>acender a luz</b>' : 'Objetivo: <b>apagar a luz</b>');
  aviso(''); limparResultado(); desenharGaveta(); desenharLista(); desenhar(); desenharOnda(); mostrarIntro();
  history.replaceState(null, '', '#' + fase.id);
}

$('#ok').addEventListener('click', ok);
$('#pulso').addEventListener('click', darPulso);
$('#zerarmem').addEventListener('click', zerarRelogio);
$('#reiniciar').addEventListener('click', () => abrir(indice));
$('#ajuda').addEventListener('click', mostrarIntro);
$('#anterior').addEventListener('click', () => abrir(indice - 1));
$('#seguinte').addEventListener('click', () => abrir(indice + 1));
$('#zerar').addEventListener('click', () => {
  if (confirm('Apagar o progresso da Oficina neste navegador?')) { feitas.clear(); salvar(); desenharLista(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && selecionado) { selecionado = null; aviso(''); desenhar(); } });

const inicial = FASES.findIndex(f => '#' + f.id === location.hash);
abrir(inicial >= 0 ? inicial : Math.max(0, FASES.findIndex(f => !feitas.has(f.id))));
