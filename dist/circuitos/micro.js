// Motor das microlições (estilo Duolingo) + home dos módulos + caminho das fases.
import { COR, icone, chaveArte, simbolo, ledArte, fioArte, faixaZona, ZONA } from './arte.js';
import { CAPAS, capaBreve } from './capas.js';
import { MODULO_SOMA, MODULO_HEX } from './licoes-numeros.js';
import { MODULO_NAND } from './licoes-nand.js';
import { MODULO_CONV, MODULO_SUB, MODULO_HEXBYTE, MODULO_OCTAL, MODULO_HEXDEC } from './licoes-numeros2.js';
import { MODULO_NANDTUDO, MODULO_NORTUDO, MODULO_XNOR } from './licoes-nand2.js';
import { MODULO_TAB3, MODULO_EXPR, MODULO_C2E, MODULO_E2C } from './licoes-tabela.js';
import { MODULO_MEIO, MODULO_COMPLETO, MODULO_SOMA4, MODULO_ULA } from './licoes-somador.js';
import { MODULO_FFD, MODULO_REG4, MODULO_DESLOCA, MODULO_CARGA } from './licoes-registro.js';
import { MAQ } from './maquinas.js';
import { desenharPlaca, desenharPinos } from './cenas-placa.js';
import { CPUFIG, MODULO_PECAS, MODULO_INSTR, MODULO_CICLO, MODULO_PROGR } from './licoes-cpu.js';
import { COD, MODULO_VMOD, MODULO_VASSIGN, MODULO_VALWAYS, MODULO_VPISCA } from './licoes-verilog.js';
import { MODULO_PARTES, MODULO_PINOS, MODULO_GRAVAR, MODULO_SEGURA } from './licoes-placa.js';
import { MODULO_ESTADO, MODULO_SETAS, MODULO_SINAL, MODULO_SENHA } from './licoes-estados.js';
import { MODULO_CONT, MODULO_DIVIDE, MODULO_MILHOES, MODULO_DECADA } from './licoes-contador.js';
import { MODULO_FREQ, MODULO_SR, MODULO_ENRST } from './licoes-tempo2.js';
import { MODULO_MUX, MODULO_DEC, MODULO_SEG7, MODULO_CODCOMP } from './licoes-mux.js';
import { MODULO_GEMEOS, MODULO_REGRAS, MODULO_DEMORGAN, MODULO_KARNAUGH } from './licoes-simplificar.js';
import { novaViva, mexerViva, venceuViva, responderViva, avancarViva, dicaViva, desenharViva, tabelaViva, figViva, cenaCinema, soCena, desenhaCena, barraHtml, barraSvg } from './viva.js';
import { cenaCasa } from './cenas.js';
import { cenaCarro, cenaCarroCel, ligarCarro, moldura3D, CAMPAINHA, iconePorta, iconeLuz } from './cena-carro.js';
import { novaTroca, certaTroca, responderTroca, chegou } from './troca.js';
import { MODULO_NOT } from './licoes-not.js';
import { MODULO_BIT } from './licoes-bit.js';
import { MODULO_AND, MODULO_OR, MODULO_XOR } from './licoes-portas.js';
import { MODULO_BIN, MODULO_MEM } from './licoes-tempo.js';
const UNIDADES = [MODULO_BIT, MODULO_NOT, MODULO_AND, MODULO_OR, MODULO_XOR];
const TODAS = [...UNIDADES, MODULO_BIN, MODULO_SOMA, MODULO_CONV, MODULO_SUB, MODULO_HEX, MODULO_HEXBYTE, MODULO_OCTAL, MODULO_HEXDEC, MODULO_NAND, MODULO_NANDTUDO, MODULO_NORTUDO, MODULO_XNOR, MODULO_TAB3, MODULO_EXPR, MODULO_C2E, MODULO_E2C, MODULO_GEMEOS, MODULO_REGRAS, MODULO_DEMORGAN, MODULO_KARNAUGH, MODULO_MEIO, MODULO_COMPLETO, MODULO_SOMA4, MODULO_ULA, MODULO_MUX, MODULO_DEC, MODULO_SEG7, MODULO_CODCOMP, MODULO_MEM, MODULO_FREQ, MODULO_SR, MODULO_ENRST, MODULO_FFD, MODULO_REG4, MODULO_DESLOCA, MODULO_CARGA, MODULO_CONT, MODULO_DIVIDE, MODULO_MILHOES, MODULO_DECADA, MODULO_ESTADO, MODULO_SETAS, MODULO_SINAL, MODULO_SENHA, MODULO_PARTES, MODULO_PINOS, MODULO_GRAVAR, MODULO_SEGURA, MODULO_VMOD, MODULO_VASSIGN, MODULO_VALWAYS, MODULO_VPISCA, MODULO_PECAS, MODULO_INSTR, MODULO_CICLO, MODULO_PROGR];
import { tocar, sons, alternarMudo } from './sons.js';

const $ = s => document.querySelector(s);
const app = $('#app');
const em = (x, y, s, c) => `<g transform="translate(${x},${y}) scale(${s})">${c}</g>`;
const toqueTela = matchMedia('(pointer:coarse)').matches;
const RP = toqueTela ? 18 : 14; // no celular, um toque perto do pino também vale (ímã em clicarPerto)
const kbd = s => `<kbd class="k">${s}</kbd>`;

// ---------- progresso ----------
const CHAVE = 'fpgaedu-micro';
const prog = (() => { try { return JSON.parse(localStorage.getItem(CHAVE)) || { fases: {}, xp: 0 }; } catch { return { fases: {}, xp: 0 }; } })();
const salvar = () => localStorage.setItem(CHAVE, JSON.stringify(prog));

// ---------- módulos da home ----------
const ic = (c) => `<g transform="translate(150,92)">${c}</g>`;
const BREVE = {
  chip: ['o chip da calculadora', '#0097a7', '#e0f6f8', ic(`<g stroke="#c99a2e" stroke-width="8">${[0, 1, 2, 3, 4].map(k => `<path d="M${-56 + k * 28},-58 V58"/>`).join('')}</g><rect x="-78" y="-40" width="156" height="80" rx="8" fill="#2b2f4a"/><rect x="-44" y="-24" width="88" height="48" rx="4" fill="#0097a7"/><text y="9" text-anchor="middle" style="font:900 24px var(--ui);fill:#fff">5 + 3</text>`)],
  tabela: ['A · B = ?', '#2f80ed', '#e8f1ff', ic(`<rect x="-90" y="-58" width="180" height="116" rx="12" fill="#fff" stroke="#2f80ed" stroke-width="4"/>${[0, 1, 2, 3].map(r => `<path d="M-90,${-29 + r * 29} H90" stroke="#c9d6e3" stroke-width="2"/>`).join('')}<path d="M-30,-58 V58 M30,-58 V58" stroke="#c9d6e3" stroke-width="2"/>`)],
  simplificar: ['menos portas', '#1fa463', '#e1f9e9', ic(`${[-70, -25].map(y => `<rect x="-110" y="${y}" width="40" height="30" rx="6" fill="#bfe8cc"/>`).join('')}<path d="M-60,-10 H-20" stroke="#1fa463" stroke-width="6"/><path d="M-30,-22 l14,12 l-14,12" fill="none" stroke="#1fa463" stroke-width="6"/><rect x="0" y="-40" width="56" height="44" rx="8" fill="#1fa463"/>`)],
  somador: ['1 + 1 = 10', '#d97a00', '#fff1dd', ic(`<rect x="-70" y="-60" width="140" height="110" rx="16" fill="#3c4a59"/><rect x="-56" y="-46" width="112" height="34" rx="6" fill="#cfe6ff"/><text x="44" y="-21" text-anchor="end" style="font:900 22px var(--ui);fill:#103765">10</text>${[0, 1, 2].map(k => `<rect x="${-56 + k * 40}" y="2" width="32" height="34" rx="6" fill="${k === 1 ? COR.um : '#8a96a3'}"/>`).join('')}`)],
  mux: ['display de 7 segmentos', '#e2467f', '#ffe3ee', ic(`<g fill="#e2467f"><rect x="-30" y="-66" width="60" height="12" rx="6"/><rect x="-42" y="-58" width="12" height="54" rx="6"/><rect x="30" y="-58" width="12" height="54" rx="6"/><rect x="-30" y="-6" width="60" height="12" rx="6"/><rect x="30" y="4" width="12" height="54" rx="6"/><rect x="-30" y="54" width="60" height="12" rx="6"/></g><rect x="-42" y="4" width="12" height="54" rx="6" fill="#f6c3d6"/>`)],
  flipflop: ['guardar vários bits', '#263445', '#e8eef6', ic([0, 1, 2, 3].map(k => `<rect x="${-100 + k * 52}" y="-40" width="44" height="70" rx="10" fill="#263445"/><text x="${-78 + k * 52}" y="4" text-anchor="middle" style="font:900 26px var(--ui);fill:${[1, 0, 1, 1][k] ? COR.um : '#7fa4ff'}">${[1, 0, 1, 1][k]}</text>`).join(''))],
  contador: ['27 MHz → 1 piscada', '#0097a7', '#e0f6f8', ic(`<path d="M-110,10 h12 v-30 h12 v30 h12 v-30 h12 v30 h12 v-30 h12 v30" fill="none" stroke="#0097a7" stroke-width="4"/><path d="M10,0 H40" stroke="#0097a7" stroke-width="5"/><path d="M34,-8 l10,8 l-10,8" fill="none" stroke="#0097a7" stroke-width="5"/>`) + em(240, 84, 0.7, ledArte(true))],
  estados: ['o semáforo', '#148a32', '#e1f9e9', ic(`<rect x="-30" y="-72" width="60" height="140" rx="14" fill="#263445"/><circle cy="-40" r="16" fill="#ff5b5b"/><circle cy="0" r="16" fill="#5d6b79"/><circle cy="40" r="16" fill="#5d6b79"/>`)],
  placa: ['Tang Primer 20K', '#d97a00', '#fff1dd', ic(`<rect x="-100" y="-60" width="200" height="120" rx="10" fill="#1f6b3a"/><rect x="-36" y="-34" width="72" height="68" rx="6" fill="#263445"/><text y="6" text-anchor="middle" style="font:900 14px var(--ui);fill:#cfe2f3">FPGA</text>${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="${-84 + k * 10}" cy="48" r="3" fill="#ffd83d"/>`).join('')}<circle cx="80" cy="-44" r="7" fill="${COR.um}"/>`)],
  verilog: ['circuito vira código', '#8b4fd8', '#f1ecfb', ic(`<rect x="-110" y="-60" width="220" height="120" rx="12" fill="#263445"/><text x="-94" y="-24" style="font:700 17px monospace;fill:#7fdbff">assign</text><text x="-94" y="6" style="font:700 17px monospace;fill:#fff">led = a &amp; b;</text><text x="-94" y="36" style="font:700 17px monospace;fill:#ffcc13">// AND</text>`)],
};
const MODULOS = [
  { id: 'portas', cor: '#2f80ed', fundo: '#e8f1ff', titulo: 'Bits e portas lógicas', txt: 'O bit é energia no fio. As portas decidem o que acende.', unidades: UNIDADES },
  { id: 'binario', cor: '#d97a00', fundo: '#fff1dd', titulo: 'Números binários', txt: 'Conte e some com luzes: cada lâmpada vale 8, 4, 2 ou 1.', unidades: [MODULO_BIN, MODULO_SOMA, MODULO_CONV, MODULO_SUB] },
  { id: 'hexa', cor: '#8b4fd8', fundo: '#f1ecfb', titulo: 'Octal e hexadecimal', txt: 'Apelidos curtos para os bits: 1010 0101 vira A5.', unidades: [MODULO_HEX, MODULO_HEXBYTE, MODULO_OCTAL, MODULO_HEXDEC] },
  { id: 'nandnor', cor: '#d9822b', fundo: '#fff1e4', titulo: 'NAND e NOR', txt: 'As portas do contrário. E a porta que faz todas.', unidades: [MODULO_NAND, MODULO_NANDTUDO, MODULO_NORTUDO, MODULO_XNOR] },
  { id: 'tabela', titulo: 'Tabela verdade e expressões', txt: 'Escrever um circuito como uma conta: A · B, A + B.', unidades: [MODULO_TAB3, MODULO_EXPR, MODULO_C2E, MODULO_E2C] },
  { id: 'simplificar', titulo: 'Simplificar circuitos', txt: 'O mesmo resultado com menos portas.', unidades: [MODULO_GEMEOS, MODULO_REGRAS, MODULO_DEMORGAN, MODULO_KARNAUGH] },
  { id: 'somador', titulo: 'O somador', txt: 'Portas que fazem conta: uma calculadora de 4 bits.', unidades: [MODULO_MEIO, MODULO_COMPLETO, MODULO_SOMA4, MODULO_ULA] },
  { id: 'mux', titulo: 'Escolher e decodificar', txt: 'Multiplexador, decodificador e o display de 7 segmentos.', unidades: [MODULO_MUX, MODULO_DEC, MODULO_SEG7, MODULO_CODCOMP] },
  { id: 'tempo', cor: '#148a32', fundo: '#e1f9e9', titulo: 'Tempo e memória', txt: 'O clock bate, a memória guarda, o LED pisca.', unidades: [MODULO_MEM, MODULO_FREQ, MODULO_SR, MODULO_ENRST] },
  { id: 'flipflop', titulo: 'Flip-flops e registradores', txt: 'Guardar vários bits de uma vez.', unidades: [MODULO_FFD, MODULO_REG4, MODULO_DESLOCA, MODULO_CARGA] },
  { id: 'contador', titulo: 'Contadores e divisor de clock', txt: 'Como 27 milhões de pulsos viram uma piscada por segundo.', unidades: [MODULO_CONT, MODULO_DIVIDE, MODULO_MILHOES, MODULO_DECADA] },
  { id: 'estados', titulo: 'Máquina de estados', txt: 'O semáforo: um passo depois do outro.', unidades: [MODULO_ESTADO, MODULO_SETAS, MODULO_SINAL, MODULO_SENHA] },
  { id: 'placa', titulo: 'Conhecendo a Tang Primer 20K', txt: 'A placa, os pinos e a diferença entre SRAM e Flash.', unidades: [MODULO_PARTES, MODULO_PINOS, MODULO_GRAVAR, MODULO_SEGURA] },
  { id: 'verilog', titulo: 'Do circuito ao código', txt: 'Ler o Verilog: o circuito escrito com palavras.', unidades: [MODULO_VMOD, MODULO_VASSIGN, MODULO_VALWAYS, MODULO_VPISCA] },
  { id: 'cpu', titulo: 'Projeto final: a CPU', txt: 'Juntar tudo e ver um processador funcionando.', unidades: [MODULO_PECAS, MODULO_INSTR, MODULO_CICLO, MODULO_PROGR] },
  { id: 'chip', cor: '#0097a7', fundo: '#e0f6f8', titulo: 'Um chip por dentro', txt: 'Comande o chip de uma calculadora antiga fazendo 5 + 3.', link: 'chip/', licoes: 8 }, // página própria em dist/chip
].map((m, i) => ({ cor: BREVE[m.id] ? BREVE[m.id][1] : '#8b4fd8', fundo: BREVE[m.id] ? BREVE[m.id][2] : '#f1ecfb', ...m, tag: `MÓDULO ${i + 1}` }));
const capaDe = m => CAPAS[m.id] ? CAPAS[m.id]() : capaBreve(...BREVE[m.id]);
const modDe = u => (MODULOS.find(m => m.unidades && m.unidades.includes(u)) || MODULOS[0]).id;
const feitasDe = u => u.fases.filter((_, i) => prog.fases[u.id + '/' + i]).length;

function topoApp(voltar) {
  return `<header class="mtopo">${voltar ? `<a class="mvoltar" href="${voltar}">${icone('esq')} Voltar</a>` : ''}<a class="mmarca" href="#"><span class="mlogo">${icone('chip')}</span><b>FPGA <em>EDU</em></b></a>
    <div class="mplacar"><span>${icone('estrela')} <b>${prog.xp}</b> XP</span><button class="msom" aria-label="Som ligado ou desligado">${icone(sons.mudo ? 'pausa' : 'play')} Som ${sons.mudo ? 'desligado' : 'ligado'}</button></div></header>`;
}
function ligarSom() { const b = $('.msom'); if (b) b.addEventListener('click', () => { alternarMudo(); b.innerHTML = `${icone(sons.mudo ? 'pausa' : 'play')} Som ${sons.mudo ? 'desligado' : 'ligado'}`; tocar('clique'); }); }

const licoesDoChip = () => { try { return JSON.parse(localStorage.getItem('retromcu-licoes') || '[]').length; } catch { return 0; } };
function home() {
  app.innerHTML = topoApp() + `<section class="mhero"><small>OFICINA DE CIRCUITOS</small><h1>Do bit ao processador</h1><p>Escolha um módulo. Um passo de cada vez.</p></section>
  <section class="mmods">${MODULOS.map((m, i) => {
    const total = m.unidades ? m.unidades.reduce((t, u) => t + u.fases.length, 0) : m.licoes || 0, feitas = m.unidades ? m.unidades.reduce((t, u) => t + feitasDe(u), 0) : m.licoes ? licoesDoChip() : 0;
    const bt = m.breve ? 'Em breve' : feitas ? 'Continuar' : 'Explorar';
    return `<a class="mmod${i === 0 ? ' atual' : ''}${m.breve ? ' trava' : ''}" ${m.breve ? 'aria-disabled="true"' : `href="${m.link ? m.link : m.oficina ? 'oficina.html#' + m.oficina : '#m/' + m.id}"`}>
      <span class="mtag" style="background:${m.fundo};color:${m.cor}">${m.tag}</span>${capaDe(m)}<h2>${m.titulo}</h2><p>${m.txt}</p>
      ${m.unidades || m.licoes ? `<div class="mmeta">${total} ${m.licoes ? 'lições' : 'fases'} · ${feitas}/${total}</div><div class="mpb"><i style="width:${total ? feitas / total * 100 : 0}%;background:${m.cor}"></i></div>` : `<div class="mmeta">${m.breve ? 'em construção' : 'no simulador da Oficina'}</div><div class="mpb"></div>`}
      <span class="mbt" style="background:${m.breve ? '#a9b6c3' : m.cor}">${bt}${icone('dir')}</span></a>`;
  }).join('')}</section>`;
  ligarSom();
}

function modulo(id) {
  const m = MODULOS.find(x => x.id === id); if (!m || !m.unidades) return home();
  let html = topoApp('#') + `<section class="mcab" style="--cor:${m.cor}"><div class="mcapa">${capaDe(m)}</div><div><span class="mtag" style="background:${m.fundo};color:${m.cor}">${m.tag}</span><h1>${m.titulo}</h1><p>${m.txt}</p></div></section>`;
  // Todas as fases ficam abertas. O destaque "Começar" só sugere a primeira que falta no módulo.
  const uProx = m.unidades.find(u => feitasDe(u) < u.fases.length);
  m.unidades.forEach(u => {
    const prox = u === uProx ? u.fases.findIndex((_, i) => !prog.fases[u.id + '/' + i]) : -1;
    html += `<section class="munid"><h2>${u.titulo}: <span>${u.historia}</span></h2><ol class="caminho">${u.fases.map((f, i) => {
      const feita = prog.fases[u.id + '/' + i], atual = i === prox;
      return `<li style="--desvio:${[0, 70, 0, -70, 0][i % 5]}px"><a class="no${feita ? ' feita' : ''}${atual ? ' atual' : ''}" href="#f/${u.id}/${i}" aria-label="Fase ${i + 1}: ${f.nome}">${feita ? icone('check') : icone(i === u.fases.length - 1 ? 'trofeu' : 'estrela')}</a>
        <div class="noinfo"><b>Fase ${i + 1} · ${f.nome}</b><small>${f.micro}</small>${atual ? `<a class="mbt pequeno" href="#f/${u.id}/${i}" style="background:${m.cor}">Começar${icone('dir')}</a>` : ''}</div></li>`;
    }).join('')}</ol></section>`;
  });
  app.innerHTML = html; ligarSom();
  $('.no.atual')?.focus();
}

// ---------- circuito interativo ----------
function pinos(n) {
  const s = n.s || 1;
  if (n.tipo === 'chave') return { sai: [n.x + 56 * s, n.y], entras: [] };
  if (n.tipo === 'not') return { entras: [[n.x - 48 * s, n.y]], sai: [n.x + 48 * s, n.y] };
  if (n.tipo === 'bloco') { const B = BLOCOS[n.bloco], h = blocoH(n), w = n.w || 170, col = (k, m) => n.y - h / 2 + (h / m) * (k + 0.5); const sais = B.sais.map((_, k) => [n.x + w / 2, col(k, B.sais.length)]); return { entras: B.ents.map((_, k) => [n.x - w / 2, col(k, B.ents.length)]), sai: sais[0], sais }; }
  if (n.tipo === 'porta') return { entras: [[n.x - 48 * s, n.y - 22 * s], [n.x - 48 * s, n.y + 22 * s]], sai: [n.x + (['nand', 'nor', 'xnor'].includes(n.porta) ? 60 : 48) * s, n.y] };
  if (n.tipo === 'display') return { entras: [0, 1, 2, 3].map(k => [n.caixa ? n.cx || 395 : n.x - 95, n.y - 96 + k * 64]) };
  return { entras: [[n.x - 46 * (n.s || 1), n.y]] };
}
const blocoH = n => n.h || Math.min(250, Math.max(BLOCOS[n.bloco].ents.length, BLOCOS[n.bloco].sais.length) * 62 + 30);
const FAZ = { and: (a, b) => a & b, or: (a, b) => a | b, xor: (a, b) => a ^ b, nand: (a, b) => 1 - (a & b), nor: (a, b) => 1 - (a | b), xnor: (a, b) => 1 - (a ^ b) };
const NOME = { and: 'AND', or: 'OR', xor: 'XOR', not: 'NOT', nand: 'NAND', nor: 'NOR', xnor: 'XNOR' };
const kDe = f => f[2] || 0;
// blocos prontos (caixas com várias entradas e saídas). Um fio que sai da saída j de um bloco usa a origem 'id:j'.
const BLOCOS = {
  meio: { nome: 'MEIO-SOMADOR', ents: ['A', 'B'], sais: ['S', 'Vai'], f: ([a, b]) => [a ^ b, a & b] },
  completo: { nome: 'SOMADOR', ents: ['A', 'B', 'Vem'], sais: ['S', 'Vai'], f: ([a, b, c]) => [a ^ b ^ c, (a & b) | (c & (a ^ b))] },
  iguais: { nome: 'COMPARADOR', ents: ['A', 'B'], sais: ['A = B'], f: ([a, b]) => [1 - (a ^ b)] },
  mux: { nome: 'MUX', ents: ['0', '1', 'controle'], sais: ['sai'], f: ([a, b, s]) => [s ? b : a] },
  cod: { nome: 'CODIFICADOR', ents: ['tecla 0', 'tecla 1', 'tecla 2', 'tecla 3'], sais: ['vale 2', 'vale 1'], f: ins => { const k = Math.max(0, ins.lastIndexOf(1)); return [(k >> 1) & 1, k & 1]; } },
  comp: { nome: 'COMPARADOR', ents: ['A', 'B'], sais: ['A > B', 'A = B', 'A < B'], f: ([a, b]) => [a > b ? 1 : 0, a === b ? 1 : 0, a < b ? 1 : 0] },
  sr: { nome: 'TRAVA SR', ents: ['S (liga)', 'R (desliga)'], sais: ['saída'], estado: true, f: ([s, r], n) => { n.q = r ? 0 : s ? 1 : n.q || 0; return [n.q]; } },
  memo: { nome: 'MEMÓRIA', ents: ['dado', 'enable', 'pulso', 'reset'], sais: ['guardado'], estado: true, f: ([d, en, clk, rst], n) => { if (rst) n.q = 0; else if (clk && !n.clkAnt && en) n.q = d; n.clkAnt = clk; return [n.q || 0]; } },
  dec: { nome: 'DECODIFICADOR', ents: ['A', 'B'], sais: ['0', '1', '2', '3'], f: ([a, b]) => [0, 1, 2, 3].map(k => (a * 2 + b === k ? 1 : 0)) },
};
const refDe = r => { const [id, j] = String(r).split(':'); return [id, Number(j || 0)]; };
function saiDe(circ, r) { const [id, j] = refDe(r), n = circ.nos.find(x => x.id === id), p = pinos(n); return p.sais ? p.sais[j] : p.sai; }
function avaliar(circ) {
  const val = {}, outs = {};
  const v = ref => {
    const [id, j] = refDe(ref), n = circ.nos.find(x => x.id === id);
    if (n.tipo === 'bloco') {
      if (!outs[id]) { const B = BLOCOS[n.bloco]; outs[id] = B.f(B.ents.map((_, k) => { const f = circ.fios.find(f => f[1] === id && kDe(f) === k); return f ? v(f[0]) : 0; }), n); outs[id].forEach((o, k) => { val[id + ':' + k] = o; }); val[id] = outs[id][0]; }
      return outs[id][j];
    }
    if (id in val) return val[id];
    let r = 0;
    if (n.tipo === 'display') { r = [0, 1, 2, 3].reduce((t, k) => { const f = circ.fios.find(f => f[1] === id && kDe(f) === k); return t * 2 + (f ? v(f[0]) : 0); }, 0); return (val[id] = r); }
    if (n.tipo === 'chave') r = n.v;
    else {
      const ins = [0, 1].map(k => circ.fios.find(f => f[1] === id && kDe(f) === k)), e = ins.map(f => (f ? v(f[0]) : 0));
      r = n.tipo === 'not' ? (ins[0] ? 1 - e[0] : 0) : n.tipo === 'porta' ? FAZ[n.porta](e[0], e[1]) : e[0];
    }
    return (val[id] = r);
  };
  circ.nos.forEach(n => v(n.id));
  return val;
}
// no celular em pé, os módulos 5 em diante usam o circuito mais estreito e mais alto: as peças ficam maiores
// (para ligar fios sobra mais espaço entre os pinos)
const escala = () => (estado.t.tipo === 'montar' ? [0.8, 1.45] : [0.62, 1.25]);
const estiloNovo = () => estado && MODULOS.findIndex(m => m.id === modDe(estado.u)) >= 4; // módulos 5 a 15
const emPe = () => estiloNovo() && matchMedia('(max-width:760px)').matches;
// blocos prontos e circuitos com peças muito juntas ficam no desenho deitado
// uma caixa pronta no meio (bloco ou display), só chaves de um lado e luzes do outro: também cabe em pé
const umaCaixa = circ => { const meio = circ.nos.filter(n => n.tipo !== 'chave' && n.tipo !== 'luz'); return meio.length === 1 && (meio[0].tipo === 'bloco' || (meio[0].tipo === 'display' && meio[0].caixa)) && circ.nos.every(n => n.tipo !== 'chave' || n.x < 200); };
const noEmPe = n => ({ ...n, y: n.y * 1.25, pe: true, ...(n.tipo === 'chave' ? { x: 93 } : n.tipo === 'bloco' ? { x: 279, w: Math.min(n.w || 170, 170), h: blocoH(n) * 1.2 } : n.tipo === 'display' ? { x: 465, cx: 204 } : { x: n.s ? 412 : 465 }) });
const cabeEmPe = circ => { if (umaCaixa(circ)) return true;  const [ex, ey] = escala(), t = n => 48 * (n.s || 1) + 3; return circ.nos.every(n => n.tipo !== 'bloco' && n.tipo !== 'display') && circ.nos.every((a, i) => circ.nos.slice(i + 1).every(b => Math.abs(a.x - b.x) * ex > t(a) + t(b) || Math.abs(a.y - b.y) * ey > t(a) + t(b) - 6)); };
const naTela = circ => (emPe() && cabeEmPe(circ) ? { ...circ, nos: circ.nos.map(umaCaixa(circ) ? noEmPe : n => ({ ...n, x: n.x * escala()[0], y: n.y * escala()[1] })) } : circ);
function desenharCirc(original, op = {}) {
  const pe = emPe() && cabeEmPe(original), circ = naTela(original), [zx, zy] = pe ? escala() : [1, 1];
  const val = avaliar(circ), por = id => circ.nos.find(n => n.id === id);
  const temLuz = circ.nos.some(n => n.tipo === 'luz' || n.tipo === 'display');
  let c = faixaZona(10 * zx, 290 * zx, 10, 350 * zy, 'entrada', pe ? 'ENTRADA' : 'ENTRADA: recebe') + faixaZona(310 * zx, 590 * zx, 10, 350 * zy, 'regra', pe ? 'REGRA' : 'REGRA: transforma') + faixaZona(610 * zx, 890 * zx, 10, 350 * zy, 'saida', pe ? 'SAÍDA' : 'SAÍDA: mostra');
  if (op.zona) { const x = { entrada: 10, regra: 310, saida: 610 }[op.zona]; c += `<rect x="${x * zx}" y="10" width="${280 * zx}" height="${350 * zy - 10}" rx="14" class="zdestaque"/>`; }
  for (const f of circ.fios) {
    const [a, b] = f, p = saiDe(circ, a), q = pinos(por(b)).entras[kDe(f)], mx = (p[0] + q[0]) / 2;
    if (estiloNovo() && op.esconde && op.esconde.includes(b)) { c += `<path d="M${p[0]},${p[1]} C${mx},${p[1]} ${mx},${q[1]} ${q[0]},${q[1]}" fill="none" stroke="#9fb0c2" stroke-width="9" stroke-linecap="round"/>`; continue; } // o fio do "?" não entrega a resposta
    c += fioArte(`M${p[0]},${p[1]} C${mx},${p[1]} ${mx},${q[1]} ${q[0]},${q[1]}`, val[a.includes && a.includes(':') ? a : refDe(a)[0]], 9);
  }
  for (const n of circ.nos) {
    const s = n.s || 1, esc = op.esconde && op.esconde.includes(n.id);
    if (n.tipo === 'chave') { const cl = op.clicavel && !n.fixa; c += `<g class="no-chave${cl ? ' clicavel' : ''}" data-id="${n.id}" tabindex="${cl ? 0 : -1}" role="button" aria-label="Chave em ${n.v}" ${n.fixa ? 'opacity=".6"' : ''}>${em(n.x, n.y, 1.25 * s, `<rect x="-52" y="-46" width="104" height="92" rx="20" fill="transparent"/>` + (n.botao ? `<circle r="40" fill="#c9d6e3"/><circle r="32" cy="${n.v ? 2 : -4}" fill="${n.v ? COR.um : n.cor || '#e2467f'}" stroke="#fff" stroke-width="4"/><text y="${n.v ? 9 : 3}" text-anchor="middle" style="font:900 ${(n.texto || '').length > 2 ? 13 : 20}px var(--ui);fill:#fff">${n.texto || ''}</text>` : chaveArte(n.v)))}</g>` + (n.rotulo ? n.soRotulo || (n.botao && s >= 1) ? `<text x="${n.x}" y="${n.y + 70}" text-anchor="middle" class="mrot">${n.rotulo}</text>` : n.pe && s < 1 ? `<text x="${n.x}" y="${n.y - 46 * s - 9}" text-anchor="middle" class="mrot" style="font-size:19px">${n.rotulo}</text>` : s < 1 ? `<text x="${n.x - 62 * s - 6}" y="${n.y + 7}" text-anchor="end" class="mrot" style="font-size:17px">${n.rotulo}</text>` : `<text x="${n.x}" y="${n.y + 70}" text-anchor="middle" class="mrot">${n.rotulo} = ${n.v}</text>` : ''); }
    else if (n.tipo === 'porta') c += em(n.x, n.y, s, `<rect x="-48" y="-44" width="96" height="88" rx="16" fill="#fff" stroke="${COR[n.porta]}" stroke-width="3"/>` + em(-2, 0, 1.5, simbolo(n.porta, COR[n.porta])) + `<text y="64" text-anchor="middle" class="mrot" style="fill:${COR[n.porta]}">${NOME[n.porta]}</text>`);
    else if (n.tipo === 'display') { const v = val[n.id], pn = pinos(n);
      if (n.caixa) { const acesos = SEG[DIG(v)], cx = n.cx || 395; c += `<rect x="${cx}" y="${n.y - 125}" width="150" height="250" rx="18" fill="#263445" stroke="#52749b" stroke-width="4"/><text x="${cx + 75}" y="${n.y + (n.pe ? -134 : 146)}" text-anchor="middle" class="mrot" style="font-size:15px;fill:#52749b">DECODIFICADOR</text>` + [...'abcdefg'].map((k, i) => { const y = n.y - 105 + i * 34, on = acesos.includes(k); return `<path d="M${cx + 150},${y} H${n.x - 80}" stroke="${on ? '#ff3b3b' : '#9fb6cc'}" stroke-width="${on ? 4 : 2.5}"/><text x="${cx + (n.pe ? 155 : 160)}" y="${y - 5}" style="font:800 13px var(--ui);fill:${on ? '#ff3b3b' : '#9fb6cc'}">${k}</text>`; }).join(''); }
      c += `<rect x="${n.x - 80}" y="${n.y - 130}" width="160" height="246" rx="18" fill="#1d1414" stroke="#52749b" stroke-width="4"/>` + em(n.x, n.y - 8, 0.95, desenharSeg(new Set(SEG[DIG(v)]), {})) + `<text x="${n.x}" y="${n.y + 150}" text-anchor="middle" class="mrot">= ${v}</text>` +
        pn.entras.map((q, k) => `<text x="${q[0] + 20}" y="${q[1] + 6}" style="font:800 14px var(--ui);fill:#d97a00">${[8, 4, 2, 1][k]}</text>`).join(''); }
    else if (n.tipo === 'bloco') { const B = BLOCOS[n.bloco], h = blocoH(n), w = n.w || 170, pn = pinos(n);
      c += `<rect x="${n.x - w / 2}" y="${n.y - h / 2}" width="${w}" height="${h}" rx="18" fill="#263445" stroke="${n.cor || '#52749b'}" stroke-width="4"/><text x="${n.x}" y="${n.y - h / 2 - 10}" text-anchor="middle" class="mrot" style="font-size:17px;fill:${n.cor || '#52749b'}">${n.nome || B.nome}</text>` +
        B.ents.map((r, k) => `<text x="${pn.entras[k][0] + 12}" y="${pn.entras[k][1] + 6}" style="font:800 16px var(--ui);fill:#cfe2f3">${r}</text>`).join('') +
        B.sais.map((r, k) => `<text x="${pn.sais[k][0] - 12}" y="${pn.sais[k][1] + 6}" text-anchor="end" style="font:800 16px var(--ui);fill:${val[n.id + ':' + k] ? '#ffcc13' : '#cfe2f3'}">${r}</text>`).join(''); }
    else if (n.tipo === 'not') c += em(n.x, n.y, s, `<rect x="-48" y="-38" width="96" height="76" rx="16" fill="#fff" stroke="${COR.not}" stroke-width="3"/>` + em(-2, 0, 1.5, simbolo('not', COR.not)) + `<text y="58" text-anchor="middle" class="mrot" style="fill:${COR.not}">NOT</text>`);
    else c += (esc ? `<circle cx="${n.x}" cy="${n.y - 6}" r="${36 * (n.s || 1)}" fill="#fff" stroke="#9fb6cc" stroke-width="3" stroke-dasharray="7 5"/><text x="${n.x}" y="${n.y + 10 * (n.s || 1)}" text-anchor="middle" class="mpergunta" style="font-size:${46 * (n.s || 1)}px">?</text>` : em(n.x, n.y - 4, 1.3 * (n.s || 1), ledArte(val[n.id]))) + (n.rotulo ? `<text x="${n.x + (n.s ? (n.pe ? 10 + 34 * n.s : 44 + 40 * n.s) : 0)}" y="${n.y + (n.s ? 8 : 70)}" text-anchor="${n.s ? 'start' : 'middle'}" class="mrot">${n.rotulo}</text>` : '');
  }
  if (op.montar) for (const n of circ.nos) {
    const pn = pinos(n);
    if (pn.sais) pn.sais.forEach((q, j) => { const r = n.id + ':' + j; c += `<circle class="pino sai${op.sel === r ? ' sel' : ''}" data-id="${r}" data-lado="sai" cx="${q[0]}" cy="${q[1]}" r="${RP}"/>`; });
    else if (pn.sai) c += `<circle class="pino sai${op.sel === n.id ? ' sel' : ''}" data-id="${n.id}" data-lado="sai" cx="${pn.sai[0]}" cy="${pn.sai[1]}" r="${RP}"/>`;
    pn.entras.forEach((q, k) => { if (!circ.fios.some(f => f[1] === n.id && kDe(f) === k)) c += `<circle class="pino entra${op.sel ? ' alvo' : ''}" data-id="${n.id}" data-lado="entra" data-k="${k}" cx="${q[0]}" cy="${q[1]}" r="${RP}"/>`; });
  }
  if (op.mao) c += op.mao;
  if (!temLuz && op.interrogacao !== false && !op.montar) c += `<text x="${750 * zx}" y="${212 * zy}" text-anchor="middle" class="mpergunta">?</text>`;
  return `<svg viewBox="0 0 ${900 * zx} ${360 * zy}" class="mcirc${pe ? ' empe' : ''}" role="img" aria-label="Circuito">${c}</svg>`;
}
const maoEm = (x, y) => `<g class="mao-fantasma" style="--x:${x}px;--y:${y}px"><circle r="30" class="mao-anel"/><path d="M0,0 l24,58 l9,-24 l24,-6 z" class="mao-ponta"/></g>`;
const maoArrasta = (p, q) => `<g class="mao-fantasma arrasta" style="--x:${p[0]}px;--y:${p[1]}px;--x2:${q[0]}px;--y2:${q[1]}px"><circle r="22" class="mao-anel"/><path d="M0,0 l24,58 l9,-24 l24,-6 z" class="mao-ponta"/></g>`;

// ---------- circuito de energia (pilha, interruptor, lâmpada) ----------
function lampada(x, y, acesa, s = 1) {
  return em(x, y, s, `${acesa ? '<circle cx="0" cy="-6" r="46" class="brilho-led"/>' : ''}<path d="M0,-38 a24,24 0 0 1 14,43 c-3,3 -4,6 -4,10 h-20 c0,-4 -1,-7 -4,-10 a24,24 0 0 1 14,-43z" fill="${acesa ? '#ffd83d' : '#e6e2da'}" stroke="${acesa ? '#d9a400' : '#a59f94'}" stroke-width="3"/><rect x="-11" y="16" width="22" height="7" rx="2" fill="#8a96a3"/><rect x="-9" y="24" width="18" height="6" rx="2" fill="#6f7c89"/>${acesa ? '<path d="M-36,-30 l-8,-6 M36,-30 l8,-6 M0,-48 v-9 M-40,-4 h-9 M40,-4 h9" stroke="#f2b600" stroke-width="4" stroke-linecap="round"/>' : ''}`);
}
function circuitoEnergia(on, op = {}) {
  const laco = 'M392,110 H200 V300 H700 V110 H508', W = op.mini ? 0.5 : 1;
  let c = `<path d="${laco}" fill="none" stroke="${on ? COR.um : '#9fb6cc'}" stroke-width="12" stroke-linejoin="round"/>` + (on ? `<path d="${laco}" fill="none" class="fluxo" stroke-width="10"/>` : '');
  c += `<g transform="translate(200,205)"><rect x="-30" y="-50" width="60" height="100" rx="10" fill="#3c4a59"/><rect x="-30" y="-50" width="60" height="34" rx="10" fill="${COR.um}"/><rect x="-10" y="-60" width="20" height="12" rx="3" fill="#8a96a3"/><text y="-25" text-anchor="middle" class="mbitq" style="font-size:26px">+</text><text y="38" text-anchor="middle" class="mbitq" style="font-size:26px">−</text></g>`;
  c += `<g class="interruptor${op.clicavel ? ' clicavel' : ''}" tabindex="${op.clicavel ? 0 : -1}" role="button" aria-label="Interruptor ${on ? 'fechado' : 'aberto'}"><rect x="370" y="40" width="160" height="110" fill="transparent"/><circle cx="392" cy="110" r="11" fill="#5d6b79"/><circle cx="508" cy="110" r="11" fill="#5d6b79"/><path d="M392,110 L${on ? '508,110' : '488,48'}" stroke="#5d6b79" stroke-width="12" stroke-linecap="round"/></g>`;
  c += `<text x="300" y="92" text-anchor="middle" class="mrot" style="font-size:22px">${on ? 'ligado' : 'desligado'}</text>`;
  c += lampada(700, 200, on, 1.3);
  if (!op.mini) c += `<text x="200" y="345" text-anchor="middle" class="mrot" style="font-size:18px">computador 1</text><text x="700" y="345" text-anchor="middle" class="mrot" style="font-size:18px">computador 2</text>`;
  if (op.mostraBit) c += `<g transform="translate(450,215)"><rect x="-46" y="-46" width="92" height="92" rx="20" fill="${on ? COR.um : COR.zero}"/><text y="26" text-anchor="middle" class="mbitq" style="font-size:72px">${on ? 1 : 0}</text></g>`;
  if (op.legenda) c += `<g class="legenda-cena"><rect x="60" y="322" width="780" height="50" rx="14" fill="#103765"/><text x="450" y="355" text-anchor="middle" style="font:800 24px var(--ui);fill:#fff">${op.legenda}</text></g>`;
  if (op.mao) c += maoEm(525, 92);
  return `<svg viewBox="0 0 900 ${op.legenda !== undefined ? 380 : 330}" class="mcirc${op.mini ? ' mini' : ''}" role="img" aria-label="Circuito com pilha, interruptor e lâmpada">${c}</svg>`;
}

// ---------- lâmpadas binárias ----------
const DIG = v => v.toString(16).toUpperCase();
function desenharLamp(arr, op = {}) {
  const n = arr.length, g = op.grupo || n, GAP = op.grupo ? 50 : 0, ng = Math.ceil(n / g);
  const W = n * 110 + 40 + (ng - 1) * GAP, pesos = arr.map((_, i) => 2 ** (g - 1 - (i % g))), xDe = i => 75 + i * 110 + Math.floor(i / g) * GAP;
  let c = '';
  arr.forEach((v, i) => {
    const x = xDe(i);
    c += `<g class="lamp${op.clicavel ? ' clicavel' : ''}" data-i="${i}" ${op.clicavel ? `tabindex="0" role="button" aria-label="Lâmpada que vale ${pesos[i]}"` : ''}><rect x="${x - 52}" y="${op.pesos ? 6 : 50}" width="104" height="${op.pesos ? 270 : 226}" rx="18" fill="${op.clicavel ? '#ffffff' : 'transparent'}" ${op.clicavel ? 'stroke="#d6e2ee" stroke-width="3"' : ''}/>`;
    if (op.pesos) c += `<text x="${x}" y="46" text-anchor="middle" class="mrot" style="font-size:30px;fill:#d97a00">${pesos[i]}</text>`;
    c += lampada(x, 135, v, 1.15) + em(x, 236, 0.75, bitQ(v)) + '</g>';
  });
  if (op.grupo) {
    for (let k = 0; k < ng; k++) {
      const x0 = xDe(k * g) - 50, x1 = xDe(Math.min(n, (k + 1) * g) - 1) + 50, val = arr.slice(k * g, (k + 1) * g).reduce((t, v, j) => t + v * 2 ** (g - 1 - j), 0);
      c += `<path d="M${x0},288 v12 H${x1} v-12" fill="none" stroke="${op.cor || '#8b4fd8'}" stroke-width="4"/>`;
      if (op.soma) c += `<g transform="translate(${(x0 + x1) / 2},336)"><rect x="-38" y="-30" width="76" height="60" rx="14" fill="${op.cor || '#8b4fd8'}"/><text y="16" text-anchor="middle" style="font:900 40px var(--ui);fill:#fff">${DIG(val)}</text></g>`;
    }
    return `<svg viewBox="0 0 ${W} ${op.soma ? 372 : 306}" class="mlamp${op.mini ? ' mini' : ''}" role="img" aria-label="Lâmpadas em grupos">${c}</svg>`;
  }
  const acesos = pesos.filter((_, i) => arr[i]), tot = acesos.reduce((a, b) => a + b, 0);
  if (op.soma) c += `<text x="${W / 2}" y="330" text-anchor="middle" class="mrot" style="font-size:30px">${acesos.length ? acesos.join(' + ') + ' = ' : ''}<tspan style="fill:#d97a00;font-weight:900">${tot}</tspan></text>`;
  return `<svg viewBox="0 0 ${W} ${op.soma ? 350 : 290}" class="mlamp${op.mini ? ' mini' : ''}" role="img" aria-label="Lâmpadas binárias">${c}</svg>`;
}


// ---------- calculadora de bits: o aluno mexe em A e B, o circuito responde ----------
const numDe = arr => arr.reduce((t, v) => t * 2 + v, 0);
function desenharCalc(n, A, B, op = {}) {
  const xs = Array.from({ length: n }, (_, j) => 330 + j * (n > 3 ? 112 : 140)), xc = xs[0] - (n > 3 ? 112 : 140), a = numDe(A), b = numDe(B), ula = op.modo === 'ula', comparar = ula && op.op === 1;
  const r = a + b, R = Array.from({ length: n + 1 }, (_, j) => (r >> (n - j)) & 1);
  const vem = Array(n + 1).fill(0); for (let j = n - 1; j >= 0; j--) vem[j] = (A[j] + B[j] + vem[j + 1]) >> 1; // vem[j] = vai-um que sai da coluna j
  let c = `<text x="${xs[0] - 200}" y="78" class="mrot" style="font-size:26px">A</text><text x="${xs[0] - 200}" y="158" class="mrot" style="font-size:26px">B</text>`;
  const bit = (x, y, v, linha, i) => `<g class="cbit${op.clicavel ? ' clicavel' : ''}" data-r="${linha}" data-i="${i}" role="button" tabindex="${op.clicavel ? 0 : -1}"><rect x="${x - 40}" y="${y - 34}" width="80" height="68" rx="16" fill="${v ? COR.um : COR.zero}" stroke="#fff" stroke-width="4"/><text x="${x}" y="${y + 14}" text-anchor="middle" class="mbitq" style="font-size:38px">${v}</text>${op.teclas ? `<text x="${x - 30}" y="${y - 16}" style="font:800 13px var(--ui);fill:#fff;opacity:.8">${linha === 'a' ? i + 1 : n + i + 1}</text>` : ''}</g>`;
  xs.forEach((x, j) => {
    c += `<text x="${x}" y="22" text-anchor="middle" style="font:900 18px var(--ui);fill:#d97a00">${2 ** (n - 1 - j)}</text>` + bit(x, 64, A[j], 'a', j) + bit(x, 144, B[j], 'b', j);
    c += `<path d="M${x - 14},180 V${ula ? 206 : 214}" stroke="${A[j] ? COR.um : '#9fb6cc'}" stroke-width="5"/><path d="M${x + 14},180 V${ula ? 206 : 214}" stroke="${B[j] ? COR.um : '#9fb6cc'}" stroke-width="5"/>`;
  });
  if (!ula) {
    xs.forEach((x, j) => {
      c += `<rect x="${x - 46}" y="214" width="92" height="58" rx="14" fill="#263445"/><text x="${x}" y="254" text-anchor="middle" style="font:900 30px var(--ui);fill:#cfe2f3">+</text>`;
      const xo = j > 0 ? xs[j - 1] + 46 : xc + 30, on = vem[j];
      c += `<path d="M${x - 46},243 H${xo + 6}" stroke="${on ? '#ff8a00' : '#c9d6e3'}" stroke-width="${on ? 7 : 4}" ${on ? '' : 'stroke-dasharray="6 6"'}/><path d="M${xo},243 l12,-8 v16z" fill="${on ? '#ff8a00' : '#c9d6e3'}"/>` + (on ? `<g class="vaium"><circle cx="${(x - 46 + xo) / 2}" cy="222" r="13" fill="#ff8a00"/><text x="${(x - 46 + xo) / 2}" y="228" text-anchor="middle" style="font:900 16px var(--ui);fill:#fff">1</text></g>` : '');
      c += `<path d="M${x},272 V296" stroke="${R[j + 1] ? COR.um : '#9fb6cc'}" stroke-width="5"/>`;
    });
    c += `<text x="${(xs[0] - 46 + xc + 6) / 2 - 10}" y="210" text-anchor="middle" style="font:800 14px var(--ui);fill:#d97a00">vai um</text>`;
  } else {
    c += `<rect x="${xs[0] - 60}" y="206" width="${xs[n - 1] - xs[0] + 120}" height="74" rx="18" fill="#263445"/><text x="${(xs[0] + xs[n - 1]) / 2}" y="252" text-anchor="middle" style="font:900 26px var(--ui);fill:#cfe2f3;letter-spacing:.12em">ULA · ${comparar ? 'COMPARAR' : 'SOMAR'}</text>`;
    if (!op.semOp) c += `<g class="cop${op.clicavel ? ' clicavel' : ''}" role="button" tabindex="${op.clicavel ? 0 : -1}" transform="translate(${xs[0] - 140},243)"><rect x="-62" y="-40" width="124" height="80" rx="18" fill="#fff" stroke="#8b4fd8" stroke-width="4"/><text y="-8" text-anchor="middle" style="font:800 18px var(--ui);fill:#52749b">o que fazer?</text><text y="26" text-anchor="middle" style="font:900 28px var(--ui);fill:#8b4fd8">${comparar ? '= ?' : '+'}</text></g>`;
  }
  if (comparar) {
    [['A > B', a > b, xs[0] - 20], ['A = B', a === b, (xs[0] + xs[n - 1]) / 2 - 20], ['A < B', a < b, xs[n - 1] - 20]].forEach(([rot, v, x]) => { c += em(x, 330, 0.95, ledArte(v ? 1 : 0)) + `<text x="${x + 50}" y="340" class="mrot" style="font-size:22px">${rot}</text>`; });
  } else {
    [xc, ...xs].forEach((x, j) => { c += em(x, 334, 0.62, bitQ(R[j])); });
    c += `<text x="${xc}" y="304" text-anchor="middle" style="font:900 16px var(--ui);fill:#d97a00">16</text>`;
    c += `<text x="${xs[0] - 200}" y="344" class="mrot" style="font-size:26px">=</text>`;
  }
  const xd = xs[n - 1] + 120;
  c += `<text x="${xd}" y="74" class="mrot" style="font-size:24px">= ${a}</text><text x="${xd}" y="154" class="mrot" style="font-size:24px">= ${b}</text>` + (comparar ? '' : `<text x="${xd}" y="346" style="font:900 30px var(--ui);fill:#d97a00">= ${r}</text>`);
  return `<svg viewBox="${xs[0] - 230} 0 ${xd - xs[0] + 330} 380" class="mcalc" role="img" aria-label="Calculadora de bits">${c}</svg>`;
}



// ---------- frequência: o LED pisca X vezes por segundo ----------
const HZS = [0.5, 1, 2, 4, 8];
const hzTxt = h => (h === 0.5 ? '0,5' : String(h));
function desenharFreq(hz, op = {}) {
  const per = 1 / hz, W = 640, x0 = 130, seg = op.segundos || 2, px = W / seg;
  let onda = `M${x0},300`;
  for (let t = 0; t < seg - 1e-9; t += per) { const xa = x0 + t * px, xb = x0 + (t + per / 2) * px, xc = x0 + Math.min(seg, t + per) * px; onda += ` V230 H${xb} V300 H${xc}`; }
  let c = `<rect width="900" height="360" rx="24" fill="#1d2b4a"/>`;
  c += `<g transform="translate(450,110)"><circle r="70" fill="#263445"/><g class="fpisca" style="animation-duration:${per}s">${em(0, 0, 1.7, ledArte(1))}</g></g>`;
  c += `<text x="${x0 - 20}" y="275" text-anchor="end" style="font:800 16px var(--ui);fill:#cfe2f3">LED</text><path d="${onda}" stroke="#ffcc13" stroke-width="6" fill="none" stroke-linejoin="round"/>`;
  for (let k = 0; k <= seg; k++) c += `<path d="M${x0 + k * px},215 V318" stroke="#52749b" stroke-width="3" stroke-dasharray="5 5"/><text x="${x0 + k * px}" y="340" text-anchor="middle" style="font:800 16px var(--ui);fill:#cfe2f3">${k} s</text>`;
  c += `<text x="790" y="100" text-anchor="middle" style="font:900 52px var(--ui);fill:#ffcc13">${hzTxt(hz)}</text><text x="790" y="135" text-anchor="middle" style="font:800 18px var(--ui);fill:#cfe2f3">Hz</text><text x="790" y="160" text-anchor="middle" style="font:700 14px var(--ui);fill:#9fb6cc">piscadas por segundo</text>`;
  if (op.clicavel) c += [['menos', -1, 110, 'mais devagar'], ['mais', 1, 230, 'mais rápido']].map(([cls, d, y, t]) => `<g class="fbt clicavel" data-d="${d}" role="button" tabindex="0" transform="translate(${y === 110 ? 150 : 150},${y === 110 ? 70 : 150})"><rect x="-90" y="-30" width="180" height="60" rx="16" fill="${d > 0 ? '#ff8a00' : '#2f80ed'}"/><text y="7" text-anchor="middle" style="font:900 18px var(--ui);fill:#fff">${d > 0 ? '▲' : '▼'} ${t}</text></g>`).join('');
  return `<svg viewBox="0 0 900 360" class="mcirc mfreq" role="img" aria-label="LED piscando a ${hzTxt(hz)} hertz">${c}</svg>`;
}


// ---------- registradores: flip-flops lado a lado com o mesmo clock ----------
function desenharContador(t, st, op = {}) {
  // no celular em pé: colunas mais juntas; o aviso do 10 ganha uma linha embaixo dos flip-flops
  const pe = emPe(), n = t.n, dez = t.ate === 9, L = pe ? 560 : 900, dy = pe && dez ? 50 : 0, H = pe ? 440 + dy : 400, xs = Array.from({ length: n }, (_, i) => (pe ? 88 + i * 128 : 285 + i * 150)), lig = v => (v ? COR.um : COR.zero);
  const zona = (y0, y1, tipo, txt) => { const z = ZONA[tipo], w = txt.length * 9 + 26, x = pe ? (tipo === 'saida' ? 14 : L - w - 16) : 78; return `<rect x="8" y="${y0}" width="${L - 16}" height="${y1 - y0}" rx="14" fill="${z.fundo}" stroke="${z.cor}" stroke-opacity=".4" stroke-dasharray="6 5"/><rect x="${x}" y="${y0 + 6}" width="${w}" height="24" rx="12" fill="${z.cor}"/><text x="${x + w / 2}" y="${y0 + 23}" text-anchor="middle" class="fzona">${txt}</text>`; };
  let c = zona(4, 108, 'entrada', 'ENTRADA') + zona(112, 296 + dy, 'regra', 'REGRA') + zona(300 + dy, H - 4, 'saida', 'SAÍDA');
  c += `<g class="rpulso${op.clicavel ? ' clicavel' : ''}${st.bate ? ' bate' : ''}" role="button" tabindex="${op.clicavel ? 0 : -1}" aria-label="PULSO"><rect x="30" y="42" width="150" height="56" rx="18" fill="${COR.teal}"/><path d="M46,82 h10 v-22 h12 v22 h10" stroke="#fff" stroke-width="4" fill="none"/><text x="130" y="77" text-anchor="middle" style="font:900 18px var(--ui);fill:#fff">PULSO</text></g>`;
  if (t.reset) c += `<g class="rreset${op.clicavel ? ' clicavel' : ''}" role="button" tabindex="${op.clicavel ? 0 : -1}" aria-label="ZERAR"><rect x="200" y="42" width="150" height="56" rx="18" fill="#e0475a"/><text x="275" y="77" text-anchor="middle" style="font:900 18px var(--ui);fill:#fff">ZERAR</text></g>`;
  if (!pe || !t.reset) c += `<text x="${t.reset ? 380 : 204}" y="76" style="font:800 ${pe ? 17 : 18}px var(--ui);fill:#2f80ed">cada pulso soma 1${t.ate !== undefined ? ` · conta de 0 até ${t.ate}` : ''}</text>`;
  c += `<path d="${pe ? 'M30,70 H18' : 'M60,98'} V276 H${xs[n - 1] - 30}" stroke="${COR.teal}" stroke-width="5" fill="none" stroke-dasharray="${st.bate ? '0' : '8 8'}"/><text x="${pe ? 230 : (xs[0] + xs[n - 1]) / 2}" y="138" text-anchor="middle" style="font:900 16px var(--ui);fill:#8b4fd8;letter-spacing:.1em">CONTADOR</text>`;
  if (dez) c += pe // a AND olha o "vale 8" e o "vale 2" e zera quando os dois ficam em 1
    ? `<rect x="24" y="300" width="${L - 48}" height="38" rx="12" fill="#fff" stroke="#8b4fd8" stroke-width="3"/><text x="${L / 2}" y="325" text-anchor="middle" style="font:900 17px var(--ui);fill:#5b2ea6">vale 8 E vale 2 em 1? Chegou no 10: <tspan fill="#e0475a">ZERA</tspan></text>`
    : `<rect x="78" y="150" width="130" height="96" rx="14" fill="#fff" stroke="#8b4fd8" stroke-width="3"/><text x="143" y="174" text-anchor="middle" style="font:900 15px var(--ui);fill:#8b4fd8">chegou no 10?</text><text x="143" y="196" text-anchor="middle" style="font:800 14px var(--ui);fill:#52749b">vale 8 E vale 2</text><text x="143" y="228" text-anchor="middle" style="font:900 19px var(--ui);fill:#e0475a">ZERA</text>`;
  xs.forEach((x, i) => {
    c += `<rect x="${x - 50}" y="150" width="100" height="90" rx="16" fill="#263445"/><text x="${x}" y="172" text-anchor="middle" style="font:900 13px var(--ui);fill:#cfe2f3">FLIP-FLOP</text>${em(x, 206, 0.62, bitQ(st.q[i]))}`;
    c += `<path d="M${x - 40},240 l10,-12 l10,12" fill="none" stroke="${COR.teal}" stroke-width="4"/><path d="M${x - 30},240 V276" stroke="${COR.teal}" stroke-width="4" stroke-dasharray="${st.bate ? '0' : '6 6'}"/>`;
    c += `<path d="M${x + 25},240 V${dy ? 298 : 318}" stroke="${lig(st.q[i])}" stroke-width="5"/>${dy ? `<path d="M${x + 25},340 V${318 + dy}" stroke="${lig(st.q[i])}" stroke-width="5"/>` : ''}` + em(x + 25, 346 + dy, 0.6, ledArte(st.q[i])) + `<text x="${x - 20}" y="${360 + dy}" text-anchor="middle" style="font:800 16px var(--ui);fill:#148a32">vale ${2 ** (n - 1 - i)}</text>`;
  });
  c += pe ? `<text x="${L / 2}" y="${H - 18}" text-anchor="middle" style="font:900 26px var(--ui);fill:#148a32">número ${numDe(st.q)}</text>` : `<text x="${xs[n - 1] + 75}" y="356" style="font:900 26px var(--ui);fill:#148a32">= ${numDe(st.q)}</text>`;
  if (op.mao) c += maoEm(op.mao === 'r' ? 290 : 110, 72);
  return `<svg viewBox="0 0 ${L} ${H}" class="mcirc${pe ? ' empe' : ''}" role="img" aria-label="Contador">${c}</svg>`;
}
function desenharReg(t, st, op = {}) {
  if (t.modo === 'contador') return desenharContador(t, st, op);
  // no celular em pé: desenho mais estreito, com o botão PULSO numa linha só dele
  const pe = emPe(), n = t.n, des = t.modo === 'desloca', carga = t.modo === 'carga', L = pe ? 560 : 900, H = pe ? (n > 1 && !des ? 500 : 470) : 400, dy = pe ? 70 : 0;
  const W = n > 1 ? (pe ? (carga ? 106 : 128) : 150) : 180, x0 = n > 1 ? (pe ? (carga ? 176 : 88) : 450 - (n - 1) * W / 2 + 60) : pe ? 290 : 470, xs = Array.from({ length: n }, (_, i) => x0 + i * W), mf = pe ? 46 : 50;
  const xl = pe ? 62 : 130; // chave da carga, à esquerda
  const zona = (y0, y1, tipo, txt) => { const z = ZONA[tipo], w = txt.length * 9 + 26, xz = !pe ? 78 : tipo === 'saida' ? 14 : tipo === 'regra' ? (n > 1 && !carga ? 117 : 84) : L - w - 16, yz = pe && tipo === 'regra' ? y0 - 10 : y0 + 6; return `<rect x="8" y="${y0}" width="${L - 16}" height="${y1 - y0}" rx="14" fill="${z.fundo}" stroke="${z.cor}" stroke-opacity=".4" stroke-dasharray="6 5"/><rect x="${xz}" y="${yz}" width="${w}" height="24" rx="12" fill="${z.cor}"/><text x="${xz + w / 2}" y="${yz + 17}" text-anchor="middle" class="fzona">${txt}</text>`; };
  let c = zona(4, 108 + dy, 'entrada', 'ENTRADA') + zona(112 + dy, 296 + dy, 'regra', 'REGRA') + zona(300 + dy, H - 4, 'saida', 'SAÍDA');
  const bit = (x, y, v, cls, data, rot) => `<g class="${cls}${op.clicavel ? ' clicavel' : ''}" ${data} role="button" tabindex="${op.clicavel ? 0 : -1}" aria-label="${rot || 'bit'}: ${v}"><rect x="${x - 34}" y="${y - 28}" width="68" height="56" rx="14" fill="${v ? COR.um : COR.zero}" stroke="#fff" stroke-width="4"/><text x="${x}" y="${y + 12}" text-anchor="middle" class="mbitq" style="font-size:30px">${v}</text>${rot ? `<text x="${x}" y="${y - 34}" text-anchor="middle" style="font:800 ${pe ? 17 : 15}px var(--ui);fill:#52749b">${rot}</text>` : ''}</g>`;
  // pulso (o clock): botão na ENTRADA, fio desce pela esquerda e corre por baixo dos flip-flops
  const py = pe ? 14 : 42;
  c += `<g class="rpulso${op.clicavel ? ' clicavel' : ''}${st.bate ? ' bate' : ''}" role="button" tabindex="${op.clicavel ? 0 : -1}" aria-label="PULSO"><rect x="30" y="${py}" width="150" height="56" rx="18" fill="${COR.teal}"/><path d="M46,${py + 40} h10 v-22 h12 v22 h10" stroke="#fff" stroke-width="4" fill="none"/><text x="130" y="${py + 35}" text-anchor="middle" style="font:900 18px var(--ui);fill:#fff">PULSO</text></g>`;
  c += `<path d="M${pe ? 20 : 60},${pe ? py + 28 : py + 58} ${pe ? 'm10,0 h-10' : ''} V${276 + dy} H${xs[n - 1] - 30}" stroke="${COR.teal}" stroke-width="5" fill="none" stroke-dasharray="${st.bate ? '0' : '8 8'}"/>`;
  if (carga) c += bit(xl + (pe ? 8 : 0), 200 + dy, st.load, 'rload', 'data-i="0"', 'carga') + `<path d="M${xl + (pe ? 8 : 0)},${228 + dy} V${252 + dy} H${xs[n - 1] - 6} ${xs.map(x => `M${x - 6},${252 + dy} V${227 + dy}`).join(' ')}" stroke="${st.load ? COR.um : COR.zero}" stroke-width="5" fill="none"/>`; // fio só da carga, longe do fio do pulso
  if (des) c += bit(xs[0], 66 + (pe ? 74 : 0), st.ent, 'rent', 'data-i="0"', 'entra') + `<path d="M${xs[0]},${pe ? 168 : 94} V${125 + dy}" stroke="${st.ent ? COR.um : '#9fb6cc'}" stroke-width="5"/>`;
  xs.forEach((x, i) => {
    const rot = n > 1 ? (pe ? `vale ${2 ** (n - 1 - i)}` : `dado · vale ${2 ** (n - 1 - i)}`) : 'dado (o bit que chega)', yq = 175 + dy;
    if (!des) c += bit(x, 66 + (pe ? 74 : 0), st.d[i], 'rd', `data-i="${i}"`, rot) + `<path d="M${x},${pe ? 168 : 94} V${125 + dy}" stroke="${st.d[i] ? COR.um : '#9fb6cc'}" stroke-width="5"/>`;
    else if (i > 0) c += `<path d="M${xs[i - 1] + mf},${yq} H${x - mf}" stroke="${st.q[i - 1] ? COR.um : '#9fb6cc'}" stroke-width="5"/><path d="M${x - mf},${yq} l-10,-8 v16z" fill="${st.q[i - 1] ? COR.um : '#9fb6cc'}"/>`;
    c += `<rect x="${x - mf}" y="${125 + dy}" width="${2 * mf}" height="100" rx="16" fill="#263445"/><text x="${x}" y="${152 + dy}" text-anchor="middle" style="font:900 14px var(--ui);fill:#cfe2f3">FLIP-FLOP</text>${em(x, 192 + dy, 0.66, bitQ(st.q[i]))}`;
    // clock entra pela esquerda de baixo (triângulo); a saída desce pela direita até a lâmpada
    c += `<path d="M${x - 40},${225 + dy} l10,-12 l10,12" fill="none" stroke="${COR.teal}" stroke-width="4"/><path d="M${x - 30},${225 + dy} V${276 + dy}" stroke="${COR.teal}" stroke-width="4" stroke-dasharray="${st.bate ? '0' : '6 6'}"/>`;
    c += `<path d="M${x + 25},${225 + dy} V${318 + dy}" stroke="${st.q[i] ? COR.um : '#9fb6cc'}" stroke-width="5"/>` + em(x + 25, 346 + dy, 0.6, ledArte(st.q[i])) + (des ? `<text x="${x - 22}" y="${358 + dy}" text-anchor="middle" style="font:800 16px var(--ui);fill:#148a32">casa ${i + 1}</text>` : '');
  });
  if (n > 1 && !des) c += pe ? `<text x="${L / 2}" y="${H - 16}" text-anchor="middle" style="font:900 25px var(--ui);fill:#148a32">número ${numDe(st.q)}</text>` : `<text x="${xs[n - 1] + 75}" y="356" style="font:900 24px var(--ui);fill:#148a32">= ${numDe(st.q)}</text>`;
  else if (n === 1) c += `<text x="${xs[0] + 60}" y="${352 + dy}" style="font:800 16px var(--ui);fill:#148a32">o que ficou guardado</text>`;
  if (op.mao) { const [mx, my] = op.mao === 'p' ? [120, py + 28] : op.mao === 'e' ? [xs[0] + 8, pe ? 140 : 66] : op.mao === 'l' ? [xl + 16, 200 + dy] : [xs[Number(op.mao.slice(1))] + 8, pe ? 140 : 66]; c += maoEm(mx, my); }
  return `<svg viewBox="0 0 ${L} ${H}" class="mcirc${pe ? ' empe' : ''}" role="img" aria-label="Registrador">${c}</svg>`;
}

// ---------- máquina de estados: bolinhas (estados) e setas (condições) ----------
function setaEstados(a, b, rot, ativa, curva) {
  const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, R = 52;
  const nx = -uy * curva, ny = ux * curva;
  const x1 = a.x + ux * R + nx * 0.3, y1 = a.y + uy * R + ny * 0.3, x2 = b.x - ux * (R + 6) + nx * 0.3, y2 = b.y - uy * (R + 6) + ny * 0.3;
  const cx = (x1 + x2) / 2 + nx, cy = (y1 + y2) / 2 + ny, cor = ativa ? COR.um : '#52749b';
  const ang = Math.atan2(y2 - cy, x2 - cx), ax = x2 + Math.cos(ang) * 4, ay = y2 + Math.sin(ang) * 4;
  const ponta = `M${ax},${ay} L${ax - 16 * Math.cos(ang - 0.45)},${ay - 16 * Math.sin(ang - 0.45)} L${ax - 16 * Math.cos(ang + 0.45)},${ay - 16 * Math.sin(ang + 0.45)}Z`;
  const w = rot.length * 9 + 20, lx = (x1 + x2) / 4 + cx / 2 + nx * 0.7 * Math.abs(uy), ly = (y1 + y2) / 4 + cy / 2 - (Math.abs(uy) < 0.2 && !curva && w > L - 2 * R - 40 ? 26 : 0); // texto comprido fica em cima da seta
  return `<path d="M${x1},${y1} Q${cx},${cy} ${x2},${y2}" fill="none" stroke="${cor}" stroke-width="${ativa ? 6 : 4}"/><path d="${ponta}" fill="${cor}"/><rect x="${lx - w / 2}" y="${ly - 14}" width="${w}" height="26" rx="13" fill="#fff" stroke="${cor}" stroke-width="2"/><text x="${lx}" y="${ly + 5}" text-anchor="middle" style="font:800 15px var(--ui);fill:${ativa ? '#d97a00' : '#103765'}">${rot}</text>`;
}
function saidaEstado(vis, v) {
  if (vis === 'lampada') return lampada(0, -10, v ? 1 : 0, 1.2) + `<text y="90" text-anchor="middle" style="font:900 20px var(--ui);fill:#148a32">${v ? 'acesa' : 'apagada'}</text>`;
  if (vis === 'ventilador') { const dur = [0, 1.2, 0.35][v] || 0; return `<g><g style="transform-origin:0 -20px;${dur ? `animation:gira ${dur}s linear infinite` : ''}">${[0, 120, 240].map(a => `<ellipse cx="0" cy="-58" rx="18" ry="38" fill="#7fb3ff" transform="rotate(${a} 0 -20)"/>`).join('')}<circle cy="-20" r="14" fill="#263445"/></g><rect x="-6" y="-6" width="12" height="70" fill="#52749b"/><rect x="-40" y="60" width="80" height="14" rx="7" fill="#52749b"/><text y="104" text-anchor="middle" style="font:900 20px var(--ui);fill:#148a32">${['parado', 'fraco', 'forte'][v]}</text></g>`; }
  if (vis === 'semaforo') return `<rect x="-38" y="-110" width="76" height="200" rx="18" fill="#263445"/>${['#ff3b3b', '#ffcc13', '#20d34a'].map((c, k) => `<circle cy="${-70 + k * 62}" r="24" fill="${v === k ? c : '#4a5868'}"/>`).join('')}<rect x="-6" y="90" width="12" height="30" fill="#52749b"/>`;
  if (vis === 'porta') return `<rect x="-60" y="-100" width="120" height="190" rx="8" fill="#c9a27a" stroke="#7a5a3a" stroke-width="5"/>${v === 0 ? `<path d="M-60,-100 L20,-80 V70 L-60,90Z" fill="#8a6440"/>` : `<rect x="-50" y="-90" width="100" height="170" rx="6" fill="#a97d52"/><circle cx="34" cy="0" r="8" fill="#ffd83d"/>`}${v === 2 ? `<g transform="translate(0,-10)"><rect x="-22" y="-6" width="44" height="36" rx="8" fill="#e0475a"/><path d="M-14,-6 V-20 A14,14 0 0 1 14,-20 V-6" fill="none" stroke="#e0475a" stroke-width="7"/></g>` : ''}<text y="116" text-anchor="middle" style="font:900 20px var(--ui);fill:#148a32">${['aberta', 'fechada', 'trancada'][v]}</text>`;
  if (vis === 'cadeado') return `<g transform="translate(0,-10)"><path d="M-36,-10 V-50 A36,36 0 0 1 36,-50 ${v ? 'V-70' : 'V-10'}" fill="none" stroke="#52749b" stroke-width="14" ${v ? 'transform="translate(30,-14)"' : ''}/><rect x="-56" y="-14" width="112" height="90" rx="16" fill="${v ? '#1fa463' : '#e0475a'}"/><circle cy="24" r="10" fill="#fff"/></g><text y="104" text-anchor="middle" style="font:900 20px var(--ui);fill:#148a32">${v ? 'ABERTO!' : 'fechado'}</text>`;
  return '';
}
const VISTXT = { lampada: ['apagada', 'acesa'], ventilador: ['parado', 'fraco', 'forte'], semaforo: ['vermelho', 'amarelo', 'verde'], porta: ['aberta', 'fechada', 'trancada'], cadeado: ['fechado', 'aberto'] };
function desenharMaq(t, st, op = {}) {
  // no celular em pé: botões em cima, bolinhas no meio e a saída numa faixa embaixo
  const pe = emPe(), m0 = t.maq, atual = st.estado, est0 = m0.estados, minY = Math.min(...est0.map(e => e.y)), maxY = Math.max(...est0.map(e => e.y));
  const m = pe ? { ...m0, inicioDe: m0.inicioDe, estados: est0.map(e => ({ ...e, x: 126 + (e.x - 310) * 0.98, y: e.y - minY + 206 })) } : m0;
  const yr = pe ? maxY - minY + 206 + (m.senao ? 120 : 86) : 0, L = pe ? 560 : 900, H = pe ? yr + 60 : 450, cx0 = pe ? 280 : 455;
  const est = Object.fromEntries(m.estados.map(e => [e.id, e])), vistos = new Set([t.inicio || m.inicio, atual, ...(st.hist || [])]), some = e => t.descobre && !vistos.has(e);
  const zona = (x0, x1, tipo, txt) => faixaZona(x0, x1, 6, 444, tipo, txt), faixa = (y0, y1, tipo, txt) => { const z = ZONA[tipo], w = txt.length * 9 + 26; return `<rect x="8" y="${y0}" width="544" height="${y1 - y0}" rx="14" fill="${z.fundo}" stroke="${z.cor}" stroke-opacity=".4" stroke-dasharray="6 5"/><rect x="14" y="${y0 + 5}" width="${w}" height="24" rx="12" fill="${z.cor}"/><text x="${14 + w / 2}" y="${y0 + 22}" text-anchor="middle" class="fzona">${txt}</text>`; };
  let c = pe ? faixa(4, 100, 'entrada', 'ENTRADA') + faixa(104, yr, 'regra', 'REGRA') + faixa(yr + 4, H - 4, 'saida', 'SAÍDA')
    : zona(8, 210, 'entrada', 'ENTRADA') + zona(220, m.visual ? 690 : 892, 'regra', 'REGRA: estados') + (m.visual ? zona(700, 892, 'saida', 'SAÍDA') : '');
  const ne = m.entradas.length, le = Math.min(200, (532 - (ne - 1) * 8) / ne);
  m.entradas.forEach((e, k) => {
    const x = pe ? 280 + (k - (ne - 1) / 2) * (le + 8) - le / 2 : 28, y = pe ? 38 : 70 + k * 74, w = pe ? le : 162, h = pe ? 54 : 58;
    c += `<g class="mentr${op.clicavel ? ' clicavel' : ''}" data-e="${e}" role="button" tabindex="${op.clicavel ? 0 : -1}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${COR.teal}" stroke="#fff" stroke-width="3"/><text x="${x + w / 2}" y="${y + h / 2 + 7}" text-anchor="middle" style="font:900 ${e.length > 9 ? 16 : 20}px var(--ui);fill:#fff">${e}</text></g>`;
  });
  m.setas.forEach(sa => {
    const a = est[sa.de], b = est[sa.para], ativa = st.ultSeta && st.ultSeta.de === sa.de && st.ultSeta.para === sa.para;
    if (some(sa.de)) return;
    c += setaEstados(a, b, sa.cond, ativa, m.setas.some(o => o.de === sa.para && o.para === sa.de) ? 56 : 0);
  });
  // cada bolinha leva o desenho do momento dela; as que o aluno ainda não viu ficam com "?"
  m.estados.forEach(e => {
    if (some(e.id)) { c += `<circle cx="${e.x}" cy="${e.y}" r="52" fill="#fff" fill-opacity=".7" stroke="#b79ae0" stroke-width="4" stroke-dasharray="9 8"/><text x="${e.x}" y="${e.y + 16}" text-anchor="middle" style="font:900 44px var(--ui);fill:#b79ae0">?</text>`; return; }
    const on = e.id === atual, mini = m.visual && m.visual !== 'cadeado', art = mini ? saidaEstado(m.visual, e.saida).replace(/<text[^>]*>[^<]*<\/text>/g, '') : '';
    c += `<g${on ? ' class="estado-on"' : ''}><circle cx="${e.x}" cy="${e.y}" r="52" fill="${on ? '#fff4c2' : '#fff'}" stroke="${on ? '#ff8a00' : '#8b4fd8'}" stroke-width="${on ? 7 : 4}"/>${mini ? `<g transform="translate(${e.x},${e.y - 13}) scale(.27)">${art}</g>` : ''}<text x="${e.x}" y="${e.y + (mini ? 32 : 7)}" text-anchor="middle" style="font:900 ${mini ? (e.nome.length > 7 ? 13 : 15) : e.nome.length > 6 ? 15 : 19}px var(--ui);fill:#103765">${e.nome}</text></g>`;
  });
  { const e = est[atual], cima = est0.find(x => x.id === atual).y < 230 && !(m0.visual === 'porta' && atual === 'A'), yy = cima ? e.y - 82 : e.y + 59; c += `<g><rect x="${e.x - 71}" y="${yy}" width="142" height="26" rx="13" fill="#ff8a00"/><text x="${e.x}" y="${yy + 19}" text-anchor="middle" style="font:900 16px var(--ui);fill:#fff">você está aqui</text></g>`; }
  if (m.inicio && !t.descobre && !(m.inicioDe === 'cima' && atual === m.inicio)) { const e = est[m.inicio];
    if (m.inicioDe !== 'cima') { const l = pe ? 78 : 104; c += `<path d="M${e.x - l},${e.y} H${e.x - 58}" stroke="#103765" stroke-width="4"/><path d="M${e.x - 56},${e.y} l-14,-8 v16z" fill="#103765"/><text x="${e.x - l - (pe ? 34 : 0)}" y="${e.y - 14}" style="font:800 14px var(--ui);fill:#52749b">começo</text>`; }
    else { const l = pe ? 76 : 100; c += `<path d="M${e.x},${e.y - l} V${e.y - 58}" stroke="#103765" stroke-width="4"/><path d="M${e.x},${e.y - 56} l-8,-14 h16z" fill="#103765"/><text x="${e.x + 10}" y="${e.y - l + 8}" style="font:800 16px var(--ui);fill:#52749b">começo</text>`; } }
  if (m.senao) c += `<text x="${cx0}" y="${pe ? yr - 12 : 430}" text-anchor="middle" style="font:800 ${pe ? 18 : 16}px var(--ui);fill:#8b4fd8">tecla errada volta para o ${est[m.senao].nome}</text>`;
  if (st.nada) c += `<rect x="${cx0 - 175}" y="${pe ? 106 : 38}" width="350" height="30" rx="15" fill="#fff" stroke="#e0475a" stroke-width="2"/><text x="${cx0}" y="${pe ? 127 : 59}" text-anchor="middle" style="font:900 16px var(--ui);fill:#e0475a">${st.falta ? (st.falta === 1 ? `falta 1 "${st.nada}"` : `faltam ${st.falta} "${st.nada}"`) : `sem seta "${st.nada}": nada mudou`}</text>`;
  if (m.visual) c += pe ? `<text x="300" y="${yr + 40}" text-anchor="middle" style="font:900 26px var(--ui);fill:#148a32">${VISTXT[m.visual][est[atual].saida]}</text>` : `<g transform="translate(796,240)">${saidaEstado(m.visual, est[atual].saida)}</g>`;
  if (op.mao) { const k = m.entradas.indexOf(op.mao); c += pe ? maoEm(280 + (k - (ne - 1) / 2) * (le + 8) + 10, 66) : maoEm(110, 100 + k * 74); }
  return `<svg viewBox="0 0 ${L} ${H}" class="mcirc mmaq${pe ? ' empe' : ''}" role="img" aria-label="Máquina de estados">${c}</svg>`;
}
function acaoMaq(e) {
  const t = estado.t, st = estado.maq; if (!st || estado.resp || estado.bloqueio) return;
  const m = t.maq, sa = m.setas.find(x => x.de === st.estado && x.cond.replace(/^\d× /, '').split(' ou ').includes(e));
  st.nada = null; st.falta = 0;
  const precisa = sa && sa.vezes && sa.vezes[e];
  if (precisa) { st.cont = (st.cont || 0) + 1; if (st.cont < precisa) { st.nada = e; st.falta = precisa - st.cont; tocar('tique'); st.hist.push(st.estado); st.passos++; estado.mexeu++; return render(); } }
  if (sa) { st.estado = sa.para; st.ultSeta = sa; st.cont = 0; tocar('clique'); }
  else if (m.senao) { st.estado = m.senao; st.ultSeta = null; tocar('desliga'); }
  else { st.nada = e; st.ultSeta = null; tocar('erro'); }
  st.hist.push(st.estado); st.passos++; estado.mexeu++;
  if (t.alvo({ estado: st.estado, hist: st.hist, passos: st.passos, ultimo: e })) { estado.bloqueio = true; render(); setTimeout(() => responder(true), 600); } else render();
}
window.__maq = () => estado.t.sol;
// ---------- a placa Tang Primer 20K e a grade de pinos (tela "achar": clique na peça certa) ----------
window.__achar = () => estado.t.certo;
// ---------- tela "cpu": o processador inteiro (módulo 15) ----------
// Instruções (valor imediato, 4 bits): LDA n, LDB n, ADD, OUT, JMP n. Cada uma leva 3 pulsos: BUSCA, DECODIFICA, EXECUTA.
const SIGNIF = { LDA: n => `coloca ${n} no A`, LDB: n => `coloca ${n} no B`, ADD: () => 'A recebe A + B', OUT: () => 'mostra o A no display', JMP: n => `pula para a linha ${n}` };
const partesIns = s => { const [op, n] = String(s).split(' '); return { op, n: n === undefined ? null : Number(n) }; };
const novoCpu = (ini = {}) => ({ pc: 0, ir: null, a: 0, b: 0, out: null, fase: 0, etapa: null, passos: 0, saltos: 0, outs: [], parou: false, ...ini });
function passoCpu(st, prog) {
  st.anim = null; st.antes = { a: st.a, b: st.b, out: st.out };
  if (st.fase === 0) { const ins = prog[st.pc]; if (!ins) { st.parou = true; st.etapa = null; return; } st.ir = ins; st.etapa = 'BUSCA'; st.fase = 1; st.anim = 'busca'; }
  else if (st.fase === 1) { st.etapa = 'DECODIFICA'; st.fase = 2; st.anim = 'decod'; }
  else { const { op, n } = partesIns(st.ir); st.etapa = 'EXECUTA'; st.fase = 0; st.anim = op;
    if (op === 'LDA') st.a = n; else if (op === 'LDB') st.b = n; else if (op === 'ADD') { st.ula = [st.a, st.b, (st.a + st.b) % 16]; st.a = st.ula[2]; } else if (op === 'OUT') { st.out = st.a; st.outs.push(st.a); }
    if (op === 'JMP') { st.pc = n; st.saltos++; } else st.pc++; }
  st.passos++;
}
// As mesmas peças em dois arranjos: deitado (computador) e em pé (celular)
const CPU_MAPA = {
  deitado: { w: 1000, h: 560, zonas: [[10, 250, 6, 552], [262, 820, 6, 552], [832, 992, 6, 552]], linha: 50,
    p: { clock: [30, 40, 200, 146], ram: [30, 196, 200, 346], pc: [290, 40, 190, 100], ctrl: [290, 190, 250, 200], a: [610, 40, 190, 100], b: [610, 190, 190, 100], ula: [610, 340, 190, 130], out: [842, 170, 142, 170] },
    f: { busca: 'M230,330 H290', pc: 'M385,140 V165 H244 V246 H230', LDA: 'M540,230 H575 V90 H610', LDB: 'M540,250 H610', addA: 'M705,140 V165 H590 V380 H610', addB: 'M705,290 V340', addR: 'M800,405 H818 V20 H705 V40', OUT: 'M800,90 H825 V255 H842', JMP: 'M330,190 V140' } },
  pe: { w: 600, h: 804, zonas: [[6, 594, 6, 306], [6, 594, 314, 650], [6, 594, 658, 798]], linha: 34,
    p: { clock: [20, 44, 190, 120], ram: [226, 44, 354, 252], pc: [20, 350, 190, 110], ctrl: [226, 350, 354, 150], a: [20, 534, 176, 100], b: [212, 534, 176, 100], ula: [404, 534, 176, 100], out: [20, 692, 560, 96] },
    f: { busca: 'M470,296 V350', pc: 'M60,350 V310 H240 V296', LDA: 'M300,500 V516 H90 V534', LDB: 'M300,500 V534', addA: 'M108,634 V644 H520 V634', addB: 'M388,584 H404', addR: 'M492,534 V516 H108 V534', OUT: 'M60,634 V692', JMP: 'M226,400 H210' } },
};
const CPU_NOME = { clock: 'CLOCK (dá os pulsos)', ram: 'RAM (o programa)', pc: 'PC (diz a linha)', ctrl: 'CONTROLE (lê a linha)', a: 'A (guarda)', b: 'B (guarda)', ula: 'ULA (soma)', out: 'OUT (display)' };
const CPU_NOME_PE = { ...CPU_NOME, clock: 'CLOCK (pulsos)' };
const CPU_LINHAS = 6;
function desenharCpu(prog, st, op = {}) {
  const T = (x, y, s, tam = 20, cor = '#103765', peso = 800, anc = 'middle', fam = 'var(--ui)') => `<text x="${x}" y="${y}" text-anchor="${anc}" style="font:${peso} ${tam}px ${fam};fill:${cor}">${s}</text>`;
  const MONO = 'ui-monospace,Consolas,Menlo,monospace', pe = op.pe ?? emPe(), L = CPU_MAPA[pe ? 'pe' : 'deitado'], P = L.p, meio = id => [P[id][0] + P[id][2] / 2, P[id][1] + P[id][3] / 2 + 12];
  const foco = new Set([].concat(op.foco || []));
  const ativos = new Set({ busca: ['pc', 'ram', 'ctrl'], decod: ['ctrl'], LDA: ['ctrl', 'a'], LDB: ['ctrl', 'b'], ADD: ['a', 'b', 'ula'], OUT: ['a', 'out'], JMP: ['ctrl', 'pc'] }[st.anim] || []);
  if (partesIns(st.anim || '').op in SIGNIF) ativos.add('pc'); // no EXECUTA, o PC também muda
  const viva = !op.estatico && !op.fixo && st.anim, chega = st.anim === 'ADD' ? 2.1 : 1;
  // o número novo só aparece quando chega à peça
  const troca = (velho, novo) => (viva && velho !== novo ? `<g>${velho}<set attributeName="opacity" to="0" begin="${chega}s" fill="freeze"/></g><g opacity="0">${novo}<set attributeName="opacity" to="1" begin="${chega}s" fill="freeze"/></g>` : novo), antes = st.antes || st;
  // uma parte acesa por vez: o resto esmaece
  const algum = foco.size || ativos.size, aceso = id => foco.has(id) || ativos.has(id);
  const caixa = (id, corpo, fundo = '#fff', borda = '#8b4fd8') => { const [x, y, w, h] = P[id], sel = op.sel === id, ok = op.mostra && op.certo === id, brilha = aceso(id) || sel || ok;
    const nome = op.semNomes && !ok ? '?' : op.nomeCurto && !ok ? CPU_NOME[id].split(' ')[0] : (pe ? CPU_NOME_PE : CPU_NOME)[id], tam = Math.min(pe ? 22 : 18, (w - 14) / (nome.length * 0.56));
    return `<g class="cpeca${op.clicavel ? ' clicavel' : ''}" data-p="${id}" opacity="${algum && !brilha ? 0.35 : 1}" ${op.clicavel ? 'role="button" tabindex="0"' : ''}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${sel || ok ? '#fff4c2' : fundo}" stroke="${brilha ? '#ff8a00' : borda}" stroke-width="${brilha ? 7 : 4}" ${brilha && !op.estatico ? 'class="cbrilha"' : ''}/>${T(x + w / 2, y + 27, nome, tam, '#3d5f86', 900)}${corpo}</g>`; };
  let c = ['entrada', 'regra', 'saida'].map((z, k) => faixaZona(...L.zonas[k], z, z === 'regra' ? 'REGRA' : undefined)).join('');
  const usa = { busca: ['busca', 'pc'], LDA: ['LDA'], LDB: ['LDB'], ADD: ['addA', 'addB', 'addR'], OUT: ['OUT'], JMP: ['JMP'] }[st.anim] || [];
  c += Object.entries(L.f).sort(([k]) => (usa.includes(k) ? 1 : -1)).map(([k, d]) => `<path d="${d}" fill="none" stroke="${usa.includes(k) ? '#ff8a00' : '#c9d3de'}" stroke-width="${usa.includes(k) ? 8 : 5}" stroke-linecap="round" stroke-linejoin="round" ${usa.length && !usa.includes(k) ? 'opacity=".4"' : ''}/>`).join('');
  const [cx, cy, cw] = P.clock, oy = cy + (pe ? 96 : 84);
  c += caixa('clock', `<path d="M${cx + 20},${oy} h18 v-28 h18 v28 h18 v-28 h18 v28 h18 v-28 h18 v28 h18" fill="none" stroke="#0097a7" stroke-width="5"/>${op.estatico ? '' : T(cx + cw - 12, oy, st.passos, 22, '#0097a7', 900, 'end')}`, '#fff', '#0097a7');
  const [rx, ry, rw] = P.ram, lh = L.linha, cheias = prog.filter(Boolean).length;
  c += caixa('ram', Array.from({ length: CPU_LINHAS }, (_, k) => prog[k] || null).map((ins, k) => { const y = ry + 38 + k * lh, aqui = st.pc === k, h = lh - 6, by = y + h / 2 + 8, t = pe ? 23 : 25;
    return `<g class="cram${op.editavel ? ' clicavel' : ''}" data-l="${k}"><rect x="${rx + 10}" y="${y}" width="${rw - 20}" height="${h}" rx="8" fill="${aqui ? '#ffe2bd' : ins ? '#f3f7fb' : '#fafcfe'}" stroke="${aqui ? '#ff8a00' : '#d6e2ee'}" stroke-width="${aqui ? 3 : 1.5}" ${op.editavel && !ins && cheias === k ? 'stroke-dasharray="6 4"' : ''}/>${T(rx + 28, by, k, 19, '#6b7f96')}${T(rx + 50, by, ins || (op.editavel ? '…' : ''), t, '#103765', 800, 'start', MONO)}${aqui ? T(rx + rw - 18, by, '◀', 18, '#ff8a00', 900, 'end') : ''}</g>`; }).join(''), '#fff', '#2f80ed');
  c += caixa('pc', T(P.pc[0] + P.pc[2] / 2, P.pc[1] + (pe ? 80 : 75), `linha ${st.pc}`, 34, '#103765', 900));
  const { op: iop, n } = st.ir ? partesIns(st.ir) : {}, [kx, ky, kw] = P.ctrl, ew = (kw - 24) / 3;
  c += caixa('ctrl', `<rect x="${kx + 20}" y="${ky + 38}" width="${kw - 40}" height="${pe ? 42 : 40}" rx="10" fill="#263445"/>${T(kx + kw / 2, ky + (pe ? 68 : 67), st.ir || '...', 28, '#7fdbff', 900, 'middle', MONO)}` +
    ['BUSCA', 'DECODIFICA', 'EXECUTA'].map((e, k) => { const on = st.etapa === e, [ex, ey, w, h] = pe ? [kx + 12 + k * ew, ky + 88, ew - 4, 30] : [kx + 40, ky + 86 + k * 28, kw - 80, 25]; return `<rect x="${ex}" y="${ey}" width="${w}" height="${h}" rx="12" fill="${on ? '#ff8a00' : '#eef2f7'}"/>${T(ex + w / 2, ey + h - 7, e, pe ? 14.5 : 16, on ? '#fff' : '#6b7f96', 900)}`; }).join('') +
    (st.ir && st.fase !== 1 && st.etapa ? T(kx + kw / 2, ky + (pe ? 142 : 189), SIGNIF[iop] ? SIGNIF[iop](n) : '', pe ? 19 : 18, '#5b2fa8', 900) : ''));
  for (const r of ['a', 'b']) c += caixa(r, troca(...[antes, st].map(s => T(P[r][0] + P[r][2] / 2, P[r][1] + 78, `${r.toUpperCase()} = ${s[r]}`, 36, '#103765', 900, 'middle', MONO))));
  const [ux, uy, uw] = P.ula;
  c += caixa('ula', pe ? T(ux + uw / 2, uy + 76, st.ula ? `${st.ula[0]}+${st.ula[1]}=${st.ula[2]}` : 'A + B', 30, '#5b2fa8', 900, 'middle', MONO) : T(ux + uw / 2, uy + 72, st.ula ? `${st.ula[0]} + ${st.ula[1]}` : 'A + B', 30, '#5b2fa8', 900, 'middle', MONO) + T(ux + uw / 2, uy + 110, `= ${st.ula ? st.ula[2] : '?'}`, 28, '#5b2fa8', 900, 'middle', MONO));
  const [ox, oy2, ow] = P.out, visor = v => T(...(pe ? [ox + ow / 2, oy2 + 79] : [913, 292]), v === null ? '–' : v, pe ? 50 : 70, v === null ? '#8a5a5a' : '#ff5a4a', 900, 'middle', MONO);
  c += caixa('out', `<rect ${pe ? `x="${ox + ow / 2 - 80}" y="${oy2 + 34}" width="160" height="54"` : 'x="864" y="210" width="98" height="110"'} rx="12" fill="#1d1414"/>${troca(visor(antes.out), visor(st.out))}`, '#fff', '#148a32');
  // botões do clock: no celular em pé, o PULSO fica no rodapé, perto do dedo
  if (!op.estatico) {
    if (!pe) c += `<g class="cpulso${op.parado ? '' : ' clicavel'}" role="button" tabindex="0"><rect x="40" y="136" width="${op.zerar ? 112 : 180}" height="44" rx="14" fill="${op.parado ? '#a9b6c3' : '#ff8a00'}" stroke="${op.parado ? '#8a9bb0' : '#c96a00'}" stroke-width="3"/>${T(op.zerar ? 96 : 130, 166, 'PULSO', 22, '#fff', 900)}</g>`;
    if (op.zerar) { const [zx, zy, zw, zh] = pe ? [40, 200, 150, 60] : [158, 136, 62, 44]; c += `<g class="czerar clicavel" role="button" tabindex="0"><rect x="${zx}" y="${zy}" width="${zw}" height="${zh}" rx="14" fill="#fff" stroke="#e2467f" stroke-width="3"/>${T(zx + zw / 2, zy + zh / 2 + 7, 'ZERAR', pe ? 24 : 15, '#c9306a', 900)}</g>`; }
    if (op.mao && !pe) c += maoEm(130, 166);
  }
  // o número viaja pelo fio, de uma peça para a outra (só na tela, não nas figuras paradas)
  const voa = (txt, fio, atraso = 0) => { const w = String(txt).length * 16 + 34; return `<g opacity="0"><set attributeName="opacity" to="1" begin="${atraso}s" fill="freeze"/><animateMotion path="${L.f[fio]}" begin="${atraso}s" dur="1s" fill="freeze"/><set attributeName="opacity" to="0" begin="${atraso + 1.05}s" fill="freeze"/><rect x="${-w / 2}" y="-21" width="${w}" height="42" rx="21" fill="#ff8a00" stroke="#fff" stroke-width="4"/>${T(0, 9, txt, 26, '#fff', 900, 'middle', MONO)}</g>`; };
  if (viva) { const u = st.ula; c += ({ busca: () => voa(st.ir, 'busca'), LDA: () => voa(st.a, 'LDA'), LDB: () => voa(st.b, 'LDB'), ADD: () => voa(u[0], 'addA') + voa(u[1], 'addB') + voa(u[2], 'addR', 1.1), OUT: () => voa(st.out, 'OUT'), JMP: () => voa(st.pc, 'JMP') }[st.anim] || (() => ''))(); }
  // figura de cartão: só o pedaço da CPU de que se fala, bem grande
  if (op.recorta && foco.size) {
    const cx4 = [...foco].map(id => P[id]), m = 26, x = Math.min(...cx4.map(b => b[0])) - m, y = Math.min(...cx4.map(b => b[1])) - m, w = Math.max(...cx4.map(b => b[0] + b[2])) + m - x, h = Math.max(...cx4.map(b => b[1] + b[3])) + m - y;
    return `<svg viewBox="${x} ${y} ${w} ${h}" style="--r:${(w / h).toFixed(3)};--w:${w}" class="mcpu corte" role="img" aria-label="Parte da CPU">${c}</svg>`;
  }
  return `<svg viewBox="0 0 ${L.w} ${L.h}" class="mcpu${pe ? ' empe' : ''}" role="img" aria-label="A CPU">${c}</svg>`;
}
// a legenda conta, em uma frase, o que o último pulso fez
function legendaCpu(t, st) {
  if (!st.passos) return t.modo === 'programa' ? '' : `Dê um pulso: vamos rodar a linha ${st.pc}.`;
  if (st.parou) return 'Não há mais linhas para rodar.';
  const { n } = partesIns(st.ir), prox = ` PC: linha ${st.pc}.`;
  return { busca: `BUSCA: o CONTROLE pega a linha ${st.pc}.`, decod: `DECODIFICA: o CONTROLE entende ${st.ir}.`, LDA: `EXECUTA: o ${n} vai para o A.${prox}`, LDB: `EXECUTA: o ${n} vai para o B.${prox}`, ADD: st.ula ? `EXECUTA: a ULA soma ${st.ula[0]} + ${st.ula[1]}. O A recebe ${st.ula[2]}.${prox}` : '', OUT: `EXECUTA: o OUT mostra ${st.out}.${prox}`, JMP: `EXECUTA: o PC vai para a linha ${n}.` }[st.anim] || '';
}
function telaCpu(t) {
  const st = estado.cpu, prog = estado.prog, editavel = t.modo === 'programa' && st.passos === 0 && !estado.resp;
  const svg = desenharCpu(prog, st, { clicavel: t.modo === 'achar' && !estado.resp, sel: estado.sel, certo: t.certo, mostra: estado.resp === 'ok', semNomes: t.semNomes, nomeCurto: t.modo === 'achar', fixo: !!estado.resp, foco: t.foco, editavel, estatico: t.modo === 'achar', zerar: t.modo === 'programa', mao: t.modo === 'pulso' && !st.passos && t.mao, parado: !!estado.resp || estado.bloqueio || (t.modo === 'programa' && !prog.some(Boolean)) });
  const cheia = prog.filter(Boolean).length >= CPU_LINHAS, leg = t.modo === 'achar' ? '' : legendaCpu(t, st);
  const pal = editavel ? `<div class="pcpupal">${t.paleta.map((p, i) => `<button class="cpal${t.guiar && t.sol[prog.length] === i ? ' proxima' : ''}" data-i="${i}" ${cheia ? 'disabled' : ''}>${p}</button>`).join('')}<button class="cpal limpa" data-i="-1" ${prog.some(Boolean) ? '' : 'disabled'}>apagar tudo</button></div>` : '';
  return `<div class="ppalco pcpu">${svg}${leg ? `<div class="pcodnota tem">${leg}</div>` : ''}${pal}</div>`;
}
function reiniciarCpu() { const t = estado.t; estado.cpu = novoCpu(t.ini); estado.prog = t.modo === 'programa' ? (estado.prog || []) : [...(t.prog || [])]; }
function pulsoCpu() {
  const t = estado.t; if (estado.resp || estado.bloqueio || t.modo === 'achar') return;
  if (t.modo === 'programa' && !estado.prog.some(Boolean)) return;
  passoCpu(estado.cpu, estado.prog); tocar(estado.cpu.parou ? 'desliga' : 'tique');
  const st = estado.cpu;
  if (t.alvo(st)) { render(); estado.bloqueio = true; setTimeout(() => { estado.bloqueio = false; if (estado.t === t) responder(true); }, st.anim === 'ADD' ? 2400 : 1500); return; }
  if (st.parou || st.passos > 45 || (t.falha && t.falha(st))) { render(); estado.bloqueio = true; setTimeout(() => { estado.bloqueio = false; if (estado.t === t) responder(false); }, 700); return; }
  render();
}
function paletaCpu(i) {
  const t = estado.t; if (estado.resp || estado.cpu.passos) return; tocar('clique');
  if (i < 0) estado.prog = []; else if (estado.prog.length < CPU_LINHAS) estado.prog.push(t.paleta[i]);
  render();
}
function apagarLinhaCpu(k) { if (estado.resp || estado.cpu.passos || !estado.prog[k]) return; tocar('clique'); estado.prog.splice(k, 1); render(); }
window.__cpu = () => { const t = estado.t; return { modo: t.modo, certo: t.certo, sol: t.sol }; };
// ---------- tela "codigo": o Verilog ao lado do circuito (módulo 14) ----------
const ZCOD = { e: ZONA.entrada, r: ZONA.regra, s: ZONA.saida };
const NOME_OP = { '&': 'E (AND)', '|': 'OU (OR)', '^': 'OU exclusivo (XOR)', '~': 'NÃO (NOT)' };
const escHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const PALAVRAS = /\b(module|endmodule|input|output|wire|reg|assign|always|posedge|IO_LOC)\b/g;
function corCodigo(txt, lac) {
  const partes = txt.split('▢').map(p => { const [cod, com] = p.split('//'); return escHtml(cod).replace(PALAVRAS, '<b class="ckw">$1</b>').replace(/(\[\d+(?::\d+)?\]|\b\d+\b)/g, '<i class="cnum">$1</i>') + (com !== undefined ? `<span class="ccom">//${escHtml(com)}</span>` : ''); });
  return partes.join(`<span class="clac${lac ? '' : ' vazia'}">${lac ? escHtml(lac) : '?'}</span>`);
}
function cartaoCodigo(cod, op = {}) {
  const certos = [].concat(op.certo ?? []);
  const algumaZ = cod.linhas.some(([, z], i) => z && (op.zonas || (op.mostra && certos.includes(i))));
  return `<div class="pcod${op.clicavel ? ' clicavel' : ''}${algumaZ ? '' : ' semz'}"><div class="pcodtit">${cod.titulo || 'código Verilog'}</div><ol class="pcodl">${cod.linhas.map(([txt, z, nota], i) => {
    if (op.some && op.some(cod.linhas[i])) return '<li class="cl falta"><span class="cztag"></span><code> </code></li>';
    const sel = op.sel === i || (op.nova && cod.linhas[i][3] === op.nova), ok = op.mostra && certos.includes(i), mostraZ = z && (op.zonas || ok), Z = ZCOD[z];
    return `<li class="cl${op.clicavel ? ' clicavel' : ''}${sel ? ' sel' : ''}${ok ? ' ok' : ''}" data-l="${i}" ${mostraZ ? `style="--zc:${Z.cor}"` : ''} ${op.clicavel ? 'role="button" tabindex="0"' : ''}><span class="cztag">${mostraZ ? Z.nome.replace(' (lógica)', '') : ''}</span><code>${corCodigo(txt, op.lac)}</code></li>`;
  }).join('')}</ol></div>`;
}
const valorExpr = (expr, v) => { try { return Function(...Object.keys(v), `return (${expr}) & 1`)(...Object.values(v)) & 1; } catch { return 0; } };
const PORTA_DE = { '&': 'and', '|': 'or', '^': 'xor', '~': 'not' };
// o circuito ao lado do código. op.foco: peça que brilha (as outras esmaecem); op.toca: a peça que brilha pode ser pressionada
function simCodigo(sim, st, lac, op = {}) {
  const lig = v => (v ? COR.um : COR.zero), foco = op.foco || null;
  const fio = (x1, y1, x2, y2, on) => `<path d="M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}" fill="none" stroke="${lig(on)}" stroke-width="7" stroke-linecap="round"/>`;
  const led = (x, y, on, rot) => em(x, y + 6, 1.25, ledArte(on ? 1 : 0)) + `<text x="${x}" y="${y + 88}" text-anchor="middle" style="font:900 20px var(--ui);fill:#148a32">${rot} = ${on ? 1 : 0}</text>`;
  const ativo = op.clicavel ? ' clicavel' : '';
  // cada peça do circuito tem um nome (o mesmo das linhas do código) e uma moldura para brilhar
  const peca = (id, [x, y, w, h], corpo) => { const on = foco === id, toca = on && op.toca, feita = op.feitas && op.feitas.has(id), nova = op.nova === id; return `<g class="cpeca${toca ? ' clicavel' : ''}" data-p="${id}" ${toca ? 'role="button" tabindex="0"' : ''} opacity="${foco && !on && !feita && foco !== 'caixa' && foco !== 'fim' ? 0.28 : 1}">${nova ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${id === 'bit' ? 'none' : '#fff4c2'}" stroke="#ff8a00" stroke-width="5"/>` : ''}${on ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${id === 'bit' ? '#fff4c200' : '#fff4c2'}" stroke="#ff8a00" stroke-width="5" stroke-dasharray="13 8" class="vdica"/>` : ''}${corpo}</g>`; };
  const caixa = foco === 'caixa' || foco === 'fim';
  let c = (caixa ? `<g class="cpeca clicavel" data-p="${foco}" role="button" tabindex="0"><rect x="4" y="4" width="532" height="332" rx="22" fill="#fff4c2" stroke="#ff8a00" stroke-width="8" stroke-dasharray="16 9" class="vdica"/></g><g style="pointer-events:none">` : '<g>') + faixaZona(14, 164, 14, 326, 'entrada') + faixaZona(172, 380, 14, 326, 'regra', 'REGRA') + faixaZona(388, 526, 14, 326, 'saida');
  const fecha = () => { let m = ''; if (op.mao && foco) { const p = { a: [90, 120], b: [90, 220], clk: [90, 166], cont: [276, 160], soma: [276, 262], bit: [386, 160], regra: [276, 170], led: [458, 160], caixa: [262, 262], fim: [262, 262] }[foco]; if (p) m = maoEm(...p); } return `<svg viewBox="0 0 540 340" class="mcodsim" role="img" aria-label="Circuito">${c}</g>${m}</svg>`; };
  if (sim.tipo === 'cont') {
    const n = sim.n || 4, bit = String(sim.bit).includes('▢') ? (lac === null ? null : Number(lac)) : Number(sim.bit), v = st.cont, out = bit === null ? 0 : (v >> bit) & 1, w = 172 / n, bx = bit === null ? 0 : 190 + (n - 1 - bit) * w + w / 2 - 3;
    c += fio(144, 167, 188, 167, false) + peca('clk', [22, 112, 134, 128], `<g class="cpulso${ativo}" role="button" tabindex="0"><rect x="32" y="130" width="112" height="64" rx="18" fill="${COR.teal}"/><path d="M44,174 h9 v-22 h11 v22 h9" stroke="#fff" stroke-width="4" fill="none"/><text x="110" y="168" text-anchor="middle" style="font:900 16px var(--ui);fill:#fff">PULSO</text></g><text x="88" y="222" text-anchor="middle" style="font:900 19px var(--ui);fill:#2f80ed">clk</text>`);
    c += peca('cont', [180, 78, 192, 146], `<text x="276" y="108" text-anchor="middle" style="font:900 22px var(--ui);fill:#5b2fa8">cont = ${v}</text>${Array.from({ length: n }, (_, i) => { const k = n - 1 - i, x = 190 + i * w, b = (v >> k) & 1, liga = k === bit; return `<rect x="${x}" y="126" width="${w - 6}" height="58" rx="10" fill="${lig(b)}" stroke="${liga ? '#263445' : '#fff'}" stroke-width="${liga ? 5 : 3}"/><text x="${x + (w - 6) / 2}" y="165" text-anchor="middle" style="font:900 27px var(--ui);fill:#fff">${b}</text><text x="${x + (w - 6) / 2}" y="207" text-anchor="middle" style="font:900 15px var(--ui);fill:${liga ? '#263445' : '#6b5a8f'}">[${k}]</text>`; }).join('')}`);
    c += peca('soma', [184, 232, 184, 60], `<rect x="196" y="240" width="160" height="42" rx="14" fill="#8b4fd8"/><text x="276" y="268" text-anchor="middle" style="font:900 18px var(--ui);fill:#fff">a cada pulso: +1</text>`);
    c += peca('bit', [bit === null ? 372 : bx - 12, 62, bit === null ? 40 : 438 - bx, 118], bit === null ? '' : `<path d="M${bx},126 V74 H384 V160 H424" fill="none" stroke="${lig(out)}" stroke-width="6" stroke-linejoin="round"/>`);
    c += peca('led', [396, 104, 124, 152], led(458, 150, out, 'led'));
    if (bit === null) c += `<text x="458" y="288" text-anchor="middle" style="font:900 16px var(--ui);fill:#d96a00">qual bit?</text>`;
    return fecha();
  }
  const ents = sim.ent, expr = sim.expr.includes('▢') ? (lac === null ? null : sim.expr.replace('▢', lac)) : sim.expr, out = expr === null ? 0 : valorExpr(expr, st.v);
  const ys = ents.map((_, k) => 170 + (k - (ents.length - 1) / 2) * (ents.length > 2 ? 86 : 100));
  ents.forEach((nm, k) => { const b = st.v[nm];
    c += fio(142, ys[k], 192, 170 + (k - (ents.length - 1) / 2) * 34, b) + peca(nm, [20, ys[k] - 42, 134, 84], `<g class="csw${ativo}" data-v="${nm}" role="button" tabindex="0"><rect x="30" y="${ys[k] - 32}" width="114" height="64" rx="18" fill="${lig(b)}" stroke="#fff" stroke-width="4"/><text x="87" y="${ys[k] + 9}" text-anchor="middle" style="font:900 25px var(--ui);fill:#fff">${nm} = ${b}</text></g>`); });
  const mostra = expr === null ? sim.expr.replace('▢', '?') : expr, nome = Object.keys(NOME_OP).filter(s => mostra.includes(s)), uma = nome.length === 1;
  c += fio(362, 170, 424, 164, out) + peca('regra', [180, 86, 192, 168], `<rect x="190" y="96" width="172" height="148" rx="18" fill="#fff" stroke="#8b4fd8" stroke-width="4"/>${uma ? `<g transform="translate(276,140) scale(1.15)">${simbolo(PORTA_DE[nome[0]], COR[PORTA_DE[nome[0]]])}</g>` : ''}<text x="276" y="${uma ? 202 : 178}" text-anchor="middle" style="font:900 ${mostra.length > 9 ? 19 : 27}px var(--mono,monospace);fill:#5b2fa8">${escHtml(mostra)}</text>${uma ? `<text x="276" y="230" text-anchor="middle" style="font:800 16px var(--ui);fill:#6b5a8f">${NOME_OP[nome[0]]}</text>` : ''}`);
  c += peca('led', [396, 104, 124, 152], led(458, 150, out, 'led'));
  return fecha();
}
// ao escolher uma linha, a peça dela brilha no circuito; no modo 'nasce', cada peça pressionada vira uma linha
const pecaDaLinha = (cod, i) => { const l = i === null || i === undefined ? null : cod.linhas[i]; return (l && l[3]) || null; };
const passosNasce = t => t.passos || ['caixa', ...t.cod.sim.ent, 'led', 'regra', 'fim'];
function telaCodigo(t) {
  const lac = t.modo === 'lacuna' ? estado.sel : null, nasce = t.modo === 'nasce', st = estado.cod, ps = nasce ? passosNasce(t) : [], feitas = new Set(ps.slice(0, st.k)), ultima = nasce && st.k ? ps[st.k - 1] : null;
  const sel = t.modo === 'linha' ? estado.sel : nasce && ultima ? t.cod.linhas.findIndex(l => l[3] === ultima) : null;
  const op = { clicavel: t.modo === 'linha' && !estado.resp, sel, certo: nasce ? [] : t.certo, mostra: estado.resp === 'ok' || (t.modo === 'linha' && estado.dica), zonas: nasce || (t.zonas && t.modo !== 'linha'), lac,
    some: nasce ? l => l[3] && !feitas.has(l[3]) : null, nova: ultima };
  const ops = t.modo === 'lacuna' ? `<div class="pcodops">${t.ops.map(o => `<button class="pcop${estado.sel === o ? ' sel' : ''}" data-o="${escHtml(o)}" ${estado.resp ? 'disabled' : ''}>${escHtml(o)}</button>`).join('')}</div>` : '';
  const foco = nasce ? (estado.resp || estado.bloqueio ? null : ps[st.k]) : t.modo === 'linha' && (t.zonas || estado.resp === 'ok') ? pecaDaLinha(t.cod, estado.sel) : null;
  const nota = sel !== null && sel >= 0 && (nasce || t.zonas || estado.resp === 'ok') && t.cod.linhas[sel] ? t.cod.linhas[sel][2] : '', leg = t.modo === 'linha' || nasce ? '' : `<span class="pcodleg">teste aqui: ${t.cod.sim && t.cod.sim.tipo === 'cont' ? 'dê pulsos' : `${toqueTela ? 'toque' : 'clique'} ${t.cod.sim && t.cod.sim.ent.length === 1 ? 'no botão' : 'nos botões'}`}</span>`;
  return `<div class="ppalco pcodwrap m-${t.modo}">${t.cod.fig ? `<div class="pcodsim cfig">${figura(t.cod.fig)}</div>` : ''}${t.cod.sim ? `<div class="pcodsim">${simCodigo(t.cod.sim, st, lac, { clicavel: !nasce && t.modo !== 'linha' && (!estado.resp || estado.resp === 'ok'), foco, feitas: nasce ? feitas : null, nova: ultima, toca: nasce, mao: nasce && st.k < 2 })}${leg}</div>` : ''}<div class="pcodcol">${cartaoCodigo(t.cod, op)}${t.modo === 'linha' || nasce ? `<div class="pcodnota${nota ? ' tem' : ''}">${nota || (nasce ? 'o código aparece aqui' : '')}</div>` : ''}${ops}</div></div>`;
}
function nascerLinha(p) {
  const t = estado.t, st = estado.cod; if (t.tipo !== 'codigo' || t.modo !== 'nasce') return;
  const ps = passosNasce(t); if (estado.resp || estado.bloqueio || p !== ps[st.k]) return;
  st.k++; estado.mexeu++; tocar('clique');
  if (st.k >= ps.length) { estado.bloqueio = true; render(); setTimeout(() => { if (estado.t === t) { estado.bloqueio = false; responder(true); } }, 1200); } else render();
}
function mexerSimCod(nome) {
  const t = estado.t, st = estado.cod; if (estado.resp === 'erro' || estado.bloqueio) return;
  if (nome === 'pulso') { st.cont = (st.cont + 1) % 2 ** (t.cod.sim.n || 4); st.pulsos++; tocar('tique'); } else { st.v[nome] ^= 1; tocar(st.v[nome] ? 'liga' : 'desliga'); }
  if (t.modo === 'testar' && !estado.resp && t.alvo(st, ledCod())) { render(); estado.bloqueio = true; setTimeout(() => { estado.bloqueio = false; if (estado.t === t) responder(true); }, 450); return; }
  render();
}
function ledCod() {
  const t = estado.t, sim = t.cod.sim, st = estado.cod, lac = t.modo === 'lacuna' ? estado.sel : null; if (!sim) return 0;
  if (sim.tipo === 'cont') { const b = String(sim.bit).includes('▢') ? lac : sim.bit; return b === null ? 0 : (st.cont >> Number(b)) & 1; }
  const e = sim.expr.includes('▢') ? (lac === null ? null : sim.expr.replace('▢', lac)) : sim.expr; return e === null ? 0 : valorExpr(e, st.v);
}
window.__codigo = () => { const t = estado.t, sim = t.cod.sim, r = { modo: t.modo, certo: [].concat(t.certo)[0] };
  if (t.modo === 'testar' && sim.tipo === 'cont') { const n = 2 ** (sim.n || 4); for (let k = 1; k <= n; k++) { const c = (estado.cod.cont + k) % n; if (t.alvo({ ...estado.cod, cont: c }, (c >> Number(sim.bit)) & 1)) { r.pulsos = k; break; } } }
  else if (t.modo === 'testar') for (let m = 0; m < 2 ** sim.ent.length; m++) { const v = Object.fromEntries(sim.ent.map((n, k) => [n, (m >> k) & 1])); if (t.alvo({ ...estado.cod, v }, valorExpr(sim.expr, v))) { r.mudar = sim.ent.filter(n => v[n] !== estado.cod.v[n]); break; } }
  return r; };
// ---------- display de 7 segmentos ----------
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', A: 'abcefg', B: 'cdefg', C: 'adef', D: 'bcdeg', E: 'adefg', F: 'aefg' };
const SEGP = { a: [-44, -96, 88, 20], b: [44, -86, 20, 82], c: [44, 6, 20, 82], d: [-44, 88, 88, 20], e: [-64, 6, 20, 82], f: [-64, -86, 20, 82], g: [-44, -10, 88, 20] };
function desenharSeg(acesos, op = {}) {
  return Object.entries(SEGP).map(([k, [x, y, w, h]]) => { const on = acesos.has(k);
    return `<g class="seg${op.clicavel ? ' clicavel' : ''}" data-s="${k}" role="button" tabindex="${op.clicavel ? 0 : -1}"><rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" rx="12" fill="transparent"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${on ? '#ff3b3b' : op.claro ? '#e9dede' : '#3a2626'}" ${on ? 'class="seg-on"' : ''} ${op.clicavel && !on ? 'stroke="#c9a9a9" stroke-width="3" stroke-dasharray="6 5"' : ''}/>${op.letras ? `<text x="${x + w / 2}" y="${y + h / 2 + 7}" text-anchor="middle" style="font:900 20px var(--ui);fill:${on ? '#fff' : '#9a7b7b'}">${k}</text>` : ''}</g>`; }).join('');
}
const segFig = (txt, op = {}) => `<svg viewBox="${-110 - (txt.length - 1) * 90} -140 ${220 + (txt.length - 1) * 180} 280" class="msegfig"><rect x="${-100 - (txt.length - 1) * 90}" y="-130" width="${200 + (txt.length - 1) * 180}" height="260" rx="22" fill="#1d1414"/>${[...txt].map((ch, i) => em((i - (txt.length - 1) / 2) * 180, 0, 1, desenharSeg(new Set(SEG[ch] || ''), op))).join('')}</svg>`;

// ---------- conta em binário: A + B, o aluno acende o resultado ----------
function desenharConta(a, b, n, res, op = {}) {
  const menos = op.sinal === '-', off = menos ? 1 : 0, cols = n + 1, X0 = 150 - off * 110, xDe = j => X0 + j * 110, W = X0 + cols * 110 + (op.dec ? 230 : 30);
  const bitDe = (v, j) => (j === 0 ? null : (v >> (n - j)) & 1);
  let c = '', vai = 0; const carries = Array(cols).fill(0);
  // na soma, o vai-um sobe para a coluna da esquerda; na subtração, a coluna da esquerda empresta um
  for (let j = n; j >= 1; j--) { if (menos) { const d = bitDe(a, j) - bitDe(b, j) - vai; vai = d < 0 ? 1 : 0; } else vai = (bitDe(a, j) + bitDe(b, j) + vai) >> 1; if (j > 1 || !menos) carries[j - 1] = vai; }
  for (let j = 0; j < cols; j++) {
    const x = xDe(j);
    if (j < off) continue;
    if (op.pesos) c += `<text x="${x}" y="32" text-anchor="middle" class="mrot" style="font-size:24px;fill:#d97a00">${2 ** (n - j)}</text>`;
    if (op.vaium && j < n && !menos) c += `<circle cx="${x}" cy="76" r="21" fill="#fff" stroke="#f3c48a" stroke-width="3" stroke-dasharray="6 5"/>`;
    if (op.vaium && j < n) c += (carries[j] ? `<g class="vaium" style="animation-delay:${(n - j) * 0.4}s"><circle cx="${x}" cy="76" r="21" fill="#ff8a00"/><text x="${x}" y="85" text-anchor="middle" style="font:900 24px var(--ui);fill:#fff">1</text></g>` : '');
    if (j > 0) c += em(x, 140, 0.72, bitQ(bitDe(a, j))) + em(x, 214, 0.72, bitQ(bitDe(b, j)));
    if (!res) { c += `<text x="${x}" y="352" text-anchor="middle" class="mpergunta" style="font-size:64px">?</text>`; continue; }
    const v = res[j - off];
    c += `<g class="lamp${op.clicavel ? ' clicavel' : ''}" data-i="${j - off}" ${op.clicavel ? `tabindex="0" role="button" aria-label="Lâmpada da resposta ${j + 1}"` : ''}><rect x="${x - 50}" y="262" width="100" height="160" rx="18" fill="${op.clicavel ? '#ffffff' : 'transparent'}" ${op.clicavel ? 'stroke="#d6e2ee" stroke-width="3"' : ''}/>${lampada(x, 320, v, 0.85)}${em(x, 392, 0.55, bitQ(v))}</g>`;
  }
 const xs = xDe(off);
  if (op.vaium) c += `<text x="${xs - 80}" y="82" text-anchor="middle" style="font:800 16px var(--ui);fill:#ff8a00">${menos ? 'emprestou' : 'vai um'}</text>`;
  c += `<text x="${xs - 80}" y="225" text-anchor="middle" style="font:900 52px var(--ui);fill:#103765">${menos ? '−' : '+'}</text><path d="M${xs - 110},250 H${xDe(n) + 55}" stroke="#103765" stroke-width="5" stroke-linecap="round"/>`;
  const tot = res ? res.reduce((t, v, i) => t + v * 2 ** (res.length - 1 - i), 0) : 0;
  if (op.dec) {
    const xd = xDe(n) + 150;
    c += `<text x="${xd}" y="${140}" text-anchor="middle" class="mrot" style="font-size:30px">${a}</text><text x="${xd}" y="${220}" text-anchor="middle" class="mrot" style="font-size:30px">${menos ? '−' : '+'} ${b}</text><path d="M${xd - 60},250 H${xd + 60}" stroke="#9fb6cc" stroke-width="4"/><text x="${xd}" y="336" text-anchor="middle" style="font:900 44px var(--ui);fill:#d97a00">${op.mini ? (menos ? a - b : a + b) : tot}</text><text x="${xd}" y="372" text-anchor="middle" class="mrot" style="font-size:16px">${op.mini ? '' : 'você acendeu'}</text>`;
  }
  return `<svg viewBox="0 0 ${W} 432" class="mlamp mconta${op.mini ? ' mini' : ''}" role="img" aria-label="Conta em binário: ${a} ${menos ? 'menos' : 'mais'} ${b}">${c}</svg>`;
}

// ---------- memória e clock ----------
function desenharMemo(modo, st, op = {}) {
  // cx, cm, cs: centro de cada zona. No celular em pé as zonas ficam mais estreitas e as peças, maiores
  const pe = emPe(), [cx, cm, cs, L] = pe ? [93, 279, 465, 558] : [150, 450, 750, 900], z = pe ? 0.62 : 1, dY = modo === 'dado';
  const zonas = [['entrada', dY ? ['ENTRADA', ': recebe'] : ['TEMPO', ': clock'], 10], ['regra', ['MEMÓRIA', ': guarda'], 310], ['saida', ['SAÍDA', ': mostra'], 610]];
  let c = zonas.map(([k, [a, b], x]) => faixaZona(x * z, (x + 280) * z, 10, 350, k, pe ? a : a + b)).join('');
  const q = modo === 'conta' ? st.n & 1 : st.q, me = cm - 75, md = cm + 75, bw = pe ? 160 : 200;
  // clock / pulso
  const bt = op.clock ? (st.auto ? 'CLOCK LIGADO' : 'LIGAR CLOCK') : 'PULSO', cy = dY ? 300 : 192;
  c += `<g class="memo-pulso${op.clicavel ? ' clicavel' : ''}${st.bate ? ' bate' : ''}" role="button" tabindex="${op.clicavel ? 0 : -1}" aria-label="${bt}"><rect x="${cx - bw / 2}" y="${cy - 32}" width="${bw}" height="64" rx="18" fill="${st.auto ? COR.tealEsc : COR.teal}"/>${pe && op.clock ? '' : `<path d="M${cx - bw / 2 + 14},${cy + 12} h10 v-24 h14 v24 h10" stroke="#fff" stroke-width="4" fill="none"/>`}<text x="${pe && op.clock ? cx : cx + 25}" y="${cy + 8}" text-anchor="middle" style="font:900 ${bt.length > 6 ? 17 : 22}px var(--ui);fill:#fff">${bt}</text></g>`;
  c += `<path d="M${cx + bw / 2},${cy} H${me - 10} V${cy > 280 ? cy : 286} H${cm} V262" stroke="${COR.teal}" stroke-width="5" fill="none" stroke-dasharray="${st.bate ? '0' : '8 8'}"/>`;
  if (dY) {
    c += `<g class="memo-dado${op.clicavel ? ' clicavel' : ''}" role="button" tabindex="${op.clicavel ? 0 : -1}" aria-label="Dado em ${st.dado}">${em(cx, 120, 1.15, `<rect x="-52" y="-46" width="104" height="92" rx="20" fill="transparent"/>` + chaveArte(st.dado))}</g><text x="${cx}" y="200" text-anchor="middle" class="mrot">dado = ${st.dado}</text>`;
    c += fioArte(`M${cx + 65},120 C${me - 24},120 ${me - 24},170 ${me},170`, st.dado, 8);
  }
  if (modo === 'pisca') c += fioArte(`M${md},190 H${md + 10} V72 H${cm + 42}`, q, 7) + `<g transform="translate(${cm},72) scale(-.62,.62)">${notBox}</g><text x="${cm}" y="110" text-anchor="middle" style="font:900 14px var(--ui);fill:${COR.not}">NOT</text>` + fioArte(`M${cm - 42},72 H${me - 10} V170 H${me}`, 1 - q, 7);
  // caixa da memória
  c += `<rect x="${me}" y="120" width="150" height="142" rx="18" fill="${COR.mem}"/><path d="M${cm - 12},262 l12,-14 l12,14" fill="none" stroke="${COR.teal}" stroke-width="4"/><text x="${cm}" y="146" text-anchor="middle" style="font:900 15px var(--ui);letter-spacing:.1em;fill:#cfe2f3">${modo === 'conta' ? 'CONTADOR' : 'MEMÓRIA'}</text>`;
  c += modo === 'conta' ? em(cm - 32, 200, 0.8, bitQ(st.n >> 1)) + em(cm + 32, 200, 0.8, bitQ(st.n & 1)) : em(cm, 200, 1, bitQ(q));
  // saída
  if (modo === 'conta') {
    const a = cs - (pe ? 44 : 70), b = cs + (pe ? 46 : 60);
    c += fioArte(`M${md},175 C${md + 30},175 ${a - 50},150 ${a - 18},150`, st.n >> 1, 7) + fioArte(`M${md},228 C${md + 50},232 ${b - 40},220 ${b - 6},172`, st.n & 1, 7);
    c += em(a, 140, 1.15, ledArte(st.n >> 1)) + em(b, 140, 1.15, ledArte(st.n & 1)) + `<text x="${a}" y="92" text-anchor="middle" class="mrot">vale 2</text><text x="${b}" y="92" text-anchor="middle" class="mrot">vale 1</text><text x="${cs}" y="290" text-anchor="middle" class="mrot" style="font-size:${pe ? 28 : 34}px">número: <tspan style="fill:#d97a00;font-weight:900">${st.n}</tspan></text>`;
  } else c += fioArte(`M${md},190 H${cs - 46}`, q, 8) + em(cs, 186, 1.3, ledArte(q)) + `<text x="${cs}" y="262" text-anchor="middle" class="mrot">guardado = ${q}</text>`;
  if (op.legenda) c += `<g class="legenda-cena"><rect x="${pe ? 4 : 40}" y="362" width="${pe ? 550 : 820}" height="50" rx="14" fill="#103765"/><text x="${L / 2}" y="395" text-anchor="middle" style="font:800 ${pe ? 17 : 23}px var(--ui);fill:#fff">${op.legenda}</text></g>`;
  if (op.mao) c += op.mao === 'dado' ? maoEm(cx + 45, 105) : maoEm(cx + 20, cy + 4);
  return `<svg viewBox="0 0 ${L} ${op.legenda !== undefined ? 420 : 360}" class="mcirc${pe ? ' empe' : ''}" role="img" aria-label="Memória com clock">${c}</svg>`;
}
const ondaFig = () => `<svg viewBox="0 0 560 180"><path d="M20,130 H80 V50 H160 V130 H240 V50 H320 V130 H400 V50 H480 V130 H540" stroke="${COR.teal}" stroke-width="8" fill="none" stroke-linejoin="round"/>${[80, 240, 400].map(x => `<path d="M${x},40 v-22" stroke="#ff8a00" stroke-width="5"/><circle cx="${x}" cy="14" r="8" fill="#ff8a00"/>`).join('')}<text x="280" y="170" text-anchor="middle" class="mrot">cada subida = um pulso</text></svg>`;

// ---------- zoom em camadas: do conhecido ao conceito ----------
const celular = (x, y, txt, cor = '#103765') => `<g transform="translate(${x},${y})"><rect x="-70" y="-120" width="140" height="240" rx="24" fill="${cor}"/><rect x="-58" y="-100" width="116" height="196" rx="10" fill="#f4fbff"/>${txt}<circle cy="106" r="7" fill="#8aa3bd"/></g>`;
const bolha = (x, y, t, cls = '') => `<g class="${cls}" transform="translate(${x},${y})"><rect x="-42" y="-26" width="84" height="52" rx="18" fill="#1fa463"/><text y="12" text-anchor="middle" style="font:900 30px var(--ui);fill:#fff">${t}</text></g>`;
const ladrilho = (x, y, t, cor = '#fff', borda = '#2f80ed', tam = 64) => `<g transform="translate(${x},${y})"><rect x="${-tam / 2}" y="${-tam / 2}" width="${tam}" height="${tam}" rx="14" fill="${cor}" stroke="${borda}" stroke-width="4"/><text y="${tam * 0.2}" text-anchor="middle" style="font:900 ${tam * 0.55}px var(--ui);fill:#103765">${t}</text></g>`;
const BITS_O = [0, 1, 1, 0, 1, 1, 1, 1];
// cadeia "sente → decide → age": entradas (rótulo, bit), a peça do meio e a saída
const ICONE_CAD = {
  // sensor de luz: cúpula azul com lua (escuro) ou sol (claro)
  sensor: v => `<circle r="34" fill="${v === 0 ? '#1d2b4a' : '#cfe8ff'}"/><path d="M-22,10 a22,22 0 0 1 44,0z" fill="#2f80ed" stroke="#1c5bb0" stroke-width="2"/><rect x="-26" y="10" width="52" height="10" rx="4" fill="#6f7b88"/>${v === 0 ? '<path d="M-6,-26 a11,11 0 1 0 12,14 a9,9 0 1 1 -12,-14z" fill="#f4f1c9"/>' : '<circle cx="0" cy="-20" r="8" fill="#ffd34d"/>'}`,
  // micro-ondas com a porta FECHADA (cadeado verde de "trancou")
  porta: v => `<rect x="-34" y="-24" width="68" height="46" rx="7" fill="#e9e6e0" stroke="#8a96a3" stroke-width="3"/><rect x="-28" y="-18" width="40" height="34" rx="4" fill="#2f3e4f"/><rect x="7" y="-8" width="4" height="14" rx="2" fill="#c9d3de"/><rect x="16" y="-18" width="13" height="34" rx="3" fill="#fff"/>${v === 0 ? '' : '<g transform="translate(26,-24)"><circle r="12" fill="#1fa463" stroke="#fff" stroke-width="3"/><path d="M-5,0 l3.5,4 l6.5,-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>'}`,
  // botão LIGA pressionado (afundado, com brilho e dedo)
  botao: v => `${v === 0 ? '' : '<circle r="30" fill="#ffd83d" opacity=".45"><animate attributeName="r" values="26;32;26" dur="1.6s" repeatCount="indefinite"/></circle>'}<circle r="22" fill="${v === 0 ? '#8fd3b0' : '#137a47'}" stroke="#fff" stroke-width="3"/><circle r="${v === 0 ? 18 : 15}" fill="${v === 0 ? '#1fa463' : '#178c52'}"/><text y="5" text-anchor="middle" style="font:900 11px var(--ui);fill:#fff">LIGA</text>${v === 0 ? '' : '<path d="M10,14 q4,-8 10,-6 l10,4 q6,3 3,9 l-6,12 q-3,5 -9,4 l-10,-3 z" fill="#f2c4a0" stroke="#c98f6b" stroke-width="2"/>'}`,
  // micro-ondas FUNCIONANDO: luz acesa, prato girando, ondinhas de calor
  micro: v => {
    const on = v !== 0;
    return `${on ? '<rect x="-74" y="-54" width="148" height="104" rx="18" fill="#ffd83d" opacity=".28"/>' : ''}<rect x="-66" y="-46" width="132" height="88" rx="12" fill="#e9e6e0" stroke="#8a96a3" stroke-width="4"/><rect x="-56" y="-36" width="82" height="68" rx="7" fill="${on ? '#ffe9a8' : '#2f3e4f'}"/>${on ? '<rect x="-56" y="-36" width="82" height="68" rx="7" fill="#fff6cf"><animate attributeName="opacity" values=".2;.6;.2" dur="1.4s" repeatCount="indefinite"/></rect>' : ''}<ellipse cx="-15" cy="20" rx="32" ry="7" fill="#c9d3de"/><g><ellipse cx="0" cy="0" rx="9" ry="5" fill="#f7a35c"/><animateMotion dur="2.4s" repeatCount="${on ? 'indefinite' : '0'}" path="M-15,14 a22,5 0 1 1 0.1,0"/></g><rect x="32" y="-36" width="26" height="68" rx="5" fill="#fff" stroke="#c9d6e3" stroke-width="2"/><rect x="36" y="-31" width="18" height="10" rx="2" fill="#1d2b4a"/><text x="45" y="-23" text-anchor="middle" style="font:900 8px ui-monospace,monospace;fill:#7fdbff">${on ? '0:29' : '0:00'}</text><circle cx="45" cy="18" r="8" fill="${on ? '#137a47' : '#1fa463'}"/>${on ? [-34, -16, 2].map((x, k) => `<path d="M${x},-6 q-4,-7 0,-13 q4,-6 0,-12" stroke="#f7a35c" stroke-width="2.5" fill="none"><animate attributeName="opacity" values=".1;.9;.1" dur="1.6s" begin="${k * 0.3}s" repeatCount="indefinite"/></path>`).join('') : ''}`;
  },
  // chave da simulação (o símbolo técnico da entrada)
  chave: v => `<g transform="scale(.72)">${chaveArte(v === 1)}</g>`,
  // cabeça do poste com a lâmpada
  poste: v => `${v === 1 ? '<path d="M0,-6 L-46,70 H46Z" fill="#ffe680" opacity=".55"/><circle cy="-14" r="44" fill="#ffd83d" opacity=".3"/>' : ''}<path d="M-60,-52 H0" stroke="#6f7b88" stroke-width="10" stroke-linecap="round"/><path d="M-30,-36 h60 l-12,24 h-36z" fill="#4a5663"/><ellipse cy="-10" rx="20" ry="8" fill="${v === 1 ? '#ffd83d' : '#e3e8ee'}"/>`,
};
function cadeia(ents, meio, saida) {
  const ys = ents.length === 1 ? [190] : [130, 260];
  const pill = (x, txt, cor) => `<rect x="${x - 95}" y="40" width="190" height="34" rx="17" fill="${cor}"/><text x="${x}" y="63" text-anchor="middle" style="font:900 15px var(--ui);fill:#fff;letter-spacing:.04em">${txt}</text>`;
  let c = pill(150, 'ENTRADA: recebe', '#2f80ed') + pill(450, 'REGRA: transforma', '#8b4fd8') + pill(750, 'SAÍDA: mostra', '#148a32');
  ents.forEach(([rot, v], i) => {
    const ic = ents[i][2] ? ICONE_CAD[ents[i][2]](v) : '';
    const dest = ents[i][3];
    c += (dest ? `<rect x="32" y="${ys[i] - 53}" width="236" height="106" rx="22" fill="none" stroke="#ffcc13" stroke-width="6"><animate attributeName="opacity" values="1;.35;1" dur="1.6s" repeatCount="indefinite"/></rect>` : '') + `<rect x="40" y="${ys[i] - 45}" width="220" height="90" rx="16" fill="${dest ? '#fffbe6' : '#e8f1ff'}" stroke="#2f80ed" stroke-width="3"/>` + (ic ? `<g transform="translate(88,${ys[i]})">${ic}</g><text x="${rot.length > 14 ? 192 : 190}" y="${ys[i] - 8}" text-anchor="middle" class="mrot" style="font-size:${rot.length > 14 ? 13 : 17}px">${rot}</text>` + (v === null ? '' : em(190, ys[i] + 22, 0.42, bitQ(v))) : `<text x="150" y="${ys[i] - 12}" text-anchor="middle" class="mrot" style="font-size:18px">${rot}</text>` + (v === null ? '' : em(150, ys[i] + 18, 0.5, bitQ(v))));
    c += v === null ? `<path d="M260,${ys[i]} C310,${ys[i]} 310,190 370,190" stroke="#9fb6cc" stroke-width="6" fill="none"/>` : fioArte(`M260,${ys[i]} C310,${ys[i]} 310,190 370,190`, v, 7);
  });
  c += meio ? `<rect x="370" y="130" width="160" height="120" rx="18" fill="#fff" stroke="${meio[1]}" stroke-width="4"/>` + (meio[2] ? em(450, 180, 1.3, simbolo(meio[2], meio[1])) : `<text x="450" y="210" text-anchor="middle" style="font:900 64px var(--ui);fill:${meio[1]}">?</text>`) + `<text x="450" y="236" text-anchor="middle" class="mrot" style="font-size:18px;fill:${meio[1]}">${meio[0]}</text>` : '';
  c += (saida[1] === null ? `<path d="M530,190 H680" stroke="#9fb6cc" stroke-width="6"/>` : fioArte('M530,190 H680', saida[1], 7)) + (saida[2] ? `<g transform="translate(750,175)">${ICONE_CAD[saida[2]](saida[1])}</g>` : em(750, 180, 1.4, ledArte(saida[1] === 1))) + `<text x="750" y="270" text-anchor="middle" class="mrot" style="font-size:20px">${saida[0]}</text>`;
  return c;
}
const ceuNoite = (c) => `<rect x="2" y="2" width="896" height="376" rx="24" fill="#1d2b4a"/>${[[90, 60], [200, 110], [620, 50], [700, 140], [330, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity=".7"/>`).join('')}` + c;
const pc = (x, tela, id = '') => `<g transform="translate(${x},0)"><rect x="-120" y="50" width="240" height="160" rx="14" fill="#3c4a59"/><rect x="-106" y="63" width="212" height="134" rx="6" fill="#f4fbff"/>${tela}<rect x="-14" y="210" width="28" height="34" fill="#5d6b79"/><rect x="-70" y="244" width="140" height="12" rx="6" fill="#5d6b79"/><rect x="-100" y="268" width="200" height="22" rx="6" fill="#c9d6e3"/><text x="0" y="36" text-anchor="middle" class="mrot" style="font-size:20px">${id}</text></g>`;
const CABO2 = 'M170,230 C170,330 300,330 450,330 C600,330 730,330 730,230';
const CABO = 'M190,290 C190,320 260,330 450,330 C640,330 710,320 710,290';
const caboTubo = (bits, destaque = -1) => `<rect x="-20" y="120" width="940" height="140" fill="#2f80ed"/><rect x="-20" y="150" width="940" height="80" fill="#cfe6ff"/><rect x="-20" y="120" width="940" height="14" fill="#5b9cf2"/>` + `<g class="${destaque < 0 ? 'corre' : ''}">${bits.map((v, i) => `<g opacity="${destaque < 0 || destaque === i ? 1 : 0.45}">${v ? `<circle cx="${80 + i * 105}" cy="190" r="34" fill="#ffd83d" opacity=".55"/>` : ''}${em(80 + i * 105, 190, 0.8, bitQ(v))}</g>`).join('')}</g>`;
// ---------- intro do "oi": chat estilo WhatsApp ----------
function telaChat(enviado) {
  const letra = (ch, t) => `<tspan opacity="0">${ch}<set attributeName="opacity" to="1" begin="${t}s" fill="freeze"/></tspan>`;
  let c = `<rect x="90" y="10" width="720" height="400" rx="28" fill="#3c4a59"/><rect x="112" y="32" width="676" height="356" rx="12" fill="#eef7f0"/>`;
  c += `<rect x="112" y="32" width="676" height="62" rx="12" fill="#1fa463"/><rect x="112" y="70" width="676" height="24" fill="#1fa463"/><circle cx="152" cy="63" r="20" fill="#d6f5e3"/><circle cx="152" cy="57" r="8" fill="#1fa463"/><path d="M138,76 a14,10 0 0 1 28,0" fill="#1fa463"/><text x="186" y="70" style="font:800 22px var(--ui);fill:#fff">Amigo (computador 2)</text>`;
  if (enviado) c += `<g class="bolha-sobe"><rect x="590" y="200" width="150" height="56" rx="18" fill="#c9f2d4"/><text x="640" y="238" style="font:800 28px var(--ui);fill:#103765">oi</text><text x="690" y="246" style="font:700 14px var(--ui);fill:#2f80ed">✓✓</text></g>`;
  c += `<rect x="132" y="318" width="540" height="54" rx="27" fill="#fff" stroke="#c9d6e3" stroke-width="3"/>`;
  c += enviado ? `<text x="160" y="353" style="font:600 22px var(--ui);fill:#a9b6c3">Mensagem</text>` : `<text x="160" y="355" style="font:800 28px var(--ui);fill:#103765">${letra('o', 0.6)}${letra('i', 1.3)}</text><rect x="200" y="327" width="3" height="34" fill="#103765" class="cursor-pisca"/>`;
  c += `<g class="enviar${enviado ? '' : ' clicavel'}" role="button" tabindex="0" aria-label="Enviar">${enviado ? '' : `<circle cx="728" cy="345" r="42" fill="none" stroke="#ffcc13" stroke-width="7" opacity="0" class="brilho-enviar"><set attributeName="opacity" to="1" begin="1.9s" fill="freeze"/></circle>`}<circle cx="728" cy="345" r="32" fill="#1fa463"/><path d="M714,330 L746,345 L714,360 L719,345 Z" fill="#fff"/></g>`;
  if (!enviado) c += `<g opacity="0"><set attributeName="opacity" to="1" begin="1.9s" fill="freeze"/>${maoEm(760, 372)}</g>`;
  const lado = `<g transform="translate(800,150) scale(.55)">${pcMini(0, enviado ? aparece(1.1, bolhaMini(0, 115)) : '', '')}</g>${enviado ? `<circle r="12" fill="#ffd83d" stroke="#ff8a00" stroke-width="4"><animateMotion dur="1.1s" fill="freeze" path="M600,372 C660,425 800,420 800,280"/></circle>` : ''}<text x="800" y="140" text-anchor="middle" class="mrot" style="font-size:17px">computador 2</text><path d="M600,372 C660,425 800,420 800,280" stroke="#2f80ed" stroke-width="10" fill="none" stroke-linecap="round"/><text x="560" y="438" text-anchor="middle" style="font:800 16px var(--ui);fill:#2f80ed">cabo de rede</text>`;
  return `<svg viewBox="0 0 900 450" class="mcirc" role="img" aria-label="Janela de conversa no computador 1"><g transform="translate(-60,10) scale(.88)">${c}</g><text x="340" y="14" text-anchor="middle" class="mrot" style="font-size:17px">computador 1 (o seu)</text>${lado}</svg>`;
}
const pcMini = (x, tela, rot) => `<g transform="translate(${x},0)"><rect x="-110" y="40" width="220" height="150" rx="14" fill="#3c4a59"/><rect x="-96" y="53" width="192" height="124" rx="6" fill="#f4fbff"/>${tela}<rect x="-12" y="190" width="24" height="30" fill="#5d6b79"/><rect x="-60" y="220" width="120" height="10" rx="5" fill="#5d6b79"/><text x="0" y="28" text-anchor="middle" class="mrot" style="font-size:19px">${rot}</text></g>`;
const bolhaMini = (x, y) => `<g transform="translate(${x},${y})"><rect x="-38" y="-22" width="76" height="44" rx="14" fill="#c9f2d4"/><text y="10" text-anchor="middle" style="font:900 26px var(--ui);fill:#103765">oi</text></g>`;
const aparece = (t, conteudo) => `<g opacity="0"><set attributeName="opacity" to="1" begin="${t}s" fill="freeze"/>${conteudo}</g>`;
const CAMADA = {
  passoConverte: () => pcMini(170, bolhaMini(0, 115), 'computador 1') + `<path d="M300,120 H380" stroke="#9fb6cc" stroke-width="6"/><path d="M385,120 l-14,-9 v18z" fill="#9fb6cc"/>` +
    aparece(0.4, `<g transform="translate(420,80)">${[...BITS_O, ...[0, 1, 1, 0, 1, 0, 0, 1]].map((v, i) => em(18 + (i % 8) * 54, 22 + Math.floor(i / 8) * 64, 0.62, bitQ(v))).join('')}</g>`) +
    aparece(1.2, `<text x="620" y="270" text-anchor="middle" style="font:900 30px var(--ui);fill:#d97a00">"oi" = só 0 e 1</text>`),
  passoNumero: () => `<text x="450" y="44" text-anchor="middle" class="mrot" style="font-size:22px">no computador 1</text>` + ladrilho(210, 150, 'o', '#fff', '#2f80ed', 100) + ladrilho(210, 280, 'i', '#fff', '#2f80ed', 100) +
    aparece(0.5, `<path d="M275,150 H500" stroke="#9fb6cc" stroke-width="6"/><path d="M505,150 l-16,-10 v20z" fill="#9fb6cc"/>` + ladrilho(600, 150, '111', '#fff1dd', '#d97a00', 100).replace('font:900 55px', 'font:900 36px')) +
    aparece(1.3, `<path d="M275,280 H500" stroke="#9fb6cc" stroke-width="6"/><path d="M505,280 l-16,-10 v20z" fill="#9fb6cc"/>` + ladrilho(600, 280, '105', '#fff1dd', '#d97a00', 100).replace('font:900 55px', 'font:900 36px')) +
    aparece(2, `<g transform="translate(790,215)"><rect x="-70" y="-110" width="140" height="220" rx="12" fill="#fff" stroke="#c9d6e3" stroke-width="3"/><text y="-80" text-anchor="middle" style="font:800 16px var(--ui);fill:#52749b">LISTA</text>${[['h', '104'], ['i', '105'], ['…', '…'], ['n', '110'], ['o', '111']].map(([l, n], k) => `<text x="-40" y="${-45 + k * 34}" style="font:800 20px var(--ui);fill:${l === 'o' || l === 'i' ? '#d97a00' : '#103765'}">${l}</text><text x="10" y="${-45 + k * 34}" style="font:800 20px var(--ui);fill:${l === 'o' || l === 'i' ? '#d97a00' : '#103765'}">${n}</text>`).join('')}</g>`),
  passoLuzes: () => ladrilho(110, 175, '111', '#fff1dd', '#d97a00', 110).replace('font:900 60.5px', 'font:900 46px') + `<text x="110" y="270" text-anchor="middle" class="mrot" style="font-size:20px">letra o</text>` +
    BITS_O.map((v, i) => aparece(0.3 + i * 0.25, em(245 + i * 82, 150, 0.85, lampada(0, 0, v, 1)) + em(245 + i * 82, 245, 0.7, bitQ(v)))).join('') ,
  passoCabo: () => pcMini(170, bolhaMini(0, 115), 'computador 1') + pcMini(730, '', 'computador 2') + `<path d="${CABO2}" stroke="#2f80ed" stroke-width="14" fill="none" stroke-linecap="round"/>` +
    `<g class="trem">${BITS_O.map((v, k) => `<g transform="translate(${300 + k * 40},314)"><rect width="34" height="34" rx="8" fill="${v ? COR.um : COR.zero}" stroke="#fff" stroke-width="2"/><text x="17" y="25" text-anchor="middle" style="font:900 22px var(--ui);fill:#fff">${v}</text></g>`).join('')}</g><path d="M640,300 h40 l-12,-9 m12,9 l-12,9" stroke="#2f80ed" stroke-width="5" fill="none" stroke-linecap="round"/><text x="450" y="292" text-anchor="middle" style="font:800 17px var(--ui);fill:#2f80ed">a mensagem viajando em 0 e 1</text>`,
  passoChega: () => pcMini(170, bolhaMini(0, 115), 'computador 1') + pcMini(730, aparece(1.8, bolhaMini(0, 115)), 'computador 2') + `<path d="${CABO2}" stroke="#2f80ed" stroke-width="14" fill="none" stroke-linecap="round"/>` +
    aparece(0.2, `<g transform="translate(560,300)">${BITS_O.map((v, i) => em(-140 + i * 34, 0, 0.42, bitQ(v))).join('')}</g>`) + aparece(0.8, `<text x="560" y="262" text-anchor="middle" style="font:900 24px var(--ui);fill:#d97a00">0 e 1 → "oi"</text>`),
  ponte: () => pcMini(170, '', 'computador 1') + pcMini(730, '', 'computador 2') + `<path d="${CABO2}" stroke="#2f80ed" stroke-width="14" fill="none" stroke-linecap="round"/>` + em(170, 115, 0.9, `<rect x="-30" y="-50" width="60" height="100" rx="10" fill="#3c4a59"/><rect x="-30" y="-50" width="60" height="34" rx="10" fill="${COR.um}"/><text y="-25" text-anchor="middle" class="mbitq" style="font-size:26px">+</text>`) + em(730, 120, 0.9, lampada(0, 0, 1, 1.1)) + ``,
  passoVagao: () => caboTubo(BITS_O, 1) + `<circle cx="185" cy="190" r="62" fill="none" stroke="#103765" stroke-width="7"/><path d="M230,235 l60,60" stroke="#103765" stroke-width="12" stroke-linecap="round"/><text x="450" y="70" text-anchor="middle" class="mrot">dentro do cabo de rede</text>`,
  pcs: () => pc(190, `<g transform="translate(0,130)"><rect x="-60" y="-26" width="120" height="52" rx="16" fill="#1fa463"/><text y="11" text-anchor="middle" style="font:900 30px var(--ui);fill:#fff">oi</text></g>`, 'computador 1') + pc(710, '', 'computador 2') +
    `<path d="${CABO}" stroke="#2f80ed" stroke-width="12" fill="none" stroke-linecap="round"/><text x="450" y="362" text-anchor="middle" class="mrot" style="font-size:18px;fill:#2f80ed">cabo de rede</text>` +
    `<g><rect x="-26" y="-16" width="52" height="32" rx="10" fill="#1fa463"/><text y="9" text-anchor="middle" style="font:900 18px var(--ui);fill:#fff">oi</text><animateMotion dur="3s" repeatCount="indefinite" path="${CABO}"/></g>`,
  telaOi: () => `<rect x="80" y="20" width="740" height="340" rx="26" fill="#3c4a59"/><rect x="110" y="48" width="680" height="284" rx="12" fill="#f4fbff"/>` + ladrilho(370, 190, 'o', '#fff', '#2f80ed', 130) + ladrilho(530, 190, 'i', '#fff', '#2f80ed', 130) + `<text x="450" y="315" text-anchor="middle" class="mrot">a mensagem "oi" = letra o + letra i</text>`,
  telaO: () => `<rect x="80" y="20" width="740" height="340" rx="26" fill="#3c4a59"/><rect x="110" y="48" width="680" height="284" rx="12" fill="#f4fbff"/>` + ladrilho(290, 180, 'o', '#fff', '#2f80ed', 150) + `<path d="M390,180 H500" stroke="#9fb6cc" stroke-width="8"/><path d="M505,180 l-18,-12 v24z" fill="#9fb6cc"/>` + ladrilho(620, 180, '111', '#fff1dd', '#d97a00', 150).replace('font:900 82.5px', 'font:900 64px') + `<text x="450" y="310" text-anchor="middle" class="mrot">o computador só guarda números: o = 111</text>`,
  pcCabo: () => pc(190, ladrilho(0, 130, '111', '#fff1dd', '#d97a00', 90).replace('font:900 49.5px', 'font:900 38px'), 'computador 1') + pc(710, '', 'computador 2') +
    `<path d="${CABO}" stroke="#2f80ed" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="450" cy="330" r="30" fill="none" stroke="#103765" stroke-width="5"/><path d="M472,308 l30,-30" stroke="#103765" stroke-width="8" stroke-linecap="round"/>`,
  caboSinais: () => caboTubo(BITS_O) + `<text x="450" y="70" text-anchor="middle" class="mrot">dentro do cabo de rede</text><text x="450" y="320" text-anchor="middle" class="mrot" style="font-size:22px">laranja = tem energia · azul = sem energia</text>`,
  caboBit: () => caboTubo(BITS_O, 1) + `<circle cx="185" cy="190" r="62" fill="none" stroke="#103765" stroke-width="7"/><path d="M230,235 l60,60" stroke="#103765" stroke-width="12" stroke-linecap="round"/><text x="560" y="330" text-anchor="middle" class="mrot" style="font-size:26px">um sinal só: 1 ou 0</text>`,
  celulares: () => celular(170, 190, bolha(0, -40, 'oi')) + celular(730, 190, '') + `<path d="M270,150 C400,60 500,60 630,150" stroke="#9fb6cc" stroke-width="5" stroke-dasharray="10 10" fill="none"/>` + bolha(450, 85, 'oi', 'voa') + `<text x="450" y="350" text-anchor="middle" class="mrot">celular → celular</text>`,
  letras: () => bolha(200, 190, 'oi') + `<path d="M260,190 H360" stroke="#9fb6cc" stroke-width="6"/><path d="M360,190 l-14,-9 v18z" fill="#9fb6cc"/>` + ladrilho(470, 190, 'o', '#fff', '#2f80ed', 110) + ladrilho(620, 190, 'i', '#fff', '#2f80ed', 110) + `<text x="545" y="300" text-anchor="middle" class="mrot">2 letras</text>`,
  numeros: () => ladrilho(220, 120, 'o', '#fff', '#2f80ed', 96) + ladrilho(220, 270, 'i', '#fff', '#2f80ed', 96) + [120, 270].map(y => `<path d="M290,${y} H520" stroke="#9fb6cc" stroke-width="6"/><path d="M520,${y} l-14,-9 v18z" fill="#9fb6cc"/>`).join('') + ladrilho(640, 120, '111', '#fff1dd', '#d97a00', 96).replace('font:900 52.8px', 'font:900 40px') + ladrilho(640, 270, '105', '#fff1dd', '#d97a00', 96).replace('font:900 52.8px', 'font:900 40px') + `<text x="405" y="100" text-anchor="middle" class="mrot" style="font-size:18px">vira número</text>`,
  sinais: () => ladrilho(110, 190, '111', '#fff1dd', '#d97a00', 96).replace('font:900 52.8px', 'font:900 40px') + `<path d="M170,190 H840" stroke="#c9d6e3" stroke-width="10"/>` + BITS_O.map((v, i) => `<g class="pulso-bit" style="animation-delay:${i * 0.12}s">${em(230 + i * 82, 190, 0.85, bitQ(v))}${v ? `<circle cx="${230 + i * 82}" cy="250" r="9" fill="${COR.um}"/>` : `<circle cx="${230 + i * 82}" cy="250" r="9" fill="none" stroke="${COR.zero}" stroke-width="3"/>`}</g>`).join('') + `<text x="520" y="300" text-anchor="middle" class="mrot">laranja = tem energia · azul = sem energia</text>`,
  bit: () => BITS_O.map((v, i) => `<g opacity="${i === 1 ? 1 : 0.25}">${em(130 + i * 50, 110, 0.55, bitQ(v))}</g>`).join('') + `<circle cx="180" cy="110" r="34" fill="none" stroke="#103765" stroke-width="6"/><path d="M204,134 L300,200" stroke="#103765" stroke-width="10" stroke-linecap="round"/>` + em(560, 200, 2.2, bitQ(1)) + `<text x="560" y="330" text-anchor="middle" class="mrot" style="font-size:28px">1 pedacinho só</text>`,
  poste: () => {
    const A = (attr, vals, kt = '0;0.3;0.45;0.9;1') => `<animate attributeName="${attr}" values="${vals}" keyTimes="${kt}" dur="9s" repeatCount="indefinite"/>`;
    const LIGA = '0;0.46;0.5;0.9;0.94;1', ON = '0;0;1;1;0;0';
    const casa = (x, w, h, cor, telhado) => `<g><rect x="${x}" y="${300 - h}" width="${w}" height="${h}" fill="${cor}"/><path d="M${x - 10},${300 - h} L${x + w / 2},${300 - h - telhado} L${x + w + 10},${300 - h}Z" fill="#5a3d3d"/>${[0.25, 0.65].map(f => `<rect x="${x + w * f - 14}" y="${300 - h + 22}" width="28" height="26" rx="3" fill="#2a3550"><animate attributeName="fill" values="#9fc4e8;#9fc4e8;#ffd27a;#ffd27a;#9fc4e8" keyTimes="0;0.4;0.48;0.9;1" dur="9s" repeatCount="indefinite"/></rect>`).join('')}<rect x="${x + w / 2 - 12}" y="${300 - 40}" width="24" height="40" rx="3" fill="#6b4a3a"/></g>`;
    return `<defs><clipPath id="pclip"><rect x="2" y="2" width="896" height="376" rx="24"/></clipPath><linearGradient id="pcone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680" stop-opacity=".75"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></linearGradient></defs><g clip-path="url(#pclip)">
<rect x="0" y="0" width="900" height="380" fill="#8fd0ff">${A('fill', '#8fd0ff;#f6a86b;#1d2b4a;#1d2b4a;#8fd0ff')}</rect>
<circle cx="720" r="34" fill="#ffd34d" cy="90">${A('cy', '90;250;360;360;90')}</circle>
<g opacity="0">${A('opacity', '0;0;0;1;1;0', '0;0.3;0.42;0.5;0.9;1')}<path d="M800,40 a32,32 0 1 0 26,50 a26,26 0 1 1 -26,-50z" fill="#f4f1c9"/>${[[90, 60], [200, 110], [560, 50], [650, 120], [300, 40], [850, 160], [470, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join('')}</g>
${casa(40, 150, 120, '#c98f6b', 50)}${casa(600, 120, 100, '#8fa7c4', 40)}${casa(740, 140, 140, '#d7b36a', 55)}
<rect x="0" y="300" width="900" height="20" fill="#a9b3bf"/><rect x="0" y="320" width="900" height="60" fill="#3a4556"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<rect x="${20 + k * 130}" y="347" width="70" height="7" rx="3" fill="#f2f4f7"/>`).join('')}
<path d="M470,150 L400,320 H540 Z" fill="url(#pcone)" opacity="0">${A('opacity', ON, LIGA)}</path>
<ellipse cx="470" cy="322" rx="90" ry="14" fill="#ffe680" opacity="0">${A('opacity', '0;0;.55;.55;0;0', LIGA)}</ellipse>
<rect x="380" y="104" width="14" height="200" rx="4" fill="#6f7b88"/><rect x="372" y="296" width="30" height="10" rx="3" fill="#56616d"/>
<path d="M387,114 H462" stroke="#6f7b88" stroke-width="11" stroke-linecap="round"/>
<circle cx="470" cy="150" r="70" fill="#ffd83d" opacity="0">${A('opacity', '0;0;.3;.3;0;0', LIGA)}</circle>
<path d="M440,128 h60 l-12,22 h-36z" fill="#4a5663"/><ellipse cx="470" cy="152" rx="19" ry="8" fill="#e3e8ee"/><ellipse cx="470" cy="152" rx="19" ry="8" fill="#ffd83d" opacity="0">${A('opacity', ON, LIGA)}</ellipse>
<path d="M374,104 a13,13 0 0 1 26,0z" fill="#2f80ed" stroke="#1c5bb0" stroke-width="2"/>
<circle cx="387" cy="98" r="16" fill="none" stroke="#7fb3ff" stroke-width="3" opacity="0">${A('opacity', '0;0;1;0;0;0', '0;0.42;0.46;0.52;0.9;1')}${A('r', '14;14;16;30;30;14', '0;0.42;0.46;0.52;0.9;1')}</circle>
<g transform="translate(24,22)"><rect width="300" height="44" rx="22" fill="#ffffff" opacity=".92"/><g transform="translate(26,22)"><circle r="13" fill="none" stroke="#e2467f" stroke-width="3"/><path d="M-9,9 L9,-9" stroke="#e2467f" stroke-width="3"/></g><text x="172" y="29" text-anchor="middle" style="font:800 19px var(--ui);fill:#103765">ninguém apertou botão</text></g>
</g>`;
  },
  posteSensor: () => cadeia([['sensor de luz', null, 'sensor']], ['', '#8b4fd8'], ['lâmpada do poste', null, 'poste']),
  posteNot: () => cadeia([['sensor: escuro', 0, 'sensor']], ['NOT', COR.not, 'not'], ['lâmpada acesa', 1, 'poste']),
  micro: () => `<defs><clipPath id="mclip"><rect x="2" y="2" width="896" height="376" rx="24"/></clipPath></defs><g clip-path="url(#mclip)"><rect width="900" height="380" fill="#fff6ea"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => `<path d="M${k * 100},0 V300" stroke="#f1e2cc" stroke-width="2"/>`).join('')}${[0, 1, 2].map(k => `<path d="M0,${k * 100 + 50} H900" stroke="#f1e2cc" stroke-width="2"/>`).join('')}
<rect y="300" width="900" height="80" fill="#b98a5e"/><rect y="296" width="900" height="12" fill="#8c6440"/>
<rect x="60" y="215" width="60" height="85" rx="8" fill="#d9e7f2"/><path d="M70,215 q20,-40 40,0" fill="#d9e7f2"/><rect x="740" y="230" width="90" height="70" rx="10" fill="#f2c94c"/><circle cx="785" cy="262" r="20" fill="#e0a52a"/>
<rect x="220" y="80" width="460" height="226" rx="22" fill="#e9e6e0" stroke="#8a96a3" stroke-width="6"/><rect x="246" y="104" width="300" height="178" rx="12" fill="#2f3e4f"/><rect x="262" y="120" width="268" height="146" rx="8" fill="#ffe9a8" opacity=".85"/><rect x="262" y="120" width="268" height="146" rx="8" fill="#fff6cf"><animate attributeName="opacity" values=".1;.55;.1" dur="1.4s" repeatCount="indefinite"/></rect><path d="M396,120 L330,266 H462Z" fill="#fff" opacity=".35"/><ellipse cx="396" cy="248" rx="80" ry="12" fill="#c9d3de"/><g><path d="M-30,0 q30,-30 60,0z" fill="#f7a35c"/><rect x="-6" y="-14" width="12" height="6" rx="3" fill="#e07b2e"/><animateTransform attributeName="transform" type="translate" values="396,236;426,240;396,244;366,240;396,236" dur="3s" repeatCount="indefinite"/></g>${[372, 396, 420].map((x, k) => `<path d="M${x},220 q-8,-14 0,-26 q8,-12 0,-24" stroke="#fff" stroke-width="3" fill="none" opacity=".6"><animate attributeName="opacity" values=".1;.7;.1" dur="2s" begin="${k * 0.4}s" repeatCount="indefinite"/></path>`).join('')}<rect x="522" y="170" width="12" height="44" rx="6" fill="#c9d3de"/>
<rect x="566" y="104" width="94" height="178" rx="10" fill="#fff" stroke="#c9d6e3" stroke-width="3"/><rect x="578" y="118" width="70" height="30" rx="5" fill="#1d2b4a"/><text x="613" y="140" text-anchor="middle" style="font:900 17px ui-monospace,monospace;fill:#7fdbff">0:30</text>${[0, 1, 2].map(r => [0, 1].map(c => `<rect x="${584 + c * 32}" y="${160 + r * 22}" width="26" height="16" rx="4" fill="#e6edf4"/>`).join('')).join('')}<circle cx="613" cy="250" r="34" fill="#ffd83d" opacity=".5"><animate attributeName="r" values="28;38;28" dur="1.6s" repeatCount="indefinite"/></circle><circle cx="613" cy="250" r="22" fill="#137a47" stroke="#fff" stroke-width="3"/><circle cx="613" cy="250" r="17" fill="#178c52"/><text x="613" y="255" text-anchor="middle" style="font:900 12px var(--ui);fill:#fff">LIGA</text><path d="M624,262 q5,-10 13,-8 l14,6 q8,4 4,12 l-8,16 q-4,7 -12,5 l-14,-4z" fill="#f2c4a0" stroke="#c98f6b" stroke-width="2"/>
<rect x="240" y="98" width="312" height="190" rx="16" fill="none" stroke="#ffcc13" stroke-width="7"><animate attributeName="opacity" values="1;.3;1" dur="1.6s" repeatCount="indefinite"/></rect>${etiq(396, 60, '✓ porta fechada', '#1f8a4c')}${etiq(745, 112, '✓ botão LIGA pressionado', '#1f8a4c')}<path d="M760,128 Q770,230 652,250" stroke="#1f8a4c" stroke-width="3" fill="none" stroke-dasharray="6 5"/>
${etiq(450, 345, 'só liga com as DUAS coisas', '#8b4fd8')}</g>`,
  microEnt: () => cadeia([['porta fechada', null, 'porta', 1], ['botão LIGA', null, 'botao', 1]], ['', '#8b4fd8'], ['micro-ondas', null, 'micro']),
  microAnd: () => cadeia([['porta fechada', 1, 'chave', 1], ['botão pressionado', 1, 'chave', 1]], ['AND', COR.and, 'and'], ['LED = micro-ondas ligado', 1]),
  carro: cenaCarro, carroCel: cenaCarroCel,
  carroRegra: () => {
    // a porta de trás e a da frente na mesma ordem da cena do carro; cada fio chega num ponto próprio da peça
    const pilula = (x, txt, cor) => `<rect x="${x - 100}" y="22" width="200" height="36" rx="18" fill="${cor}"/><text x="${x}" y="46" text-anchor="middle" style="font:900 16px var(--ui);fill:#fff;letter-spacing:.04em">${txt}</text>`;
    const cartao = (y, v, nome) => `<rect x="36" y="${y - 54}" width="250" height="108" rx="16" fill="#e8f1ff" stroke="#2f80ed" stroke-width="3"/>${em(84, y, 0.95, iconePorta(v))}<text x="200" y="${y - 20}" text-anchor="middle" class="mrot" style="font-size:19px">${nome}</text>${em(200, y + 20, 0.72, bitQ(v))}`;
    return pilula(161, 'ENTRADA: recebe', '#2f80ed') + pilula(450, 'REGRA: transforma', '#8b4fd8') + pilula(745, 'SAÍDA: mostra', '#148a32') +
      fioArte('M286,130 C330,130 325,175 370,175', 0, 8) + fioArte('M286,258 C330,258 325,213 370,213', 1, 8) + fioArte('M530,194 H672', 1, 8) + cartao(130, 0, 'porta de trás') + cartao(258, 1, 'porta da frente') +
      `<rect x="370" y="126" width="160" height="136" rx="18" fill="#fff" stroke="#8b4fd8" stroke-width="4"/>${em(450, 182, 1.4, simbolo('or', COR.or))}<text x="450" y="246" text-anchor="middle" class="mrot" style="font-size:22px;fill:${COR.or}">OR</text>${em(740, 180, 1, iconeLuz(1))}${em(836, 180, 0.72, bitQ(1))}<text x="740" y="284" text-anchor="middle" class="mrot" style="font-size:20px">luz do carro</text>`;
  },
  carroRegraCel: () => {
    const cartao = (x, v, nome) => `<rect x="${x - 98}" y="46" width="196" height="100" rx="16" fill="#e8f1ff" stroke="#2f80ed" stroke-width="3"/>${em(x - 54, 82, 0.72, iconePorta(v))}${em(x + 40, 82, 0.7, bitQ(v))}<text x="${x}" y="137" text-anchor="middle" class="mrot" style="font-size:20px">${nome}</text>`;
    const zona = (x, y, txt, cor) => `<text x="${x}" y="${y}" text-anchor="middle" style="font:900 19px var(--ui);fill:${cor};letter-spacing:.05em">${txt}</text>`;
    return fioArte('M120,146 C120,186 205,166 205,206', 0, 8) + fioArte('M340,146 C340,186 255,166 255,206', 1, 8) + fioArte('M230,300 V344', 1, 8) + zona(230, 33, 'ENTRADA', '#2f80ed') + zona(76, 256, 'REGRA', '#8b4fd8') + zona(76, 362, 'SAÍDA', '#148a32') + cartao(120, 0, 'porta de trás') + cartao(340, 1, 'porta da frente') +
      `<rect x="140" y="202" width="180" height="100" rx="18" fill="#fff" stroke="#8b4fd8" stroke-width="4"/>${em(230, 240, 1.2, simbolo('or', COR.or))}<text x="230" y="292" text-anchor="middle" class="mrot" style="font-size:20px;fill:${COR.or}">OR</text>${em(230, 376, 0.78, iconeLuz(1))}<text x="76" y="388" text-anchor="middle" class="mrot" style="font-size:20px">luz do carro</text>${em(344, 372, 0.7, bitQ(1))}`;
  },
  carroOr: () => cadeia([['porta do motorista', 1], ['porta do passageiro', 0]], ['OR', COR.or, 'or'], ['luz acesa', 1]),
  escadaXor: () => cadeia([['interruptor de baixo', 1], ['interruptor de cima', 0]], ['XOR', COR.xor, 'xor'], ['luz da escada', 1]),
  oiNumero: () => ladrilho(220, 190, 'o', '#fff', '#2f80ed', 110) + `<path d="M290,190 H430" stroke="#9fb6cc" stroke-width="6"/><path d="M430,190 l-14,-9 v18z" fill="#9fb6cc"/>` + ladrilho(560, 190, '111', '#fff1dd', '#d97a00', 120).replace('font:900 66px', 'font:900 50px') + `<text x="560" y="300" text-anchor="middle" class="mrot">lembra? o "o" é o número 111</text>`,
  soLuzes: () => `<text x="450" y="90" text-anchor="middle" style="font:900 60px var(--ui);fill:#103765">5 = ?</text>` + [0, 1, 0, 1].map((v, i) => em(300 + i * 100, 220, 1.1, lampada(0, 0, v, 1))).join('') + `<text x="450" y="330" text-anchor="middle" class="mrot">no fio só existe acesa (1) ou apagada (0)</text>`,
  elevador: () => `<rect x="2" y="2" width="896" height="376" rx="24" fill="#e8eef6"/><rect x="300" y="50" width="300" height="300" rx="10" fill="#c9d6e3"/><rect x="320" y="80" width="125" height="270" fill="#8a96a3"/><rect x="455" y="80" width="125" height="270" fill="#8a96a3"/><rect x="660" y="120" width="90" height="200" rx="14" fill="#fff" stroke="#8a96a3" stroke-width="4"/>${[1, 2, 3, 4, 5].map((n, i) => `<circle cx="705" cy="${290 - i * 38}" r="15" fill="${n === 5 ? '#ffd83d' : '#e6e2da'}" stroke="${n === 5 ? '#d9a400' : '#a59f94'}" stroke-width="3"/><text x="705" y="${296 - i * 38}" text-anchor="middle" style="font:900 15px var(--ui);fill:#103765">${n}</text>`).join('')}<text x="160" y="190" text-anchor="middle" style="font:800 22px var(--ui);fill:#52749b">você soltou</text><text x="160" y="220" text-anchor="middle" style="font:800 22px var(--ui);fill:#52749b">o botão...</text><text x="705" y="105" text-anchor="middle" style="font:800 20px var(--ui);fill:#d97a00">o 5 continua aceso!</text>`,
  elevMem: () => cadeia([['botão do 5', 0]], ['MEMÓRIA', COR.mem], ['luz do botão 5', 1]).replace('>?</text>', '>1</text>'),
  banda: () => `<rect x="2" y="2" width="896" height="376" rx="24" fill="#f1ecfb"/>${[0, 1, 2, 3].map(i => `<g transform="translate(${180 + i * 180},210)"><circle cx="0" cy="0" r="50" fill="#fff" stroke="#8b4fd8" stroke-width="6"/><text y="14" text-anchor="middle" style="font:900 40px var(--ui);fill:#8b4fd8">${i + 1}</text></g>`).join('')}<text x="450" y="90" text-anchor="middle" style="font:900 34px var(--ui);fill:#103765">TUM · TUM · TUM · TUM</text><text x="450" y="330" text-anchor="middle" class="mrot">a batida diz QUANDO todo mundo toca</text>`,
  ondaClock: () => `<path d="M80,260 H180 V120 H320 V260 H460 V120 H600 V260 H740 V120 H820" stroke="${COR.teal}" stroke-width="10" fill="none" stroke-linejoin="round"/>${[180, 460, 740].map(x => `<circle cx="${x}" cy="90" r="16" fill="#ff8a00"/><text x="${x}" y="70" text-anchor="middle" class="mrot" style="font-size:18px">pulso</text>`).join('')}<text x="450" y="330" text-anchor="middle" class="mrot">clock: um pulso atrás do outro, sem parar</text>`,
  letra8: () => [[BITS_O, 'o', 60], [[0, 1, 1, 0, 1, 0, 0, 1], 'i', 200]].map(([bits, l, y]) => bits.map((v, i) => em(90 + i * 62, y, 0.75, bitQ(v))).join('') + `<path d="M600,${y} h50" stroke="#9fb6cc" stroke-width="5"/>` + ladrilho(720, y, l, '#fff', '#2f80ed', 90)).join('') + `<text x="450" y="330" text-anchor="middle" style="font:900 34px var(--ui);fill:#d97a00">2 letras = 16 bits</text>`,
};
// no celular, cena em pé (quando existe a versão 'Cel'): desenho e legenda grandes
function desenharZoomCel(nome, legenda, i, n, cls) {
  const linhas = []; legenda.split(/\s+/).forEach(p => { const u = linhas.length - 1; if (u >= 0 && (linhas[u] + ' ' + p).length <= 30) linhas[u] += ' ' + p; else linhas.push(p); });
  const H = 470 + linhas.length * 32 + 24;
  return `<svg viewBox="0 0 460 ${H + 4}" class="mcirc mzoom mzoomcel" role="img" aria-label="${legenda}"><rect x="2" y="2" width="456" height="450" rx="22" fill="#fff" stroke="#d6e2ee" stroke-width="3"/><g class="zcena ${cls}" style="transform-origin:230px 225px">${CAMADA[nome + 'Cel']()}</g>${n > 1 ? `<rect x="318" y="414" width="132" height="32" rx="16" fill="#fff"/><text x="440" y="436" text-anchor="end" style="font:800 18px var(--ui);fill:#2f80ed">passo ${i + 1} de ${n}</text>` : ''}<rect x="2" y="466" width="456" height="${H - 466}" rx="14" fill="#103765"/>${linhas.map((l, k) => `<text x="230" y="${500 + k * 32}" text-anchor="middle" style="font:800 24px var(--ui);fill:#fff">${l}</text>`).join('')}</svg>`;
}
function desenharZoom(nome, legenda, i, n, foco, cls = '') {
  if (CAMADA[nome + 'Cel'] && matchMedia('(max-width:760px)').matches) return desenharZoomCel(nome, legenda, i, n, cls);
  let c = `<rect width="900" height="380" rx="26" fill="#ffffff" stroke="#d6e2ee" stroke-width="3"/><clipPath id="zclip"><rect width="900" height="380" rx="26"/></clipPath><g clip-path="url(#zclip)"><g class="zcena ${cls}" style="transform-origin:${(foco || [450, 190])[0]}px ${(foco || [450, 190])[1]}px">${CAMADA[nome]()}</g></g>`;
 if (n > 1) c += `<g transform="translate(${CAMADA[nome].esq ? 88 : 812},330)"><rect x="-74" y="0" width="150" height="34" rx="17" fill="#e8f1ff"/><circle cx="-54" cy="15" r="8" fill="none" stroke="#2f80ed" stroke-width="3.5"/><path d="M-48,21 l7,7" stroke="#2f80ed" stroke-width="4" stroke-linecap="round"/><text x="14" y="23" text-anchor="middle" style="font:800 16px var(--ui);fill:#2f80ed">passo ${i + 1} de ${n}</text></g>`;
  let H = 460;
  if (legenda) {
    let linhas = [legenda];
    if (legenda.includes('\n')) linhas = legenda.split('\n');
    else if (legenda.length > 66) { const meio = legenda.length / 2; let corte = -1; for (let k = 0; k < legenda.length; k++) if (legenda[k] === ' ' && (corte < 0 || Math.abs(k - meio) < Math.abs(corte - meio))) corte = k; linhas = [legenda.slice(0, corte), legenda.slice(corte + 1)]; }
    H = 404 + linhas.length * 32 + 24;
    c += `<g class="legenda-cena"><rect x="20" y="392" width="860" height="${linhas.length * 32 + 24}" rx="14" fill="#103765"/>${linhas.map((l, k) => `<text x="450" y="${425 + k * 32}" text-anchor="middle" style="font:800 23px var(--ui);fill:#fff">${l}</text>`).join('')}</g>`;
  }
  return `<svg viewBox="0 0 900 ${H}" class="mcirc mzoom" role="img" aria-label="${legenda.replace(/<[^>]+>/g, '')}">${c}</svg>`;
}

// ---------- conta passo a passo: uma coluna por vez, da direita para a esquerda ----------
// cada coluna: o aluno escolhe "fica 0/1" e se "vai um" (soma) ou "pede um" (subtração)
function colunaConta(t, j, vemDaDireita) {
  const n = t.n, B = t.base || 2, dig = (v) => (j === 0 ? 0 : Math.floor(v / B ** (n - j)) % B), a = dig(t.a), b = dig(t.b);
  if (t.sinal === '-') { const d = a - b - vemDaDireita; return { a, b, cin: vemDaDireita, total: d, fica: (d + B) % B, vai: d < 0 ? 1 : 0 }; }
  const s = a + b + vemDaDireita; return { a, b, cin: vemDaDireita, total: s, fica: s % B, vai: s >= B ? 1 : 0 };
}
function desenharContaPasso(t, st) {
  const menos = t.sinal === '-', n = t.n, off = menos ? 1 : 0, X0 = 330 - off * 110, xDe = j => X0 + j * 110, xb = xDe(n) + 110, W = xDe(n) + 70;
  const B = t.base || 2, bitDe = (v, j) => Math.floor(v / B ** (n - j)) % B, fim = st.j < off;
  const num = (x, y, v, cor = '#103765') => `<text x="${x}" y="${y + 26}" text-anchor="middle" style="font:900 76px var(--ui);fill:${cor}">${v}</text>`;
  const casa = j => (B === 10 ? ['', 'unidades', 'dezenas', 'centenas'][n - j + 1] || '' : `vale ${2 ** (n - j)}`);
  const zx0 = 20, zx1 = xDe(n) + 62, pil = (x, y, tipo, txt) => { const w = txt.length * 10 + 26; return `<rect x="${x - w / 2}" y="${y - 14}" width="${w}" height="28" rx="14" fill="${ZONA[tipo].cor}"/><text x="${x}" y="${y + 6}" text-anchor="middle" style="font:900 16px var(--ui);fill:#fff;letter-spacing:.06em">${txt}</text>`; };
  let c = `<rect x="${zx0}" y="112" width="${zx1 - zx0}" height="146" rx="16" fill="${ZONA.entrada.fundo}" stroke="${ZONA.entrada.cor}" stroke-opacity=".4" stroke-dasharray="6 5"/><rect x="${zx0}" y="270" width="${zx1 - zx0}" height="160" rx="16" fill="${ZONA.saida.fundo}" stroke="${ZONA.saida.cor}" stroke-opacity=".4" stroke-dasharray="6 5"/>` +
    pil(95, 150, 'entrada', 'ENTRADA') + `<text x="95" y="184" text-anchor="middle" style="font:800 15px var(--ui);fill:#2f80ed">os números</text>` +
    pil(95, 330, 'saida', 'SAÍDA') + `<text x="95" y="364" text-anchor="middle" style="font:800 15px var(--ui);fill:#148a32">o resultado</text>` +
    `<text x="20" y="28" style="font:900 20px var(--ui);fill:${B === 10 ? '#103765' : '#d97a00'}">${B === 10 ? 'SOMA DECIMAL' : menos ? 'SUBTRAÇÃO BINÁRIA' : 'SOMA BINÁRIA'}</text><text x="20" y="52" style="font:800 15px var(--ui);fill:#52749b">${B === 10 ? 'a da escola: casas de 0 a 9' : 'casas só com 0 ou 1'}</text>`;
  if (!fim) c += `<rect x="${xDe(st.j) - 54}" y="${t.pesos ? 8 : 48}" width="108" height="${t.pesos ? 420 : 380}" rx="22" fill="#fff4c2" stroke="#ffcc13" stroke-width="4" stroke-dasharray="10 7" class="colvez"/>`;
  for (let j = off; j <= n; j++) {
    const x = xDe(j), feito = j > st.j, vez = j === st.j;
    if (t.pesos && (B === 2 || j > 0)) c += `<text x="${x}" y="36" text-anchor="middle" class="mrot" style="font-size:18px;fill:#d97a00">${casa(j)}</text>`;
    if (st.vai[j]) c += `<g class="vaium"><circle cx="${x}" cy="82" r="24" fill="#ff8a00"/><text x="${x}" y="${menos ? 90 : 91}" text-anchor="middle" style="font:900 ${menos ? 20 : 26}px var(--ui);fill:#fff">${menos ? '−1' : '1'}</text><text x="${x - 30}" y="88" text-anchor="end" style="font:900 15px var(--ui);fill:#ff8a00">${menos ? 'pediu' : 'vai 1'}</text></g>`;
    const zeroEsq = v => B === 10 && j < n && Math.floor(v / B ** (n - j)) === 0;
    if (j > 0) c += B === 10 ? (zeroEsq(t.a) ? num(x, 148, 0, '#c9d6e3') : num(x, 148, bitDe(t.a, j))) + (zeroEsq(t.b) ? num(x, 222, 0, '#c9d6e3') : num(x, 222, bitDe(t.b, j))) : em(x, 148, 0.72, bitQ(bitDe(t.a, j))) + em(x, 222, 0.72, bitQ(bitDe(t.b, j)));
    const v = st.res[j - off];
    if ((feito || (fim && v !== null)) && B === 10) c += (j === 0 && !v ? '' : num(x, 330, v, '#d97a00'));
    else if ((feito || (fim && v !== null)) && !(j === 0 && !v)) c += lampada(x, 322, v, 0.82) + em(x, 394, 0.55, bitQ(v));
    else if (vez) c += `<text x="${x}" y="368" text-anchor="middle" class="mpergunta colq" style="font-size:72px">?</text>`;
    else if (j > 0) c += `<rect x="${x - 30}" y="300" width="60" height="70" rx="14" fill="none" stroke="#c9d6e3" stroke-width="3" stroke-dasharray="6 6"/>`;
  }
  const xs = xDe(off);
  c += `<text x="${xs - 80}" y="236" text-anchor="middle" style="font:900 52px var(--ui);fill:#103765">${menos ? '−' : '+'}</text><path d="M${xs - 110},262 H${xDe(n) + 55}" stroke="#103765" stroke-width="5" stroke-linecap="round"/>`;
  // balão que explica a coluna da vez
  const linhas = [];
  if (fim) {
    const tot = st.res.reduce((s, v, i) => s + v * B ** (st.res.length - 1 - i), 0);
    linhas.push(['Pronto!', '#148a32', 30], [`${t.a} ${menos ? '−' : '+'} ${t.b} = ${tot}`, '#103765', 34]);
    if (B === 2) linhas.push([`em binário: ${st.res.join('').replace(/^0+(?=.)/, '')}`, '#52749b', 22]);
  } else {
    const col = colunaConta(t, st.j, st.vai[st.j] || 0), aj = st.erroCol ? 3 : t.ajuda;
    if (st.j === 0) linhas.push(['Sobrou o vai-um.', '#103765', 24], ['Ele desce aqui.', '#52749b', 22]);
    else {
      if (t.decimal) linhas.push([t.decimal, '#8b4fd8', 20]);
      linhas.push(['coluna amarela:', '#d97a00', 20]);
      if (aj >= 1) linhas.push([`${col.cin && !menos ? '1 + ' : ''}${col.a} ${menos ? '−' : '+'} ${col.b}${col.cin && menos ? ' − 1' : ''}${aj >= 2 ? (menos && col.total < 0 ? ' não dá' : ` = ${col.total}`) : ''}`, '#103765', 34]);
      if (aj >= 1 && col.cin) linhas.push([menos ? '(o −1 é o que ela emprestou)' : '(o primeiro 1 é o vai-um que chegou)', '#ff8a00', 18]);
      if (aj >= 2 && !menos && col.total >= B) linhas.push(B === 2 ? [`${col.total} em binário é ${col.total.toString(2)}`, '#52749b', 22] : [`${col.total} não cabe numa casa`, '#52749b', 22]);
      if (aj >= 2 && menos && col.total < 0) linhas.push(['pede 1 para a esquerda:', '#52749b', 20], [`o ${col.a} vira ${col.a + 2}`, '#52749b', 22]);
      if (aj >= 3) linhas.push([`fica ${col.fica}${col.vai ? (menos ? ' e pede 1' : ' e vai 1') : ''}`, '#148a32', 28]);
      if (aj === 0) linhas.push(['Quanto fica?', '#103765', 28]);
    }
  }
  const balao = `<div class="pcbalao${fim ? ' fim' : ''}"><span class="pcbtag">${fim ? 'RESULTADO' : 'REGRA da coluna'}</span>${linhas.map(([tx, cor, tam]) => `<b style="color:${cor};font-size:${(tam / 34 * 1.9).toFixed(2)}em">${tx}</b>`).join('')}</div>`;
  return `<div class="pcolrow"><svg viewBox="0 0 ${W} 440" class="mlamp mconta cpasso" role="img" aria-label="Conta, uma coluna por vez">${c}</svg>${balao}</div>`;
}
function botoesConta(t, st) {
  if (st.j < (t.sinal === '-' ? 1 : 0)) return '';
  const menos = t.sinal === '-', B = t.base || 2;
  let ops;
  if (st.j === 0) ops = [[0, 0], [1, 0]];
  else if (B === 2) ops = [[0, 0], [1, 0], [0, 1], [1, 1]];
  else {
    // base 10: a certa, a armadilha "fica o número inteiro", e uma vizinha
    const col = colunaConta(t, st.j, st.vai[st.j] || 0), certa = [col.fica, col.vai];
    const outras = col.vai ? [[col.total, 0], [col.fica, 0], [(col.fica + 1) % 10, 1]] : [[(col.fica + 1) % 10, 0], [col.fica, 1], [Math.max(0, col.fica - 1) === col.fica ? col.fica + 2 : col.fica - 1, 0]];
    ops = [certa, ...outras.filter(o => !(o[0] === certa[0] && o[1] === certa[1]))].slice(0, 3).sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  }
  const cls = f => (B === 2 ? `b${f}` : 'bd');
  return `<div class="pops pcol">${ops.map(([f, v]) => `<button class="pop pcolbt" data-f="${f}" data-v="${v}"><span class="pcfica">${B === 2 ? `<i class="${cls(f)}">${f}</i>` : ''}fica ${f}</span>${v ? `<span class="pcvai">${menos ? 'pede 1' : 'vai 1'} ↖</span>` : ''}</button>`).join('')}</div>`;
}
// ---------- subtração trocando moedas: "dá para tirar?", troca, "quantas sobram?" ----------
const moeda = (x, y, v, st = 'ok', cls = '') => `<g transform="translate(${x},${y})"><g class="${cls}">${st === 'foi'
  ? `<circle r="25" fill="none" stroke="#b8962e" stroke-width="3" stroke-dasharray="6 5"/><text y="9" text-anchor="middle" style="font:900 25px var(--ui);fill:#b8962e">${v}</text>`
  : `<circle r="25" fill="#ffd83d" stroke="#d9a400" stroke-width="4"/><text y="9" text-anchor="middle" style="font:900 26px var(--ui);fill:#7a5600">${v}</text>`}</g>${st === 'tira' ? '<path class="mtira" d="M-22,-22 L22,22 M22,-22 L-22,22" stroke="#e03131" stroke-width="7" stroke-linecap="round"/>' : ''}</g>`;
const setaTroca = (x1, x2, y) => `<path d="M${x1},${y} Q${(x1 + x2) / 2},${y - 36} ${x2},${y - 3}" fill="none" stroke="#d9480f" stroke-width="5" stroke-dasharray="9 7"/><path d="M${x2 + 5},${y + 5} l-20,-5 l13,-14z" fill="#d9480f"/>`;
function balaoTroca(t, st) {
  const A = '#103765', C = '#52749b', O = '#d9480f', G = '#148a32', j = st.j, vale = k => 2 ** (st.n - 1 - k), aj = st.erro ? 3 : t.ajuda;
  if (st.fase === 'fim') return [['Pronto!', G, 30], [`${t.a} − ${t.b} = ${t.a - t.b}`, A, 34], [`em binário: ${st.res.join('')}`, C, 22]];
  if (st.fase === 'pergunta') return [['Precisa tirar 1.', A, 30], ...(aj >= 3 ? [st.topo[j] ? [`Aqui tem ${st.topo[j]}: dá!`, G, 24] : ['Aqui não tem nada!', O, 24]] : [['Dá para tirar?', C, 24]])];
  if (st.fase === 'trocou') { const k = st.ultima, v = vale(k);
    return [[`1 moeda de ${v}`, A, 28], [`= 2 moedas de ${v / 2}`, A, 28], ...(chegou(st) ? [['Agora dá para tirar!', G, 24]] : [[`A casa do ${v / 2} estava vazia.`, O, 22], ['Troque de novo.', O, 22]])]; }
  const x = st.topo[j], b = st.b[j];
  return [[`${x} − ${b} = ${aj >= 3 && st.erro ? x - b : '?'}`, A, 36], [t.moedas || st.erro ? 'Conte as moedas que sobram.' : 'Quantas sobram?', C, 22]];
}
function desenharTroca(t, st) {
  const n = st.n, P = 120, X = j => 225 + j * P, zx1 = X(n - 1) + 68, W = zx1 + 8, fim = st.fase === 'fim', vale = j => 2 ** (n - 1 - j);
  const comMoedas = t.moedas || st.erro;
  const pil = (y, tipo, txt, sub) => `<rect x="34" y="${y - 14}" width="104" height="28" rx="14" fill="${ZONA[tipo].cor}"/><text x="86" y="${y + 6}" text-anchor="middle" style="font:900 16px var(--ui);fill:#fff;letter-spacing:.06em">${txt}</text><text x="86" y="${y + 35}" text-anchor="middle" style="font:800 18px var(--ui);fill:${ZONA[tipo].cor}">${sub}</text>`;
  let c = `<text x="20" y="24" style="font:900 19px var(--ui);fill:#d97a00">SUBTRAÇÃO</text><text x="20" y="46" style="font:900 19px var(--ui);fill:#d97a00">BINÁRIA</text>` +
    `<rect x="20" y="58" width="${zx1 - 20}" height="250" rx="16" fill="${ZONA.entrada.fundo}" stroke="${ZONA.entrada.cor}" stroke-opacity=".4" stroke-dasharray="6 5"/><rect x="20" y="320" width="${zx1 - 20}" height="150" rx="16" fill="${ZONA.saida.fundo}" stroke="${ZONA.saida.cor}" stroke-opacity=".4" stroke-dasharray="6 5"/>` +
    pil(180, 'entrada', 'ENTRADA', 'os números') + pil(385, 'saida', 'SAÍDA', 'o que sobra');
  if (!fim) c += `<rect x="${X(st.j) - 58}" y="6" width="116" height="468" rx="22" fill="#fff4c2" stroke="#ffcc13" stroke-width="4" stroke-dasharray="10 7" class="colvez"/>`;
  if (comMoedas) c += `<text x="86" y="112" text-anchor="middle" style="font:800 17px var(--ui);fill:#7a5600">moedas</text>`;
  for (let j = 0; j < n; j++) {
    const x = X(j), nova = st.fase === 'trocou' && j === st.ultima + 1;
    c += `<text x="${x}" y="40" text-anchor="middle" style="font:800 20px var(--ui);fill:#d97a00">${t.pesos || st.erro || (st.fase === 'trocou' && (j === st.ultima || j === st.ultima + 1)) ? `vale ${vale(j)}` : ''}</text>`;
    if (comMoedas) st.moedas[j].forEach((m, k, l) => { c += moeda(x + (l.length === 1 ? 0 : k ? 27 : -27), 106, vale(j), m, nova ? 'mchega' : ''); });
    c += `<g opacity="${st.mudou[j] ? 0.45 : 1}">${em(x, 182, 0.8, bitQ(st.a[j]))}</g>` + em(x, 262, 0.8, bitQ(st.b[j]));
    if (st.mudou[j]) c += `<path d="M${x - 30},206 L${x + 26},158" stroke="#103765" stroke-width="5" stroke-linecap="round"/><g class="${nova || (st.fase === 'trocou' && j === st.ultima) ? 'mnovo' : ''}"><circle cx="${x + 37}" cy="164" r="20" fill="#fff" stroke="#d9480f" stroke-width="4"/><text x="${x + 37}" y="173" text-anchor="middle" style="font:900 26px var(--ui);fill:#d9480f">${st.topo[j]}</text></g>`;
    if (st.res[j] !== null) c += lampada(x, 372, st.res[j], 0.82) + em(x, 440, 0.55, bitQ(st.res[j]));
    else if (j === st.j) c += `<text x="${x}" y="418" text-anchor="middle" class="mpergunta colq" style="font-size:72px">?</text>`;
    else c += `<rect x="${x - 30}" y="360" width="60" height="70" rx="14" fill="none" stroke="#a8cdb2" stroke-width="3" stroke-dasharray="6 6"/>`;
  }
  if (st.fase === 'trocou' && comMoedas) c += setaTroca(X(st.ultima) + 20, X(st.ultima + 1) - 30, 84);
  c += `<text x="${X(0) - 82}" y="279" text-anchor="middle" style="font:900 52px var(--ui);fill:#103765">−</text><path d="M${X(0) - 98},306 H${zx1 - 10}" stroke="#103765" stroke-width="5" stroke-linecap="round"/>`;
  const balao = `<div class="pcbalao${fim ? ' fim' : ''}"><span class="pcbtag">${fim ? 'RESULTADO' : 'REGRA da coluna'}</span>${balaoTroca(t, st).map(([tx, cor, tam]) => `<b style="color:${cor};font-size:${(tam / 34 * 1.9).toFixed(2)}em">${tx}</b>`).join('')}</div>`;
  return `<div class="pcolrow"><svg viewBox="0 0 ${W} 480" class="mlamp mconta cpasso ctroca" role="img" aria-label="Subtração ${t.a} menos ${t.b}, uma coluna por vez">${c}</svg>${balao}</div>`;
}
function botoesTroca(t, st) {
  // antes de a troca ser ensinada (soTirar), só existe um caminho
  const ops = st.fase === 'pergunta' ? (t.soTirar ? [['tirar', 'Tirar 1']] : [['tirar', 'Dá: tirar 1'], ['trocar', 'Não dá: trocar']])
    : st.fase === 'trocou' ? [chegou(st) ? ['tirar', 'Tirar 1'] : ['trocar', 'Trocar de novo']]
    : st.fase === 'quanto' ? [['0', '<i class="b0">0</i>'], ['1', '<i class="b1">1</i>']] : [];
  return ops.length ? `<div class="pops pcol ptroca">${ops.map(([r, tx]) => `<button class="pop pcolbt" data-r="${r}"><span>${tx}</span></button>`).join('')}</div>` : '';
}
function escolherTroca(r) {
  const t = estado.t, st = estado.tr; if (!st || estado.resp || estado.bloqueio) return;
  if (!responderTroca(st, r)) { tocar('erro'); estado.combo = 0; estado.primeira = false; render(); const p = $('.ppalco'); p && p.classList.add('treme'); return; }
  tocar(st.fase === 'trocou' ? 'envia' : r === '0' ? 'desliga' : 'liga');
  if (st.fase === 'fim') { estado.bloqueio = true; render(); setTimeout(() => { if (estado && estado.t === t) responder(true); }, 700); } else render();
}
window.__troca = () => certaTroca(estado.tr);
// ---------- cenas dos módulos novos (contas, hexa, NAND/NOR) ----------
const digito = (x, y, t, cor = '#103765', tam = 92) => `<text x="${x}" y="${y}" text-anchor="middle" style="font:900 ${tam}px var(--ui);fill:${cor}">${t}</text>`;
Object.assign(CAMADA, {
  vaiUmDec: () => `<text x="170" y="120" text-anchor="middle" class="mrot" style="font-size:22px">conta da escola</text>` + digito(400, 160, '1') + digito(480, 160, '9') + digito(330, 250, '+') + digito(480, 250, '1') + `<path d="M300,275 H540" stroke="#103765" stroke-width="7" stroke-linecap="round"/>` +
    aparece(0.6, digito(480, 360, '0', '#d97a00')) + aparece(1.2, `<circle cx="400" cy="70" r="24" fill="#fff1dd" stroke="#ff8a00" stroke-width="4"/>${digito(400, 82, '1', '#ff8a00', 32)}`) + aparece(1.8, digito(400, 360, '2', '#d97a00')) +
    aparece(1.2, `<text x="720" y="180" text-anchor="middle" style="font:800 24px var(--ui);fill:#ff8a00">9 + 1 = 10</text><text x="720" y="215" text-anchor="middle" style="font:800 22px var(--ui);fill:#52749b">não cabe numa casa:</text><text x="720" y="248" text-anchor="middle" style="font:800 22px var(--ui);fill:#52749b">fica 0 e VAI UM</text>`),
  vaiUmBin: () => `<text x="450" y="40" text-anchor="middle" class="mrot" style="font-size:22px">no binário a casa só vai até 1</text>` + em(480, 120, 0.8, lampada(0, 0, 1, 1)) + em(560, 120, 0.6, bitQ(1)) + `<text x="370" y="225" text-anchor="middle" style="font:900 60px var(--ui);fill:#103765">+</text>` + em(480, 220, 0.8, lampada(0, 0, 1, 1)) + em(560, 220, 0.6, bitQ(1)) + `<path d="M330,270 H600" stroke="#103765" stroke-width="6" stroke-linecap="round"/>` +
    aparece(0.6, em(480, 320, 0.7, bitQ(0))) + aparece(1.2, em(400, 320, 0.7, bitQ(1)) ) +
    aparece(1.6, `<text x="740" y="200" text-anchor="middle" style="font:900 30px var(--ui);fill:#d97a00">1 + 1 = 10</text><text x="740" y="240" text-anchor="middle" style="font:800 20px var(--ui);fill:#52749b">(10 em binário é o 2)</text>`),
  apelido: () => `<g transform="translate(250,190)"><rect x="-190" y="-80" width="380" height="160" rx="20" fill="#fff" stroke="#e2467f" stroke-width="6"/><rect x="-190" y="-80" width="380" height="50" rx="20" fill="#e2467f"/><text y="-47" text-anchor="middle" style="font:900 22px var(--ui);fill:#fff">OLÁ, MEU NOME É</text><text y="35" text-anchor="middle" style="font:900 36px var(--ui);fill:#103765">Maria Eduarda</text></g>` +
    aparece(0.6, `<path d="M460,190 H560" stroke="#9fb6cc" stroke-width="7"/><path d="M570,190 l-18,-11 v22z" fill="#9fb6cc"/>`) + aparece(1, `<g transform="translate(700,190)"><rect x="-100" y="-60" width="200" height="120" rx="20" fill="#ffe3ee" stroke="#e2467f" stroke-width="6"/><text y="20" text-anchor="middle" style="font:900 56px var(--ui);fill:#e2467f">Duda</text></g>`),
  byteApelido: () => `<text x="450" y="40" text-anchor="middle" class="mrot" style="font-size:22px">um byte: 8 bits, comprido de ler</text>` + [1, 0, 0, 1, 0, 1, 0, 1].map((v, i) => em(130 + i * 82 + (i > 3 ? 40 : 0), 120, 0.75, bitQ(v))).join('') +
    aparece(0.6, `<path d="M90,170 v14 H415 v-14 M455,170 v14 H780 v-14" fill="none" stroke="#8b4fd8" stroke-width="5"/>`) + aparece(1.1, `<g transform="translate(252,255)"><rect x="-50" y="-44" width="100" height="88" rx="18" fill="#8b4fd8"/><text y="22" text-anchor="middle" style="font:900 62px var(--ui);fill:#fff">9</text></g><g transform="translate(617,255)"><rect x="-50" y="-44" width="100" height="88" rx="18" fill="#8b4fd8"/><text y="22" text-anchor="middle" style="font:900 62px var(--ui);fill:#fff">5</text></g>`) +
    aparece(1.6, `<text x="450" y="355" text-anchor="middle" style="font:900 30px var(--ui);fill:#8b4fd8">1001 0101 → 95</text>`),
  cores: () => [['FF0000', '#ff2b2b', 'vermelho'], ['00FF00', '#20d34a', 'verde'], ['0000FF', '#2f5bff', 'azul']].map(([h, c, nome], i) => `<g transform="translate(${180 + i * 270},170)"><rect x="-110" y="-110" width="220" height="160" rx="22" fill="${c}"/><text y="90" text-anchor="middle" style="font:900 30px var(--ui);fill:#103765">${[0, 2, 4].map(k => `<tspan style="fill:${k / 2 === i ? c : '#a9b6c3'}">${h.slice(k, k + 2)}</tspan>`).join(' ')}</text><text y="125" text-anchor="middle" class="mrot" style="font-size:20px">${nome}</text></g>`).join(''),
  notas: () => `<text x="450" y="44" text-anchor="middle" class="mrot" style="font-size:22px">pagar 13 reais só com notas de 8, 4, 2 e 1</text>` + [8, 4, 2, 1].map((v, i) => { const usa = [1, 1, 0, 1][i]; return aparece(0.3 + i * 0.6, `<g transform="translate(${150 + i * 200},170)"><rect x="-80" y="-48" width="160" height="96" rx="12" fill="${usa ? '#c9f2d4' : '#eef2f6'}" stroke="${usa ? '#1fa463' : '#c9d6e3'}" stroke-width="4"/><text y="20" text-anchor="middle" style="font:900 52px var(--ui);fill:${usa ? '#148a32' : '#a9b6c3'}">${v}</text><text y="88" text-anchor="middle" style="font:800 20px var(--ui);fill:${usa ? '#148a32' : '#a9b6c3'}">${usa ? 'usa' : 'não cabe'}</text></g>`); }).join('') +
    aparece(2.8, `<text x="450" y="330" text-anchor="middle" style="font:900 34px var(--ui);fill:#d97a00">8 + 4 + 1 = 13</text>`),
  notasLuz: () => [8, 4, 2, 1].map((v, i) => { const u = [1, 1, 0, 1][i]; return `<text x="${210 + i * 160}" y="60" text-anchor="middle" class="mrot" style="font-size:26px;fill:#d97a00">${v}</text>` + em(210 + i * 160, 160, 1, lampada(0, 0, u, 1)) + em(210 + i * 160, 255, 0.7, bitQ(u)); }).join('') + `<text x="450" y="340" text-anchor="middle" style="font:900 32px var(--ui);fill:#103765">13 = 1101</text>`,
  moedasBits: () => [[2, 330], [1, 570]].map(([v, x], i) => aparece(0.2 + i * 0.6, em(x, 105, 2, moeda(0, 0, v)) + em(x, 235, 1.1, bitQ(1)))).join('') + `<text x="450" y="125" text-anchor="middle" style="font:900 60px var(--ui);fill:#103765">+</text>` + aparece(1.4, `<text x="450" y="340" text-anchor="middle" style="font:900 34px var(--ui);fill:#d97a00">2 + 1 = 3</text>`),
  trocaDec: () => { const nota = (x, ap) => `<g opacity="${ap ? 0.4 : 1}"><rect x="${x}" y="50" width="120" height="66" rx="10" fill="#c9f2d4" stroke="#1fa463" stroke-width="4" ${ap ? 'stroke-dasharray="8 6"' : ''}/><text x="${x + 60}" y="97" text-anchor="middle" style="font:900 38px var(--ui);fill:#148a32">10</text></g>`;
    return `<g transform="translate(0,-26)">` + nota(50) + nota(190, 1) + aparece(0.5, `<path d="M325,83 H398" stroke="#d9480f" stroke-width="6"/><path d="M416,83 l-22,-13 v26z" fill="#d9480f"/><text x="368" y="66" text-anchor="middle" style="font:900 20px var(--ui);fill:#d9480f">troca</text>`) +
      aparece(1, Array.from({ length: 10 }, (_, i) => moeda(462 + (i % 5) * 60, 60 + Math.floor(i / 5) * 58, 1)).join('')) + aparece(1.8, `<path d="M680,96 L724,140 M724,96 L680,140" stroke="#e03131" stroke-width="7" stroke-linecap="round"/>`) +
      digito(300, 236, '2', '#103765', 70) + digito(360, 236, '0', '#103765', 70) + digito(236, 298, '−', '#103765', 56) + digito(360, 298, '1', '#103765', 70) + `<path d="M210,312 H400" stroke="#103765" stroke-width="5"/>` +
      aparece(1, `<path d="M278,236 L322,190" stroke="#d9480f" stroke-width="5"/>${digito(300, 180, '1', '#d9480f', 30)}${digito(362, 180, '10', '#d9480f', 30)}`) + aparece(2.4, digito(300, 366, '1', '#148a32', 62) + digito(360, 366, '9', '#148a32', 62)) +
      aparece(1.8, `<text x="620" y="250" text-anchor="middle" style="font:900 30px var(--ui);fill:#103765">10 − 1 = 9</text><text x="620" y="290" text-anchor="middle" style="font:800 23px var(--ui);fill:#52749b">sobrou 1 nota e 9 moedas</text>`) + '</g>'; },
  moedasBitsCel: () => [[2, 120], [1, 340]].map(([v, x], i) => aparece(0.2 + i * 0.6, em(x, 110, 2.4, moeda(0, 0, v)) + em(x, 260, 1.3, bitQ(1)))).join('') + `<text x="230" y="132" text-anchor="middle" style="font:900 60px var(--ui);fill:#103765">+</text>` + aparece(1.4, `<text x="230" y="385" text-anchor="middle" style="font:900 46px var(--ui);fill:#d97a00">2 + 1 = 3</text>`),
  trocaDecCel: () => { const nota = (x, ap) => `<g opacity="${ap ? 0.4 : 1}"><rect x="${x}" y="24" width="120" height="60" rx="10" fill="#c9f2d4" stroke="#1fa463" stroke-width="4" ${ap ? 'stroke-dasharray="8 6"' : ''}/><text x="${x + 60}" y="68" text-anchor="middle" style="font:900 38px var(--ui);fill:#148a32">10</text></g>`;
    return nota(70) + nota(270, 1) + aparece(0.5, `<path d="M330,90 V112" stroke="#d9480f" stroke-width="6"/><path d="M330,126 l-12,-18 h24z" fill="#d9480f"/><text x="312" y="116" text-anchor="end" style="font:900 22px var(--ui);fill:#d9480f">troca</text>`) +
      aparece(1, Array.from({ length: 10 }, (_, i) => moeda(102 + (i % 5) * 64, 156 + Math.floor(i / 5) * 58, 1)).join('')) + aparece(1.8, `<path d="M336,192 L380,236 M380,192 L336,236" stroke="#e03131" stroke-width="7" stroke-linecap="round"/>`) +
      digito(130, 332, '2', '#103765', 66) + digito(186, 332, '0', '#103765', 66) + digito(74, 384, '−', '#103765', 50) + digito(186, 390, '1', '#103765', 60) + `<path d="M50,400 H220" stroke="#103765" stroke-width="5"/>` +
      aparece(1, `<path d="M108,332 L152,288" stroke="#d9480f" stroke-width="5"/>${digito(130, 278, '1', '#d9480f', 28)}${digito(188, 278, '10', '#d9480f', 28)}`) + aparece(2.4, digito(130, 446, '1', '#148a32', 54) + digito(186, 446, '9', '#148a32', 54)) +
      aparece(1.8, `<text x="340" y="318" text-anchor="middle" style="font:900 30px var(--ui);fill:#103765">10 − 1 = 9</text><text x="340" y="354" text-anchor="middle" style="font:800 21px var(--ui);fill:#52749b">sobrou 1 nota</text><text x="340" y="380" text-anchor="middle" style="font:800 21px var(--ui);fill:#52749b">e 9 moedas</text>`); },
  trocaBinCel: () => em(75, 120, 2, moeda(0, 0, 2)) + aparece(0.6, `<path d="M140,120 H198" stroke="#d9480f" stroke-width="7"/><path d="M218,120 l-24,-15 v30z" fill="#d9480f"/><text x="178" y="92" text-anchor="middle" style="font:900 24px var(--ui);fill:#d9480f">troca</text>`) +
    aparece(1.1, em(280, 120, 1.9, moeda(0, 0, 1)) + em(385, 120, 1.9, moeda(0, 0, 1))) + aparece(1.9, `<path d="M345,80 L425,160 M425,80 L345,160" stroke="#e03131" stroke-width="11" stroke-linecap="round"/>`) +
    aparece(1.9, `<text x="230" y="280" text-anchor="middle" style="font:900 52px var(--ui);fill:#103765">2 − 1 = 1</text>`) + aparece(2.5, `<text x="230" y="345" text-anchor="middle" style="font:800 27px var(--ui);fill:#52749b">em binário: 10 − 01 = 01</text>`),
  trocaBin: () => em(200, 110, 2, moeda(0, 0, 2)) + aparece(0.6, `<path d="M290,110 H420" stroke="#d9480f" stroke-width="7"/><path d="M440,110 l-24,-15 v30z" fill="#d9480f"/><text x="358" y="88" text-anchor="middle" style="font:900 24px var(--ui);fill:#d9480f">troca</text>`) +
    aparece(1.1, em(530, 110, 2, moeda(0, 0, 1)) + em(660, 110, 2, moeda(0, 0, 1))) + aparece(1.9, `<path d="M618,68 L702,152 M702,68 L618,152" stroke="#e03131" stroke-width="11" stroke-linecap="round"/>`) +
    aparece(1.9, `<text x="450" y="270" text-anchor="middle" style="font:900 44px var(--ui);fill:#103765">2 − 1 = 1</text>`) + aparece(2.5, `<text x="450" y="325" text-anchor="middle" style="font:800 28px var(--ui);fill:#52749b">em binário: 10 − 01 = 01</text>`),
  figurinhas: () => `<text x="450" y="40" text-anchor="middle" class="mrot" style="font-size:22px">pacotes de 16 figurinhas</text>` + Array.from({ length: 10 }, (_, i) => aparece(0.1 + i * 0.12, `<g transform="translate(${90 + (i % 5) * 80},${90 + Math.floor(i / 5) * 110})"><rect x="-32" y="-42" width="64" height="84" rx="10" fill="#8b4fd8"/><text y="10" text-anchor="middle" style="font:900 24px var(--ui);fill:#fff">16</text></g>`)).join('') +
    Array.from({ length: 5 }, (_, i) => aparece(1.5 + i * 0.12, `<rect x="${520 + i * 36}" y="${70 + (i % 2) * 20}" width="30" height="40" rx="5" fill="#ffd83d" stroke="#d9a400" stroke-width="2"/>`)).join('') +
    aparece(2.1, `<text x="610" y="190" text-anchor="middle" style="font:800 22px var(--ui);fill:#52749b">10 pacotes + 5 soltas</text><text x="450" y="320" text-anchor="middle" style="font:900 34px var(--ui);fill:#8b4fd8">A5 = 10 × 16 + 5 = 165</text>`),
  cartas: () => [['★', '#ffcc13'], ['★', '#ffcc13']].map(([s, c], i) => `<g transform="translate(${330 + i * 240},150)"><rect x="-80" y="-105" width="160" height="210" rx="18" fill="#fff" stroke="#c2185b" stroke-width="6"/><text y="30" text-anchor="middle" style="font:900 100px var(--ui);fill:${c}">${s}</text></g>`).join('') + aparece(0.6, `<text x="450" y="320" text-anchor="middle" style="font:900 32px var(--ui);fill:#1fa463">iguais: ponto!</text>`),
  memXnor: () => cadeia([['carta 1', 1], ['carta 2', 1]], ['XNOR', COR.xnor, 'xnor'], ['ponto!', 1]),
  nandAnd: (p = 'nand') => `<text x="450" y="40" text-anchor="middle" class="mrot" style="font-size:22px">${p.toUpperCase()}, depois um NOT feito de ${p.toUpperCase()}</text>` + em(130, 130, 0.8, bitQ(p === 'nand' ? 1 : 0)) + em(130, 250, 0.8, bitQ(p === 'nand' ? 1 : 1)) + fioArte('M160,130 C220,130 220,170 290,170', p === 'nand' ? 1 : 0, 7) + fioArte('M160,250 C220,250 220,210 290,210', 1, 7) + em(340, 190, 1, portaBox(p)) + fioArte('M390,190 H440 C470,190 470,170 500,170', 0, 7) + fioArte('M440,190 C470,190 470,210 500,210', 0, 7) + em(550, 190, 1, portaBox(p)) + fioArte('M600,190 H690', 1, 7) + em(740, 182, 1.2, ledArte(1)) + aparece(0.6, `<text x="450" y="330" text-anchor="middle" style="font:900 30px var(--ui);fill:${COR[p === 'nand' ? 'and' : 'or']}">duas ${p.toUpperCase()} = uma ${p === 'nand' ? 'AND' : 'OR'}!</text>`),
  norOr: () => CAMADA.nandAnd('nor'),
  polvo: () => `<g transform="translate(220,170)"><ellipse cx="0" cy="-40" rx="80" ry="70" fill="#e2467f"/><circle cx="-28" cy="-45" r="12" fill="#fff"/><circle cx="28" cy="-45" r="12" fill="#fff"/><circle cx="-28" cy="-43" r="6" fill="#103765"/><circle cx="28" cy="-43" r="6" fill="#103765"/>${Array.from({ length: 8 }, (_, k) => `<path d="M${-70 + k * 20},10 q${k % 2 ? 12 : -12},50 ${k * 4 - 14},100" stroke="#e2467f" stroke-width="14" fill="none" stroke-linecap="round"/>`).join('')}</g><text x="220" y="340" text-anchor="middle" style="font:900 28px var(--ui);fill:#e2467f">polvo = 8 braços</text>` +
    aparece(0.6, [4, 2, 1].map((v, i) => `<text x="${520 + i * 100}" y="80" text-anchor="middle" class="mrot" style="font-size:24px;fill:#148a32">${v}</text>` + em(520 + i * 100, 160, 0.9, lampada(0, 0, 1, 1))).join('')) +
    aparece(1.2, `<text x="620" y="270" text-anchor="middle" style="font:900 28px var(--ui);fill:#148a32">3 lâmpadas: 0 até 7</text><text x="620" y="310" text-anchor="middle" style="font:800 22px var(--ui);fill:#52749b">8 números, como os braços do polvo</text>`),
  dezenas: () => `<text x="450" y="40" text-anchor="middle" class="mrot" style="font-size:22px">pacotes de 10 balas</text>` + [0, 1].map(i => `<g transform="translate(${200 + i * 140},170)"><rect x="-50" y="-70" width="100" height="140" rx="14" fill="#2f80ed"/><text y="14" text-anchor="middle" style="font:900 40px var(--ui);fill:#fff">10</text></g>`).join('') + Array.from({ length: 5 }, (_, i) => `<circle cx="${520 + i * 50}" cy="170" r="20" fill="#ffd83d" stroke="#d9a400" stroke-width="3"/>`).join('') +
    `<text x="610" y="240" text-anchor="middle" style="font:800 22px var(--ui);fill:#52749b">5 soltas</text>` + aparece(0.6, `<text x="450" y="330" text-anchor="middle" style="font:900 34px var(--ui);fill:#2f80ed">25 = 2 pacotes de 10 + 5</text>`),
  votacao: (v = [1, 1, 0]) => v.map((x, i) => `<g transform="translate(${170 + i * 200},150)"><circle cy="-40" r="42" fill="${['#ffcf9e', '#c98d5f', '#f2c4a0'][i]}"/><rect x="-55" y="5" width="110" height="110" rx="40" fill="${['#2f80ed', '#1fa463', '#e2467f'][i]}"/><circle cy="60" r="44" fill="#fff"/><g transform="translate(0,${x ? 66 : 58}) rotate(${x ? 0 : 180}) scale(1.3)"><path d="M-14,10 v-20 q0,-14 10,-22 l6,4 q-4,8 -2,16 h16 q8,0 8,8 l-4,18 q-2,6 -8,6 h-26z" fill="${x ? '#1fa463' : '#e2467f'}"/></g><text y="-95" text-anchor="middle" style="font:900 22px var(--ui);fill:#103765">${['Ana', 'Bia', 'Caio'][i]}</text><text y="155" text-anchor="middle" style="font:900 22px var(--ui);fill:${x ? '#148a32' : '#c2185b'}">${x ? 'quer (1)' : 'não quer (0)'}</text></g>`).join('') +
    aparece(0.6, `<g transform="translate(790,150)"><rect x="-80" y="-50" width="160" height="100" rx="18" fill="${v.reduce((a, b) => a + b) >= 2 ? '#1fa463' : '#c2185b'}"/><text y="-8" text-anchor="middle" style="font:800 18px var(--ui);fill:#fff">${v.reduce((a, b) => a + b)} de 3 querem</text><text y="30" text-anchor="middle" style="font:900 28px var(--ui);fill:#fff">${v.reduce((a, b) => a + b) >= 2 ? 'VÃO!' : 'NÃO VÃO'}</text></g>`),
  jeitos: () => `<text x="230" y="44" text-anchor="middle" class="mrot" style="font-size:22px">2 chaves</text><text x="660" y="44" text-anchor="middle" class="mrot" style="font-size:22px">3 chaves</text>` +
    [0, 1, 2, 3].map(r => `<text x="230" y="${100 + r * 38}" text-anchor="middle" style="font:900 30px var(--ui);fill:#103765;letter-spacing:.3em">${r.toString(2).padStart(2, '0')}</text>`).join('') + `<text x="230" y="290" text-anchor="middle" style="font:900 28px var(--ui);fill:#2f80ed">4 jeitos</text>` +
    Array.from({ length: 8 }, (_, r) => aparece(0.3 + r * 0.15, `<text x="${600 + Math.floor(r / 4) * 130}" y="${100 + (r % 4) * 38}" text-anchor="middle" style="font:900 30px var(--ui);fill:#103765;letter-spacing:.3em">${r.toString(2).padStart(3, '0')}</text>`)).join('') + aparece(1.6, `<text x="660" y="290" text-anchor="middle" style="font:900 28px var(--ui);fill:#8b4fd8">8 jeitos</text><text x="450" y="350" text-anchor="middle" class="mrot">cada chave a mais DOBRA os jeitos</text>`),
  circExpr: () => em(120, 110, 0.7, bitQ(1)) + `<text x="70" y="118" class="mrot">A</text>` + em(120, 250, 0.7, bitQ(1)) + `<text x="70" y="258" class="mrot">B</text>` + fioArte('M145,110 C200,110 200,160 270,160', 1, 7) + fioArte('M145,250 C200,250 200,200 270,200', 1, 7) + em(320, 180, 1.1, portaBox('and')) + fioArte('M372,180 H450', 1, 7) + em(495, 172, 1.1, ledArte(1)) +
    aparece(0.6, `<path d="M560,180 H620" stroke="#9fb6cc" stroke-width="6"/><path d="M628,180 l-14,-9 v18z" fill="#9fb6cc"/><text x="740" y="200" text-anchor="middle" style="font:900 64px var(--ui);fill:${COR.and}">A · B</text><text x="740" y="260" text-anchor="middle" class="mrot" style="font-size:20px">"A e B"</text>`),
  bolo: () => `<text x="450" y="50" text-anchor="middle" class="mrot" style="font-size:22px">na matemática</text><g transform="translate(220,190)"><rect x="-150" y="-90" width="300" height="180" rx="16" fill="#fff" stroke="#c9d6e3" stroke-width="4"/><text x="-120" y="-30" style="font:800 24px var(--ui);fill:#52749b">"duas vezes três,</text><text x="-120" y="10" style="font:800 24px var(--ui);fill:#52749b">mais um"</text></g>` +
    aparece(0.5, `<path d="M390,190 H500" stroke="#9fb6cc" stroke-width="6"/><path d="M508,190 l-14,-9 v18z" fill="#9fb6cc"/><text x="680" y="210" text-anchor="middle" style="font:900 64px var(--ui);fill:#d97a00">2 × 3 + 1</text><text x="680" y="265" text-anchor="middle" class="mrot" style="font-size:20px">o mesmo, em poucos símbolos</text>`),
  microAndT: () => cadeia([['tampa fechada', 1], ['botão pressionado', 1]], ['AND', COR.and, 'and'], ['liga!', 1]),
  microNand: () => cadeia([['tampa fechada', 1], ['botão pressionado', 1]], ['NAND', COR.nand, 'nand'], ['luz "pode abrir"', 0]),
  microNand0: () => cadeia([['tampa aberta', 0], ['botão pressionado', 1]], ['NAND', COR.nand, 'nand'], ['luz "pode abrir"', 1]),
  letrasHex: () => [10, 11, 12, 13, 14, 15].map((v, i) => aparece(0.2 + i * 0.35, `<g transform="translate(${110 + i * 136},0)"><text y="110" text-anchor="middle" style="font:900 44px var(--ui);fill:#d97a00">${v}</text><path d="M0,130 v40" stroke="#9fb6cc" stroke-width="5"/><path d="M-9,162 l9,12 l9,-12" fill="none" stroke="#9fb6cc" stroke-width="5"/><rect x="-46" y="190" width="92" height="92" rx="18" fill="#8b4fd8"/><text y="258" text-anchor="middle" style="font:900 60px var(--ui);fill:#fff">${DIG(v)}</text></g>`)).join(''),
  carroNor: () => cadeia([['porta do motorista', 0], ['porta do passageiro', 0]], ['NOR', COR.nor, 'nor'], ['luz "pode andar"', 1]),
  nandNot: () => `<text x="450" y="50" text-anchor="middle" class="mrot" style="font-size:22px">um fio só, dividido em dois</text>` + em(150, 190, 1.1, chaveArte(1)) + fioArte('M215,190 H290 C330,190 330,165 380,165', 1, 8) + fioArte('M290,190 C330,190 330,215 380,215', 1, 8) + `<circle cx="290" cy="190" r="9" fill="${COR.um}"/>` + em(450, 190, 1.2, portaBox('nand')) + `<text x="450" y="270" text-anchor="middle" class="mrot" style="fill:${COR.nand}">NAND</text>` + fioArte('M510,190 H680', 0, 8) + em(740, 180, 1.4, ledArte(0)) + aparece(0.8, `<text x="450" y="340" text-anchor="middle" style="font:900 30px var(--ui);fill:${COR.not}">entra 1, sai 0: virou um NOT!</text>`),
});

// ---------- figuras dos cartões e opções ----------
const tresFig = p => `<svg viewBox="0 0 600 260"><text x="40" y="78" class="mrot">A</text><text x="40" y="198" class="mrot">B</text>${['M70,70 H110 C130,70 130,58 150,58', 'M110,70 C130,70 130,82 150,82', 'M70,190 H110 C130,190 130,178 150,178', 'M110,190 C130,190 130,202 150,202', 'M245,70 C300,70 300,118 340,118', 'M245,190 C300,190 300,142 340,142', 'M440,130 H520'].map(d => `<path d="${d}" stroke="#9fb6cc" stroke-width="6" fill="none"/>`).join('')}${em(200, 70, 0.9, portaBox(p))}${em(200, 190, 0.9, portaBox(p))}${em(390, 130, 1, portaBox(p))}<text x="200" y="20" text-anchor="middle" class="mrot" style="font-size:17px">vira NOT</text><text x="555" y="138" text-anchor="middle" class="mrot" style="fill:${COR[p === 'nand' ? 'or' : 'and']}">${p === 'nand' ? 'OR' : 'AND'}</text></svg>`;
const bitQ = (v) => `<rect x="-32" y="-32" width="64" height="64" rx="15" fill="${v ? COR.um : COR.zero}"/><text y="14" text-anchor="middle" class="mbitq">${v}</text>`;
const notBox = `<rect x="-44" y="-34" width="88" height="68" rx="14" fill="#fff" stroke="${COR.not}" stroke-width="3"/>` + em(-2, 0, 1.4, simbolo('not', COR.not));
const bitMini = v => `<span class="bmini b${v}">${v}</span>`;
const portaBox = (tipo, s = 1) => em(0, 0, s, `<rect x="-46" y="-40" width="92" height="80" rx="14" fill="#fff" stroke="${COR[tipo]}" stroke-width="3"/>` + em(-2, 0, 1.4, simbolo(tipo, COR[tipo])));
// mapa de Karnaugh: a tabela arrumada em grade. n=2: 2x2; n=3: 2x4 (colunas BC na ordem 00 01 11 10)
const COLS_K = { 2: [0, 1], 3: [0, 1, 3, 2] };
const celulasK = n => [0, 1].flatMap(a => COLS_K[n].map((c, j) => ({ a, j, idx: (a << (n - 1)) | c })));
function desenharMapa(n, vals, op = {}) {
  const W = 110, x0 = 150, y0 = 96, cols = COLS_K[n], cel = celulasK(n), larg = x0 + cols.length * W + 20;
  const nb = v => n === 3 ? v.toString(2).padStart(2, '0') : String(v);
  let c = `<text x="${x0 + cols.length * W / 2}" y="30" text-anchor="middle" class="mrot" style="font-size:22px;fill:#1fa463">${n === 3 ? 'S F' : 'S'}</text>`;
  cols.forEach((v, j) => { c += `<text x="${x0 + j * W + W / 2}" y="76" text-anchor="middle" style="font:900 24px var(--ui);fill:#103765">${nb(v)}</text>`; });
  [0, 1].forEach(a => { c += `<text x="${x0 - 22}" y="${y0 + a * W + W / 2 + 9}" text-anchor="end" style="font:900 24px var(--ui);fill:#103765"><tspan style="fill:#1fa463">P</tspan> = ${a}</text>`; });
  const sel = op.sel || new Set();
  cel.forEach((k, r) => {
    const x = x0 + k.j * W, y = y0 + k.a * W, v = vals[k.idx], marcado = sel.has(k.idx);
    c += `<g class="kcel${op.clicavel ? ' clicavel' : ''}" data-k="${r}" role="button" tabindex="${op.clicavel ? 0 : -1}"><rect x="${x + 4}" y="${y + 4}" width="${W - 8}" height="${W - 8}" rx="16" fill="${marcado ? '#c8f0d6' : '#fff'}" stroke="${marcado ? '#1fa463' : '#c9d6e3'}" stroke-width="${marcado ? 6 : 3}"/>` +
      (v === null || v === undefined ? `<text x="${x + W / 2}" y="${y + W / 2 + 14}" text-anchor="middle" style="font:900 40px var(--ui);fill:#9fb6cc">?</text>` : `<rect x="${x + 26}" y="${y + 26}" width="${W - 52}" height="${W - 52}" rx="12" fill="${v ? COR.um : COR.zero}"/><text x="${x + W / 2}" y="${y + W / 2 + 11}" text-anchor="middle" class="mbitq" style="font-size:30px">${v}</text>`) +
      (op.teclas ? `<text x="${x + 16}" y="${y + 26}" style="font:800 14px var(--ui);fill:#9fb6cc">${r + 1}</text>` : '') + `</g>`;
  });
  if (op.agora !== undefined && !op.grupo) { const k = cel.find(q => q.idx === op.agora); c += `<rect x="${x0 + k.j * W}" y="${y0 + k.a * W}" width="${W}" height="${W}" rx="20" fill="none" stroke="#ffcc13" stroke-width="6" stroke-dasharray="12 7" pointer-events="none"/>`; }
  if (op.grupo) {
    const gs = cel.filter(k => op.grupo.includes(k.idx)), js = gs.map(k => k.j), as = gs.map(k => k.a);
    const j0 = Math.min(...js), j1 = Math.max(...js), a0 = Math.min(...as), a1 = Math.max(...as);
    c += `<rect x="${x0 + j0 * W - 4}" y="${y0 + a0 * W - 4}" width="${(j1 - j0 + 1) * W + 8}" height="${(a1 - a0 + 1) * W + 8}" rx="26" fill="#1fa463" fill-opacity=".12" stroke="#1fa463" stroke-width="7" class="kgrupo"/>`;
  }
  return `<svg viewBox="0 0 ${larg} ${y0 + 2 * W + 20}" class="kmapa" role="img" aria-label="Mapa">${c}</svg>`;
}
function figPorta(tipo, a, b, oculta) {
  const sai = a === undefined || oculta ? null : FAZ[tipo](a, b);
  const fio = (d, v) => (v === undefined || v === null ? `<path d="${d}" stroke="#9fb6cc" stroke-width="7" fill="none" stroke-linecap="round"/>` : fioArte(d, v, 7));
  return `<svg viewBox="0 0 560 200" class="fporta">${a !== undefined ? em(55, 55, 0.9, bitQ(a)) + em(55, 145, 0.9, bitQ(b)) : `<text x="55" y="68" text-anchor="middle" class="mrot">A</text><text x="55" y="158" text-anchor="middle" class="mrot">B</text>`}
    ${fio('M90,55 C170,55 170,80 232,80', a)}${fio('M90,145 C170,145 170,120 232,120', b)}${em(280, 100, 1.15, portaBox(tipo))}<text x="280" y="180" text-anchor="middle" class="mrot" style="fill:${COR[tipo]}">${NOME[tipo]}</text>
    ${fio('M335,100 H450', sai)}${sai !== null ? em(495, 96, 1.1, ledArte(sai)) : `<text x="495" y="112" text-anchor="middle" class="mpergunta" style="font-size:48px">?</text>`}</svg>`;
}
function figura(nome) {
  if (typeof nome === 'object') return desenharCirc(nome, {});
  const fv = figViva(nome); if (fv) return fv;
  if (nome === 'placa') return desenharPlaca({ rotulos: true, pe: emPe() });
  if (nome === 'placa-zonas') return desenharPlaca({ zonas: true, led: true, pe: emPe() });
  if (nome === 'bga') return desenharPinos({ pe: emPe() });
  if (/^cpu-/.test(nome) && CPUFIG[nome.slice(4)]) { const f = CPUFIG[nome.slice(4)], st = novoCpu(f.st); return desenharCpu(f.prog || [], st, { estatico: true, foco: f.foco, recorta: true }); }
  const cf = /^cod(circ|sem)?-([a-z0-9]+)$/.exec(nome); if (cf && COD[cf[2]]) { const cd = COD[cf[2]]; return `<div class="pcodwrap pcodfig">${cartaoCodigo(cd, { zonas: cf[1] !== 'sem' })}${cf[1] === 'circ' && cd.sim ? `<div class="pcodsim">${simCodigo(cd.sim, { v: Object.fromEntries((cd.sim.ent || []).map(n => [n, 1])), cont: 5, pulsos: 5 }, cd.sim.lacFig ?? null)}</div>` : ''}</div>`; }
  if (nome === 'simbolos') return `<div class="pcodsimb">${Object.entries(NOME_OP).map(([s, n]) => `<div><code>${escHtml(s)}</code><span>${n}</span></div>`).join('')}</div>`;
  const pn = /^pino-([A-Z]\d+)$/.exec(nome); if (pn) return desenharPinos({ sel: pn[1], mostra: true, certo: pn[1], guia: pn[1], fixo: true, pe: emPe() });
  const mq = /^maq-(\w+?)(?:-(\w+))?$/.exec(nome);
  if (mq && MAQ[mq[1]]) return desenharMaq({ maq: MAQ[mq[1]] }, { estado: mq[2] || MAQ[mq[1]].inicio });
  const rc = /^c4-([01]{4})$/.exec(nome);
  if (rc) { const b = [...rc[1]].map(Number); return desenharContador({ n: 4, modo: 'contador' }, { d: b, q: b, hist: [], bate: true }); }
  const c9 = /^c9-([01]{4})$/.exec(nome); if (c9) return desenharContador({ n: 4, ate: 9 }, { q: [...c9[1]].map(Number), hist: [] });
  const r1 = /^r1-([01])-([01])$/.exec(nome), rds = /^rd-([01]{4})$/.exec(nome);
  if (r1) return desenharReg({ n: 1, modo: 'paralelo' }, { d: [Number(r1[1])], q: [Number(r1[2])] });
  if (rds) return desenharReg({ n: 4, modo: 'desloca' }, { d: [], q: [...rds[1]].map(Number), ent: 0 });
  const rr = /^r4-([01]{4})$/.exec(nome);
  if (rr) { const b = [...rr[1]].map(Number); return desenharReg({ n: 4, modo: 'paralelo' }, { d: b, q: b, load: 0, ent: 0, bate: true }); }
  if (/^cena-/.test(nome) && CAMADA[nome.slice(5)]) return `<svg viewBox="${emPe() && CAMADA[nome.slice(5)].viva ? '130 6 704 374' : '0 0 900 380'}" class="mcena">${CAMADA[nome.slice(5)]().replace(/<g opacity="0"><set attributeName="opacity" to="1" begin="[\d.]+s" fill="freeze"\/>/g, '<g>')}</svg>`;
  const m = /^p-(and|or|xor|nand|nor|xnor)(?:-(\d)(\d)(q?))?$/.exec(nome);
  const lb = /^b-([01]+)(p?)(s?)$/.exec(nome);
  const lg = /^g([34])-([01]+)(p?)(s?)$/.exec(nome);
  if (lg) return desenharLamp([...lg[2]].map(Number), { grupo: Number(lg[1]), pesos: !!lg[3], soma: !!lg[4], mini: true, cor: lg[1] === '3' ? '#148a32' : '#8b4fd8' });
  const ls = /^([sm])-([01]+)-([01]+)(v?)(d?)(r?)(x?)$/.exec(nome);
  if (nome === 'moeda4') return `<svg viewBox="-60 -60 120 120" class="mmoedafig" role="img" aria-label="moeda de 4">${em(0, 0, 2, moeda(0, 0, 4))}</svg>`;
  if (nome === 'troca') return `<svg viewBox="0 0 300 150" class="mtrocafig" role="img" aria-label="1 moeda de 2 vira 2 moedas de 1">${em(50, 80, 1.5, moeda(0, 0, 2))}${setaTroca(92, 158, 60)}${em(195, 80, 1.4, moeda(0, 0, 1))}${em(262, 80, 1.4, moeda(0, 0, 1))}</svg>`;
  if (ls) { const men = ls[1] === 'm', n = ls[2].length, a = parseInt(ls[2], 2), b = parseInt(ls[3], 2), r = ls[6] ? (men ? a - b : a + b) : -1; return desenharConta(a, b, n, r < 0 ? null : Array.from({ length: men ? n : n + 1 }, (_, j) => (r >> ((men ? n - 1 : n) - j)) & 1), { sinal: men ? '-' : '+', vaium: !!ls[4], dec: !!ls[5], mini: true, pesos: !ls[7] }); }
  const lc = /^cor-([0-9A-F]{6})$/.exec(nome);
  if (lc) return `<svg viewBox="0 0 220 170"><rect x="10" y="10" width="200" height="110" rx="18" fill="#${lc[1]}" stroke="#c9d6e3" stroke-width="3"/><text x="110" y="156" text-anchor="middle" style="font:900 26px var(--ui);fill:#103765">${lc[1]}</text></svg>`;
  const lseg = /^seg-([0-9A-F]+)$/.exec(nome);
  if (lseg) return segFig(lseg[1]);
  const lcomp = /^comp-([01]{4})-([01]{4})$/.exec(nome);
  if (lcomp) return desenharCalc(4, [...lcomp[1]].map(Number), [...lcomp[2]].map(Number), { modo: 'ula', op: 1, semOp: true });
  if (nome === 'seg-3>9') return `<svg viewBox="-110 -140 580 280" class="msegfig dupla"><rect x="-100" y="-130" width="200" height="260" rx="22" fill="#1d1414"/>${desenharSeg(new Set(SEG[3]))}<path d="M125,0 h84 M185,-26 l28,26 l-28,26" fill="none" stroke="#0097a7" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(360,0)"><rect x="-100" y="-130" width="200" height="260" rx="22" fill="#1d1414"/>${desenharSeg(new Set(SEG[9]))}</g></svg>`;
  const lcalc = /^calc-([01]{4})-([01]{4})$/.exec(nome);
  if (lcalc) return desenharCalc(4, [...lcalc[1]].map(Number), [...lcalc[2]].map(Number));
  if (nome === 'balanca') return `<svg viewBox="0 0 900 380">${CAMADA.balanca()}</svg>`;
  if (nome === 'resumo8') return `<svg viewBox="0 0 640 300">${[['MUX', 'escolhe'], ['DECODIFICADOR', 'acende uma luz'], ['CODIFICADOR', 'tecla vira número'], ['COMPARADOR', 'quem é maior']].map(([t, d], i) => `<g transform="translate(${170 + (i % 2) * 300},${80 + Math.floor(i / 2) * 140})"><rect x="-140" y="-55" width="280" height="110" rx="18" fill="#263445"/><text y="-6" text-anchor="middle" style="font:900 22px var(--ui);fill:#cfe2f3">${t}</text><text y="28" text-anchor="middle" style="font:800 18px var(--ui);fill:#ffcc13">${d}</text></g>`).join('')}</svg>`;
  if (nome === 'c-mux') return desenharCirc({ nos: [{ id: 'e0', tipo: 'chave', x: 150, y: 70, v: 1, rotulo: 'E0', s: 0.8 }, { id: 'e1', tipo: 'chave', x: 150, y: 190, v: 0, rotulo: 'E1', s: 0.8 }, { id: 'esc', tipo: 'chave', x: 150, y: 310, v: 0, rotulo: 'escolhe', s: 0.8 }, { id: 'm', tipo: 'bloco', bloco: 'mux', x: 470, y: 190 }, { id: 'l', tipo: 'luz', x: 760, y: 190, rotulo: 'saída' }], fios: [['e0', 'm', 0], ['e1', 'm', 1], ['esc', 'm', 2], ['m', 'l']] }).replace('class="mcirc"', 'class="mcirc mini"');
  if (nome === 'ula') return desenharCalc(4, [0, 1, 0, 1], [0, 0, 1, 1], { modo: 'ula' });
  const lk = /^k([23])-([01]{4,8})(?:-g([0-7]+))?$/.exec(nome);
  if (lk) return desenharMapa(Number(lk[1]), [...lk[2]].map(Number), { grupo: lk[3] ? [...lk[3]].map(Number) : null });
  const lx = /^x-(.+)$/.exec(nome);
  if (lx) return `<svg viewBox="0 0 420 140"><rect x="6" y="6" width="408" height="128" rx="22" fill="#f1ecfb" stroke="#8b4fd8" stroke-width="4"/><text x="210" y="92" text-anchor="middle" style="font:900 ${Math.min(54, Math.floor(700 / lx[1].replace(/[~()]/g, '').length))}px var(--ui);fill:#103765">${barraSvg(lx[1])}</text></svg>`;
  const lnum = /^n-(.+)$/.exec(nome);
  if (lnum) return `<svg viewBox="0 0 320 160"><rect x="10" y="10" width="300" height="140" rx="22" fill="#fff1dd" stroke="#d97a00" stroke-width="4"/><text x="160" y="105" text-anchor="middle" style="font:900 64px var(--ui);fill:#103765">${lnum[1]}</text></svg>`;
  if (lb) return desenharLamp([...lb[1]].map(Number), { pesos: !!lb[2], soma: !!lb[3], mini: true });
  const mm = /^m-(dado|pisca|conta)-(\d)-?(\d)?$/.exec(nome);
  if (mm) return desenharMemo(mm[1], mm[1] === 'conta' ? { n: Number(mm[2]) } : mm[1] === 'dado' ? { dado: Number(mm[2]), q: Number(mm[3]) } : { q: Number(mm[2]) });
  if (nome === 'onda') return ondaFig();
  const lhz = /^onda-(\d)$/.exec(nome); // N batidas dentro de 1 segundo
  if (lhz) { const k = Number(lhz[1]), p = 440 / k; return `<svg viewBox="0 0 520 190" class="ondaseg"><rect x="6" y="6" width="508" height="178" rx="20" fill="#fff" stroke="#c9d6e3" stroke-width="4"/><path d="M40,24 V140 M480,24 V140" stroke="#9fb0c2" stroke-width="4" stroke-dasharray="8 6"/><path d="M40,120${Array.from({ length: k }, (_, i) => ` V44 H${40 + i * p + p / 2} V120 H${40 + (i + 1) * p}`).join('')}" fill="none" stroke="#ff8a00" stroke-width="9" stroke-linejoin="round"/><path d="M44,152 H476" stroke="#52749b" stroke-width="3"/><text x="260" y="176" text-anchor="middle" style="font:900 20px var(--ui);fill:#52749b">1 segundo</text></svg>`; }
  if (nome === 'escada-hz') return `<svg viewBox="0 0 560 270">${[['1 Hz', '1 batida', '#2f80ed'], ['1 kHz', '1 mil batidas', '#8b4fd8'], ['1 MHz', '1 milhão de batidas', '#ff8a00']].map(([a, b, cor], i) => `<g transform="translate(0,${184 - i * 86})"><rect x="6" y="0" width="${290 + i * 128}" height="76" rx="18" fill="${cor}"/><text x="26" y="50" style="font:900 34px var(--ui);fill:#fff">${a}</text><text x="${280 + i * 128}" y="47" text-anchor="end" style="font:800 ${i === 2 ? 25 : 20}px var(--ui);fill:#fff">${b}</text></g>`).join('')}</svg>`;
  if (m) return m[2] === undefined ? figPorta(m[1]) : figPorta(m[1], Number(m[2]), Number(m[3]), m[4] === 'q');
  return FIG[nome]();
}
const FIG = {
  notand: () => `<svg viewBox="0 0 560 200">${em(45, 55, 0.8, bitQ(0))}${fioArte('M72,55 H120', 0, 7)}${em(165, 55, 0.85, notBox)}${fioArte('M205,55 C260,55 260,80 300,80', 1, 7)}${em(45, 145, 0.8, bitQ(1))}${fioArte('M72,145 C200,145 200,120 300,120', 1, 7)}${em(345, 100, 1, portaBox('and'))}${fioArte('M395,100 H450', 1, 7)}${em(495, 96, 1.1, ledArte(1))}</svg>`,
  'p-and': () => figPorta('and'), 'p-or': () => figPorta('or'),
  votos: () => `<svg viewBox="0 0 900 380">${CAMADA.votacao()}</svg>`,
  'tres-nand': () => tresFig('nand'), 'tres-nor': () => tresFig('nor'),
  letrasHex: () => `<svg viewBox="0 0 900 320">${CAMADA.letrasHex()}</svg>`,
  somador: () => `<svg viewBox="0 0 640 260">${em(60, 80, 0.8, bitQ(1))}${em(60, 180, 0.8, bitQ(1))}${fioArte('M90,80 H200', 1, 7)}${fioArte('M90,180 H200', 1, 7)}<rect x="200" y="30" width="230" height="200" rx="22" fill="#263445"/><text x="315" y="62" text-anchor="middle" style="font:900 18px var(--ui);fill:#cfe2f3;letter-spacing:.1em">SOMADOR</text>${em(280, 120, 1, simbolo('xor', COR.xor))}${em(280, 185, 1, simbolo('and', COR.and))}<text x="370" y="128" text-anchor="middle" style="font:800 15px var(--ui);fill:#cfe2f3">fica</text><text x="370" y="193" text-anchor="middle" style="font:800 15px var(--ui);fill:#ffcc13">vai um</text>${fioArte('M430,90 H520', 0, 7)}${fioArte('M430,170 H520', 1, 7)}${em(565, 90, 0.8, bitQ(0))}${em(565, 170, 0.8, bitQ(1))}<text x="565" y="240" text-anchor="middle" class="mrot" style="font-size:18px">1 + 1 = 10</text></svg>`,
  energia1: () => circuitoEnergia(1, { mini: true }), energia0: () => circuitoEnergia(0, { mini: true }),
  bit10: () => `<svg viewBox="-110 -60 220 120">${em(-50, 0, 1.3, bitQ(1))}${em(50, 0, 1.3, bitQ(0))}</svg>`,
  bit1: () => `<svg viewBox="-50 -50 100 100">${bitQ(1)}</svg>`, bit0: () => `<svg viewBox="-50 -50 100 100">${bitQ(0)}</svg>`,
  letra8: () => `<svg viewBox="0 0 900 360">${CAMADA.letra8()}</svg>`,
  fios10: () => `<svg viewBox="0 0 560 200">${fioArte('M40,60 H520', 1, 12)}${fioArte('M40,150 H520', 0, 12)}<text x="280" y="38" text-anchor="middle" class="mrot">1: energia passando</text><text x="280" y="190" text-anchor="middle" class="mrot">0: sem energia</text></svg>`,
  not10: () => `<svg viewBox="0 0 560 160">${em(60, 80, 1, bitQ(1))}${fioArte('M95,80 H225', 1, 8)}${em(280, 80, 1.1, notBox)}${fioArte('M335,80 H465', 0, 8)}${em(500, 80, 1, bitQ(0))}</svg>`,
  pinos: () => `<svg viewBox="0 0 560 170">${em(280, 80, 1.6, notBox)}<circle cx="205" cy="80" r="13" class="pino entra"/><circle cx="355" cy="80" r="13" class="pino sai"/>${fioArte('M60,80 H192', 1, 8)}${fioArte('M368,80 H500', 0, 8)}<text x="120" y="130" text-anchor="middle" class="mrot">recebe</text><text x="440" y="130" text-anchor="middle" class="mrot">envia</text><path d="M90,150 H470" stroke="#9fb6cc" stroke-width="4"/><path d="M470,150 l-14,-8 v16 z" fill="#9fb6cc"/></svg>`,
  notnot: () => `<svg viewBox="0 0 640 150">${em(45, 75, 0.9, bitQ(1))}${fioArte('M75,75 H140', 1, 7)}${em(195, 75, 0.95, notBox)}${fioArte('M245,75 H330', 0, 7)}${em(385, 75, 0.95, notBox)}${fioArte('M435,75 H560', 1, 7)}${em(595, 75, 0.9, bitQ(1))}<text x="287" y="55" text-anchor="middle" class="mrot">0</text></svg>`,
  dois: () => `<svg viewBox="0 0 640 230">${em(70, 115, 0.95, chaveArte(true))}<text x="70" y="190" text-anchor="middle" class="mrot" style="font-size:18px">chave em 1</text>${fioArte('M113,115 C200,115 200,55 400,55', 1, 7)}${fioArte('M113,115 C200,115 200,175 250,175', 1, 7)}${em(300, 175, 0.9, notBox)}${fioArte('M345,175 H410', 0, 7)}${em(445, 50, 0.9, ledArte(1))}${em(445, 170, 0.9, ledArte(0))}<text x="490" y="60" class="mrot" style="font-size:20px">varanda: 1</text><text x="490" y="180" class="mrot" style="font-size:20px">quarto: 0</text><text x="225" y="24" text-anchor="middle" class="mrot" style="font-size:15px;fill:#d97a00">o mesmo bit vai pelos dois fios</text></svg>`,
  luz1: () => `<svg viewBox="-60 -70 120 130">${ledArte(1, 1.3)}</svg>`,
  luz0: () => `<svg viewBox="-60 -70 120 130">${ledArte(0, 1.3)}</svg>`,
  'seta-esq': () => `<svg viewBox="-80 -50 160 100">${em(0, 0, 0.9, notBox)}<circle cx="-40" cy="0" r="13" class="pino entra"/><path d="M-78,0 H-58" stroke="${COR.um}" stroke-width="7" stroke-linecap="round"/></svg>`,
  'seta-dir': () => `<svg viewBox="-80 -50 160 100">${em(0, 0, 0.9, notBox)}<circle cx="40" cy="0" r="13" class="pino entra"/><path d="M58,0 H78" stroke="${COR.um}" stroke-width="7" stroke-linecap="round"/></svg>`,
  'c-1not': () => `<svg viewBox="0 0 300 100">${em(35, 50, 0.6, bitQ(1))}${fioArte('M55,50 H110', 1, 6)}${em(150, 50, 0.7, notBox)}${fioArte('M182,50 H240', 0, 6)}${em(265, 48, 0.6, ledArte(0))}</svg>`,
  'c-2not': () => `<svg viewBox="0 0 300 100">${em(25, 50, 0.55, bitQ(1))}${fioArte('M43,50 H75', 1, 6)}${em(103, 50, 0.6, notBox)}${fioArte('M130,50 H152', 0, 6)}${em(180, 50, 0.6, notBox)}${fioArte('M207,50 H245', 1, 6)}${em(270, 48, 0.6, ledArte(1))}</svg>`,
};
const etiq = (x, y, txt, cor = '#103765', fundo = '#fff') => `<g transform="translate(${x},${y})"><rect x="${-txt.length * 5.2 - 16}" y="-16" width="${txt.length * 10.4 + 32}" height="32" rx="16" fill="${fundo}" stroke="${cor}" stroke-opacity=".35" stroke-width="2"/><text y="6" text-anchor="middle" style="font:900 16px var(--ui);fill:${cor}">${txt}</text></g>`;
const noite = (c) => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#1d2b4a"/>${[[90, 60], [200, 110], [620, 50], [700, 140], [330, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity=".7"/>`).join('')}${c}</svg>`;
const CENAS = {
  cozinha: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.micro()}</svg>`,
  placarSoma: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#1d2b4a"/><rect x="90" y="36" width="720" height="244" rx="24" fill="#263445" stroke="#52749b" stroke-width="6"/><text x="450" y="88" text-anchor="middle" style="font:900 26px var(--ui);fill:#cfe2f3;letter-spacing:.2em">PONTOS</text>${[[0, 1, 1, 0, 'jogada 1: 6'], [0, 1, 1, 1, 'jogada 2: +7']].map(([a, b, c, d, rot], r) => [a, b, c, d].map((v, i) => `<rect x="${300 + i * 62}" y="${116 + r * 80}" width="50" height="50" rx="12" fill="${v ? COR.um : COR.zero}"/><text x="${325 + i * 62}" y="${152 + r * 80}" text-anchor="middle" style="font:900 30px var(--ui);fill:#fff">${v}</text>`).join('') + `<text x="250" y="${150 + r * 80}" text-anchor="end" style="font:800 20px var(--ui);fill:#cfe2f3">${rot}</text>`).join('')}<text x="450" y="345" text-anchor="middle" style="font:900 48px var(--ui);fill:#ff5b5b">total = ?</text></svg>`,
  placar: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#1d2b4a"/><rect x="200" y="70" width="500" height="220" rx="24" fill="#263445" stroke="#52749b" stroke-width="6"/><text x="450" y="120" text-anchor="middle" style="font:900 26px var(--ui);fill:#cfe2f3;letter-spacing:.2em">PONTOS</text>${[0, 1, 2, 3].map(i => em(300 + i * 100, 205, 1, lampada(0, 0, i % 2, 0.9))).join('')}<text x="450" y="340" text-anchor="middle" style="font:900 60px var(--ui);fill:#ff5b5b">? ?</text></svg>`,
  lembrar: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#1d2b4a"/><rect x="160" y="140" width="120" height="160" rx="16" fill="#2b3d63"/><circle cx="220" cy="220" r="36" fill="#e2467f"/><text x="220" y="340" text-anchor="middle" class="mrot" style="fill:#cfe2f3">botão</text>${em(650, 200, 1.6, ledArte(0))}<text x="650" y="340" text-anchor="middle" class="mrot" style="fill:#cfe2f3">luz</text><text x="440" y="215" text-anchor="middle" style="font:900 64px var(--ui);fill:#ffcc13">?</text></svg>`,
  calor: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#ffe9c7"/><circle cx="780" cy="80" r="48" fill="#ffb020"/><rect x="90" y="250" width="300" height="90" rx="14" fill="#f2c98a"/><g transform="translate(560,190)"><rect x="-8" y="0" width="16" height="140" fill="#7d8b99"/><circle r="70" fill="#fff" stroke="#7d8b99" stroke-width="6"/>${[0, 120, 240].map(r => `<ellipse rx="16" ry="52" cy="-30" transform="rotate(${r})" fill="#9fd3ff"/>`).join('')}<circle r="12" fill="#7d8b99"/></g><text x="240" y="230" text-anchor="middle" class="mrot">quarto vazio</text></svg>`,
  jardim: () => `<svg viewBox="0 0 900 380" class="mcena"><defs><clipPath id="jclip"><rect width="900" height="380" rx="30"/></clipPath></defs><g clip-path="url(#jclip)"><rect width="900" height="380" fill="#9fd8ff"/><circle cx="760" cy="80" r="42" fill="#ffd34d"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<path d="M760,80 L${760 + Math.cos(k * 0.785) * 66},${80 + Math.sin(k * 0.785) * 66}" stroke="#ffd34d" stroke-width="5" stroke-linecap="round"/>`).join('')}
<rect x="30" y="120" width="220" height="190" fill="#e8d3b5"/><path d="M15,120 L140,50 L265,120z" fill="#a0523c"/><rect x="110" y="210" width="60" height="100" rx="4" fill="#7a5640"/><rect x="50" y="150" width="46" height="40" rx="4" fill="#bfe3ff"/><rect x="190" y="150" width="46" height="40" rx="4" fill="#bfe3ff"/>
<rect y="300" width="900" height="80" fill="#5bb36a"/><path d="M170,310 C260,330 380,320 450,380 H560 C470,320 320,300 200,300z" fill="#d8c3a0"/>
${[[330, 290, 34], [620, 285, 40], [700, 300, 30], [860, 290, 36]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3f9a52"/><circle cx="${x - r / 3}" cy="${y - r / 3}" r="${r / 2.5}" fill="#58b86b"/>`).join('')}${[[380, 315, '#ff6b8b'], [400, 322, '#ffd34d'], [650, 318, '#ff6b8b']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`).join('')}
<rect x="496" y="160" width="10" height="150" rx="4" fill="#4a5663"/><rect x="480" y="128" width="42" height="40" rx="8" fill="#ffd83d" stroke="#d9a400" stroke-width="3"/><circle cx="501" cy="148" r="50" fill="#ffd83d" opacity=".25"><animate attributeName="opacity" values=".15;.35;.15" dur="1.6s" repeatCount="indefinite"/></circle><path d="M476,128 h50 l-6,-12 h-38z" fill="#4a5663"/>
${etiq(501, 98, 'acesa de dia: desperdício!', '#e2467f')}
${etiq(700, 200, 'deve acender: ESCURO E tem GENTE', '#8b4fd8')}</g></svg>`,
  campainha: () => `<svg viewBox="0 0 900 380" class="mcena"><defs><clipPath id="cclip"><rect width="900" height="380" rx="30"/></clipPath></defs><g clip-path="url(#cclip)"><rect width="900" height="380" fill="#cfeaff"/><rect y="320" width="900" height="60" fill="#7cc47f"/>
<path d="M140,150 L450,50 L760,150z" fill="#a0523c"/><rect x="160" y="150" width="580" height="175" fill="#f3e6cf"/><rect x="160" y="150" width="580" height="175" fill="none" stroke="#c9b38f" stroke-width="4"/>
<rect x="200" y="200" width="80" height="125" rx="4" fill="#2f80ed"/><circle cx="268" cy="265" r="5" fill="#ffd34d"/><rect x="292" y="235" width="20" height="30" rx="5" fill="#fff" stroke="#8a96a3" stroke-width="2"/><circle cx="302" cy="250" r="6" fill="#e2467f"/>
<rect x="620" y="200" width="80" height="125" rx="4" fill="#1fa463"/><circle cx="632" cy="265" r="5" fill="#ffd34d"/><rect x="588" y="235" width="20" height="30" rx="5" fill="#fff" stroke="#8a96a3" stroke-width="2"/><circle cx="598" cy="250" r="6" fill="#e2467f"/>
<path d="M312,250 C380,250 400,190 440,190 M588,250 C520,250 500,190 460,190" stroke="#8a96a3" stroke-width="4" fill="none" stroke-dasharray="7 5"/>
<g transform="translate(450,190)"><g><animateTransform attributeName="transform" type="rotate" values="0;-14;14;-10;10;0;0" dur="1.8s" repeatCount="indefinite"/><path d="M-26,14 q0,-40 26,-42 q26,2 26,42z" fill="#ffd34d" stroke="#d9a400" stroke-width="3"/><rect x="-32" y="12" width="64" height="8" rx="4" fill="#d9a400"/><circle cy="26" r="6" fill="#d9a400"/></g><path d="M38,-10 q10,10 0,20 M48,-18 q18,18 0,36" stroke="#d97a00" stroke-width="3" fill="none"/></g>
${etiq(240, 352, 'botão da FRENTE', '#2f80ed')}${etiq(660, 352, 'botão dos FUNDOS', '#148a32')}${etiq(450, 120, 'uma campainha só', '#d97a00')}</g></svg>`,
  garagem: () => `<svg viewBox="0 0 900 380" class="mcena"><defs><clipPath id="gclip"><rect width="900" height="380" rx="30"/></clipPath></defs><g clip-path="url(#gclip)"><rect width="900" height="380" fill="#1d2b4a"/>${[[90, 60], [200, 110], [620, 50], [700, 140], [330, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".8"/>`).join('')}<path d="M806,52 a26,26 0 1 0 20,40 a20,20 0 1 1 -20,-40z" fill="#f4f1c9"/>
<path d="M240,150 L450,80 L660,150z" fill="#5a3d3d"/><rect x="260" y="150" width="380" height="180" fill="#c9b38f"/><rect x="300" y="200" width="300" height="130" fill="#6f7b88"/>${[0, 1, 2, 3, 4].map(k => `<path d="M300,${218 + k * 24} H600" stroke="#56616d" stroke-width="4"/>`).join('')}
<rect x="425" y="160" width="50" height="22" rx="6" fill="#4a5663"/><ellipse cx="450" cy="184" rx="18" ry="6" fill="#e3e8ee"/>
<rect y="330" width="900" height="50" fill="#3a4556"/>
<g><animateTransform attributeName="transform" type="translate" values="260,0;0,0;0,0" keyTimes="0;0.6;1" dur="5s" repeatCount="indefinite"/><g transform="translate(700,300)"><path d="M-80,20 v-26 q4,-14 22,-16 l22,-24 h60 l26,24 q24,2 28,16 v26z" fill="#e2467f"/><path d="M-30,-42 h24 v20 h-42z M2,-42 h28 l18,20 h-46z" fill="#bfe3ff"/><circle cx="-48" cy="22" r="14" fill="#263445"/><circle cx="48" cy="22" r="14" fill="#263445"/><path d="M-82,0 h-8" stroke="#ffd34d" stroke-width="6" stroke-linecap="round"/><path d="M-90,0 L-190,-20 V20z" fill="#ffe680" opacity=".25"/></g></g>
${etiq(170, 230, 'escureceu?', '#2f80ed')}${etiq(780, 230, 'carro chegou?', '#2f80ed')}${etiq(450, 120, 'luz da garagem', '#148a32')}</g></svg>`,
  escada: () => `<svg viewBox="0 0 900 380" class="mcena"><defs><clipPath id="eclip"><rect width="900" height="380" rx="30"/></clipPath></defs><g clip-path="url(#eclip)"><rect width="900" height="380" fill="#efe7f7"/><rect y="0" width="900" height="16" fill="#d9cbe8"/><rect y="330" width="900" height="50" fill="#b98a5e"/>
<rect x="590" y="40" width="300" height="10" fill="#c9b38f"/><rect x="590" y="50" width="300" height="12" fill="#a8835e"/>
<path d="M200,330 H290 V290 H360 V250 H430 V210 H500 V170 H570 V130 H640 V62 H900 V330z" fill="#d9b58c"/><path d="M200,330 H290 V290 H360 V250 H430 V210 H500 V170 H570 V130 H640 V62" stroke="#8c6440" stroke-width="6" fill="none"/>
<path d="M245,250 L640,0" stroke="#8c6440" stroke-width="7"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M${290 + k * 70},${222 - k * 44} V${290 - k * 40}" stroke="#8c6440" stroke-width="4"/>`).join('')}
<rect x="105" y="210" width="34" height="50" rx="6" fill="#fff" stroke="#8a96a3" stroke-width="3"/><rect x="114" y="222" width="16" height="26" rx="4" fill="#c9d3de"/><rect x="716" y="88" width="34" height="50" rx="6" fill="#fff" stroke="#8a96a3" stroke-width="3"/><rect x="725" y="100" width="16" height="26" rx="4" fill="#c9d3de"/>
<rect x="447" y="16" width="6" height="40" fill="#8a96a3"/><path d="M420,56 h60 l-10,24 h-40z" fill="#c9c1b4" stroke="#8f877a" stroke-width="2"/><ellipse cx="450" cy="82" rx="16" ry="6" fill="#e3e8ee"/>
${etiq(122, 290, 'interruptor de BAIXO', '#2f80ed')}${etiq(733, 170, 'interruptor de CIMA', '#2f80ed')}${etiq(450, 120, 'uma luz só', '#148a32')}</g></svg>`,
  casaApagada: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#1d2b4a"/><path d="M300,330 V190 L450,90 L600,190 V330 Z" fill="#2b3d63"/><rect x="420" y="250" width="60" height="80" rx="6" fill="#22324f"/><rect x="340" y="210" width="50" height="50" rx="6" fill="#22324f"/><rect x="510" y="210" width="50" height="50" rx="6" fill="#22324f"/>${[[90, 60], [200, 110], [700, 50], [780, 140], [150, 200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity=".7"/>`).join('')}<circle cx="770" cy="80" r="34" fill="#f4f1c9"/></svg>`,
  quarto: () => `<svg viewBox="0 0 900 380" class="mcena"><defs><clipPath id="qclip"><rect width="900" height="380" rx="30"/></clipPath></defs><g clip-path="url(#qclip)"><rect width="900" height="380" fill="#262a4a"/><rect y="300" width="900" height="80" fill="#3a3354"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<path d="M${k * 120},300 L${k * 120 - 40},380" stroke="#2e2944" stroke-width="3"/>`).join('')}
<rect x="560" y="50" width="200" height="150" rx="8" fill="#141b33" stroke="#4a4f72" stroke-width="8"/><path d="M660,50 V200 M560,125 H760" stroke="#4a4f72" stroke-width="6"/><path d="M700,72 a22,22 0 1 0 18,34 a18,18 0 1 1 -18,-34z" fill="#f4f1c9"/>${[[590, 80], [620, 160], [735, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join('')}<path d="M540,40 h40 v180 q-30,-20 -40,0z" fill="#6b4f8f"/><path d="M780,40 h-40 v180 q30,-20 40,0z" fill="#6b4f8f"/><rect x="530" y="34" width="260" height="10" rx="5" fill="#8a7aa8"/>
<path d="M330,300 C280,250 330,230 380,270 C410,250 450,270 430,300z" fill="#000" opacity=".25"/>
<rect x="60" y="190" width="24" height="130" rx="6" fill="#5a3d2e"/><rect x="60" y="250" width="330" height="60" rx="10" fill="#7a5640"/><rect x="72" y="215" width="100" height="42" rx="16" fill="#e8e3f5"/><path d="M160,240 h220 a14,14 0 0 1 14,14 v30 h-234z" fill="#4f7fd1"/><path d="M160,262 h234" stroke="#3a64b0" stroke-width="4"/>
<rect x="430" y="240" width="90" height="70" rx="8" fill="#7a5640"/><rect x="442" y="258" width="66" height="8" rx="4" fill="#5a3d2e"/><rect x="471" y="200" width="8" height="40" fill="#8a96a3"/><path d="M445,170 h60 l12,32 h-84z" fill="#cfc7b6" stroke="#9a917f" stroke-width="2"/><rect x="455" y="234" width="40" height="8" rx="3" fill="#6f7b88"/>
<g transform="translate(250,318)"><rect x="-18" y="-18" width="36" height="36" rx="6" fill="#ff8a5b" transform="rotate(-12)"/><text x="-2" y="8" text-anchor="middle" style="font:900 20px var(--ui);fill:#fff" transform="rotate(-12)">A</text></g><rect x="290" y="322" width="30" height="30" rx="6" fill="#ffd34d" transform="rotate(14 305 337)"/>
<text x="300" y="250" text-anchor="middle" style="font:900 40px var(--ui);fill:#ffd34d">?!</text>
<g transform="translate(24,22)"><rect width="330" height="44" rx="22" fill="#fff" opacity=".92"/><text x="165" y="29" text-anchor="middle" style="font:800 19px var(--ui);fill:#103765">abajur apagado, quarto escuro</text></g></g></svg>`,
  varanda: () => `<svg viewBox="0 0 900 380" class="mcena"><defs><clipPath id="vclip"><rect width="900" height="380" rx="30"/></clipPath></defs><g clip-path="url(#vclip)"><rect width="900" height="380" fill="#1d2b4a"/>${[[60, 40], [300, 30], [820, 50], [520, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".8"/>`).join('')}
<path d="M120,120 L450,40 L780,120z" fill="#5a3d3d"/><rect x="140" y="120" width="620" height="210" fill="#d7b36a"/><rect y="330" width="900" height="50" fill="#3a4556"/>
<rect x="160" y="140" width="270" height="190" fill="#e9d6a6"/><circle cx="295" cy="190" r="70" fill="#ffd83d" opacity=".35"/><path d="M280,150 h30 l-6,18 h-18z" fill="#4a5663"/><ellipse cx="295" cy="172" rx="14" ry="6" fill="#ffd83d"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<rect x="${170 + k * 33}" y="270" width="8" height="60" fill="#8a5a3c"/>`).join('')}<rect x="160" y="262" width="270" height="10" fill="#8a5a3c"/>
<rect x="470" y="140" width="270" height="190" fill="#1f2840"/><rect x="510" y="175" width="190" height="110" rx="6" fill="#2b3658" stroke="#5a6a90" stroke-width="5"/><path d="M605,175 V285" stroke="#5a6a90" stroke-width="4"/><rect x="540" y="250" width="130" height="35" rx="8" fill="#3f4f7a"/><path d="M595,150 h20 l-4,10 h-12z" fill="#4a5663"/><ellipse cx="605" cy="162" rx="12" ry="5" fill="#e3e8ee"/><rect x="603" y="140" width="4" height="10" fill="#4a5663"/>
<g transform="translate(450,300)"><rect x="-34" y="-26" width="68" height="52" rx="10" fill="#fff" stroke="#bcd3e7" stroke-width="3"/><rect x="-22" y="-8" width="44" height="22" rx="11" fill="${COR.um}"/><circle cx="11" cy="3" r="9" fill="#fff"/></g><path d="M450,274 V132 M450,132 H310 V150 M450,132 H605 V140" stroke="#ffb84d" stroke-width="4" stroke-dasharray="8 6" fill="none"/>
<g transform="translate(295,356)"><rect x="-90" y="-15" width="180" height="30" rx="15" fill="#ffd83d"/><text y="6" text-anchor="middle" style="font:900 16px var(--ui);fill:#5a3d00">varanda: acesa</text></g><g transform="translate(605,356)"><rect x="-90" y="-15" width="180" height="30" rx="15" fill="#fff"/><text y="6" text-anchor="middle" style="font:900 16px var(--ui);fill:#103765">quarto: apagado</text></g><g transform="translate(450,248)"><rect x="-44" y="-13" width="88" height="26" rx="13" fill="#fff"/><text y="5" text-anchor="middle" style="font:900 14px var(--ui);fill:#103765">1 chave</text></g></g></svg>`,
};

Object.assign(CENAS, {
  moedas: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#1d2b4a"/><rect x="200" y="50" width="500" height="230" rx="24" fill="#263445" stroke="#52749b" stroke-width="6"/><text x="450" y="100" text-anchor="middle" style="font:900 26px var(--ui);fill:#ffcc13;letter-spacing:.2em">MOEDAS</text>${[8, 4, 1].map((v, i) => em(310 + i * 140, 185, 1.9, moeda(0, 0, v)) + (i ? `<text x="${240 + i * 140}" y="200" text-anchor="middle" style="font:900 44px var(--ui);fill:#ffcc13">+</text>` : '')).join('')}<text x="450" y="340" text-anchor="middle" style="font:900 48px var(--ui);fill:#ffcc13">13 moedas</text></svg>`,
  alarme3: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#e8eef6"/><path d="M200,330 V170 L450,60 L700,170 V330 Z" fill="#fff" stroke="#9fb6cc" stroke-width="6"/><rect x="410" y="230" width="80" height="100" rx="8" fill="#2f80ed"/><rect x="260" y="200" width="90" height="70" rx="8" fill="#bfe3ff" stroke="#2f80ed" stroke-width="4"/>${[['A', 140, 120, 'chave'], ['B', 450, 205, 'porta'], ['C', 305, 175, 'janela']].map(([l, x, y, r]) => `<g transform="translate(${x},${y})"><circle r="24" fill="#ff8a00"/><text y="9" text-anchor="middle" style="font:900 24px var(--ui);fill:#fff">${l}</text><text y="48" text-anchor="middle" style="font:800 16px var(--ui);fill:#103765">${r}</text></g>`).join('')}<g transform="translate(600,120)"><path d="M-30,20 h60 l-8,-12 v-22 a22,22 0 0 0 -44,0 v22z" fill="#ffcc13" stroke="#c78f00" stroke-width="4"/><text y="60" text-anchor="middle" class="mrot" style="font-size:18px">sirene</text></g></svg>`,
  votacao: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#fff8ec"/>${CAMADA.votacao()}</svg>`,
  camisa: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#dff1ff"/><path d="M330,80 L390,60 Q450,90 510,60 L570,80 L640,150 L590,190 L570,170 V330 H330 V170 L310,190 L260,150 Z" fill="#2f80ed" stroke="#1d5fc0" stroke-width="5"/><text x="450" y="250" text-anchor="middle" style="font:900 110px var(--ui);fill:#fff">23</text></svg>`,
  cartas: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#ffe3ee"/>${CAMADA.cartas()}</svg>`,
  figurinhas: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#f1ecfb"/>${CAMADA.figurinhas()}</svg>`,
  cores: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#f4fbff"/>${CAMADA.cores()}</svg>`,
  fabrica: (p = 'nand') => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#e8eef6"/><path d="M120,330 V170 L240,220 V170 L360,220 V170 L480,220 V120 H560 V330 Z" fill="#8a96a3"/><rect x="600" y="160" width="190" height="170" rx="16" fill="#263445"/>${[0, 1, 2].map(r => [0, 1, 2, 3].map(k => `<g transform="translate(${632 + k * 42},${195 + r * 46})">${simbolo(p, COR[p], '#fff')}</g>`).join('')).join('')}<text x="695" y="360" text-anchor="middle" class="mrot">um chip cheio de ${p.toUpperCase()}</text></svg>`,
  fabricaNor: () => CENAS.fabrica('nor'),
});

// ---------- módulo 5: os três amigos e o cinema ----------
const cineLargo = (e, s, op) => em(130, 14, 1, `<g transform="translate(-22,0) scale(1.07)">${cenaCinema(e, s, op)}</g>`);
const cineCel = (e, s, op) => `<clipPath id="cineclip"><rect x="3" y="3" width="454" height="447" rx="21"/></clipPath><g clip-path="url(#cineclip)"><g transform="translate(-90,64)">${cenaCinema(e, s, { ...op, passo: 142 })}</g></g>`;
const FALAS = [[0, 'Cinema?', 0.5], [1, 'Bora!', 1.3], [2, 'Hmm...', 2.1]];
Object.assign(CAMADA, {
  cineConvite: () => cineLargo([null, null, null], null, { pergunta: 'CINEMA', falas: FALAS }), cineConviteCel: () => cineCel([null, null, null], null, { pergunta: 'CINEMA', falas: FALAS }),
  cineCombinado: () => cineLargo([1, 1, 0], 1), cineCombinadoCel: () => cineCel([1, 1, 0], 1),
});

// a casa das expressões: P (porta aberta), N (noite), B (botão)
const casaLarga = (e, s, op, extra = '') => `<g transform="translate(130,6) scale(1.1)">${cenaCasa(e, s, { ...op, larga: true })}</g>${extra}`;
const casaCel = (e, s, op, extra = '') => `<clipPath id="casaclip"><rect x="3" y="3" width="454" height="447" rx="21"/></clipPath><g clip-path="url(#casaclip)"><g transform="translate(0,95) scale(.72)">${cenaCasa(e, s, { ...op, larga: true })}</g>${extra}</g>`;
const lousa = (x, y, f, w = 230) => `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="-42" width="${w}" height="84" rx="20" fill="#fff" stroke="#8b4fd8" stroke-width="6"/><text y="19" text-anchor="middle" style="font:900 54px var(--ui);fill:#5b2ea6">${barraSvg(f)}</text></g>`;
Object.assign(CAMADA, {
  casaRegra: () => casaLarga([1, 1, null], 1, {}), casaRegraCel: () => casaCel([1, 1, null], 1, {}),
  casaCurta: () => casaLarga([1, 1, null], 1, {}, aparece(0.5, lousa(450, 60, 'P · N'))), casaCurtaCel: () => casaCel([1, 1, null], 1, {}, aparece(0.5, lousa(230, 56, 'P · N'))),
  casaBarra: () => casaLarga([null, 0, null], 1, { saida: 'cao' }, lousa(450, 60, '~N = 1')), casaBarraCel: () => casaCel([null, 0, null], 1, { saida: 'cao' }, lousa(230, 56, '~N = 1')),
  casaVaranda: () => casaLarga([0, 1, null], 1, {}, lousa(450, 60, 'N · ~P')), casaVarandaCel: () => casaCel([0, 1, null], 1, {}, lousa(230, 56, 'N · ~P')),
});

// qualquer cena viva vira tela de abertura (larga no PC, em pé no celular)
const abre = (nome, cena, ents, sai, op = {}, extra = '', extraCel = '') => {
  CAMADA[nome] = () => `<g transform="translate(130,6) scale(1.1)">${desenhaCena(cena, ents, sai, { ...op, larga: true })}</g>${extra}`;
  CAMADA[nome].viva = true; // no cartão do celular, só o miolo da cena
  CAMADA[nome].esq = op.selo === 'esq'; // selo "passo 1 de 2" à esquerda quando o desenho ocupa o canto direito
  CAMADA[nome + 'Cel'] = () => `<clipPath id="abreclip"><rect x="3" y="3" width="454" height="447" rx="21"/></clipPath><g clip-path="url(#abreclip)"><g transform="translate(0,95) scale(.72)">${desenhaCena(cena, ents, sai, { ...op, larga: true })}</g>${extraCel}</g>`;
};
const ped = (e, f, nome) => ({ e, f, nome });
abre('cantPedido', 'cantina', [1], 1, { pedidos: [ped('pão E pão', e => e[0], 'pedido do Caio')] });
abre('cantCurto', 'cantina', [1], 1, { igual: true, pedidos: [ped('pão E pão', e => e[0], 'comprido'), ped('pão', e => e[0], 'curto')] });
abre('cantOu', 'cantina', [0, 1], 1, { pedidos: [ped('P + S', e => e[0] | e[1], 'pão OU suco')] });
abre('cantAberta', 'cantina', [1], 1, { sempre: { v: 1, tipo: 'placa' }, pedidos: [ped('pão E aberta', e => e[0], 'regra')] });
abre('cantAberta2', 'cantina', [1], 1, { sempre: { v: 1, tipo: 'placa' }, igual: true, pedidos: [ped('P · 1', e => e[0], 'comprido'), ped('P', e => e[0], 'curto')] });
abre('biaNao', 'cantina', [0, 0], 1, { saida: 'bia', pedidos: [ped('NÃO (pão OU suco)', () => 1, 'a Bia disse')] });
abre('biaNao2', 'cantina', [0, 0], 1, { saida: 'bia', igual: true, pedidos: [ped('NÃO (pão OU suco)', () => 1, 'de um jeito'), ped('NÃO pão E NÃO suco', () => 1, 'do outro jeito')] });
abre('combo', 'cantina', [1, 1, 0], 1, { pedidos: [ped('P·S·F + P·S·~F', e => e[0] & e[1], 'pedido comprido')] });
// versões em pé das aberturas do mapa e da caixa de peças
const soMapa = d => desenharMapa(2, [0, 1, 1, 1]).replace(/^<svg[^>]*>|<\/svg>$/g, '');
CAMADA.tabGradeCel = () => `<g transform="translate(28,60)">${[[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]].map(([a, b, v], r) => `<g transform="translate(0,${r * 84})">${em(20, 30, 0.62, bitQ(a))}${em(66, 30, 0.62, bitQ(b))}${em(124, 30, 0.62, bitQ(v))}</g>`).join('')}<text x="20" y="-6" text-anchor="middle" class="mrot" style="font-size:20px">P</text><text x="66" y="-6" text-anchor="middle" class="mrot" style="font-size:20px">S</text><text x="124" y="-6" text-anchor="middle" class="mrot" style="font-size:17px;fill:#148a32">lanche</text></g>` + aparece(0.6, `<path d="M186,200 h20" stroke="#9fb6cc" stroke-width="6"/><path d="M216,200 l-14,-9 v18z" fill="#9fb6cc"/><g transform="translate(180,90) scale(.72)">${soMapa()}</g>`);
CAMADA.vizinhosCel = () => `<g transform="translate(20,30)">${soMapa()}${aparece(0.5, '<rect x="256" y="92" width="118" height="228" rx="26" fill="#1fa463" fill-opacity=".12" stroke="#1fa463" stroke-width="7"/>')}</g><text x="24" y="398" style="font:900 22px var(--ui);fill:#148a32">vizinhos: só o P muda</text>`;
CAMADA.caixaPecasCel = () => `<rect width="460" height="450" fill="#e8eef6"/><g transform="translate(-265,55) scale(1.1)">${CAMADA.caixaPecas()}</g>`;
// ---------- aberturas do módulo 7
abre('cofreUma', 'cofre', [1, 0], 1);
abre('cofreDuas', 'cofre', [1, 1], 1);
abre('cofreVem', 'cofre', [1, 0, 1], null, { selo: 'esq' });
abre('cofreTres', 'cofre', [1, 1, 1], 1, { selo: 'esq' });
abre('cofreQuatro', 'cofre4', [], 1, { A: [0, 0, 1, 1], B: [0, 0, 0, 1], esconde: true, selo: 'esq' });
abre('cofreAnda', 'cofre4', [], 1, { A: [0, 0, 1, 1], B: [0, 0, 0, 1], selo: 'esq' });
abre('jogoSoma', 'placar', [], 1, { a: 4, b: 3, ordem: 0 });
abre('jogoGanhou', 'placar', [], 1, { a: 4, b: 3, ordem: 1 });
// ---------- aberturas do módulo 8
abre('tvJogo', 'tv', [1, 1, 0], 1, { selo: 'esq' });
abre('tvAntena', 'tv', [1, 1, 1], 1, { selo: 'esq' });
abre('elevNumero', 'elevador', [1, 0], 1, { andar: 2, parado: true, selo: 'esq' });
abre('elevTecla', 'elevador', [], 1, { painel: 'teclas', tecla: 2, andar: 0, parado: true, selo: 'esq' });
abre('elevSobe', 'elevador', [], 1, { painel: 'pedido', pedido: 3, andar: 0, parado: true, selo: 'esq' });
abre('elevPara', 'elevador', [], 1, { painel: 'pedido', pedido: 3, andar: 3, parado: true, selo: 'esq' });
abre('microHora', 'micro', [], 1, { digito: desenharSeg(new Set(SEG[5])), selo: 'esq' });
abre('microSete', 'micro', [], 1, { digito: desenharSeg(new Set(SEG[8])) + [['a', 0, -79], ['b', 54, -38], ['c', 54, 54], ['d', 0, 105], ['e', -54, 54], ['f', -54, -38], ['g', 0, 7]].map(([l, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" style="font:900 24px var(--ui);fill:#fff">${l}</text>`).join(''), legenda: '7 risquinhos', selo: 'esq' });
// ---------- aberturas do módulo 9
abre('dancaCopia', 'danca', [1, 1], 1, { selo: 'esq', bate: true });
abre('dancaLembra', 'danca', [0, 1], 1, { selo: 'esq' });
abre('dancaSozinho', 'danca', [1, 1], 1, { selo: 'esq', auto: true, bate: true });
abre('dancaContrario', 'danca', [0, 1], 1, { selo: 'esq', modo: 'contrario' });
abre('dancaConta', 'danca', [0, 2], 1, { selo: 'esq', modo: 'conta' });
abre('dancaPode', 'danca', [1, 0], 1, { selo: 'esq', pode: 0, bate: true });
abre('dancaPode1', 'danca', [1, 1], 1, { selo: 'esq', pode: 1, bate: true });
abre('dancaZera', 'danca', [1, 0], 1, { selo: 'esq', pode: 0, zera: true });
abre('ritmo1', 'ritmo', [1], 1, { selo: 'esq', id: 1 });
abre('ritmo4', 'ritmo', [4], 1, { selo: 'esq', id: 4 });
abre('ritmoPlaca', 'ritmo', [8], 1, { selo: 'esq', placa: true, borrao: true, numero: '27', unidade: 'milhões por segundo' });
abre('onibusPede', 'onibus', [1, 0], 1, { selo: 'esq' });
abre('onibusSolta', 'onibus', [0, 0], 1, { selo: 'esq' });
abre('onibusAbre', 'onibus', [0, 1], 0, { selo: 'esq' });
// ---------- aberturas do módulo 10
abre('fotoClique', 'foto', [1, 1], 1, { selo: 'esq', bate: true });
abre('fotoMudou', 'foto', [0, 1], 1, { selo: 'esq' });
abre('gavAntes', 'gavetas', [], 1, { selo: 'esq', d: '1010', q: '0000' });
abre('gavDepois', 'gavetas', [], 1, { selo: 'esq', d: '1010', q: '1010', bate: true });
abre('letAntes', 'letreiro', [], 1, { selo: 'esq', q: '1000', ent: 0 });
abre('letDepois', 'letreiro', [], 1, { selo: 'esq', q: '0100', ent: 0 });
abre('cadFechado', 'gavetas', [], 1, { selo: 'esq', d: '0110', q: '1001', cad: 0, bate: true });
abre('cadAberto', 'gavetas', [], 1, { selo: 'esq', d: '0110', q: '0110', cad: 1, bate: true });
// ---------- aberturas do módulo 11
abre('catracaAntes', 'catraca', [], 1, { selo: 'esq', q: '0011' });
abre('catracaDepois', 'catraca', [], 1, { selo: 'esq', q: '0100', bate: true });
const historia = k => Array.from({ length: k + 1 }, (_, v) => ({ b0: v & 1, b1: (v >> 1) & 1, b2: (v >> 2) & 1, b3: (v >> 3) & 1 }));
abre('catracaOndas', 'catraca', [], 1, { selo: 'esq', q: '1111', onda: historia(15) });
abre('divisorCaminho', 'divisor', [], 1, { selo: 'esq' });
abre('cronometro', 'micro', [], 1, { selo: 'esq', digito: desenharSeg(new Set(SEG[9])) });
// ---------- aberturas do módulo 12
abre('quartoParado', 'quarto', [], 1, { selo: 'esq', e: 'P' });
abre('quartoFraco', 'quarto', [], 1, { selo: 'esq', e: 'FR' });
abre('quartoForte', 'quarto', [], 1, { selo: 'esq', e: 'FO' });
abre('portaFechada', 'porta', [], 1, { selo: 'esq', e: 'F' });
abre('ruaVerde', 'rua', [], 1, { selo: 'esq', e: 'V' });
abre('ruaVermelho', 'rua', [], 1, { selo: 'esq', e: 'VM' });
abre('ruaBotao', 'rua', [], 1, { selo: 'esq', e: 'V', pede: true });
abre('bauFechado', 'bau', [], 1, { selo: 'esq', e: 'I' });
abre('bauAberto', 'bau', [], 1, { selo: 'esq', e: 'AB' });
// ---------- aberturas do módulo 13
abre('controleFora', 'controle', [], 1, { selo: 'esq' });
abre('controleAberto', 'controle', [], 1, { selo: 'esq', aberto: true });
abre('chipCima', 'chip', [], 1, { selo: 'esq' });
abre('chipBaixo', 'chip', [], 1, { selo: 'esq', vira: true });
abre('camTraduz', 'caminho', [], 1, { e: 'T' });
abre('guardaSram', 'guarda', [], 1, { tipo: 'sram', e: 'D', semBotao: true });
abre('guardaFlash', 'guarda', [], 1, { tipo: 'flash', e: 'DC', semBotao: true });
abre('cuidaRegua', 'cuidado', [], 1, { caso: 'regua', fez: true });
abre('cuidaRegras', 'cuidado', [], 1, { caso: 'regras' });
// ---------- aberturas do módulo 14
abre('zapImagem', 'zap', [], 1, { selo: 'esq', k: 1 });
abre('zapPalavras', 'zap', [], 1, { selo: 'esq', k: 2 });
abre('zapTecla', 'zap', [], 1, { selo: 'esq', k: 3 });
abre('piscaCaminho', 'divisor', [], 1, { selo: 'esq', bit24: true });
abre('camPronto', 'caminho', [], 1, { e: 'G' });
// ---------- aberturas do módulo 15
const gin = (nome, op) => abre(nome, 'gincana', [], 1, { selo: 'esq', ...op });
gin('gin0', { l: 0, a: 2, foco: ['a'] });
gin('gin1', { l: 1, a: 2, b: 3, foco: ['b'] });
gin('gin2', { l: 2, a: 5, b: 3, calc: [2, 3], foco: ['calc', 'a'] });
gin('gin3', { l: 3, a: 5, b: 3, calc: [2, 3], out: 5, foco: ['placar'] });
gin('ginPega', { l: 1, a: 2, foco: ['lista'], fala: ['linha 1...'] });
gin('ginEntende', { l: 1, a: 2, fala: ['entendi:', '3 no B'] });
gin('ginFaz', { l: 1, a: 2, b: 3, foco: ['b'], fala: ['pronto!'] });
gin('ginVolta', { l: 2, a: 1, b: 1, out: 1, lin: ['some no A', 'mostre o A', 'volte à linha 0'] });
gin('ginVazia', { titulo: 'sua lista', lin: ['', '', '', ''], foco: ['lista'] });
abre('jornada', 'jornada', [], 1, {});
CAMADA.caixaPecas = () => CENAS.pecasNotOr().replace(/^<svg[^>]*>|<\/svg>$/g, '');

// ---------- cenas do módulo 6 (simplificar) ----------
const balao = (x, y, w, txt, cor = '#fff', borda = '#9fb6cc', tam = 26) => `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="20" fill="${cor}" stroke="${borda}" stroke-width="4"/><text y="10" text-anchor="middle" style="font:900 ${tam}px var(--ui);fill:#103765">${txt}</text></g>`;
const mini2 = (x, y, nots, rot) => { // A -> (nots) -> luz, desenho pequeno
  let c = em(x, y, 0.7, bitQ(1)), px = x + 24;
  for (let k = 0; k < nots; k++) { c += fioArte(`M${px},${y} H${px + 30}`, k % 2 ? 0 : 1, 6) + em(px + 72, y, 0.62, notBox); px += 114; }
  c += fioArte(`M${px},${y} H${px + 40}`, 1, 6) + em(px + 70, y - 2, 0.7, ledArte(1));
  return c + `<text x="${x - 50}" y="${y + 8}" text-anchor="end" class="mrot" style="font-size:20px">${rot}</text>`;
};
Object.assign(CAMADA, {
  caminhos: () => `<rect width="900" height="380" fill="#e1f9e9"/><path d="M150,300 C150,80 330,330 420,140 C500,-10 620,330 720,180" fill="none" stroke="#ff8a00" stroke-width="12" stroke-dasharray="4 18" stroke-linecap="round"/>` +
    `<g transform="translate(150,300)"><path d="M-46,0 V-50 L0,-86 L46,-50 V0Z" fill="#2f80ed"/><rect x="-14" y="-34" width="28" height="34" fill="#fff"/></g><text x="150" y="340" text-anchor="middle" class="mrot">casa</text>` +
    `<g transform="translate(750,180)"><rect x="-70" y="-60" width="140" height="100" rx="8" fill="#c2185b"/><path d="M-80,-60 L0,-110 L80,-60Z" fill="#8e1244"/><rect x="-16" y="0" width="32" height="40" fill="#fff"/></g><text x="750" y="250" text-anchor="middle" class="mrot">escola</text>` +
    `<text x="420" y="60" text-anchor="middle" style="font:900 24px var(--ui);fill:#d97a00">caminho longo: 15 min</text>` +
    aparece(0.6, `<path d="M196,290 L680,210" stroke="#1fa463" stroke-width="12" stroke-linecap="round"/><text x="440" y="310" text-anchor="middle" style="font:900 24px var(--ui);fill:#148a32">caminho curto: 5 min</text>`),
  gemeosCirc: () => `<text x="450" y="44" text-anchor="middle" class="mrot" style="font-size:22px">dois circuitos, mesma luz</text>` + mini2(200, 130, 2, 'longo') + aparece(0.6, mini2(200, 270, 0, 'curto') + `<text x="700" y="210" text-anchor="middle" style="font:900 30px var(--ui);fill:#1fa463">gêmeos!</text>`),
  abrevia: () => `<text x="450" y="44" text-anchor="middle" class="mrot" style="font-size:22px">no chat, a gente encurta</text>` +
    [['você', 'vc', 110], ['também', 'tb', 200], ['por favor', 'pfv', 290]].map(([a, b, y], k) => balao(300, y, 220, a) + aparece(0.5 + k * 0.4, `<path d="M430,${y} H520" stroke="#9fb6cc" stroke-width="6"/><path d="M528,${y} l-14,-9 v18z" fill="#9fb6cc"/>` + balao(640, y, 140, b, '#dcf8c6', '#1fa463'))).join(''),
  vezesUm: () => `<text x="450" y="44" text-anchor="middle" class="mrot" style="font-size:22px">na matemática</text>` + balao(260, 130, 300, '7 × 1 = 7', '#fff1dd', '#d97a00', 40) + balao(260, 250, 300, '7 × 0 = 0', '#fff1dd', '#d97a00', 40) +
    aparece(0.7, `<path d="M440,190 H520" stroke="#9fb6cc" stroke-width="6"/><path d="M528,190 l-14,-9 v18z" fill="#9fb6cc"/>` + balao(680, 130, 260, 'A · 1 = A', '#f1ecfb', '#8b4fd8', 40) + balao(680, 250, 260, 'A · 0 = 0', '#f1ecfb', '#8b4fd8', 40)),
  sobremesa: (fase = 2) => `<g transform="translate(150,230)"><circle cy="-70" r="46" fill="#ffcf9e"/><rect x="-55" y="-20" width="110" height="120" rx="40" fill="#8b4fd8"/><circle cx="-16" cy="-74" r="5" fill="#103765"/><circle cx="16" cy="-74" r="5" fill="#103765"/><path d="M-14,-52 q14,-10 28,0" stroke="#103765" stroke-width="4" fill="none"/></g>` +
    balao(530, 90, 560, 'Não quero (sorvete OU bolo).', '#fff', '#8b4fd8', 28) +
    (fase > 1 ? aparece(0.6, `<path d="M530,130 V160" stroke="#9fb6cc" stroke-width="6"/><path d="M530,168 l-9,-14 h18z" fill="#9fb6cc"/>` + balao(530, 215, 560, 'Não quero sorvete E não quero bolo.', '#dcf8c6', '#1fa463', 26) +
      `<g transform="translate(420,320)"><path d="M-22,-30 h44 l-22,50z" fill="#f2c98a"/><circle cy="-38" r="22" fill="#ff9ec4"/><path d="M-40,-60 L40,30 M40,-60 L-40,30" stroke="#c2185b" stroke-width="7"/></g><g transform="translate(640,320)"><rect x="-40" y="-30" width="80" height="44" rx="8" fill="#a0522d"/><rect x="-40" y="-36" width="80" height="12" rx="6" fill="#fff"/><path d="M-50,-50 L50,30 M50,-50 L-50,30" stroke="#c2185b" stroke-width="7"/></g>`) : ''),
  sobremesa1: () => CAMADA.sobremesa(1),
  tabGrade: () => `<text x="450" y="34" text-anchor="middle" class="mrot" style="font-size:22px">a mesma tabela, em outra forma</text>` +
    `<g transform="translate(80,60)">${[[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]].map(([a, b, v], r) => `<g transform="translate(0,${r * 70})">${em(30, 30, 0.75, bitQ(a))}${em(90, 30, 0.75, bitQ(b))}<text x="135" y="42" style="font:900 30px var(--ui);fill:#9fb6cc">→</text>${em(200, 30, 0.75, bitQ(v))}</g>`).join('')}<text x="30" y="-8" text-anchor="middle" class="mrot" style="font-size:18px">P</text><text x="90" y="-8" text-anchor="middle" class="mrot" style="font-size:18px">S</text><text x="200" y="-8" text-anchor="middle" class="mrot" style="font-size:18px;fill:#148a32">lanche</text></g>` +
    aparece(0.6, `<path d="M340,190 H420" stroke="#9fb6cc" stroke-width="6"/><path d="M428,190 l-14,-9 v18z" fill="#9fb6cc"/><g transform="translate(440,40) scale(0.95)">${desenharMapa(2, [0, 1, 1, 1]).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`),
  vizinhos: () => `<g transform="translate(180,40) scale(1.05)">${desenharMapa(2, [0, 1, 1, 1]).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>` +
    aparece(0.5, `<g transform="translate(180,40) scale(1.05)"><rect x="256" y="92" width="118" height="228" rx="26" fill="#1fa463" fill-opacity=".12" stroke="#1fa463" stroke-width="7"/></g><text x="700" y="160" style="font:900 24px var(--ui);fill:#148a32">vizinhos:</text><text x="700" y="195" style="font:800 20px var(--ui);fill:#103765">só o P muda,</text><text x="700" y="225" style="font:800 20px var(--ui);fill:#103765">o S fica em 1</text>`),
});
Object.assign(CENAS, {
  caminhos: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.caminhos()}</svg>`,
  placarTimes: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.placarTimes()}</svg>`,
  sobremesa: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#f1ecfb"/>${CAMADA.sobremesa()}</svg>`,
  lanche: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#fff8ec"/><rect x="150" y="250" width="600" height="30" rx="10" fill="#c98d5f"/>` +
    `<g transform="translate(330,210)"><path d="M-80,40 V-10 a40,40 0 0 1 40,-40 h80 a40,40 0 0 1 40,40 V40z" fill="#f2c98a" stroke="#c98d5f" stroke-width="5"/><text y="100" text-anchor="middle" class="mrot">pão (P)</text></g>` +
    `<g transform="translate(570,200)"><path d="M-36,-60 h72 l-10,110 h-52z" fill="#ffb020" stroke="#d97a00" stroke-width="5"/><path d="M8,-60 l12,-36" stroke="#e2467f" stroke-width="7"/><text y="110" text-anchor="middle" class="mrot">suco (S)</text></g></svg>`,
  pecasNotOr: () => `<svg viewBox="0 0 900 380" class="mcena"><rect width="900" height="380" rx="30" fill="#e8eef6"/><rect x="250" y="80" width="400" height="220" rx="20" fill="#c98d5f"/><rect x="250" y="80" width="400" height="44" rx="20" fill="#a0522d"/><text x="450" y="110" text-anchor="middle" style="font:900 22px var(--ui);fill:#fff">caixa de peças</text>` +
    [0, 1, 2].map(k => `<g transform="translate(${330 + k * 120},180)">${em(0, 0, 0.7, notBox)}</g><g transform="translate(${330 + k * 120},250)"><rect x="-40" y="-30" width="80" height="60" rx="12" fill="#fff" stroke="${COR.or}" stroke-width="3"/>${em(-2, 0, 1.1, simbolo('or', COR.or))}</g>`).join('') + `<text x="450" y="350" text-anchor="middle" class="mrot">só tem NOT e OR. Cadê a AND?</text></svg>`,
});

// ---------- cenas do módulo 7 (somador) ----------
const crianca = (x, y, cor, pele = '#ffcf9e') => `<g transform="translate(${x},${y})"><circle cy="-62" r="30" fill="${pele}"/><rect x="-36" y="-30" width="72" height="90" rx="28" fill="${cor}"/></g>`;
Object.assign(CAMADA, {
  placarTimes: () => `<rect width="900" height="380" fill="#1d2b4a"/><rect x="200" y="50" width="500" height="230" rx="24" fill="#263445" stroke="#52749b" stroke-width="6"/><text x="450" y="100" text-anchor="middle" style="font:900 24px var(--ui);fill:#cfe2f3;letter-spacing:.12em">FIM DE JOGO</text>` +
    [['TIME A', 9, 330], ['TIME B', 5, 570]].map(([t, v, x]) => `<text x="${x}" y="160" text-anchor="middle" style="font:800 22px var(--ui);fill:#cfe2f3">${t}</text><text x="${x}" y="225" text-anchor="middle" style="font:900 56px var(--ui);fill:#ffcc13">${v}</text><text x="${x}" y="262" text-anchor="middle" style="font:800 20px var(--ui);fill:#7fa4ff">${v.toString(2).padStart(4, '0')}</text>`).join('') +
    `<text x="450" y="335" text-anchor="middle" style="font:900 30px var(--ui);fill:#fff">quem ganhou?</text>`,
  tresUns: () => `<text x="450" y="40" text-anchor="middle" class="mrot" style="font-size:22px">três bits em 1</text>` + [0, 1, 2].map(k => em(260 + k * 110, 130, 1, bitQ(1)) + (k < 2 ? `<text x="${315 + k * 110}" y="142" text-anchor="middle" style="font:900 34px var(--ui);fill:#103765">+</text>` : '')).join('') +
    aparece(0.6, `<text x="560" y="142" style="font:900 34px var(--ui);fill:#103765">=</text><text x="640" y="146" style="font:900 52px var(--ui);fill:#d97a00">11</text>`) +
    aparece(1.2, `<text x="450" y="250" text-anchor="middle" style="font:800 24px var(--ui);fill:#103765">1 + 1 + 1 = 3, e 3 em binário é <tspan style="fill:#d97a00;font-weight:900">11</tspan></text><text x="450" y="300" text-anchor="middle" style="font:800 22px var(--ui);fill:#52749b">fica 1 na casa e vai 1 para a esquerda</text>`),
  filaBola: () => `<rect width="900" height="380" fill="#e1f9e9"/><rect x="0" y="300" width="900" height="80" fill="#9fd8b0"/>` + [0, 1, 2, 3].map(k => crianca(150 + k * 170, 250, ['#2f80ed', '#e2467f', '#1fa463', '#8b4fd8'][k], ['#ffcf9e', '#c98d5f', '#f2c4a0', '#8d5a3b'][k]) + `<text x="${150 + k * 170}" y="345" text-anchor="middle" style="font:900 22px var(--ui);fill:#103765">casa ${['8', '4', '2', '1'][k]}</text>`).join('') +
    `<circle r="16" fill="#ff8a00"><animate attributeName="cx" values="660;490;320;150" keyTimes="0;.33;.66;1" dur="2.4s" fill="freeze"/><animate attributeName="cy" values="160;110;160;110" dur="2.4s" fill="freeze"/></circle>` + `<text x="450" y="60" text-anchor="middle" style="font:900 24px var(--ui);fill:#d97a00">a bola laranja é o vai-um</text>`,
  filaSoma: () => `<g transform="translate(20,0) scale(.95)">${desenharCalc(4, [0, 1, 1, 1], [0, 0, 0, 1]).replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/^/, '<g transform="translate(-100,0)">')}</g></g>`,
  calculadora: () => `<rect width="900" height="380" fill="#f4fbff"/><g transform="translate(450,190)"><rect x="-130" y="-170" width="260" height="340" rx="30" fill="#263445"/><rect x="-104" y="-144" width="208" height="64" rx="10" fill="#cfe6ff"/><text x="90" y="-98" text-anchor="end" style="font:900 38px var(--ui);fill:#103765">13</text>` +
    [['7', '8', '9', '+'], ['4', '5', '6', '−'], ['1', '2', '3', '='], ['0', '', '', '>']].map((l, r) => l.map((t, k) => t ? `<g transform="translate(${-78 + k * 52},${-40 + r * 52})"><rect x="-22" y="-20" width="44" height="40" rx="10" fill="${k === 3 ? '#ff8a00' : '#52749b'}"/><text y="9" text-anchor="middle" style="font:900 22px var(--ui);fill:#fff">${t}</text></g>` : '').join('')).join('') + `</g>`,
  ulaCaixa: () => `<g transform="translate(450,190)"><rect x="-150" y="-80" width="300" height="160" rx="24" fill="#263445"/><text y="-20" text-anchor="middle" style="font:900 38px var(--ui);fill:#cfe2f3;letter-spacing:.15em">ULA</text><text y="22" text-anchor="middle" style="font:800 18px var(--ui);fill:#cfe2f3">somar · comparar</text></g>` +
    [['A', -40, COR.um], ['B', 40, COR.zero]].map(([t, dy, cor]) => `<path d="M150,${190 + dy} H300" stroke="${cor}" stroke-width="8"/><text x="120" y="${200 + dy}" text-anchor="middle" style="font:900 30px var(--ui);fill:#103765">${t}</text>`).join('') +
    `<path d="M450,30 V110" stroke="#8b4fd8" stroke-width="8"/><text x="450" y="24" text-anchor="middle" style="font:900 20px var(--ui);fill:#8b4fd8">a ordem: o que fazer?</text>` + aparece(0.6, `<path d="M600,190 H740" stroke="#ff8a00" stroke-width="8"/><text x="790" y="200" text-anchor="middle" style="font:900 30px var(--ui);fill:#d97a00">saída</text>`),
});

// ---------- cenas do módulo 8 (escolher e decodificar) ----------
Object.assign(CAMADA, {
  tv: () => `<rect width="900" height="380" fill="#fff8ec"/><rect x="300" y="50" width="300" height="200" rx="18" fill="#263445"/><rect x="318" y="68" width="264" height="164" rx="8" fill="#2f80ed"/><path d="M380,190 l40,-50 l30,30 l40,-60 l60,80z" fill="#9fd8b0"/><circle cx="530" cy="100" r="18" fill="#ffcc13"/><rect x="420" y="250" width="60" height="30" fill="#52749b"/>` +
    `<g transform="translate(150,160)"><rect x="-55" y="-40" width="110" height="80" rx="14" fill="#8b4fd8"/><text y="8" text-anchor="middle" style="font:900 18px var(--ui);fill:#fff">videogame</text></g><g transform="translate(150,280)"><path d="M0,-40 V20 M-30,-40 L0,-10 L30,-40" stroke="#52749b" stroke-width="7" fill="none"/><text y="50" text-anchor="middle" class="mrot" style="font-size:18px">antena</text></g>` +
    `<path d="M205,160 C260,160 260,150 300,150" stroke="#8b4fd8" stroke-width="6" fill="none"/><path d="M180,280 C250,280 260,200 300,200" stroke="#52749b" stroke-width="6" fill="none"/>` +
    `<g transform="translate(720,200) rotate(-20)"><rect x="-30" y="-80" width="60" height="160" rx="22" fill="#3c4a59"/><circle cy="-50" r="12" fill="#ff5b5b"/>${[0, 1].map(k => `<rect x="-20" y="${-20 + k * 40}" width="40" height="28" rx="8" fill="#cfe2f3"/><text y="${0 + k * 40}" text-anchor="middle" style="font:900 18px var(--ui);fill:#103765">${k}</text>`).join('')}</g><text x="720" y="80" text-anchor="middle" class="mrot" style="font-size:18px">controle</text>`,
  muxCaixa: () => `<g transform="translate(450,190)"><path d="M-80,-110 L80,-60 V60 L-80,110Z" fill="#263445"/><text y="10" text-anchor="middle" style="font:900 30px var(--ui);fill:#cfe2f3;letter-spacing:.1em">MUX</text></g>` +
    `<path d="M150,120 H370" stroke="${COR.um}" stroke-width="8"/><text x="130" y="128" text-anchor="end" style="font:900 24px var(--ui);fill:#103765">E0</text><path d="M150,260 H370" stroke="${COR.zero}" stroke-width="8"/><text x="130" y="268" text-anchor="end" style="font:900 24px var(--ui);fill:#103765">E1</text>` +
    `<path d="M450,370 V268" stroke="#8b4fd8" stroke-width="8"/><text x="470" y="360" style="font:900 22px var(--ui);fill:#8b4fd8">escolhe = 0</text>` + aparece(0.5, `<path d="M530,190 H720" stroke="${COR.um}" stroke-width="8"/><text x="760" y="198" style="font:900 24px var(--ui);fill:#d97a00">saída = E0</text>`),
  elevador: () => `<rect width="900" height="380" fill="#e8eef6"/><rect x="250" y="40" width="240" height="320" rx="10" fill="#c9d6e3"/><rect x="270" y="80" width="95" height="280" fill="#8a96a3"/><rect x="375" y="80" width="95" height="280" fill="#8a96a3"/>` +
    `<g transform="translate(620,200)"><rect x="-70" y="-150" width="140" height="300" rx="18" fill="#263445"/>${[3, 2, 1, 0].map((k, r) => `<circle cx="-20" cy="${-105 + r * 70}" r="22" fill="${k === 2 ? '#ffcc13' : '#52749b'}"/><text x="30" y="${-96 + r * 70}" style="font:900 26px var(--ui);fill:#cfe2f3">${k}</text>`).join('')}</g>` +
    `<text x="370" y="30" text-anchor="middle" style="font:800 18px var(--ui);fill:#52749b">andar 2 = 10</text>`,
  decCaixa: () => `<path d="M150,140 H330" stroke="${COR.um}" stroke-width="8"/><text x="130" y="148" text-anchor="end" style="font:900 22px var(--ui);fill:#103765">A = 1</text><path d="M150,240 H330" stroke="${COR.zero}" stroke-width="8"/><text x="130" y="248" text-anchor="end" style="font:900 22px var(--ui);fill:#103765">B = 0</text>` +
    `<rect x="330" y="60" width="200" height="260" rx="20" fill="#263445"/><text x="430" y="196" text-anchor="middle" style="font:900 22px var(--ui);fill:#cfe2f3">DECODIFICADOR</text>` +
    aparece(0.5, [0, 1, 2, 3].map(k => `<path d="M530,${90 + k * 66} H640" stroke="${k === 2 ? COR.um : '#9fb6cc'}" stroke-width="6"/>${em(680, 86 + k * 66, 0.55, ledArte(k === 2 ? 1 : 0))}<text x="720" y="${98 + k * 66}" style="font:900 20px var(--ui);fill:#103765">luz ${k}</text>`).join('')),
  relogio: () => `<rect width="900" height="380" fill="#f4fbff"/><rect x="150" y="60" width="600" height="260" rx="24" fill="#c9d6e3"/><rect x="200" y="100" width="380" height="180" rx="14" fill="#1d1414"/>` +
    ['1', '2', '4', '5'].map((d, i) => em(255 + i * 90 + (i > 1 ? 20 : 0), 190, 0.62, desenharSeg(new Set(SEG[d])))).join('') + `<circle cx="390" cy="165" r="7" fill="#ff3b3b"/><circle cx="390" cy="215" r="7" fill="#ff3b3b"/>` +
    [0, 1, 2].map(r => `<rect x="610" y="${110 + r * 55}" width="110" height="40" rx="10" fill="#8a96a3"/>`).join(''),
  segmentos: () => `<rect x="300" y="30" width="300" height="320" rx="24" fill="#1d1414"/>` + em(450, 190, 1.3, desenharSeg(new Set('abcdefg'), { letras: true })) +
    aparece(0.6, `<text x="700" y="140" style="font:900 22px var(--ui);fill:#103765">o 1 usa só</text><text x="700" y="175" style="font:900 30px var(--ui);fill:#ff3b3b">b e c</text>`),
  teclado: () => `<rect width="900" height="380" fill="#f4fbff"/>` + [0, 1, 2, 3].map(k => `<g transform="translate(${150 + k * 110},190)"><rect x="-44" y="-44" width="88" height="88" rx="16" fill="${k === 2 ? '#ff8a00' : '#fff'}" stroke="#52749b" stroke-width="4"/><text y="14" text-anchor="middle" style="font:900 40px var(--ui);fill:${k === 2 ? '#fff' : '#103765'}">${k}</text></g>`).join('') +
    aparece(0.5, `<path d="M600,190 H680" stroke="#9fb6cc" stroke-width="6"/><path d="M688,190 l-14,-9 v18z" fill="#9fb6cc"/>${em(740, 190, 0.8, bitQ(1))}${em(810, 190, 0.8, bitQ(0))}<text x="775" y="260" text-anchor="middle" class="mrot" style="font-size:20px">2 = 10</text>`),
  balanca: () => `<rect width="900" height="380" fill="#fff8ec"/><path d="M450,90 V320" stroke="#52749b" stroke-width="10"/><path d="M350,330 H550" stroke="#52749b" stroke-width="12" stroke-linecap="round"/>` +
    `<g transform="rotate(-10 450 100)"><path d="M250,100 H650" stroke="#52749b" stroke-width="10"/><path d="M250,100 L210,200 H290Z M650,100 L610,200 H690Z" fill="none" stroke="#9fb6cc" stroke-width="4"/><rect x="215" y="200" width="70" height="14" fill="#52749b"/><rect x="615" y="200" width="70" height="14" fill="#52749b"/><rect x="225" y="140" width="50" height="60" rx="8" fill="#ff8a00"/><text x="250" y="182" text-anchor="middle" style="font:900 26px var(--ui);fill:#fff">A</text><rect x="635" y="170" width="30" height="30" rx="6" fill="#3d7bff"/><text x="650" y="192" text-anchor="middle" style="font:900 18px var(--ui);fill:#fff">B</text></g>` +
    `<text x="450" y="370" text-anchor="middle" style="font:900 24px var(--ui);fill:#d97a00">A > B</text>`,
});
Object.assign(CENAS, {
  tv: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.tv()}</svg>`,
  elevador: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.elevador()}</svg>`,
});

// ---------- cenas do módulo 9 (tempo e memória) ----------
Object.assign(CAMADA, {
  tique: () => `<rect width="900" height="380" fill="#f4fbff"/><g transform="translate(450,190)"><circle r="140" fill="#fff" stroke="#263445" stroke-width="10"/>${Array.from({ length: 12 }, (_, k) => `<path d="M0,-120 V-104" stroke="#263445" stroke-width="6" transform="rotate(${k * 30})"/>`).join('')}<path d="M0,0 V-70" stroke="#263445" stroke-width="10" stroke-linecap="round" transform="rotate(300)"/><path d="M0,0 V-100" stroke="#263445" stroke-width="6" stroke-linecap="round" transform="rotate(60)"/><g><path d="M0,20 V-118" stroke="#e2467f" stroke-width="4"/><animateTransform attributeName="transform" type="rotate" values="0;6;12;18;24;30" keyTimes="0;.2;.4;.6;.8;1" calcMode="discrete" dur="5s" repeatCount="indefinite"/></g><circle r="10" fill="#e2467f"/></g><text x="720" y="190" style="font:900 30px var(--ui);fill:#e2467f">tic... tac...</text><text x="720" y="225" style="font:800 18px var(--ui);fill:#52749b">1 por segundo</text>`,
  coracao: () => `<rect width="900" height="380" fill="#ffe3ee"/><g transform="translate(250,180)"><path d="M0,60 C-90,0 -80,-70 -35,-70 C-10,-70 0,-50 0,-40 C0,-50 10,-70 35,-70 C80,-70 90,0 0,60Z" fill="#e2467f"><animateTransform attributeName="transform" type="scale" values="1;1.15;1" dur="0.5s" repeatCount="indefinite"/></path></g>` +
    `<path d="M400,200 H480 L500,140 L525,260 L545,200 H600 L620,140 L645,260 L665,200 H760" stroke="#e2467f" stroke-width="6" fill="none"/><text x="580" y="320" text-anchor="middle" style="font:900 26px var(--ui);fill:#c2185b">correndo: 2 batidas por segundo</text>`,
  placaClock: () => `<rect width="900" height="380" fill="#e8eef6"/><rect x="200" y="70" width="500" height="240" rx="16" fill="#1f6b3a"/><rect x="380" y="140" width="140" height="110" rx="8" fill="#263445"/><text x="450" y="202" text-anchor="middle" style="font:900 22px var(--ui);fill:#cfe2f3">FPGA</text>` +
    `<rect x="250" y="110" width="70" height="44" rx="8" fill="#c9d6e3"/><text x="285" y="138" text-anchor="middle" style="font:800 14px var(--ui);fill:#103765">27 MHz</text><path d="M320,132 C350,132 350,170 380,170" stroke="#ffcc13" stroke-width="4" fill="none"/>` +
    `<path d="M230,340 ${Array.from({ length: 30 }, (_, k) => `h7 v-18 h7 v18`).join(' ')}" stroke="#0097a7" stroke-width="3" fill="none"/><text x="450" y="40" text-anchor="middle" style="font:900 24px var(--ui);fill:#103765">o relógio da placa: 27 milhões de pulsos por segundo</text>`,
  onibus: (porta = false) => `<rect width="900" height="380" fill="#dff1ff"/><rect x="120" y="60" width="660" height="260" rx="30" fill="#ffcc13"/>${[0, 1, 2, 3].map(k => `<rect x="${160 + k * 130}" y="90" width="100" height="80" rx="10" fill="#bfe3ff"/>`).join('')}<rect x="680" y="90" width="70" height="200" rx="8" fill="${porta ? '#dff1ff' : '#bfe3ff'}" stroke="#103765" stroke-width="4"/>${porta ? '<path d="M680,90 l-30,20 v160 l30,20" fill="#bfe3ff" stroke="#103765" stroke-width="4"/>' : ''}<circle cx="250" cy="330" r="34" fill="#263445"/><circle cx="650" cy="330" r="34" fill="#263445"/>` +
    `<g transform="translate(330,240)"><rect x="-120" y="-30" width="240" height="56" rx="10" fill="#263445"/><text y="8" text-anchor="middle" style="font:900 20px var(--ui);fill:${porta ? '#52749b' : '#ff5b5b'}">PARADA SOLICITADA</text></g><g transform="translate(560,240)"><circle r="26" fill="#e2467f"/><text y="7" text-anchor="middle" style="font:900 14px var(--ui);fill:#fff">PARE</text></g>`,
  onibusPorta: () => CAMADA.onibus(true),
  quadro: () => `<rect width="900" height="380" fill="#fff8ec"/><rect x="170" y="40" width="560" height="230" rx="12" fill="#1f4a35" stroke="#a0522d" stroke-width="12"/><text x="450" y="140" text-anchor="middle" style="font:700 40px var(--ui);fill:#fff">1 + 1 = 10</text>` +
    `<g transform="translate(640,300)"><rect x="-40" y="-14" width="80" height="28" rx="6" fill="#2f80ed"/><text y="44" text-anchor="middle" style="font:800 18px var(--ui);fill:#2f80ed">apagador = reset</text></g>` +
    `<g transform="translate(260,320)"><circle cy="-26" r="22" fill="#ffcf9e"/><rect x="-28" y="0" width="56" height="40" rx="16" fill="#8b4fd8"/></g><text x="300" y="320" style="font:800 18px var(--ui);fill:#148a32">pode copiar = enable</text>`,
});
Object.assign(CENAS, {
  placaClock: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.placaClock()}</svg>`,
  onibus: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.onibus()}</svg>`,
  quadro: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.quadro()}</svg>`,
});

// ---------- cenas do módulo 10 (registradores) ----------
Object.assign(CAMADA, {
  foto: () => `<rect width="900" height="380" fill="#e8eef6"/><g transform="translate(260,190)"><rect x="-120" y="-80" width="240" height="160" rx="22" fill="#263445"/><circle r="56" fill="#52749b"/><circle r="38" fill="#1d2b4a"/><rect x="60" y="-110" width="50" height="30" rx="8" fill="#263445"/><circle cx="-80" cy="-55" r="10" fill="#ffcc13"><animate attributeName="opacity" values="0;1;0" dur="1.2s" begin="0.6s" fill="freeze"/></circle></g>` +
    `<path d="M400,190 H470" stroke="#9fb6cc" stroke-width="6"/><path d="M478,190 l-14,-9 v18z" fill="#9fb6cc"/><g transform="translate(640,190) rotate(4)"><rect x="-110" y="-110" width="220" height="220" fill="#fff" stroke="#c9d6e3" stroke-width="4"/><rect x="-95" y="-95" width="190" height="160" fill="#bfe3ff"/><circle cx="0" cy="-20" r="26" fill="#ffcf9e"/><rect x="-30" y="8" width="60" height="57" rx="20" fill="#e2467f"/><text y="95" text-anchor="middle" style="font:800 18px var(--ui);fill:#52749b">o instante do clique</text></g>`,
  armario: () => `<rect width="900" height="380" fill="#fff8ec"/><rect x="250" y="40" width="400" height="300" rx="14" fill="#c98d5f"/>${[0, 1, 2, 3].map(k => `<rect x="${270 + k * 95}" y="70" width="80" height="240" rx="10" fill="#a0522d"/><circle cx="${310 + k * 95}" cy="110" r="8" fill="#ffcc13"/>${em(310 + k * 95, 220, 0.75, bitQ([1, 0, 1, 0][k]))}`).join('')}<text x="450" y="370" text-anchor="middle" class="mrot">4 gavetas = 4 bits</text>`,
  filaAnda: () => `<rect width="900" height="380" fill="#e1f9e9"/><rect x="0" y="300" width="900" height="80" fill="#9fd8b0"/>` + [0, 1, 2, 3].map(k => `<g><animateTransform attributeName="transform" type="translate" values="0,0;150,0" dur="1s" begin="0.8s" fill="freeze"/>${crianca(150 + k * 150, 250, ['#2f80ed', '#e2467f', '#1fa463', '#8b4fd8'][k], ['#ffcf9e', '#c98d5f', '#f2c4a0', '#8d5a3b'][k])}</g>`).join('') +
    [0, 1, 2, 3, 4].map(k => `<rect x="${110 + k * 150}" y="320" width="80" height="12" rx="6" fill="#52749b"/>`).join('') + `<text x="720" y="70" style="font:900 26px var(--ui);fill:#d97a00">PIII!</text>`,
  letreiro: () => `<rect width="900" height="380" fill="#1d2b4a"/><rect x="150" y="120" width="600" height="140" rx="16" fill="#263445" stroke="#52749b" stroke-width="6"/>` + Array.from({ length: 8 }, (_, k) => `<circle cx="${210 + k * 68}" cy="190" r="22" fill="#3a2626"><animate attributeName="fill" values="#3a2626;#ffcc13;#3a2626" dur="2.4s" begin="${k * 0.3}s" repeatCount="indefinite"/></circle>`).join('') + `<text x="450" y="80" text-anchor="middle" style="font:900 30px var(--ui);fill:#ffcc13">LOJA ABERTA</text>`,
  salvar: () => `<rect width="900" height="380" fill="#f1ecfb"/><rect x="200" y="50" width="500" height="280" rx="22" fill="#263445"/><text x="450" y="120" text-anchor="middle" style="font:900 32px var(--ui);fill:#cfe2f3">FASE 3 COMPLETA!</text>` +
    `<g transform="translate(450,220)"><rect x="-110" y="-36" width="220" height="72" rx="18" fill="#1fa463"/><text y="12" text-anchor="middle" style="font:900 30px var(--ui);fill:#fff">SALVAR</text></g><text x="450" y="300" text-anchor="middle" style="font:800 18px var(--ui);fill:#9fb6cc">só guarda quando você aperta</text>`,
});
Object.assign(CENAS, {
  foto: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.foto()}</svg>`,
  armario: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.armario()}</svg>`,
  letreiro: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.letreiro()}</svg>`,
  salvar: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.salvar()}</svg>`,
});
// ---------- cenas do módulo 13 (a placa) ----------
Object.assign(CAMADA, {
  // do circuito na tela até a placa
  caminho: () => `<rect width="900" height="380" rx="24" fill="#f4fbff"/>` + [['1. montar', 'o circuito na tela', '#2f80ed'], ['2. traduzir', 'vira bitstream (0 e 1)', '#8b4fd8'], ['3. mandar', 'pelo cabo USB', '#0097a7'], ['4. a FPGA', 'liga as chavinhas', '#148a32']].map(([t1, t2, cor], k) => aparece(0.3 + k * 0.6, `<g transform="translate(${125 + k * 215},170)"><rect x="-95" y="-70" width="190" height="140" rx="20" fill="#fff" stroke="${cor}" stroke-width="5"/><text y="-18" text-anchor="middle" style="font:900 24px var(--ui);fill:${cor}">${t1}</text><text y="22" text-anchor="middle" style="font:800 16px var(--ui);fill:#52749b">${t2}</text></g>${k < 3 ? `<path d="M${222 + k * 215},170 h20" stroke="#9fb6cc" stroke-width="6"/><path d="M${246 + k * 215},170 l-12,-9 v18z" fill="#9fb6cc"/>` : ''}`)).join('') + `<text x="450" y="330" text-anchor="middle" class="mrot" style="font-size:22px">do seu circuito até a placa</text>`,
  // SRAM = lousa (apaga ao desligar), Flash = caderno (fica guardado)
  sramflash: () => `<rect width="900" height="380" rx="24" fill="#f4fbff"/><g transform="translate(230,170)"><rect x="-170" y="-110" width="340" height="200" rx="14" fill="#fff" stroke="#52749b" stroke-width="8"/><g class="apaga"><text y="-30" text-anchor="middle" style="font:900 40px var(--ui);fill:#2f80ed">1 0 1 1</text><text y="20" text-anchor="middle" style="font:900 40px var(--ui);fill:#2f80ed">0 1 0 0</text></g><text y="135" text-anchor="middle" style="font:900 24px var(--ui);fill:#103765">SRAM = lousa</text><text y="162" text-anchor="middle" style="font:800 17px var(--ui);fill:#e0475a">desligou: apaga tudo</text></g>
<g transform="translate(670,170)"><rect x="-130" y="-110" width="260" height="200" rx="10" fill="#fff6dd" stroke="#d97a00" stroke-width="6"/>${[0, 1, 2, 3, 4].map(k => `<path d="M-110,${-70 + k * 32} H110" stroke="#f3c48a" stroke-width="2"/>`).join('')}<text y="-30" text-anchor="middle" style="font:900 36px var(--ui);fill:#d97a00">1 0 1 1</text><text y="20" text-anchor="middle" style="font:900 36px var(--ui);fill:#d97a00">0 1 0 0</text><text y="135" text-anchor="middle" style="font:900 24px var(--ui);fill:#103765">Flash = caderno</text><text y="162" text-anchor="middle" style="font:800 17px var(--ui);fill:#148a32">desligou: continua lá</text></g>
<style>.apaga{animation:apaga 4s infinite}@keyframes apaga{0%,50%{opacity:1}60%,90%{opacity:0}100%{opacity:1}}@media (prefers-reduced-motion:reduce){.apaga{animation:none}}</style>`,
});
Object.assign(CENAS, {
  caminho: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.caminho()}</svg>`,
  sramflash: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.sramflash()}</svg>`,
});
// ---------- cenas do módulo 11 (contadores) ----------
Object.assign(CAMADA, {
  // contador de pessoas na mão (clicker): cada clique soma 1
  clicker: () => `<style>.ckb{animation:ckb 1.6s infinite;transform-origin:450px 96px}@keyframes ckb{0%,40%,100%{transform:translateY(0)}50%,60%{transform:translateY(10px)}}.ckn{animation:ckn 6.4s steps(1) infinite}${[0, 1, 2, 3].map(k => `.ck${k}{opacity:0;animation:ck${k} 6.4s steps(1) infinite}@keyframes ck${k}{${k * 25}%{opacity:1}${k * 25 + 25}%{opacity:0}}`).join('')}@media (prefers-reduced-motion:reduce){.ckb{animation:none}[class^=ck]{animation:none}.ck3{opacity:1}}</style>
<rect width="900" height="380" rx="24" fill="#f4fbff"/>
<g class="ckb"><rect x="410" y="70" width="80" height="40" rx="12" fill="#c9d6e3" stroke="#52749b" stroke-width="4"/></g>
<rect x="330" y="104" width="240" height="210" rx="70" fill="#a9b6c3" stroke="#52749b" stroke-width="6"/><rect x="360" y="150" width="180" height="80" rx="12" fill="#1d2b4a"/>
${[4, 5, 6, 7].map((v, k) => `<text class="ck${k}" x="450" y="210" text-anchor="middle" style="font:900 56px ui-monospace,monospace;fill:#ffd83d">000${v}</text>`).join('')}
<circle cx="450" cy="272" r="20" fill="#52749b"/>
<path d="M600,90 q40,-10 60,20" fill="none" stroke="#ff8a00" stroke-width="5" class="ckb"/><text x="680" y="90" style="font:900 26px var(--ui);fill:#ff8a00">clique!</text>
<text x="450" y="355" text-anchor="middle" class="mrot" style="font-size:24px">cada clique: o número soma 1</text>
<text x="170" y="170" text-anchor="middle" style="font:800 20px var(--ui);fill:#52749b">contador de</text><text x="170" y="198" text-anchor="middle" style="font:800 20px var(--ui);fill:#52749b">pessoas</text>`,
  // ondas dos 4 bits de um contador: cada uma é metade da de cima
  ondas4: () => {
    const linha = (k, y) => { let d = `M120,${y + 30}`; for (let p = 0; p < 16; p++) { const v = ((p + 1) >> k) & 1, x = 120 + p * 42; d += ` V${v ? y : y + 30} H${x + 42}`; } return d; };
    return `<rect width="900" height="380" rx="24" fill="#f4fbff"/>` + [0, 1, 2, 3].map(k => { const y = 40 + k * 80; return `<text x="105" y="${y + 24}" text-anchor="end" style="font:900 18px var(--ui);fill:#d97a00">vale ${2 ** k}</text><path d="${linha(k, y)}" fill="none" stroke="${COR.teal}" stroke-width="5"/><text x="820" y="${y + 24}" style="font:800 15px var(--ui);fill:#52749b">÷${2 ** (k + 1)}</text>`; }).join('') + `<text x="450" y="370" text-anchor="middle" class="mrot" style="font-size:20px">cada bit muda na metade da velocidade do bit de cima</text>`;
  },
  // 27 milhões: a placa conta e só pisca quando o número fica enorme
  milhoes: () => `<rect width="900" height="380" rx="24" fill="#e8eef6"/>${faixaZona(40, 380, 40, 300, 'entrada', 'ENTRADA: clock')}${faixaZona(430, 690, 40, 300, 'regra', 'REGRA: contador')}${faixaZona(720, 870, 40, 300, 'saida', 'SAÍDA: LED')}<rect x="60" y="80" width="300" height="200" rx="16" fill="#1f6b3a"/><rect x="150" y="140" width="120" height="80" rx="8" fill="#263445"/><text x="210" y="188" text-anchor="middle" style="font:900 16px var(--ui);fill:#cfe2f3">CLOCK</text><text x="210" y="260" text-anchor="middle" style="font:900 22px var(--ui);fill:#ffd83d">27 MHz</text>
<path d="M370,180 H440" stroke="#0097a7" stroke-width="6"/><path d="M440,180 l-14,-9 v18z" fill="#0097a7"/>
<rect x="450" y="120" width="220" height="120" rx="18" fill="#263445"/><text x="560" y="160" text-anchor="middle" style="font:900 16px var(--ui);fill:#cfe2f3">CONTADOR</text><text x="560" y="205" text-anchor="middle" style="font:900 26px ui-monospace,monospace;fill:#ffd83d">13.500.000</text>
<path d="M680,180 H740" stroke="#0097a7" stroke-width="6"/>` + em(790, 180, 0.9, ledArte(true)) + `<text x="450" y="330" text-anchor="middle" class="mrot" style="font-size:22px">conta até 13,5 milhões, troca o LED e começa de novo</text>`,
});
Object.assign(CENAS, {
  clicker: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.clicker()}</svg>`,
  ondas4: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.ondas4()}</svg>`,
  milhoes: () => `<svg viewBox="0 0 900 380" class="mcena">${CAMADA.milhoes()}</svg>`,
});

// ---------- tocador de fase ----------
let estado = null, relogio = null;
function abrirFase(uid, fi) {
  const u = TODAS.find(x => x.id === uid); const f = u && u.fases[fi]; if (!f) return home();
  estado = { u, fi, f, i: 0, combo: 0, acertos: 0, tentativas: 0, primeira: true };
  tocar('abre'); tela();
}
function barra() {
  const { f, i, combo } = estado;
  return `<div class="ptopo"><a class="pfechar" href="#m/${modDe(estado.u)}" aria-label="Sair da fase">✕</a><div class="pbarra" role="progressbar" aria-valuenow="${i}" aria-valuemax="${f.telas.length}"><i style="width:${(i + (estado.t && estado.t.camadas ? estado.etapa / estado.t.camadas.length : 0)) / f.telas.length * 100}%"></i></div><span class="pcombo${combo > 1 ? '' : ' vazio'}">🔥 ${Math.max(combo, 2)} acertos seguidos</span></div><div class="pfase">FASE ${estado.fi + 1} · ${f.nome.toUpperCase()}</div>`;
}
function rodape(html, cls = '') { return `<footer class="prod ${cls}">${html}</footer>`; }
function botaoP(txt, cls = '', dis = false) { return `<button class="pbt ${cls}" id="pbt" ${dis ? 'disabled' : ''}>${txt}</button>`; }

function tela() {
  const { f, i } = estado; const t = f.telas[i];
  if (!t) return fimFase();
  estado.t = t; estado.resp = null; estado.mexeu = 0; estado.sel = null; estado.dica = false; estado.primeira = true; estado.exp = new Set();
  estado.circ = t.circ ? JSON.parse(JSON.stringify(t.circ)) : null; estado.hist = []; if (estado.circ && t.cenario) anotar();
  clearInterval(relogio); relogio = null;
  estado.lamp = t.bits ? Array(t.bits).fill(0) : null; estado.mem = { dado: 0, q: 0, n: 0, pulsos: 0, auto: false, hist: [], ...(t.inicio && typeof t.inicio === 'object' ? t.inicio : {}) };
  if (t.tipo === 'chat') [[600, 'tecla'], [1300, 'tecla'], [1900, 'brilho']].forEach(([ms, som]) => setTimeout(() => { if (estado && estado.t === t && !estado.enviado) tocar(som); }, ms));
  estado.tab = t.tipo === 'tabela' ? linhasDe(t).map(() => null) : []; estado.kv = t.tipo === 'mapa' ? Array.from({ length: 2 ** t.n }, (_, i) => (t.modo === 'agrupar' || (t.dadas && t.dadas.includes(i)) ? valK(t, i) : null)) : null; estado.ksel = new Set(); estado.ku = t.tipo === 'mapa' ? (t.modo === 'agrupar' ? t.grupo[0] : [...Array(2 ** t.n).keys()].find(i => !(t.dadas || []).includes(i))) : undefined; if (t.tipo === 'freq') estado.hz = t.ini; if (t.tipo === 'reg') { const i = t.inicio || {}; estado.reg = { d: [...(i.d || '0'.repeat(t.n))].map(Number), q: [...(i.q || '0'.repeat(t.n))].map(Number), load: i.load || 0, ent: i.ent || 0, hist: [], fotos: [], pulsos: 0, bate: false }; estado.solK = 0; } if (t.tipo === 'maq') { estado.maq = { estado: (t.inicio || t.maq.inicio), hist: [], passos: 0, nada: null, ultSeta: null }; estado.solK = 0; } if (t.tipo === 'traduz') estado.td = { k: 0, erro: false }; if (t.tipo === 'viva') estado.vv = novaViva(t); if (t.tipo === 'troca') estado.tr = novaTroca(t.a, t.b, t.n); if (t.tipo === 'conta' && t.passo) estado.cp = { j: t.n, vai: [], res: Array(t.bits).fill(null), erroCol: false }; if (t.tipo === 'cpu') { estado.prog = null; reiniciarCpu(); } if (t.tipo === 'codigo') estado.cod = { v: Object.fromEntries(((t.cod.sim && t.cod.sim.ent) || []).map(n => [n, (t.inicio && t.inicio[n]) || 0])), cont: (t.inicio && t.inicio.cont) || 0, pulsos: 0, k: 0 }; if (t.tipo === 'seg') estado.seg = new Set(t.inicio || ''); if (t.tipo === 'calc') { estado.ca = [...(t.a || '0'.repeat(t.n))].map(Number); estado.cb = [...(t.b || '0'.repeat(t.n))].map(Number); estado.op = t.op || 0; } estado.enviado = false; estado.festa = false; estado.on = t.inicio || 0; estado.etapa = 0; estado.vistos = new Set(); estado.legenda = ''; estado.bloqueio = false;
  render();
}
// tabela verdade: 2 ou 3 entradas, linhas na ordem da contagem binária
const linhasDe = t => Array.from({ length: 2 ** (t.n || 2) }, (_, r) => Array.from({ length: t.n || 2 }, (_, k) => (r >> ((t.n || 2) - 1 - k)) & 1));
const saidaDe = t => t.f || (e => FAZ[t.porta](e[0], e[1]));
const valK = (t, i) => t.f(Array.from({ length: t.n }, (_, k) => (i >> (t.n - 1 - k)) & 1));
window.__mapa = () => { const t = estado.t, cel = celulasK(t.n); return t.modo === 'agrupar' ? cel.map((k, r) => (t.grupo.includes(k.idx) ? r : -1)).filter(r => r >= 0) : cel.map((k, r) => [r, valK(t, k.idx), (t.dadas || []).includes(k.idx)]); };
window.__idx = r => celulasK(estado.t.n)[r].idx;
window.__saida = (r) => saidaDe(estado.t)(linhasDe(estado.t)[r]);
function instr(t) { return `<h1 class="pinstr">${t}</h1>`; }
function render() {
  const t = estado.t; let corpo = '', rod = '';
  const continuar = `<span class="pdica">${toqueTela ? '' : `Aperte ${kbd('Enter')} para continuar`}</span>` + botaoP('CONTINUAR');
  if (t.tipo === 'historia') {
    corpo = `<div class="ppalco">${t.tresD ? moldura3D(`${t.texto} ${t.destaque}`, 0, 1, CAMPAINHA) : `${CENAS[t.cena]()}<div class="phist"><p>${t.texto}</p><b>${t.destaque}</b></div>`}</div>`;
    rod = rodape((t.tresD ? `<span class="pdica" style="margin-right:1.2em">${toqueTela ? 'Toque' : 'Clique'} nos visitantes</span>` : '') + continuar);
  } else if (t.tipo === 'energia') {
    const et = t.etapas[estado.etapa] || t.etapas.at(-1), visto = estado.vistos;
    corpo = instr(estado.resp ? (t.fim || 'Você mandou 1 e 0!') : estado.festa || estado.bloqueio ? `Isso! ✓ ${t.etapas[estado.etapa - 1] ? `Você mandou o bit ${t.etapas[estado.etapa - 1].quer}.` : ''}` : et.instr) + `<div class="ppalco">${circuitoEnergia(estado.on, { clicavel: !estado.resp, mostraBit: visto.has(estado.on), legenda: estado.legenda || '', mao: !t.semMao && !estado.resp && !estado.bloqueio ? true : estado.dica })}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque no interruptor' : `Clique no interruptor ou aperte ${kbd('Espaço')}`}</span><span class="pdica">etapa ${Math.min(estado.etapa + 1, t.etapas.length)} de ${t.etapas.length}</span>`);
  } else if (t.tipo === 'conceito') {
    corpo = instr(t.titulo || 'Novo conceito') + `<div class="ppalco"><div class="pcartao"><div class="pfig">${figura(t.figura)}</div><div><span class="petq">${icone('ideia')} ${t.nome}</span><p>${t.frase}</p></div></div></div>`;
    rod = rodape(continuar);
  } else if (t.tipo === 'toque') {
    const chs = estado.circ.nos.filter(n => n.tipo === 'chave' && !n.fixa), ch = chs.find(n => n.id === t.mao) || chs[0];
    const mao = (t.mao && estado.mexeu === 0) || estado.dica ? maoEm(naTela(estado.circ).nos.find(n => n.id === ch.id).x + (estiloNovo() ? 38 : 10), naTela(estado.circ).nos.find(n => n.id === ch.id).y + (estiloNovo() ? 2 : 20)) : '';
    corpo = instr(typeof t.instr === 'function' ? t.instr(estado) : t.instr) + `<div class="ppalco">${t.soCena ? '' : desenharCirc(estado.circ, { clicavel: true, zona: t.zona, mao })}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${t.soCena ? `${toqueTela ? 'Toque' : 'Clique'} ${t.ondeClicar || 'na cena'}` : chs.some(n => n.botao) && !chs.every(n => n.botao) ? `${toqueTela ? 'Toque' : 'Clique'} nas chaves e nos botões` : chs.every(n => n.botao) ? (toqueTela ? 'Toque nos botões' : 'Clique nos botões') : toqueTela ? (chs.length > 1 ? 'Toque nas chaves' : 'Toque na chave') : chs.length > 1 ? 'Clique nas chaves' : `Clique na chave ou aperte ${kbd('Espaço')}`}</span>`);
  } else if (t.tipo === 'achar') {
    const op = { clicavel: !estado.resp, sel: estado.sel, certo: t.certo, mostra: estado.resp === 'ok', rotulos: t.rotulos, guia: t.explora && estado.sel ? null : t.guia, mao: !!t.explora, n: t.n, pe: emPe(), descr: !!t.explora, vistos: t.explora && estado.exp };
    corpo = instr(t.instr) + `<div class="ppalco">${t.modo === 'pinos' ? desenharPinos(op) : desenharPlaca(op)}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque' : 'Clique'} ${t.modo === 'pinos' ? 'no pino' : t.explora ? `nas peças: ${estado.exp.size} de ${t.explora}` : 'na peça da placa'}</span>` + (t.explora ? '' : botaoP('VERIFICAR', estado.sel === null ? 'cinza' : '', estado.sel === null)));
  } else if (t.tipo === 'cpu') {
    corpo = instr(estado.resp === 'erro' && t.modo !== 'achar' ? 'O programa parou sem chegar lá.' : t.instr) + telaCpu(t);
    rod = estado.resp ? '' : rodape(`<span class="pdica">${t.modo === 'achar' ? `${toqueTela ? 'Toque' : 'Clique'} na peça da CPU` : t.modo === 'programa' && !estado.cpu.passos ? toqueTela ? 'Toque nas palavras e depois no PULSO. Toque numa linha para apagar.' : 'Clique nas palavras para montar. Clique numa linha para apagar. Depois, PULSO.' : `${toqueTela ? 'Toque' : 'Clique'} no PULSO${toqueTela ? '' : ` ou aperte ${kbd('Espaço')}`}`}</span>${t.modo === 'achar' ? botaoP('VERIFICAR', estado.sel === null ? 'cinza' : '', estado.sel === null) : `<span class="pdica">pulsos: ${estado.cpu.passos}</span><button class="pbt cpulsobt" ${estado.bloqueio || (t.modo === 'programa' && !estado.prog.some(Boolean)) ? 'disabled' : ''}>PULSO</button>`}`);
  } else if (t.tipo === 'codigo') {
    corpo = instr(t.instr) + telaCodigo(t);
    rod = estado.resp ? '' : rodape(`<span class="pdica">${t.modo === 'nasce' ? estado.bloqueio ? 'Pronto!' : `${toqueTela ? 'Toque' : 'Clique'} na peça que pisca` : t.modo === 'linha' ? `${toqueTela ? 'Toque' : 'Clique'} na linha do código` : t.modo === 'lacuna' ? `Escolha o que vai no espaço amarelo${t.cod.sim ? ' e teste no circuito' : ''}` : t.dicaRod || (t.cod.sim.tipo === 'cont' ? toqueTela ? 'Toque no PULSO' : `Clique no PULSO ou aperte ${kbd('Espaço')}` : `${toqueTela ? 'Toque' : 'Clique'} ${t.cod.sim.ent.length > 1 ? 'nos botões' : 'no botão'} da ENTRADA`)}</span>` + (t.modo === 'testar' || t.modo === 'nasce' ? '' : botaoP('VERIFICAR', estado.sel === null ? 'cinza' : '', estado.sel === null)));
  } else if (t.tipo === 'escolha') {
    corpo = instr(t.instr) + `<div class="ppalco plado">${estado.circ ? `<div class="pmini">${desenharCirc(estado.circ, { esconde: t.esconde })}</div>` : t.figura ? `<div class="pmini">${figura(t.figura)}</div>` : ''}<div class="pops${t.emLinha ? ' emlinha' : ''}">${t.ops.map(([rot, fig], k) =>
      `<button class="pop${estado.sel === k ? ' sel' : ''}" data-k="${k}">${fig !== 'txt' ? `<span class="popfig">${figura(fig)}</span>` : ''}<b>${rot}</b></button>`).join('')}</div></div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque numa resposta' : 'Clique numa resposta'}</span>` + botaoP('VERIFICAR', estado.sel === null ? 'cinza' : '', estado.sel === null));
  } else if (t.tipo === 'simnao') {
    corpo = instr(t.instr) + `<div class="ppalco plado">${estado.circ || t.figura ? `<div class="pmini">${estado.circ ? desenharCirc(estado.circ, { zona: t.zona, esconde: t.esconde }) : figura(t.figura)}</div>` : ''}<div class="pops col">${[['SIM', '↑', true], ['NÃO', '↓', false]].map(([rot, k, v]) =>
      `<button class="pop sn${estado.sel === v ? ' sel' : ''}" data-v="${v}"><b>${rot}</b></button>`).join('')}</div></div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque em SIM ou NÃO' : 'Clique em SIM ou NÃO'}</span>` + botaoP('VERIFICAR', estado.sel === null ? 'cinza' : '', estado.sel === null));
  } else if (t.tipo === 'lampadas') {
    corpo = instr(t.instr) + `<div class="ppalco">${desenharLamp(estado.lamp, { pesos: t.pesos, soma: t.soma, grupo: t.grupo, cor: t.grupo === 3 ? '#148a32' : undefined, clicavel: !estado.resp })}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque nas lâmpadas' : 'Clique nas lâmpadas'}</span>` + botaoP('VERIFICAR'));
  } else if (t.tipo === 'traduz') {
    const st = estado.td, atual = t.frase[st.k];
    corpo = instr(st.erro ? `Quase! ${atual[2] || DICA_SIMB[atual[1]] || 'Leia de novo o pedaço amarelo.'}` : t.instr) + `<div class="ppalco pcolwrap ptraduz">${estado.circ ? `<div class="pmini">${desenharCirc(estado.circ, {})}</div>` : ''}<div class="tdfrase">${t.frase.map(([p, s], i) => `<div class="tdpeca${i === st.k ? ' agora' : i < st.k ? ' pronta' : ''}"><span>${p}</span><b>${i < st.k ? barraHtml(s) : i === st.k ? '?' : ''}</b></div>`).join('')}</div>${estado.resp ? '' : `<div class="tdops">${t.ops.map((o, i) => `<button class="tdbt" data-i="${i}" ${estado.bloqueio ? 'disabled' : ''}>${barraHtml(o)}</button>`).join('')}</div>`}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque' : 'Clique'} no símbolo do pedaço amarelo</span>`);
  } else if (t.tipo === 'viva') {
    const st = estado.vv, livre = t.modo !== 'linha', pode = livre && !estado.resp && !estado.bloqueio;
    const guia = pode && ((t.mao && !st.mexeu) || st.repetidos >= 3 || (t.modo === 'mexer' && st.mexeu >= 6)) ? dicaViva(t, st) : null;
    corpo = instr(st.erro ? `Quase! ${t.porque(st.ents)}` : typeof t.instr === 'function' ? t.instr(st.ents) : t.instr) + `<div class="ppalco pviva"><div class="vcena">${desenharViva(t, st, { clicavel: pode, dica: guia, mao: maoEm })}${!livre && !estado.resp ? `<div class="vops">${[0, 1].map(v => `<button class="vbt" data-v="${v}" ${estado.bloqueio ? 'disabled' : ''}>${bitMini(v)}<b>${t.resp[v]}</b></button>`).join('')}</div>` : ''}</div>${t.modo === 'mexer' ? '' : tabelaViva(t, st)}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${livre ? `${toqueTela ? 'Toque' : 'Clique'} ${t.ondeClicar}` : `${toqueTela ? 'Olhe a cena e toque' : 'Olhe a cena e clique'} na resposta`}</span><span class="pdica vconta">${t.modo === 'descobrir' ? `${st.prontas.size} de ${2 ** t.n} jeitos` : t.modo === 'linha' ? (q => `falta${q > 1 ? 'm' : ''} ${q} jeito${q > 1 ? 's' : ''}`)(Math.max(1, st.fila.length - st.i)) : ''}</span>`);
  } else if (t.tipo === 'troca') {
    corpo = instr(estado.tr.erro ? 'Quase! Olhe o balão e tente de novo.' : t.instr) + `<div class="ppalco pcolwrap">${desenharTroca(t, estado.tr)}${estado.resp ? '' : botoesTroca(t, estado.tr)}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque' : 'Clique'} na resposta da coluna amarela</span><span class="pdica">${estado.tr.j === t.n - 1 ? 'comece pela DIREITA' : 'agora, a coluna da esquerda'}</span>`);
  } else if (t.tipo === 'conta' && t.passo) {
    corpo = instr(estado.cp.j < (t.sinal === '-' ? 1 : 0) ? t.instr : estado.cp.erroCol ? 'Quase! Olhe o balão e tente de novo.' : t.instr) + `<div class="ppalco pcolwrap">${desenharContaPasso(t, estado.cp)}${estado.resp ? '' : botoesConta(t, estado.cp)}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque' : 'Clique'} no que fica na coluna amarela</span><span class="pdica">comece pela DIREITA</span>`);
  } else if (t.tipo === 'conta') {
    corpo = instr(t.instr) + `<div class="ppalco">${desenharConta(t.a, t.b, t.n, estado.lamp, { sinal: t.sinal, pesos: t.pesos, vaium: t.vaium || estado.dica || estado.resp === 'ok', dec: t.dec, clicavel: !estado.resp })}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque nas lâmpadas de baixo' : 'Clique nas lâmpadas de baixo'}</span>` + botaoP('VERIFICAR'));
  } else if (t.tipo === 'memo') {
    const et = t.etapas[estado.etapa] || t.etapas.at(-1);
    const mao = t.semMao || estado.resp || estado.bloqueio ? '' : et.acao === 'dado' ? 'dado' : 'pulso';
    corpo = instr(estado.resp ? 'Você descobriu!' : et.instr) + (t.cenario ? `<div class="ppalco">${t.soCena ? '' : desenharMemo(t.modo, estado.mem, { clicavel: !estado.resp, clock: t.clock, mao })}</div><p class="mleg${estado.legenda ? ' tem' : ''}">${estado.legenda || ''}</p>` : `<div class="ppalco">${desenharMemo(t.modo, estado.mem, { clicavel: !estado.resp, clock: t.clock, legenda: estado.legenda || '', mao })}</div>`);
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque nas peças' : `Clique nas peças ou aperte ${kbd('Espaço')} para ${t.clock ? 'ligar o clock' : 'dar um pulso'}`}</span><span class="pdica">etapa ${Math.min(estado.etapa + 1, t.etapas.length)} de ${t.etapas.length}</span>`);
  } else if (t.tipo === 'chat') {
    corpo = instr(estado.enviado ? 'Enviado! Mas o que acontece por dentro?' : 'Mande "oi" para o seu amigo.') + `<div class="ppalco">${telaChat(estado.enviado)}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque no botão verde de enviar' : `Clique no botão de enviar ou aperte ${kbd('Enter')}`}</span>`);
  } else if (t.tipo === 'zoom') {
    const k = estado.etapa, cam = t.camadas[k], ultima = k === t.camadas.length - 1;
    corpo = instr(cam.titulo) + `<div class="ppalco">${cam.tresD ? moldura3D(cam.legenda, k, t.camadas.length) : desenharZoom(cam.cena, cam.legenda, k, t.camadas.length, cam.foco, estado.zchega ? 'zchega' : '')}</div>`;
    estado.zchega = false;
    rod = rodape((cam.dica ? `<span class="pdica" style="margin-right:1.2em">${toqueTela ? 'Toque' : 'Clique'} ${cam.dica}</span>` : '') + `<span class="pdica">${toqueTela ? '' : `Aperte ${kbd('→')} para ${ultima ? 'continuar' : cam.foco ? 'dar zoom' : 'ver o próximo passo'}`}</span>` + botaoP(ultima ? 'CONTINUAR' : cam.foco ? 'ZOOM 🔍' : 'PRÓXIMO PASSO', 'chama'));
  } else if (t.tipo === 'tabela') {
    const linhas = linhasDe(t), sai = saidaDe(t), n = linhas[0].length, cor = COR[t.porta] || '#8b4fd8';
    const rot = t.rot || [...'ABC'.slice(0, n), 'sai'];
    corpo = instr(t.instr) + `<div class="ppalco plado"><div class="pmini">${figura(t.figura || 'p-' + t.porta)}</div><table class="ptab${n > 2 ? ' t3' : ''}" style="--c:${cor}"><thead><tr>${rot.map(r => `<th>${r}</th>`).join('')}</tr></thead><tbody>${linhas.map((ent, r) => {
      const dado = t.dadas && t.dadas.includes(r), v = dado ? sai(ent) : estado.tab[r];
      return `<tr>${ent.map(x => `<td>${bitMini(x)}</td>`).join('')}<td>${dado ? bitMini(v) : `<button class="tcel${v === null ? ' vazia' : ''}" data-r="${r}" aria-label="Linha ${r + 1}">${v === null ? '?' : bitMini(v)}</button>`}</td></tr>`;
    }).join('')}</tbody></table></div>`;
    const cheia = linhas.every((_, r) => (t.dadas && t.dadas.includes(r)) || estado.tab[r] !== null);
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque no ? para trocar entre 0 e 1' : 'Clique no ? para trocar entre 0 e 1'}</span>` + botaoP('VERIFICAR', cheia ? '' : 'cinza', !cheia));
  } else if (t.tipo === 'maq') {
    const mao = t.mao && estado.mexeu === 0 ? t.mao : '';
    corpo = instr(t.instr) + `<div class="ppalco">${t.soCena ? '' : desenharMaq(t, estado.maq, { clicavel: !estado.resp && !estado.bloqueio, mao })}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque' : 'Clique'} ${t.soCena ? t.ondeClicar || 'na cena' : t.maq.entradas.length > 1 ? 'nos botões da ENTRADA' : 'no botão da ENTRADA'}</span>`);
  } else if (t.tipo === 'reg') {
    const st = estado.reg, x0 = t.n > 1 ? 450 - (t.n - 1) * 75 + 60 : 470;
    const mao = t.mao ? (typeof t.mao === 'function' ? t.mao(st) : estado.mexeu === 0 ? t.mao : '') : '';
    corpo = instr(typeof t.instr === 'function' ? t.instr(st) : t.instr) + `<div class="ppalco">${t.soCena ? '' : desenharReg(t, st, { clicavel: !estado.resp && !estado.bloqueio, mao })}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${t.soCena ? `${toqueTela ? 'Toque' : 'Clique'} ${t.ondeClicar || 'na cena'}` : toqueTela ? (t.modo === 'contador' ? (t.reset ? 'Toque no PULSO ou em ZERAR' : 'Toque no PULSO') : t.modo === 'carga' ? 'Toque nos bits, na carga e no PULSO' : t.modo === 'desloca' ? 'Toque em entra e no PULSO' : 'Toque nos bits e no PULSO') : (t.modo === 'contador' ? (t.reset ? 'Clique no PULSO ou em ZERAR' : `Clique no PULSO ou aperte ${kbd('Espaço')}`) : `Clique ${t.modo === 'carga' ? 'nos bits, na carga' : t.modo === 'desloca' ? 'em entra' : 'nos bits'} e no PULSO, ou aperte ${kbd('Espaço')} para o pulso`)}</span>`);
  } else if (t.tipo === 'freq') {
    corpo = instr(t.instr) + `<div class="ppalco pritmo">${soCena('ritmo', [estado.hz], 1, { led: t.led, nota: t.nota, nome: t.nome })}<div class="fbts">${[[-1, 'mais devagar', '#2f80ed', '▼'], [1, 'mais rápido', '#ff8a00', '▲']].map(([d, r, cor, seta]) => `<button class="fbt${estado.resp ? '' : ' clicavel'}" data-d="${d}" style="background:${cor}" ${estado.resp ? 'disabled' : ''}>${seta} ${r}</button>`).join('')}</div></div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque em mais rápido ou mais devagar' : `Clique nos botões ou aperte ${kbd('↑')} ${kbd('↓')}`}</span>` + botaoP('VERIFICAR'));
  } else if (t.tipo === 'seg') {
    const certo = new Set(SEG[t.d]);
    corpo = instr(t.instr) + `<div class="ppalco plado">${t.figura ? `<div class="pmini">${figura(t.figura)}</div>` : ''}<div class="pseg"><svg viewBox="-130 -150 260 300" class="mseg"><rect x="-120" y="-140" width="240" height="280" rx="24" fill="#1d1414"/>${desenharSeg(estado.resp === 'ok' ? certo : estado.seg, { clicavel: !estado.resp, letras: t.letras })}</svg></div></div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque nos risquinhos' : `Clique nos risquinhos${t.letras ? ` ou aperte as letras ${kbd('a')}…${kbd('g')}` : ''}`}</span>` + botaoP('VERIFICAR', estado.seg.size ? '' : 'cinza', !estado.seg.size));
  } else if (t.tipo === 'calc') {
    corpo = instr(t.instr) + `<div class="ppalco">${desenharCalc(t.n, estado.ca, estado.cb, { modo: t.modo, op: estado.op, semOp: t.semOp, clicavel: !estado.resp && !estado.bloqueio, teclas: false })}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${toqueTela ? 'Toque nos bits de A e B' : 'Clique nos bits de A e B'}${t.modo === 'ula' && !t.semOp ? ` · ${toqueTela ? 'toque' : `${kbd('Espaço')} ou clique`} em "o que fazer?"` : ''}</span>`);
  } else if (t.tipo === 'mapa') {
    const agr = t.modo === 'agrupar', pronto = agr ? estado.ksel.size > 0 : estado.kv.every(v => v !== null);
    corpo = instr(t.instr) + `<div class="ppalco plado">${t.figura ? `<div class="pmini">${figura(t.figura)}</div>` : ''}<div class="pkmapa">${desenharMapa(t.n, estado.kv, { sel: estado.ksel, clicavel: !estado.resp, teclas: false, grupo: estado.resp === 'ok' && agr ? t.grupo : null, agora: t.cenario && !estado.resp ? estado.ku : undefined })}</div>${agr ? quemMuda(t) : ''}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${agr ? `${toqueTela ? 'Toque' : 'Clique'} nas casas para juntar o grupo` : `${toqueTela ? 'Toque no ?' : 'Clique no ?'} para trocar entre 0 e 1`}</span>` + botaoP('VERIFICAR', pronto ? '' : 'cinza', !pronto));
  } else if (t.tipo === 'montar') {
    const falta = t.alvoFios.find(al => !estado.circ.fios.some(f => casa(f, al)));
    let mao = '';
    if ((t.mao || estado.dica) && falta) {
      const circT = naTela(estado.circ), por = id => circT.nos.find(n => n.id === id), livres = pinos(por(falta[1])).entras.filter((_, k) => !estado.circ.fios.some(f => f[1] === falta[1] && kDe(f) === k));
      mao = maoArrasta(saiDe(circT, falta[0]), falta[2] !== undefined ? pinos(por(falta[1])).entras[falta[2]] : livres[0]);
    }
    corpo = instr(t.instr) + `<div class="ppalco">${desenharCirc(estado.circ, { montar: true, sel: estado.sel, mao })}</div>`;
    rod = estado.resp ? '' : rodape(`<span class="pdica">${estado.sel ? `Agora ${toqueTela ? 'toque' : 'clique'} no pino que RECEBE (bolinha da esquerda)` : `${toqueTela ? 'Toque' : 'Clique'} no pino que ENVIA (bolinha da direita) ${toqueTela ? '' : `· ${kbd('Esc')} cancela`}`}</span>`);
  }
  if (estado.resp) {
    const ok = estado.resp === 'ok';
    rod = rodape(`<div class="pmsg"><span class="pselo">${icone(ok ? 'check' : 'pergunta')}</span><div><b>${ok ? ['Isso!', 'Muito bem!', 'Mandou bem!'][estado.i % 3] : 'Quase!'}</b><span>${ok ? t.ok.replace(/^Isso! /, '') : t.erro}</span></div></div>` + botaoP(ok ? 'CONTINUAR' : 'TENTAR DE NOVO', ok ? 'verde' : 'vermelho'), ok ? 'ok' : 'erro');
  }
  if (t.cenario) { // a cena do dia a dia ao lado do circuito ou da pergunta
    const [nome, ents, sai, op] = t.cenario({ val: estado.circ ? avaliar(estado.circ) : {}, visto: estado.resp === 'ok', fez: !!estado.resp, e: estado, digito: segs => desenharSeg(new Set(segs)), numero: n => desenharSeg(new Set(SEG[DIG(n)])), toca: tocaCena(t), guia: guiaCena(t) });
    corpo = corpo.replace(/<div class="ppalco([^"]*)">/, (_, cl) => `<div class="ppalco${cl} comcena${t.soCena ? ' solta' : ''}"><div class="pcena">${soCena(nome, ents, sai, op)}</div>`);
  }
  app.innerHTML = `<div class="pjogo${estiloNovo() ? ' novo' : ''}">${barra()}${corpo}${rod}</div>`;
  ligarTela();
}
// as peças da cena também podem ser pressionadas: elas usam as mesmas classes do circuito
const tocaCena = t => {
  if (estado.resp) return null;
  if (t.tipo === 'memo') return { dado: 'class="memo-dado clicavel" role="button" tabindex="0" aria-label="braço da professora"', pulso: 'class="memo-pulso clicavel" role="button" tabindex="0" aria-label="tambor"' };
  if (t.tipo === 'reg') { const c = (cls, i, nome) => `class="${cls} clicavel" data-i="${i}" role="button" tabindex="0" aria-label="${nome}"`; return { dado: c('rd', 0, 'cachorro'), pulso: c('rpulso', 0, 'pulso'), zera: c('rreset', 0, 'zerar'), ent: c('rent', 0, 'luz que entra'), carga: c('rload', 0, 'cadeado'), d0: c('rd', 0, 'bolinha que vale 8'), d1: c('rd', 1, 'bolinha que vale 4'), d2: c('rd', 2, 'bolinha que vale 2'), d3: c('rd', 3, 'bolinha que vale 1') }; }
  if (t.tipo === 'maq') {
    if (estado.bloqueio) return null;
    const c = (e, nome = e) => `class="mentr clicavel" data-e="${e}" role="button" tabindex="0" aria-label="${nome}"`, onde = estado.maq.estado;
    return { ...Object.fromEntries(t.maq.entradas.map(e => [e, c(e)])), porta: c(onde === 'A' ? 'fechar' : 'abrir', 'porta'), chave: c(onde === 'T' ? 'destrancar' : 'trancar', 'chave') };
  }
  if (t.tipo !== 'toque') return null;
  const ch = (id, nome) => `class="no-chave clicavel" data-id="${id}" role="button" tabindex="0" aria-label="${nome}"`;
  return { dado: ch('d', 'braço da professora'), pulso: ch('clk', 'tambor'), pode: ch('en', 'pode copiar'), zera: ch('rst', 'apito'), s: ch('s', 'botão PARE'), r: ch('r', 'porta') };
};
// a mão fantasma fica na cena só quando a cena está sozinha
const guiaCena = t => {
  if (!t.soCena || estado.resp || estado.bloqueio) return null;
  if (t.tipo === 'maq') return t.mao && estado.mexeu === 0 ? { abrir: 'porta', fechar: 'porta', trancar: 'chave', destrancar: 'chave' }[t.mao] || t.mao : null;
  if (t.tipo === 'memo') { const et = t.etapas[estado.etapa] || t.etapas.at(-1); return t.semMao ? null : et.acao === 'dado' ? 'dado' : 'pulso'; }
  if (t.tipo === 'reg') { const id = typeof t.mao === 'function' ? t.mao(estado.reg) : estado.mexeu === 0 ? t.mao : null; return id ? { p: 'pulso', e: 'ent', l: 'carga', r: 'zera' }[id] || (t.n === 1 ? 'dado' : id) : null; }
  const id = typeof t.mao === 'function' ? t.mao(estado) : t.mao && (estado.mexeu === 0 || estado.dica) ? t.mao : null;
  return { d: 'dado', clk: 'pulso', en: 'pode', rst: 'zera', s: 's', r: 'r' }[id] || null;
};
function responder(ok) {
  estado.resp = ok ? 'ok' : 'erro';
  if (ok) { if (estado.primeira) { estado.combo++; estado.acertos++; } tocar('acerto', estado.combo - 1); estado.tentativas++; }
  else { tocar('erro'); estado.combo = 0; estado.primeira = false; estado.tentativas++; estado.dica = true; }
  render();
  if (!ok) { const p = $('.ppalco'); p && p.classList.add('treme'); }
}
function verificar() {
  const t = estado.t;
  if (t.tipo === 'escolha' && estado.sel !== null) responder(estado.sel === t.certa);
  else if (t.tipo === 'simnao' && estado.sel !== null) responder(estado.sel === t.certa);
  else if (t.tipo === 'achar' && estado.sel !== null) responder(estado.sel === t.certo);
  else if (t.tipo === 'cpu' && t.modo === 'achar' && estado.sel !== null) responder(estado.sel === t.certo);
  else if (t.tipo === 'codigo' && estado.sel !== null) responder([].concat(t.certo).includes(estado.sel));
  else if (t.tipo === 'lampadas' || t.tipo === 'conta') responder(estado.lamp.reduce((s, v, i) => s + v * 2 ** (estado.lamp.length - 1 - i), 0) === t.alvo);
  else if (t.tipo === 'freq') responder(estado.hz === t.alvo);
  else if (t.tipo === 'seg') { const certo = SEG[t.d]; responder(estado.seg.size === certo.length && [...certo].every(k => estado.seg.has(k))); }
  else if (t.tipo === 'mapa') { if (t.modo === 'agrupar') responder(estado.ksel.size === t.grupo.length && t.grupo.every(i => estado.ksel.has(i))); else responder(estado.kv.every((v, i) => v === valK(t, i))); }
  else if (t.tipo === 'tabela') { const sai = saidaDe(t); responder(linhasDe(t).every((ent, r) => (t.dadas && t.dadas.includes(r)) || estado.tab[r] === sai(ent))); }
}
function principal() {
  const t = estado.t;
  if (t.tipo === 'chat' && !estado.resp) return enviarChat();
  if (t.tipo === 'zoom' && !estado.resp && estado.etapa < t.camadas.length - 1) {
    if (estado.zanim) return;
    const g = app.querySelector('.zcena'), foco = t.camadas[estado.etapa].foco;
    tocar(foco ? 'zoom' : 'clique');
    const vai = () => { estado.zanim = false; estado.etapa++; estado.zchega = true; render(); };
    if (g && foco && !matchMedia('(prefers-reduced-motion: reduce)').matches) { estado.zanim = true; g.classList.add('zsai'); setTimeout(vai, 650); } else vai();
    return;
  }
  if (estado.resp === 'ok' || t.tipo === 'historia' || t.tipo === 'conceito' || t.tipo === 'zoom') { tocar('clique'); estado.i++; return tela(); }
  if (estado.resp === 'erro') { estado.resp = null; estado.sel = null; if (t.tipo === 'tabela') estado.tab = linhasDe(t).map(() => null); if (t.tipo === 'montar' || t.tipo === 'toque') estado.circ = JSON.parse(JSON.stringify(t.circ)); if (t.tipo === 'cpu') reiniciarCpu(); return render(); }
  verificar();
}
// cada toque guarda uma foto dos valores: é dela que a onda da cena é desenhada
const anotar = () => { if (estado.circ) estado.hist.push({ ...avaliar(estado.circ) }); };
function mexerChave(id) {
  const n = estado.circ.nos.find(x => x.id === id); if (!n || n.fixa || estado.resp || estado.bloqueio) return;
  const combo = () => estado.circ.nos.filter(x => x.tipo === 'chave').map(x => x.v).join('');
  if (n.botao) { if (n.v) return; n.v = 1; estado.mexeu++; estado.ultimo = id; tocar('clique'); avaliar(estado.circ); anotar(); render();
    setTimeout(() => { if (!estado || estado.resp || !estado.circ.nos.includes(n)) return; n.v = 0; const val = avaliar(estado.circ); anotar(); tocar(val.l ? 'liga' : 'desliga');
      if (estado.t.alvo({ mexeu: estado.mexeu, val, vistos: estado.vistos.size, ultimo: id })) { estado.bloqueio = true; render(); setTimeout(() => responder(true), 350); } else render(); }, 380);
    return; }
  estado.ultimo = id;
  estado.vistos.add(combo()); n.v = 1 - n.v; if (estado.circ.exclusivas && n.v) estado.circ.nos.forEach(x => { if (x.tipo === 'chave' && x !== n) x.v = 0; }); estado.mexeu++; tocar(n.v ? 'liga' : 'desliga'); estado.vistos.add(combo());
  const val = avaliar(estado.circ); anotar();
  if (estado.t.alvo({ mexeu: estado.mexeu, val, vistos: estado.vistos.size, ultimo: id })) { estado.bloqueio = true; render(); setTimeout(() => responder(true), 350); } else render();
}
function enviarChat() {
  if (estado.enviado) return;
  estado.enviado = true; tocar('envia'); render();
  setTimeout(() => responder(true), 1100);
}
function escolherColuna(f, v) {
  const t = estado.t, st = estado.cp; if (!st || estado.resp || estado.bloqueio) return;
  const off = t.sinal === '-' ? 1 : 0, col = colunaConta(t, st.j, st.vai[st.j] || 0);
  if (f !== col.fica || v !== col.vai) { tocar('erro'); estado.combo = 0; estado.primeira = false; st.erroCol = true; render(); const p = $('.ppalco'); p && p.classList.add('treme'); return; }
  st.res[st.j - off] = f; if (col.vai) st.vai[st.j - 1] = 1; st.erroCol = false; st.j--; tocar(f ? 'liga' : 'desliga');
  // a última coluna da soma: se não sobrou vai-um, ela fica 0 sozinha
  if (!off && st.j === 0 && !st.vai[0]) { st.res[0] = 0; st.j--; }
  if (st.j < off) { estado.bloqueio = true; render(); setTimeout(() => responder(true), 700); } else render();
}
window.__conta = () => { const t = estado.t, st = estado.cp, col = colunaConta(t, st.j, st.vai[st.j] || 0); return [col.fica, col.vai]; };
function mexerLamp(i) {
  if (estado.resp || !estado.lamp || i >= estado.lamp.length) return;
  estado.lamp[i] = 1 - estado.lamp[i]; tocar(estado.lamp[i] ? 'liga' : 'desliga'); render();
}
function acaoMemo(acao) {
  const t = estado && estado.t; if (!t || t.tipo !== 'memo' || estado.resp || estado.bloqueio) return;
  const st = estado.mem, foto = (p = 0) => st.hist.push({ dado: st.dado, p, q: st.q, a: st.n >> 1, b: st.n & 1 });
  if (!st.hist.length) foto();
  if (acao === 'dado') { if (t.modo !== 'dado') return; st.dado = 1 - st.dado; foto(); tocar('liga'); }
  else if (acao === 'clock') {
    if (!t.clock) return acaoMemo('pulso');
    if (st.auto) return; st.auto = true; tocar('clique');
    relogio = setInterval(() => acaoMemo('pulso'), 900);
  } else if (acao === 'pulso') {
    if (t.modo === 'dado') st.q = st.dado; else if (t.modo === 'pisca') st.q = 1 - st.q; else st.n = (st.n + 1) % 4;
    st.pulsos++; st.bate = true; foto(1); tocar('tique'); setTimeout(() => { st.bate = false; foto(); if (estado && estado.mem === st) render(); }, 250);
  }
  const et = t.etapas[estado.etapa];
  if (et && et.acao === acao && (!et.cond || et.cond(st))) {
    estado.legenda = et.legenda; estado.etapa++;
    if (estado.etapa >= t.etapas.length) { estado.bloqueio = true; render(); setTimeout(() => { clearInterval(relogio); relogio = null; responder(true); }, 1400); return; }
  }
  render();
}
function acaoReg(a) {
  const t = estado.t, st = estado.reg; if (estado.resp || estado.bloqueio) return;
  const foto = (p = 0) => st.fotos.push({ p, d: st.d.at(-1), q: st.q.at(-1) }); if (!st.fotos.length) foto(); // para a onda da cena
  if (a === 'p') {
    if (t.modo === 'contador') { let v = numDe(st.q) + 1; if (t.ate !== undefined && v > t.ate) v = 0; v %= 2 ** t.n; st.q = Array.from({ length: t.n }, (_, i) => (v >> (t.n - 1 - i)) & 1); }
    else if (t.modo === 'desloca') st.q = [st.ent, ...st.q.slice(0, -1)];
    else if (t.modo !== 'carga' || st.load) st.q = [...st.d];
    st.pulsos++; st.hist.push(st.q.join('')); st.bate = true; foto(1); tocar('tique'); setTimeout(() => { st.bate = false; foto(); if (estado && estado.reg === st) render(); }, 250);
  } else if (a === 'r') { st.q = st.q.map(() => 0); st.hist.push(st.q.join('')); tocar('desliga'); }
  else if (a === 'e') { st.ent = 1 - st.ent; tocar(st.ent ? 'liga' : 'desliga'); }
  else if (a === 'l') { st.load = 1 - st.load; tocar(st.load ? 'liga' : 'desliga'); }
  else { const i = Number(a.slice(1)); if (i >= t.n) return; st.d[i] = 1 - st.d[i]; tocar(st.d[i] ? 'liga' : 'desliga'); foto(); }
  estado.mexeu++;
  if (t.alvo({ q: st.q.join(''), d: st.d.join(''), load: st.load, ent: st.ent, pulsos: st.pulsos, hist: st.hist, ultimo: a, n: numDe(st.q) })) { estado.bloqueio = true; render(); setTimeout(() => responder(true), 600); } else render();
}
window.__reg = () => estado.t.sol;
function mexerHz(d) {
  if (estado.resp) return; const i = Math.max(0, Math.min(HZS.length - 1, HZS.indexOf(estado.hz) + d)); estado.hz = HZS[i]; tocar('tique'); render();
}
window.__freq = () => [HZS.indexOf(estado.hz), HZS.indexOf(estado.t.alvo)];
function mexerSeg(k) {
  if (estado.resp) return; estado.seg.has(k) ? estado.seg.delete(k) : estado.seg.add(k); tocar(estado.seg.has(k) ? 'liga' : 'desliga'); render();
}
window.__seg = () => SEG[estado.t.d];
function mexerCalc(linha, i) {
  const t = estado.t; if (estado.resp || estado.bloqueio) return;
  if (linha === 'op') { estado.op = 1 - estado.op; tocar('clique'); }
  else { const arr = linha === 'a' ? estado.ca : estado.cb; if (i >= arr.length) return; arr[i] = 1 - arr[i]; tocar(arr[i] ? 'liga' : 'desliga'); }
  estado.mexeu++;
  const a = numDe(estado.ca), b = numDe(estado.cb);
  if (t.alvo({ a, b, r: a + b, op: estado.op, mexeu: estado.mexeu })) { estado.bloqueio = true; render(); setTimeout(() => responder(true), 700); } else render();
}
window.__calc = () => estado.t.sol;
// frase → símbolos, um pedaço por vez
const DICA_SIMB = { '·': 'O "E" vira ponto.', '+': 'O "OU" vira mais.' };
function traduzir(i) {
  const t = estado.t, st = estado.td; if (estado.resp || estado.bloqueio) return;
  if (t.ops[i] !== t.frase[st.k][1]) { st.erro = true; tocar('erro'); estado.combo = 0; estado.primeira = false; render(); const p = $('.ppalco'); p && p.classList.add('treme'); return; }
  st.erro = false; st.k++; tocar('liga');
  if (st.k >= t.frase.length) { estado.bloqueio = true; render(); setTimeout(() => { if (estado && estado.td === st) responder(true); }, 800); } else render();
}
// ímã: no celular, o toque fora do pino vai para o pino útil mais perto (até 34 px)
function clicarPerto(e) {
  if (e.target.closest('.pino')) return;
  const lado = estado.sel === null || estado.sel === undefined ? 'sai' : 'entra';
  let perto = null, d = 34;
  app.querySelectorAll(`.pino.${lado}`).forEach(p => { const r = p.getBoundingClientRect(), q = Math.hypot(r.x + r.width / 2 - e.clientX, r.y + r.height / 2 - e.clientY); if (q < d) { d = q; perto = p; } });
  if (perto) clicarPino(perto.dataset.id, lado, Number(perto.dataset.k || 0));
}
window.__traduz = () => estado.t.ops.indexOf(estado.t.frase[estado.td.k]?.[1]);
// tabela viva: a cena e a linha da tabela andam juntas
function mexerEntViva(k) {
  const t = estado.t, st = estado.vv; if (estado.resp || estado.bloqueio) return;
  mexerViva(t, st, k); tocar(st.nova !== null ? 'brilho' : st.ents[k] ? 'liga' : 'desliga');
  if (venceuViva(t, st)) { estado.bloqueio = true; render(); setTimeout(() => { if (estado && estado.vv === st) responder(true); }, 900); } else render();
}
function responderLinha(v) {
  const t = estado.t, st = estado.vv; if (estado.resp || estado.bloqueio) return;
  if (!responderViva(t, st, v)) { tocar('erro'); estado.combo = 0; estado.primeira = false; render(); const p = $('.ppalco'); p && p.classList.add('treme'); return; }
  estado.bloqueio = true; tocar(v ? 'liga' : 'desliga'); render();
  setTimeout(() => { if (!estado || estado.vv !== st) return; estado.bloqueio = false; avancarViva(t, st); if (venceuViva(t, st)) responder(true); else render(); }, 1000);
}
window.__viva = () => { const t = estado.t, st = estado.vv; return t.modo === 'linha' ? t.f(st.ents) : dicaViva(t, st); };
// mostra, para cada letra, os valores que ela tem dentro do grupo: quem muda some, quem fica vira a resposta
function quemMuda(t) {
  const ids = [...(estado.resp === 'ok' ? t.grupo : estado.ksel)].sort((a, b) => a - b), so1 = ids.every(i => valK(t, i));
  const linhas = [...'PSF'].slice(0, t.n).map((l, k) => {
    const vs = ids.map(i => (i >> (t.n - 1 - k)) & 1), muda = new Set(vs).size > 1, fim = ids.length > 1 && so1;
    return `<div class="qm${fim ? (muda ? ' some' : ' fica') : ''}"><b>${l}</b><span class="qmv">${vs.map(v => `<i class="b${v}">${v}</i>`).join('') || '<em>?</em>'}</span><strong>${fim ? (muda ? 'muda: some' : `fica: ${barraHtml(vs[0] ? l : '~' + l)}`) : ''}</strong></div>`;
  }).join('');
  return `<div class="pqm"><h3>Dentro do grupo</h3>${linhas}</div>`;
}
function mexerK(r) {
  const t = estado.t; if (estado.resp) return; const i = celulasK(t.n)[r].idx; estado.ku = i;
  if (t.modo === 'agrupar') { estado.ksel.has(i) ? estado.ksel.delete(i) : estado.ksel.add(i); tocar(estado.ksel.has(i) ? 'liga' : 'desliga'); }
  else { if (t.dadas && t.dadas.includes(i)) return; estado.kv[i] = estado.kv[i] === null ? 1 : 1 - estado.kv[i]; tocar('clique'); }
  render();
}
function mexerCelula(r) {
  const t = estado.t; if (estado.resp || (t.dadas && t.dadas.includes(r))) return;
  estado.tab[r] = estado.tab[r] === null ? 1 : 1 - estado.tab[r]; tocar('clique'); render();
}
function mexerInterruptor() {
  const t = estado.t; if (estado.resp || estado.bloqueio) return;
  estado.on = 1 - estado.on; tocar(estado.on ? 'liga' : 'desliga');
  const et = t.etapas[estado.etapa];
  if (et && estado.on === et.quer) {
    estado.vistos.add(estado.on); estado.legenda = et.legenda; estado.etapa++;
    if (estado.etapa >= t.etapas.length) { estado.bloqueio = true; render(); setTimeout(() => responder(true), 1300); return; }
    estado.festa = true; estado.bloqueio = true; render();
    setTimeout(() => { if (estado && estado.t === t) { estado.festa = false; estado.bloqueio = false; estado.legenda = ''; render(); } }, 2000); return;
  }
  render();
}
const casa = (f, al) => f[0] === al[0] && f[1] === al[1] && (al[2] === undefined || kDe(f) === al[2]);
function clicarPino(id, lado, k = 0) {
  if (estado.resp) return;
  const t = estado.t;
  if (lado === 'sai') { estado.sel = estado.sel === id ? null : id; tocar('clique'); return render(); }
  if (!estado.sel) return;
  const novo = [estado.sel, id, k]; estado.sel = null;
  const pendentes = t.alvoFios.filter(al => !estado.circ.fios.some(f => casa(f, al)));
  if (!pendentes.some(al => casa(novo, al))) return responder(false);
  estado.circ.fios.push(novo); tocar('liga');
  const completo = t.alvoFios.every(al => estado.circ.fios.some(f => casa(f, al)));
  render(); if (completo) setTimeout(() => responder(true), 350);
}
function ligarTela() {
  $('#pbt')?.addEventListener('click', principal);
  ligarCarro(app, tocar);
  const c3 = app.querySelector('.c3d');
  if (c3) {
    const casa = c3.classList.contains('c3casa'), t = estado.t;
    (casa ? import('./campainha3d.js').then(m => m.montarCampainha3D) : import('./carro3d.js').then(m => m.montarCarro3D)).then(montar => { if (c3.isConnected) montar(c3, tocar); }).catch(() => {
      if (!c3.isConnected) return; // aparelho sem 3D: entra a cena desenhada
      if (casa) { app.querySelector('.pdica')?.remove(); c3.outerHTML = `${CENAS[t.cena]()}<div class="phist"><p>${t.texto}</p><b>${t.destaque}</b></div>`; return; }
      const cam = t.camadas[estado.etapa]; c3.outerHTML = desenharZoom(cam.cena, cam.legenda, estado.etapa, t.camadas.length, cam.foco); ligarCarro(app, tocar);
    });
  }
  app.querySelectorAll('.interruptor.clicavel').forEach(g => g.addEventListener('click', mexerInterruptor));
  app.querySelectorAll('.no-chave.clicavel').forEach(g => g.addEventListener('click', () => mexerChave(g.dataset.id)));
  app.querySelectorAll('.pop').forEach(b => b.addEventListener('click', () => {
    if (estado.resp) return; tocar('clique');
    estado.sel = b.dataset.k !== undefined ? Number(b.dataset.k) : b.dataset.v === 'true'; render();
  }));
  if (toqueTela && estado.t?.tipo === 'montar') app.querySelectorAll('.mcirc').forEach(g => g.addEventListener('click', clicarPerto));
  app.querySelectorAll('.pino').forEach(c => c.addEventListener('click', () => clicarPino(c.dataset.id, c.dataset.lado, Number(c.dataset.k || 0))));
  app.querySelectorAll('.enviar.clicavel').forEach(g => g.addEventListener('click', enviarChat));
  app.querySelectorAll('.pcolbt').forEach(b => b.addEventListener('click', () => (b.dataset.r !== undefined ? escolherTroca(b.dataset.r) : escolherColuna(Number(b.dataset.f), Number(b.dataset.v)))));
  app.querySelectorAll('.lamp.clicavel').forEach(g => g.addEventListener('click', () => mexerLamp(Number(g.dataset.i))));
  app.querySelectorAll('.memo-dado.clicavel').forEach(g => g.addEventListener('click', () => acaoMemo('dado')));
  app.querySelectorAll('.memo-pulso.clicavel').forEach(g => g.addEventListener('click', () => acaoMemo(estado.t.clock ? 'clock' : 'pulso')));
  app.querySelectorAll('.rpulso.clicavel').forEach(g => g.addEventListener('click', () => acaoReg('p')));
  app.querySelectorAll('.rd.clicavel').forEach(g => g.addEventListener('click', () => acaoReg('d' + g.dataset.i)));
  app.querySelectorAll('.area.clicavel').forEach(g => g.addEventListener('click', () => { if (estado.resp || estado.bloqueio) return; tocar('clique'); estado.sel = g.dataset.r;
    const quer = estado.t.explora; if (quer) { estado.exp.add(estado.sel); if (estado.exp.size >= quer) { estado.bloqueio = true; setTimeout(() => responder(true), 1500); } }
    render(); }));
  app.querySelectorAll('.cpeca.clicavel').forEach(g => g.addEventListener('click', () => { if (estado.resp) return; tocar('clique'); estado.sel = g.dataset.p; render(); }));
  app.querySelectorAll('.cpulso.clicavel').forEach(g => g.addEventListener('click', e => { if (estado.t.tipo === 'cpu') { e.stopPropagation(); pulsoCpu(); } }));
  app.querySelectorAll('.czerar.clicavel').forEach(g => g.addEventListener('click', () => { if (estado.resp || estado.bloqueio) return; tocar('clique'); reiniciarCpu(); render(); }));
  app.querySelectorAll('.cpulsobt').forEach(b => b.addEventListener('click', pulsoCpu));
  app.querySelectorAll('.cpal').forEach(b => b.addEventListener('click', () => paletaCpu(Number(b.dataset.i))));
  app.querySelectorAll('.cram.clicavel').forEach(g => g.addEventListener('click', () => apagarLinhaCpu(Number(g.dataset.l))));
  app.querySelectorAll('.cl.clicavel').forEach(g => g.addEventListener('click', () => { if (estado.resp) return; tocar('clique'); estado.sel = Number(g.dataset.l); render(); }));
  app.querySelectorAll('.pcop').forEach(b => b.addEventListener('click', () => { if (estado.resp) return; tocar('clique'); estado.sel = b.dataset.o; render(); }));
  app.querySelectorAll('.cpeca.clicavel').forEach(g => g.addEventListener('click', () => nascerLinha(g.dataset.p)));
  app.querySelectorAll('.csw.clicavel').forEach(g => g.addEventListener('click', () => mexerSimCod(g.dataset.v)));
  app.querySelectorAll('.cpulso.clicavel').forEach(g => g.addEventListener('click', () => { if (estado.t.tipo === 'codigo') mexerSimCod('pulso'); }));
  app.querySelectorAll('.mentr.clicavel').forEach(g => g.addEventListener('click', () => acaoMaq(g.dataset.e)));
  app.querySelectorAll('.rreset.clicavel').forEach(g => g.addEventListener('click', () => acaoReg('r')));
  app.querySelectorAll('.rent.clicavel').forEach(g => g.addEventListener('click', () => acaoReg('e')));
  app.querySelectorAll('.rload.clicavel').forEach(g => g.addEventListener('click', () => acaoReg('l')));
  app.querySelectorAll('.fbt.clicavel').forEach(g => g.addEventListener('click', () => mexerHz(Number(g.dataset.d))));
  app.querySelectorAll('.seg.clicavel').forEach(g => g.addEventListener('click', () => mexerSeg(g.dataset.s)));
  app.querySelectorAll('.cbit.clicavel').forEach(g => g.addEventListener('click', () => mexerCalc(g.dataset.r, Number(g.dataset.i))));
  app.querySelectorAll('.cop.clicavel').forEach(g => g.addEventListener('click', () => mexerCalc('op')));
  app.querySelectorAll('.kcel.clicavel').forEach(g => g.addEventListener('click', () => mexerK(Number(g.dataset.k))));
  app.querySelectorAll('.vent.clicavel').forEach(g => { const f = () => { const i = Number(g.dataset.i), m = estado.t.mapa; mexerEntViva(m ? m.indexOf(i) : i); }; g.addEventListener('click', f); });
  app.querySelectorAll('.tdbt').forEach(b => b.addEventListener('click', () => traduzir(Number(b.dataset.i))));
  app.querySelectorAll('.vbt').forEach(b => b.addEventListener('click', () => responderLinha(Number(b.dataset.v))));
  app.querySelectorAll('.tcel').forEach(b => b.addEventListener('click', () => mexerCelula(Number(b.dataset.r))));
}
function fimFase() {
  const { u, fi, f, acertos, tentativas } = estado;
  const chave = u.id + '/' + fi, nova = !prog.fases[chave], xp = nova ? 10 + acertos * 2 : 0;
  prog.fases[chave] = true; prog.xp += xp; salvar(); tocar('fim');
  const pct = tentativas ? Math.round(acertos / tentativas * 100) : 100, ultima = fi === u.fases.length - 1;
  app.innerHTML = `<div class="pjogo">${barra().replace(/width:[\d.]+%/, 'width:100%')}<div class="pfim"><h1>${ultima ? `${u.titulo}: completo!` : 'Fase completa!'}</h1>
    <div class="pganho">${icone(ultima ? 'medalha' : 'estrela')}<span>${f.ganho}</span></div>
    <div class="pstats"><div style="--c:#e6a800"><b>XP</b><span>+${xp}</span></div><div style="--c:#ff8a00"><b>COMBO</b><span>🔥 ${estado.combo}</span></div><div style="--c:#1fa463"><b>ACERTOS</b><span>${pct}%</span></div></div></div>
    ${rodape(`<span class="pdica">${ultima ? `Você venceu as ${u.fases.length} fases!` : `Próxima: Fase ${fi + 2} · ${u.fases[fi + 1].nome}`}</span>` + botaoP('CONTINUAR'))}</div>`;
  for (let k = 0; k < 40; k++) { const c = document.createElement('i'); c.className = 'confete'; c.style.left = Math.random() * 100 + 'vw'; c.style.background = [COR.um, COR.zero, COR.teal, '#ffcc13', COR.not][k % 5]; c.style.animationDelay = Math.random() * 0.5 + 's'; app.appendChild(c); }
  estado = { fim: true };
  $('#pbt').addEventListener('click', () => { location.hash = ultima ? '#m/' + modDe(u) : `#f/${u.id}/${fi + 1}`; });
}

// ---------- teclado ----------
document.addEventListener('keydown', e => {
  if (!estado || e.target.closest('input,textarea')) return;
  if (estado.fim) { if (e.key === 'Enter') $('#pbt')?.click(); return; }
  const t = estado.t; if (!t) return;
  if (e.key === 'Enter' || (e.key === 'ArrowRight' && (estado.resp === 'ok' || t.tipo === 'historia' || t.tipo === 'conceito' || t.tipo === 'zoom'))) { e.preventDefault(); const b = $('#pbt'); if (b && !b.disabled) principal(); return; }
  if (estado.resp) return;
  if (t.tipo === 'energia' && (e.key === ' ' || e.code === 'Space')) { e.preventDefault(); mexerInterruptor(); }
  if (t.tipo === 'toque') {
    const chs = estado.circ.nos.filter(n => n.tipo === 'chave' && !n.fixa);
    if (e.key === ' ' || e.code === 'Space') { e.preventDefault(); mexerChave((chs.find(n => n.id === t.mao) || chs[0]).id); }
    else if (/^[1-9]$/.test(e.key) && chs[Number(e.key) - 1]) mexerChave(chs[Number(e.key) - 1].id);
  }
  if (t.tipo === 'tabela' && /^[1-8]$/.test(e.key) && Number(e.key) <= estado.tab.length) mexerCelula(Number(e.key) - 1);
  if (t.tipo === 'viva' && !estado.resp) {
    const foco = document.activeElement?.closest?.('.vent.clicavel');
    if (foco && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); const k = foco.dataset.i; mexerEntViva(t.mapa ? t.mapa.indexOf(Number(k)) : Number(k)); app.querySelector(`.vent[data-i="${k}"]`)?.focus?.(); }
    else if (t.modo === 'linha' && /^[01]$/.test(e.key)) responderLinha(Number(e.key));
    else if (t.modo !== 'linha' && Number(e.key) >= 1 && Number(e.key) <= t.n) mexerEntViva(Number(e.key) - 1);
  }
  if (t.tipo === 'reg') { if (e.key === ' ' || e.code === 'Space') { e.preventDefault(); acaoReg('p'); } else if (t.modo === 'desloca' && e.key === '1') acaoReg('e'); else if (/^[1-8]$/.test(e.key)) acaoReg('d' + (Number(e.key) - 1)); else if (t.modo === 'carga' && (e.key === 'l' || e.key === 'L')) acaoReg('l'); }
  if (t.tipo === 'cpu' && (e.key === ' ' || e.code === 'Space')) { e.preventDefault(); pulsoCpu(); }
  if (t.tipo === 'codigo' && t.cod.sim && t.cod.sim.tipo === 'cont' && (e.key === ' ' || e.code === 'Space')) { e.preventDefault(); mexerSimCod('pulso'); }
  if (t.tipo === 'freq' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); mexerHz(e.key === 'ArrowUp' ? 1 : -1); }
  if (t.tipo === 'seg' && t.letras && /^[a-g]$/.test(e.key)) mexerSeg(e.key);
  if (t.tipo === 'calc') { if (/^[1-9]$/.test(e.key)) { const k = Number(e.key) - 1; k < t.n ? mexerCalc('a', k) : mexerCalc('b', k - t.n); } else if (t.modo === 'ula' && (e.key === ' ' || e.code === 'Space')) { e.preventDefault(); mexerCalc('op'); } }
  if (t.tipo === 'mapa' && /^[1-8]$/.test(e.key) && Number(e.key) <= 2 ** t.n) mexerK(Number(e.key) - 1);
  if ((t.tipo === 'lampadas' || t.tipo === 'conta') && /^[1-9]$/.test(e.key)) mexerLamp(Number(e.key) - 1);
  if (t.tipo === 'memo') { if (e.key === ' ' || e.code === 'Space') { e.preventDefault(); acaoMemo(t.clock ? 'clock' : 'pulso'); } else if (e.key === '1') acaoMemo('dado'); }
  if (t.tipo === 'escolha' && /^[1-9]$/.test(e.key) && Number(e.key) <= t.ops.length) { estado.sel = Number(e.key) - 1; tocar('clique'); render(); }
  if (t.tipo === 'simnao' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); estado.sel = e.key === 'ArrowUp'; tocar('clique'); render(); }
  if (t.tipo === 'montar' && e.key === 'Escape') { estado.sel = null; render(); }
});

// ---------- rotas ----------
function rota() {
  const h = location.hash.slice(1).split('/');
  window.scrollTo(0, 0);
  if (h[0] === 'f') return abrirFase(h[1], Number(h[2]));
  estado = null; clearInterval(relogio); relogio = null;
  if (h[0] === 'm') return modulo(h[1]);
  home();
}
addEventListener('hashchange', rota);
rota();
window.__microEstado = () => estado; // usado só pelos testes automáticos
