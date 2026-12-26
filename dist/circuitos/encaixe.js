// Encaixe: dá a cada tela de exercício o maior tamanho que cabe na janela.
// Cada pedaço da tela vira uma caixa (desenho, bloco, respostas ou texto). O encaixe testa os
// arranjos possíveis (lado a lado, um embaixo do outro, respostas em linha ou em coluna) e fica
// com o que deixa tudo maior. A parte de cima do arquivo é só conta e roda no Node (tests/encaixe.test.mjs).

const VAO = 34; // espaço entre as caixas, na medida de referência

// ---------- conta: tamanho de letra ----------
// par: { n: largura do texto numa linha, m: maior palavra, h: altura da linha }, tudo com letra 1px
export function linhasDoTexto(par, letra, larg) { return par.quebra === false ? 1 : Math.max(1, Math.ceil(par.n * letra / larg * (par.n * letra > larg ? 1.08 : 1) - 0.001)); }
export function letraQueCabe(pars, larg, alt, teto, extra = 0) {
  const cabe = f => pars.every(p => (p.quebra === false ? p.n : p.m) * f <= larg) && pars.reduce((t, p) => t + linhasDoTexto(p, f, larg) * p.h * f, extra * f) <= alt;
  let a = 0, b = teto; if (cabe(b)) return b;
  for (let k = 0; k < 12; k++) { const c = (a + b) / 2; if (cabe(c)) a = c; else b = c; }
  return a;
}

// ---------- conta: caixas ----------
// rígida: { tipo:'fixa', w, h, teto }   respostas: { tipo:'ops', itens:[{par, fig}], w, h, cols }   texto: { tipo:'texto', pars, extra }
const LETRA = 46;
export function celula(cx, cols) { // tamanho de referência das respostas em `cols` colunas
  const n = cx.itens.length, lin = Math.ceil(n / cols) + (cx.sobra || 0); let w = 0, h = 0;
  for (const { par, fig } of cx.itens) {
    const f = fig ? 34 : par.n < 2.2 ? 84 : par.n < 5 ? 62 : LETRA, larg = par.quebra === false ? par.n * f : Math.min(par.n * f, Math.max(par.m * f, 380)), alt = linhasDoTexto(par, f, larg + 1) * par.h * f;
    w = Math.max(w, larg + 70, fig ? fig.w + 50 : 0); h = Math.max(h, alt + 56 + (fig ? fig.h + 12 : 0));
  }
  w = Math.max(w, h * 1.1); return { w, h, tw: w * cols + (cols - 1) * 22, th: h * lin + (lin - 1) * 22, lin };
}
export function porOps(cx, cols, W, H, escala) { // reparte o retângulo entre as respostas
  const c = celula(cx, cols), vao = Math.max(10, 22 * Math.min(escala, 1.4)), comFig = cx.itens.some(i => i.fig);
  const cw = Math.min((W - (cols - 1) * vao) / cols, c.w * escala * 1.9), ch = Math.min((H - (c.lin - 1) * vao - 10) / c.lin, comFig ? Infinity : Math.max(cw * 0.62, c.h * escala), c.h * escala * 1.9);
  const pad = Math.max(8, Math.min(cw, ch) * 0.08), lw = (cw - 2 * pad - 6) * 0.95, lh = ch - 2 * pad - 6;
  let letra = Infinity, fig = 1;
  for (const i of cx.itens) letra = Math.min(letra, letraQueCabe([i.par], lw, comFig ? lh * 0.24 : lh, comFig ? 60 : cx.teto || 120));
  if (comFig) for (const i of cx.itens) if (i.fig) fig = Math.min(fig === 1 ? Infinity : fig, lw / i.fig.w, (lh - linhasDoTexto(i.par, letra, lw) * i.par.h * letra - 8) / i.fig.h);
  // o cartão não fica mais alto do que o conteúdo pede
  const alto = Math.max(...cx.itens.map(i => linhasDoTexto(i.par, letra, lw) * i.par.h * letra + (i.fig ? i.fig.h * fig + 8 : 0)));
  const justo = Math.min(ch, comFig ? alto * 1.18 + 2 * pad + 6 : alto * 1.9 + 2 * pad + 6);
  return { cols, cw, ch: justo, vao, pad, letra, fig, lin: c.lin, nota: comFig ? Math.min(fig, 1.6) : letra / LETRA };
}
const refDe = (cx, op) => {
  if (cx.tipo === 'fixa') return { w: cx.w * (cx.k || 1), h: cx.h * (cx.k || 1) };
  if (cx.tipo === 'ops') { const c = celula(cx, op); return { w: c.tw, h: c.th }; }
  const w = op; return { w, h: cx.pars.reduce((t, p) => t + linhasDoTexto(p, 46, w) * p.h * 46, (cx.extra || 0) * 46) };
};
const opcoesDe = cx => (cx.tipo === 'ops' ? { 1: [1], 2: [2, 1], 3: [3, 1], 4: [4, 2, 1] }[cx.itens.length] || [cx.itens.length, Math.ceil(cx.itens.length / 2), 2, 1] : cx.tipo === 'texto' ? [460, 660, 960] : [0]);

// arranjos: L = lado a lado, C = um embaixo do outro
export function arranjos(n) {
  const L = (...f) => ({ d: 'L', f }), C = (...f) => ({ d: 'C', f }), i = [...Array(n).keys()];
  if (n === 1) return [0];
  const r = [L(...i), C(...i)];
  if (n === 3) r.push(L(0, C(1, 2)), L(C(0, 1), 2), C(L(0, 1), 2), C(0, L(1, 2)));
  if (n === 4) r.push(L(C(0, 1), C(2, 3)), C(L(0, 1), L(2, 3)), L(0, C(1, 2, 3)), C(L(0, 1), 2, 3), L(C(0, 1, 2), 3), L(0, 1, C(2, 3)));
  return r;
}
const medir = (no, ref) => {
  if (typeof no === 'number') return ref[no];
  const m = no.f.map(x => medir(x, ref)), soma = k => m.reduce((t, x) => t + x[k], 0) + VAO * (m.length - 1), max = k => Math.max(...m.map(x => x[k]));
  return no.d === 'L' ? { w: soma('w'), h: max('h') } : { w: max('w'), h: soma('h') };
};
function colocar(no, x, y, w, h, s, cxs, ref, saida) {
  if (typeof no === 'number') { saida[no] = { x, y, w, h }; return; }
  const lado = no.d === 'L', eixo = lado ? w : h, m = no.f.map(f => medir(f, ref)), vao = VAO * Math.min(s, 1.3);
  const base = m.map(k => (lado ? k.w : k.h) * s);
  const teto = no.f.map((f, i) => { if (typeof f !== 'number') return base[i] * 1.8; const cx = cxs[f]; return cx.tipo === 'fixa' ? Math.max(base[i], lado ? h * cx.w / cx.h : w * cx.h / cx.w) : base[i] * 1.8; });
  let sobra = eixo - base.reduce((a, b) => a + b, 0) - vao * (base.length - 1);
  for (let k = 0; k < 4 && sobra > 1; k++) { // o espaço que sobra vai para quem ainda pode crescer
    const cresce = base.map((b, i) => teto[i] - b > 0.5), n = cresce.filter(Boolean).length; if (!n) break;
    const parte = sobra / n; base.forEach((b, i) => { if (cresce[i]) { const d = Math.min(parte, teto[i] - b); base[i] += d; sobra -= d; } });
  }
  let p = (lado ? x : y) + Math.max(0, sobra) / 2;
  no.f.forEach((f, i) => { lado ? colocar(f, p, y, base[i], h, s, cxs, ref, saida) : colocar(f, x, p, w, base[i], s, cxs, ref, saida); p += base[i] + vao; });
}
export function resolver(cxs, W, H, no, ops) {
  const ref = cxs.map((c, i) => refDe(c, ops[i])), t = medir(no, ref), s = Math.min(W / t.w, H / t.h), ret = [];
  colocar(no, 0, 0, W, H, s, cxs, ref, ret);
  let nota = 0, menor = Infinity;
  const caixas = cxs.map((cx, i) => {
    const r = ret[i]; let e, det = null;
    if (cx.tipo === 'fixa') { e = Math.min(r.w / cx.w, r.h / cx.h, cx.teto || 3); const e1 = e; e /= cx.k || 1; det = { x: r.x + (r.w - cx.w * e1) / 2, y: r.y + (r.h - cx.h * e1) / 2, w: cx.w * e1, h: cx.h * e1, e: e1 }; }
    else if (cx.tipo === 'ops') { const o = porOps(cx, ops[i], r.w, r.h, s), w = o.cw * o.cols + o.vao * (o.cols - 1), h = o.ch * o.lin + o.vao * (o.lin - 1); e = Math.min(o.nota, 2.2); det = { ...o, x: r.x + (r.w - w) / 2, y: r.y + (r.h - h) / 2, w, h }; }
    else { const letra = letraQueCabe(cx.pars, r.w, r.h, cx.teto || 60, cx.extra || 0); e = letra / 46; const h = cx.pars.reduce((a, p) => a + linhasDoTexto(p, letra, r.w) * p.h * letra, (cx.extra || 0) * letra); const y = r.y + Math.max(0, r.h - h) / 2; det = { x: r.x, y, y0: y, yr: r.y, hr: r.h, w: r.w, h: Math.min(h, r.h), letra }; }
    nota += (cx.peso || 1) * Math.log(Math.max(e, 0.01)); menor = Math.min(menor, e); return det;
  });
  return { caixas, nota: nota / cxs.length + 0.6 * Math.log(Math.max(menor, 0.01)), menor, no, ops };
}
// tipos em que a ordem da leitura manda: a conta (ou o circuito) de um lado; a regra (ou o código) e as respostas do outro
const LADO = [{ d: 'L', f: [0, { d: 'C', f: [1, 2] }] }, { d: 'C', f: [0, 1, 2] }];
export function arranjosDe(nomes) {
  if (nomes.length === 3 && nomes[1] === 'pcod' && nomes[2] === 'pcodnota') return [{ d: 'L', f: [{ d: 'C', f: [0, 2] }, 1] }, LADO[1]]; // o código usa a altura toda
  if (nomes.length === 3 && (nomes.includes('pcbalao') || nomes.includes('tdfrase') || nomes.includes('notanasce'))) return LADO;
  return arranjos(nomes.length);
}
export function melhor(cxs, W, H, arr = arranjosDe(cxs.map(c => c.nome))) {
  let m = null; const combina = i => (i === cxs.length ? [[]] : opcoesDe(cxs[i]).flatMap(o => combina(i + 1).map(r => [o, ...r])));
  const todas = combina(0);
  for (const no of arr) for (const ops of todas) { const r = resolver(cxs, W, H, no, ops); if (!m || r.nota > m.nota + 0.02) m = r; }
  return m;
}

// ---------- tela ----------
const BLOCOS = '.ptab,.vtab,.pqm,.pcbalao,.tdfrase,.pcod,.pcodsimb,.pcodfig', RESPOSTAS = '.pops,.pcpupal,.vops,.tdops,.fbts,.pcodops', TEXTOS = '.phist,.pcodnota';
const px = v => `${Math.round(v * 10) / 10}px`;
const poe = (el, r) => Object.assign(el.style, { position: 'absolute', left: px(r.x), top: px(r.y), margin: 0, minWidth: 0, minHeight: 0, maxWidth: 'none', maxHeight: 'none', flex: 'none' });
let memo = null, ultimo = null;
// quem merece mais espaço em cada tipo: o lugar onde o aluno age ganha, o que é só modelo ou apoio cede
const FOCO = [['.pcod.clicavel', 1.35], ['.m-lacuna .pcod', 1.1], ['.m-linha .mcodsim,.m-linha .cfig>svg', 0.72], ['.mseg', 1.3], ['.msegfig', 0.75], ['.ptab', 1.35], ['.tabela .fporta', 0.75], ['.comfig .pmini>.mcirc', 1.4]];
const focoDe = el => FOCO.reduce((k, [s, v]) => (el.matches(s) ? v : k), 1);

// tira a margem vazia em volta dos desenhos das respostas (todas com o mesmo recorte, para continuarem comparáveis)
function recortar(svgs) {
  const v0 = svgs[0].getAttribute('viewBox'); if (svgs.some(s => s.getAttribute('viewBox') !== v0)) return;
  const [x, y, w, h] = v0.split(/[ ,]+/).map(Number), b = svgs.map(s => s.getBBox());
  const x0 = Math.max(x, Math.min(...b.map(k => k.x)) - 10), y0 = Math.max(y, Math.min(...b.map(k => k.y)) - 10), x1 = Math.min(x + w, Math.max(...b.map(k => k.x + k.width)) + 10), y1 = Math.min(y + h, Math.max(...b.map(k => k.y + k.height)) + 10);
  if (x1 > x0 && y1 > y0) svgs.forEach(s => s.setAttribute('viewBox', `${x0} ${y0} ${x1 - x0} ${y1 - y0}`));
}
// "teste aqui: clique nos botões" entra no próprio desenho do circuito, para crescer com ele
function legendar(svg) {
  const leg = svg.matches('.mcodsim') && svg.parentElement.querySelector('.pcodleg'), v = svg.viewBox.baseVal; if (!leg || v.height > 340) return;
  svg.setAttribute('viewBox', '0 0 540 372'); svg.insertAdjacentHTML('beforeend', `<text x="270" y="360" text-anchor="middle" style="font:800 22px var(--ui);fill:#52749b">${leg.textContent}</text>`);
}
function caixaDe(el) {
  if (el.tagName === 'svg') { if (el.matches('.fporta')) recortar([el]); legendar(el); const v = el.viewBox.baseVal, k = Math.min(2.4, Math.max(0.72, 540 / Math.sqrt(v.width * v.height))) * focoDe(el); return { el, nome: 'svg.' + el.getAttribute('class')?.split(' ')[0] + (el.closest('.pcena,.pmini,.pseg')?.className || ''), tipo: 'fixa', w: v.width * k, h: v.height * k }; }
  if (el.matches(RESPOSTAS)) {
    el.style.setProperty('--f', '100px'); el.classList.add('medindo');
    const figs = [...el.querySelectorAll('.popfig svg')]; if (figs.length) recortar(figs);
    const itens = [...el.children].filter(b => !b.matches('.limpa')).map(b => {
      const svg = b.querySelector('.popfig svg'), alvo = b.querySelector(':scope>b') && !b.querySelector('.bmini') ? b.querySelector(':scope>b') : null, r = document.createRange(); r.selectNodeContents(alvo || b);
      const m = r.getBoundingClientRect(), n = m.width / 100, h = Math.max(1.2, m.height / 100); let maior = n;
      if (alvo) { alvo.classList.add('estreito'); maior = alvo.getBoundingClientRect().width / 100; alvo.classList.remove('estreito'); }
      const v = svg?.viewBox.baseVal, k = v ? 300 / Math.sqrt(v.width * v.height) : 0;
      return { par: { n: n + 0.08, m: Math.min(n, maior) + 0.08, h, quebra: !!alvo }, fig: v ? { w: v.width * k, h: v.height * k } : null };
    });
    el.classList.remove('medindo');
    return { el, nome: el.className.split(' ')[0], tipo: 'ops', itens, sobra: el.querySelector('.limpa') ? 0.6 : 0, peso: 1.15, teto: Math.max(56, Math.min(120, innerWidth * (el.matches('.pops:not(.pcol)') ? 0.066 : 0.045))) };
  }
  if (el.matches(TEXTOS) || el.classList.contains('ptexto')) {
    el.style.fontSize = '100px'; el.classList.add('medindo');
    const ps = el.matches('.pcodnota') ? [el] : [...el.querySelectorAll(':scope>p,:scope>b')];
    const pars = ps.map(p => { const e = parseFloat(getComputedStyle(p).fontSize) / 100, r = document.createRange(); r.selectNodeContents(p); const n = r.getBoundingClientRect().width / 100; p.classList.add('estreito'); const m = p.getBoundingClientRect().width / 100; p.classList.remove('estreito'); return { n: n + 0.05, m: Math.min(n, m) + 0.05, h: 1.27 * e }; });
    if (el.matches('.pcodcol .pcodnota')) pars[0].n = Math.max(pars[0].n, 13); // o lugar da explicação já fica reservado
    el.classList.remove('medindo');
    return { el, nome: el.closest('.m-nasce') ? 'notanasce' : el.className.split(' ')[0], tipo: 'texto', peso: 1.2, pars, extra: el.classList.contains('ptexto') ? 1.25 : el.matches('.pcodnota') ? 0.8 : 0.2, teto: el.matches('.pcodnota') ? 40 : 66 };
  }
  el.style.width = 'max-content'; el.style.position = 'absolute';
  const aba = el.matches('.pcbalao') ? 18 : 0; // a etiqueta "REGRA da coluna" fica para fora do balão
  return { el, nome: el.className.split(' ')[0], tipo: 'fixa', w: el.offsetWidth + 2, h: el.offsetHeight + 2 + aba, aba, bloco: true, teto: 2.4, k: focoDe(el) };
}
// as caixas da tela, na ordem em que aparecem
function acharCaixas(raiz) {
  const r = []; const anda = el => { for (const f of el.children) { if (f.tagName === 'svg' || f.matches(BLOCOS + ',' + RESPOSTAS + ',' + TEXTOS) || f.classList.contains('ptexto')) r.push(f); else anda(f); } };
  anda(raiz); return r;
}
function aplicar(cx, d) {
  const { el } = cx; poe(el, d);
  if (cx.tipo === 'fixa' && !cx.bloco) { el.style.width = px(d.w); el.style.height = px(d.h); }
  else if (cx.bloco) { el.style.width = px(cx.w - 2 + 0.5); el.style.top = px(d.y + cx.aba * d.e); el.style.transformOrigin = '0 0'; el.style.transform = `scale(${d.e.toFixed(4)})`; }
  else if (cx.tipo === 'ops') {
    Object.assign(el.style, { display: 'grid', gridTemplateColumns: `repeat(${d.cols},${px(d.cw)})`, gridAutoRows: px(d.ch), gap: px(d.vao), alignContent: 'start', width: px(d.w), height: px(d.h), justifyContent: 'center' });
    el.style.setProperty('--f', px(d.letra)); el.style.setProperty('--p', px(d.pad));
    [...el.children].forEach((b, i) => { b.style.minWidth = b.style.minHeight = 0; const s = b.querySelector('.popfig svg'), f = cx.itens[i]?.fig; if (s && f) { Object.assign(s.style, { width: px(f.w * d.fig), height: px(f.h * d.fig), maxWidth: 'none', maxHeight: 'none' }); } });
    if (cx.itens.some(i => i.fig)) return;
    for (let f = d.letra, k = 0; k < 10 && [...el.children].some(b => b.scrollHeight > b.clientHeight + 1 || b.scrollWidth > b.clientWidth + 1); k++) el.style.setProperty('--f', px(f *= 0.95));
  } else {
    let f = d.letra; el.style.width = px(d.w); el.style.fontSize = px(f);
    for (let k = 0; k < 14 && (el.offsetHeight > d.hr + 1 || el.scrollWidth > el.clientWidth + 1); k++) el.style.fontSize = px(f *= 0.95);
    if (el.matches('.pcodnota')) el.style.minHeight = px(Math.min(d.hr, d.h));
    el.style.top = px(d.yr + d.y - d.y0 + Math.max(0, d.hr - el.offsetHeight) / 2);
  }
}
function titulo(app, cel) {
  const t = app.querySelector('.pinstr'); if (!t) return;
  const base = cel ? 31 : Math.max(26, Math.min(innerWidth * 0.036, innerHeight * 0.07, 66)), linhas = f => { t.style.fontSize = px(f); const cs = getComputedStyle(t); return Math.round((t.clientHeight - parseFloat(cs.paddingTop)) / (f * 1.2)); };
  if (linhas(base) < 2) return;
  if (!cel) for (let f = base; f >= base * 0.72; f -= 1) if (linhas(f) < 2) return; // melhor uma linha só, se a letra não encolher muito
  for (let f = cel ? base : base * 0.86; f > 20; f -= 1) if (linhas(f) <= 2) return;
}
function rodape(app) { // a mensagem de acerto ou erro cabe no rodapé, que não muda de altura
  const m = app.querySelector('.pmsg'), p = app.querySelector('.prod'); if (!m || !p) return;
  for (let f = 1; f > 0.55; f -= 0.05) { m.style.setProperty('--m', f.toFixed(2)); if (m.offsetHeight <= p.clientHeight - 12 && m.scrollWidth <= m.clientWidth + 1) return; }
}
function trabalhar(cxs, W, H, chave) { // guarda o arranjo da tela: responder não pode trocar as coisas de lugar
  // respostas curtinhas sozinhas na tela ("0" ou "1"): a letra pode ser bem maior
  if (cxs.length === 1 && cxs[0].tipo === 'ops' && cxs[0].itens.every(i => !i.fig && i.par.n < 3.4)) cxs[0].teto = Math.min(220, H * 0.36, W * 0.3);
  const nomes = cxs.map((c, i) => c.nome + cxs.slice(0, i).filter(x => x.nome === c.nome).length);
  if (!memo || memo.chave !== chave || memo.W !== W || nomes.some(n => !memo.nomes.includes(n))) { memo = { chave, W, nomes, H: memo && memo.chave === chave ? memo.H : 0, cxs: cxs.map(c => ({ ...c })), r: null }; }
  memo.nomes.forEach((n, k) => { const i = nomes.indexOf(n); if (i < 0) return; const v = memo.cxs[k], a = cxs[i]; memo.cxs[k] = a.bloco ? { ...a, w: Math.max(a.w, v.w), h: Math.max(a.h, v.h), real: a } : a; });
  memo.r = memo.r ? resolver(memo.cxs, W, H, memo.r.no, memo.r.ops.map((o, k) => (opcoesDe(memo.cxs[k]).includes(o) ? o : opcoesDe(memo.cxs[k])[0]))) : melhor(memo.cxs, W, H);
  return { r: memo.r, det: nomes.map(n => memo.r.caixas[memo.nomes.indexOf(n)]) };
}
export function encaixar(app, chave) {
  const jogo = app.querySelector('.pjogo'), palco = app.querySelector('.ppalco'); if (!jogo || !palco) return;
  ultimo = { app, chave }; jogo.classList.add('encaixa');
  const cel = innerWidth <= 760; palco.style.minHeight = ''; titulo(app, cel); rodape(app);
  const cs = getComputedStyle(palco), mx = parseFloat(cs.paddingLeft), my = parseFloat(cs.paddingTop), W = palco.clientWidth - 2 * mx; let H = palco.clientHeight - 2 * my;
  const c3 = palco.querySelector('.c3d');
  if (c3) { const leg = c3.querySelector('.c3leg'), R = cel ? 1 / 1.08 : 900 / 400; c3.style.width = px(Math.min(W, Math.max(280, (H - leg.offsetHeight - 14) * R))); return; }
  const cartao = palco.querySelector('.pcartao'); let dx = mx, dy = my, w = W, pad = 0;
  if (cartao) { cartao.querySelector('.petq')?.parentElement.classList.add('ptexto'); pad = cel ? 16 : Math.min(48, H * 0.06); w = W - 2 * pad - 6; H -= 2 * pad + 16; }
  palco.classList.toggle('tabela', !!palco.querySelector('.ptab')); palco.classList.toggle('comfig', !!palco.querySelector('.popfig'));
  const els = acharCaixas(cartao || palco); if (!els.length) return;
  const cxs = els.map(caixaDe);
  if (cel && memo && memo.chave === chave && memo.H) H = Math.max(H, memo.H * 0.78); // a mensagem de resposta ocupa mais espaço no celular, mas não espreme a tela
  let { r, det } = trabalhar(cxs, w, H, chave);
  if (cel && innerHeight < 700 && !cxs.some(c => c.tipo === 'ops' || c.nome === 'pqm')) for (let k = 0; k < 2 && r.menor < 0.5; k++) { // no celular a tela pode rolar um pouco para crescer, menos quando há respostas: elas ficam sempre à vista
    const antes = r.menor, m0 = memo; memo = null; const n = trabalhar(cxs, w, H * 1.08, chave); if (n.r.menor < antes * 1.02) { memo = m0; break; }
    H *= 1.08; ({ r, det } = n);
  }
  if (cel) memo.H = Math.max(memo.H || 0, H);
  if (cel) palco.style.minHeight = px(H + 2 * my + (cartao ? 2 * pad + 16 : 0));
  if (cartao) { // o cartão abraça o desenho e o texto
    const x0 = Math.min(...det.map(d => d.x)), x1 = Math.max(...det.map(d => d.x + d.w)), y0 = Math.min(...det.map(d => d.y)), y1 = Math.max(...det.map(d => d.y + d.h));
    poe(cartao, { x: mx + (W - (x1 - x0) - 2 * pad - 6) / 2, y: my + Math.max(0, (H - (y1 - y0)) / 2) }); Object.assign(cartao.style, { width: px(x1 - x0 + 2 * pad + 6), height: px(y1 - y0 + 2 * pad + 6), padding: 0, boxSizing: 'border-box' });
    dx = pad - x0; dy = pad - y0;
  }
  cxs.forEach((c, i) => { const d = det[i]; if (d) { if (c.bloco) { const m = memo.cxs.find(k => k.el === c.el); if (m) { d.x += (m.w - c.w) * d.e / 2; d.y += (m.h - c.h) * d.e / 2; } } aplicar(c, { ...d, x: d.x + dx, y: d.y + dy }); } });
}
if (typeof addEventListener === 'function') {
  let espera; const de_novo = () => { cancelAnimationFrame(espera); espera = requestAnimationFrame(() => { if (ultimo && ultimo.app.querySelector('.encaixa')) { memo = null; ultimo.refaz?.(); } }); };
  addEventListener('resize', de_novo); document.fonts?.ready.then(de_novo);
}
export const aoMudarJanela = f => { if (ultimo) ultimo.refaz = f; };
