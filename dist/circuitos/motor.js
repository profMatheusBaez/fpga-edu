// Motor de simulação de circuitos combinacionais do FPGA EDU.
// Puro JavaScript, sem DOM: pode ser testado no Node e reutilizado na IDE.

export const TIPOS = {
  zero:  { nome: '0',      entradas: 0, saida: true,  calc: () => 0 },
  um:    { nome: '1',      entradas: 0, saida: true,  calc: () => 1 },
  chave: { nome: 'Chave',  entradas: 0, saida: true,  calc: (_, p) => (p.ligada ? 1 : 0) },
  luz:   { nome: 'Luz',    entradas: 1, saida: false, calc: ([a]) => a },
  not:   { nome: 'NOT',    entradas: 1, saida: true,  calc: ([a]) => 1 - a },
  and:   { nome: 'AND',    entradas: 2, saida: true,  calc: ([a, b]) => a & b },
  or:    { nome: 'OR',     entradas: 2, saida: true,  calc: ([a, b]) => a | b },
  xor:   { nome: 'XOR',    entradas: 2, saida: true,  calc: ([a, b]) => a ^ b },
  nand:  { nome: 'NAND',   entradas: 2, saida: true,  calc: ([a, b]) => 1 - (a & b) },
  nor:   { nome: 'NOR',    entradas: 2, saida: true,  calc: ([a, b]) => 1 - (a | b) },
};

export const PORTAS = ['not', 'and', 'or', 'xor', 'nand', 'nor'];

// Um circuito é { pecas: [{id, tipo, x, y, ligada?, nome?}], fios: [{de, para, entrada}] }
// "de" e "para" são ids de peças; "entrada" é o índice do terminal de entrada de "para".

export function criarCircuito(pecas = [], fios = []) {
  return { pecas: pecas.map(p => ({ ...p })), fios: fios.map(f => ({ ...f })) };
}

export function peca(circuito, id) {
  return circuito.pecas.find(p => p.id === id);
}

// Verifica se um fio novo é permitido. Devolve null se pode, ou a explicação em português.
export function motivoFioInvalido(circuito, de, para, entrada) {
  const a = peca(circuito, de), b = peca(circuito, para);
  if (!a || !b) return 'Peça não encontrada.';
  if (!TIPOS[a.tipo].saida) return 'A luz não tem saída: comece o fio numa saída.';
  if (entrada < 0 || entrada >= TIPOS[b.tipo].entradas) return 'Esse terminal não é uma entrada.';
  if (de === para) return 'Uma peça não pode ligar a saída na própria entrada.';
  if (circuito.fios.some(f => f.para === para && f.entrada === entrada))
    return 'Essa entrada já tem um fio. Cada entrada recebe só um fio.';
  if (alcanca(circuito, para, de)) return 'Esse fio faria o sinal andar em círculo.';
  return null;
}

export function ligar(circuito, de, para, entrada) {
  const motivo = motivoFioInvalido(circuito, de, para, entrada);
  if (motivo) return { ok: false, motivo };
  circuito.fios.push({ de, para, entrada });
  return { ok: true };
}

export function desligar(circuito, para, entrada) {
  circuito.fios = circuito.fios.filter(f => !(f.para === para && f.entrada === entrada));
}

export function removerPeca(circuito, id) {
  circuito.pecas = circuito.pecas.filter(p => p.id !== id);
  circuito.fios = circuito.fios.filter(f => f.de !== id && f.para !== id);
}

// true se existe caminho de "origem" até "alvo" seguindo os fios.
function alcanca(circuito, origem, alvo) {
  const vistos = new Set(), pilha = [origem];
  while (pilha.length) {
    const atual = pilha.pop();
    if (atual === alvo) return true;
    if (vistos.has(atual)) continue;
    vistos.add(atual);
    for (const f of circuito.fios) if (f.de === atual) pilha.push(f.para);
  }
  return false;
}

// Ordem topológica: cada peça aparece depois das peças que a alimentam.
export function ordem(circuito) {
  const grau = new Map(circuito.pecas.map(p => [p.id, 0]));
  for (const f of circuito.fios) grau.set(f.para, grau.get(f.para) + 1);
  const fila = circuito.pecas.filter(p => grau.get(p.id) === 0).map(p => p.id);
  const saida = [];
  while (fila.length) {
    const id = fila.shift();
    saida.push(id);
    for (const f of circuito.fios) if (f.de === id) {
      grau.set(f.para, grau.get(f.para) - 1);
      if (grau.get(f.para) === 0) fila.push(f.para);
    }
  }
  if (saida.length !== circuito.pecas.length) throw new Error('O circuito tem um ciclo.');
  return saida;
}

// Calcula o valor de cada peça. Entrada sem fio vale 0 e é marcada como "solta".
// trocas: { idDaChave: 0|1 } para testar combinações sem mexer no circuito.
export function simular(circuito, trocas = {}) {
  const valor = {}, soltas = [];
  for (const id of ordem(circuito)) {
    const p = peca(circuito, id), t = TIPOS[p.tipo];
    const ent = [];
    for (let i = 0; i < t.entradas; i++) {
      const f = circuito.fios.find(w => w.para === id && w.entrada === i);
      if (!f) soltas.push({ id, entrada: i });
      ent.push(f ? valor[f.de] : 0);
    }
    const props = id in trocas ? { ...p, ligada: !!trocas[id] } : p;
    valor[id] = t.calc(ent, props);
  }
  return { valor, soltas };
}

export function chaves(circuito) {
  return circuito.pecas.filter(p => p.tipo === 'chave');
}

export function luzes(circuito) {
  return circuito.pecas.filter(p => p.tipo === 'luz');
}

// Todas as combinações de n bits, na ordem da tabela-verdade: 00, 01, 10, 11...
export function combinacoes(n) {
  const linhas = [];
  for (let k = 0; k < 2 ** n; k++)
    linhas.push(Array.from({ length: n }, (_, i) => (k >> (n - 1 - i)) & 1));
  return linhas;
}

// Confere o circuito contra o objetivo da fase.
// objetivo: { tipo: 'acender' } | { tipo: 'apagar' } | { tipo: 'regra', regra: (A,B,C) => 0|1 }
export function conferir(circuito, objetivo) {
  const luz = luzes(circuito)[0];
  if (!luz) return { ok: false, motivo: 'Falta a luz no circuito.', tabela: [] };
  if (!circuito.fios.some(f => f.para === luz.id))
    return { ok: false, motivo: 'A luz ainda não recebeu nenhum fio.', tabela: [] };

  if (objetivo.tipo === 'acender' || objetivo.tipo === 'apagar') {
    const { valor } = simular(circuito);
    const quer = objetivo.tipo === 'acender' ? 1 : 0;
    return valor[luz.id] === quer
      ? { ok: true, tabela: [] }
      : { ok: false, motivo: quer ? 'A luz continua apagada.' : 'A luz continua acesa.', tabela: [] };
  }

  const cs = chaves(circuito);
  const tabela = combinacoes(cs.length).map(bits => {
    const trocas = Object.fromEntries(cs.map((c, i) => [c.id, bits[i]]));
    const obtido = simular(circuito, trocas).valor[luz.id];
    const esperado = objetivo.regra(...bits) ? 1 : 0;
    return { bits, esperado, obtido, certo: obtido === esperado };
  });
  const erradas = tabela.filter(l => !l.certo).length;
  return erradas === 0
    ? { ok: true, tabela }
    : { ok: false, tabela, motivo: erradas === 1 ? '1 linha da tabela não confere.' : erradas + ' linhas da tabela não conferem.' };
}

// Transforma o circuito em Verilog. Chaves viram entradas, luz vira saída.
export function paraVerilog(circuito, nomeModulo = 'meu_circuito') {
  const nomes = {};
  const cs = chaves(circuito), ls = luzes(circuito);
  cs.forEach((c, i) => { nomes[c.id] = c.nome || 'abcdefgh'[i]; });
  ls.forEach((l, i) => { nomes[l.id] = ls.length === 1 ? 'luz' : 'luz' + i; });
  let n = 0;
  const op = { and: '&', or: '|', xor: '^' };
  const expr = id => {
    const p = peca(circuito, id);
    if (p.tipo === 'zero') return "1'b0";
    if (p.tipo === 'um') return "1'b1";
    if (nomes[id]) return nomes[id];
    return id;
  };
  const entrada = (id, i) => {
    const f = circuito.fios.find(w => w.para === id && w.entrada === i);
    return f ? expr(f.de) : "1'b0";
  };
  const linhas = [];
  const fiosInternos = [];
  for (const id of ordem(circuito)) {
    const p = peca(circuito, id);
    if (!PORTAS.includes(p.tipo)) continue;
    const nome = 'fio' + (++n);
    nomes[id] = nome;
    fiosInternos.push(nome);
    const a = entrada(id, 0), b = entrada(id, 1);
    let e;
    if (p.tipo === 'not') e = '~' + a;
    else if (op[p.tipo]) e = a + ' ' + op[p.tipo] + ' ' + b;
    else e = '~(' + a + ' ' + (p.tipo === 'nand' ? '&' : '|') + ' ' + b + ')';
    linhas.push('    assign ' + nome + ' = ' + e + ';   // porta ' + TIPOS[p.tipo].nome);
  }
  for (const l of ls) linhas.push('    assign ' + nomes[l.id] + ' = ' + entrada(l.id, 0) + ';');
  const portas = [
    ...cs.map(c => '    input  wire ' + nomes[c.id]),
    ...ls.map(l => '    output wire ' + nomes[l.id]),
  ];
  return [
    'module ' + nomeModulo + ' (',
    portas.join(',\n'),
    ');',
    ...(fiosInternos.length ? ['    wire ' + fiosInternos.join(', ') + ';'] : []),
    ...linhas,
    'endmodule',
  ].join('\n');
}
