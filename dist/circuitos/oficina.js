// Interface da Oficina de circuitos (Módulo 0).
try { document.body.classList.toggle('light', !!JSON.parse(localStorage.getItem('fpgaedu-light'))); } catch {}
import { TIPOS, criarCircuito, ligar, desligar, removerPeca, simular, conferir, paraVerilog, peca } from './motor.js';
import { FASES } from './fases.js';

const SVGNS = 'http://www.w3.org/2000/svg';
const W = 1000, H = 600;
const CHAVE_PROGRESSO = 'fpgaedu-oficina';
const $ = sel => document.querySelector(sel);

const lerProgresso = () => { try { return new Set(JSON.parse(localStorage.getItem(CHAVE_PROGRESSO)) || []); } catch { return new Set(); } };
const feitas = lerProgresso();
const salvar = () => localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify([...feitas]));

let indice = 0, fase, circuito, selecionado = null, arrastando = null, contador = 0, gaveta = [];

// Tamanho e posição dos terminais de cada tipo de peça.
const tamanho = tipo => ({ zero: [70, 70], um: [70, 70], chave: [90, 70], luz: [70, 70] }[tipo] || [110, 80]);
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
    const remover = () => { desligar(circuito, f.para, f.entrada); limparResultado(); desenhar(); };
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
  desenhar();
}

function alternar(p) { p.ligada = !p.ligada; limparResultado(); desenhar(); }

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
  const ocupado = (x, y) => circuito.pecas.some(p => Math.abs(p.x - x) < 14 && Math.abs(p.y - y) < 18);
  let x = 30, y = 20;
  outer: for (y = 18; y <= 82; y += 16) for (x = 30; x <= 65; x += 12) if (!ocupado(x, y)) break outer;
  circuito.pecas.push({ id: 'p' + (++contador), tipo, x, y, extra: true });
  limparResultado(); desenharGaveta(); desenhar();
}

function aviso(txt, ruim) {
  const a = $('#aviso'); a.textContent = txt; a.className = 'aviso' + (ruim ? ' ruim' : '');
}

function limparResultado() { $('#resultado').hidden = true; }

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

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function ok() {
  selecionado = null;
  const r = conferir(circuito, fase.objetivo);
  const box = $('#resultado');
  box.hidden = false;
  if (r.ok) {
    feitas.add(fase.id); salvar(); desenharLista();
    box.className = 'resultado bom';
    box.innerHTML = '<h3>Muito bem!</h3>' + (fase.depois ? '<p>' + fase.depois + '</p>' : '') + tabelaHtml(r) +
      '<details open><summary>Seu circuito em Verilog</summary><pre><code>' + esc(paraVerilog(circuito)) + '</code></pre>' +
      '<p class="miudo">Essa é a mesma linguagem que a FPGA entende. Nas próximas missões você vai escrever código assim.</p></details>' +
      (indice < FASES.length - 1 ? '<button class="primario" id="proxima">Próxima fase →</button>' : '<p><b>Você terminou a Oficina!</b></p>');
    $('#proxima')?.addEventListener('click', () => abrir(indice + 1));
  } else {
    box.className = 'resultado ruim';
    box.innerHTML = '<h3>Ainda não</h3><p>' + esc(r.motivo) + '</p>' + tabelaHtml(r) +
      (r.tabela.length ? '<p class="miudo">As linhas marcadas com ✗ mostram as posições das chaves em que a luz fez o contrário do pedido.</p>' : '');
  }
  desenhar();
}

function desenharLista() {
  const ul = $('#fases');
  ul.innerHTML = '';
  FASES.forEach((f, i) => {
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
      txt.innerHTML = telas[k];
      if (k > 0) botao(nav, 'Anterior', () => { k--; passo(); });
      botao(nav, k === telas.length - 1 && !fase.previsao ? 'Começar' : 'Próxima', () => { k++; passo(); }, true);
      botao(nav, 'Pular', fechar);
    } else if (fase.previsao) {
      const pv = fase.previsao;
      txt.innerHTML = '<span class="etiqueta">Antes de testar, faça sua previsão</span><br>' + pv.pergunta;
      pv.opcoes.forEach((o, i) => botao(nav, o, () => {
        txt.innerHTML = (i === pv.certa ? '<b>Isso mesmo!</b> ' : '<b>Quase.</b> ') + 'A resposta é <b>' + pv.opcoes[pv.certa] + '</b>. Agora monte o circuito e confira.';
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
  selecionado = null;
  $('#titulo').textContent = (indice + 1) + '. ' + fase.titulo;
  $('#objetivo').innerHTML = fase.objetivo.texto ? 'Objetivo: <b>' + esc(fase.objetivo.texto) + '</b>' : (fase.objetivo.tipo === 'acender' ? 'Objetivo: <b>acender a luz</b>' : 'Objetivo: <b>apagar a luz</b>');
  aviso(''); limparResultado(); desenharGaveta(); desenharLista(); desenhar(); mostrarIntro();
  history.replaceState(null, '', '#' + fase.id);
}

$('#ok').addEventListener('click', ok);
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
