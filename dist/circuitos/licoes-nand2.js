// Blocos 2 a 4 do Módulo 4: a NAND faz tudo, a NOR faz tudo, e a XNOR (a porta dos iguais).
const ch = (id, v, y, rotulo = id.toUpperCase(), s = 1) => ({ id, tipo: 'chave', x: 150, y, v, rotulo, s });
const P = (porta, id, x, y, s = 0.8) => ({ id, tipo: 'porta', porta, x, y, s });
const luz = (rotulo = 'luz') => ({ id: 'l', tipo: 'luz', x: 760, y: 190, rotulo });
const E = (instr, ops, certa, ok, erro, figura) => ({ tipo: 'escolha', instr, ops, certa, ok, erro, ...(figura ? { figura } : {}) });

// porta X com as duas entradas juntas vira NOT; X seguida desse NOT vira o "contrário do contrário"
function duas(porta, a, b) {
  const nos = [ch('a', a, 110), ch('b', b, 270), P(porta, 'g1', 380, 190), P(porta, 'g2', 530, 190), luz()];
  const todos = [['a', 'g1', 0], ['b', 'g1', 1], ['g1', 'g2', 0], ['g1', 'g2', 1], ['g2', 'l']];
  return { nos, todos, livre: true };
}
// três portas: uma em cada entrada (viram NOT) e a terceira junta as duas
function tres(porta, a, b) {
  const nos = [ch('a', a, 110), ch('b', b, 270), P(porta, 'g1', 380, 110, 0.7), P(porta, 'g2', 380, 270, 0.7), P(porta, 'g3', 530, 190, 0.8), luz()];
  const todos = [['a', 'g1', 0], ['a', 'g1', 1], ['b', 'g2', 0], ['b', 'g2', 1], ['g1', 'g3', 0], ['g2', 'g3', 1], ['g3', 'l']];
  return { nos, todos };
}
const circ = (m, n) => ({ nos: m.nos, fios: m.todos.slice(0, n) });
const montar = (instr, m, ja, quer, ok, erro, mao = true) => ({ tipo: 'montar', instr, circ: circ(m, ja), alvoFios: m.todos.slice(ja, ja + quer).map(f => (m.livre && f[0].length === 1 ? [f[0], f[1]] : f)), mao, ok, erro });
const toque = (instr, m, alvo, ok, mao = null) => ({ tipo: 'toque', instr, circ: circ(m, m.todos.length), alvo, ok, mao });

function blocoTudo(p) {
  const P1 = p.toUpperCase(), alvoPorta = p === 'nand' ? 'and' : 'or', outra = p === 'nand' ? 'or' : 'and', A1 = alvoPorta.toUpperCase(), O1 = outra.toUpperCase();
  const d = v => duas(p, v[0], v[1]), t = v => tres(p, v[0], v[1]);
  const igualAlvo = (a, b) => (alvoPorta === 'and' ? a & b : a | b), igualOutra = (a, b) => (outra === 'and' ? a & b : a | b);
  return {
    id: p + 'tudo', titulo: `A ${P1} faz tudo`, historia: `Um chip só de ${P1}`, capa: 'nandnor',
    fases: [
      { nome: 'Conheça', micro: `${P1} + ${P1} = ${A1}`, ganho: `Você fez uma ${A1} só com ${P1}`, telas: [
        { tipo: 'zoom', camadas: [{ titulo: 'Contrário do contrário.', cena: p === 'nand' ? 'nandAnd' : 'norOr', legenda: `A 2ª ${P1}, com as entradas juntas, é um NOT. Ela desfaz o contrário da 1ª.` }] },
        { tipo: 'conceito', nome: `${P1} + ${P1} = ${A1}`, frase: `A ${P1} é o contrário da ${A1}. Uma 2ª ${P1}, com as entradas juntas, vira NOT e <b>desfaz</b> o contrário.`, figura: 'p-' + p },
        montar(`Ligue a 1ª ${P1} na entrada de CIMA da 2ª.`, d([1, 1]), 2, 1, 'Ligado!', `Saia do pino da DIREITA da 1ª ${P1}.`),
        montar('Ligue a MESMA saída na entrada de BAIXO.', d([1, 1]), 3, 1, 'Um fio dividido em dois: a 2ª virou NOT!', 'A mesma saída pode ir para dois pinos.'),
        montar('Ligue na luz.', d([1, 1]), 4, 1, `As duas em 1, luz acesa: é uma ${A1}!`, 'Saia do pino da DIREITA da 2ª porta.'),
      ] },
      { nome: 'Faça igual', micro: `Teste a ${A1} de ${P1}`, ganho: `Você testou a ${A1} de ${P1}`, telas: [
        toque(p === 'nand' ? 'Acenda a luz.' : 'Apague a luz.', d(p === 'nand' ? [0, 1] : [1, 0]), p === 'nand' ? e => e.val.l === 1 : e => e.val.l === 0, `Funciona igual a uma ${A1}!`, 'a'),
        { tipo: 'simnao', instr: `A em 1 e B em 0. A luz acende?`, circ: circ(d([1, 0]), 5), esconde: 'l', certa: igualAlvo(1, 0) === 1, zona: 'saida',
          ok: `Isso! É uma ${A1}: ${igualAlvo(1, 0) ? 'basta uma em 1' : 'precisa das duas em 1'}.`, erro: `Pense na ${A1}.` },
        montar('Monte tudo de novo.', d([0, 0]), 0, 5, `${A1} montada só com ${P1}!`, `Chaves na 1ª ${P1}. A 1ª nas duas entradas da 2ª. A 2ª na luz.`, false),
      ] },
      { nome: 'Varie', micro: `Três ${P1} = ${O1}`, ganho: `Você fez uma ${O1} com 3 ${P1}`, telas: [
        { tipo: 'conceito', nome: `TRÊS ${P1} = ${O1}`, frase: `Uma ${P1} em cada entrada vira NOT. A 3ª junta as duas: vira <b>${O1}</b>!`, figura: 'tres-' + p },
        montar(`Ligue a chave A nas DUAS entradas da ${P1} de cima.`, t([1, 0]), 0, 2, 'A de cima virou NOT de A.', 'A chave A vai nos dois pinos da porta de cima.'),
        montar(`Agora a chave B nas DUAS entradas da ${P1} de baixo.`, t([1, 0]), 2, 2, 'A de baixo virou NOT de B.', 'A chave B vai nos dois pinos da porta de baixo.'),
        montar('Junte as duas na 3ª porta e ligue na luz.', t([1, 0]), 4, 3, `Pronto: uma ${O1} feita de ${P1}!`, 'As saídas de cima e de baixo vão na 3ª porta. A 3ª vai na luz.'),
        toque(outra === 'or' ? 'Apague a luz.' : 'Acenda a luz.', t(outra === 'or' ? [1, 0] : [1, 0]), outra === 'or' ? e => e.val.l === 0 : e => e.val.l === 1, `Comportou como uma ${O1}!`),
      ] },
      { nome: 'Sem ajuda', micro: 'Monte sozinho', ganho: `Você monta ${A1} e ${O1} com ${P1}`, telas: [
        montar(`Monte uma ${O1} com 3 ${P1}.`, t([0, 1]), 0, 7, `${O1} sem ajuda!`, 'Cada chave nos dois pinos da sua porta. As duas na 3ª. A 3ª na luz.', false),
        { tipo: 'simnao', instr: `As duas chaves em 0. A ${O1} de ${P1} acende?`, circ: circ(t([0, 0]), 7), esconde: 'l', certa: igualOutra(0, 0) === 1, zona: 'saida',
          ok: `Isso! Igual a uma ${O1} comum.`, erro: `Com as duas em 0, uma ${O1} acende?` },
        toque('Acenda a luz.', t([0, 0]), e => e.val.l === 1, `Isso! Use a regra da ${O1}.`),
      ] },
      { nome: 'Desafio', micro: 'A porta universal', ganho: `Medalha da ${P1}`, telas: [
        { tipo: 'historia', cena: p === 'nand' ? 'fabrica' : 'fabricaNor', texto: `Uma fábrica só tem chips cheios de ${P1}.`, destaque: `Mesmo assim ela monta qualquer circuito. Por quê?` },
        E(`Quantas ${P1} para fazer uma ${O1}?`, [['1', 'txt'], ['2', 'txt'], ['3', 'txt']], 2, 'Isso! Duas para inverter as entradas e uma para juntar.', `Lembre: uma em cada entrada e mais uma.`, 'tres-' + p),
        E(`Quantas ${P1} para fazer uma ${A1}?`, [['1', 'txt'], ['2', 'txt'], ['3', 'txt']], 1, `Isso! A ${P1} e um NOT feito de ${P1}.`, 'Contrário do contrário.', 'p-' + alvoPorta),
        E(`Uma ${P1} com as duas entradas juntas vira:`, [['AND', 'p-and'], ['NOT', 'c-1not'], ['XOR', 'p-xor']], 1, 'Isso! Ela inverte.', 'Entra 1, sai 0.'),
        { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'PORTA UNIVERSAL (faz todas as outras)', frase: `Com <b>${P1}</b> dá para fazer NOT, AND e OR. Por isso ela é chamada de <b>porta universal</b>.`, figura: 'p-' + p },
      ] },
    ],
  };
}
export const MODULO_NANDTUDO = blocoTudo('nand');
export const MODULO_NORTUDO = blocoTudo('nor');

// XNOR: a porta dos iguais (jogo da memória)
const A = (v, rot = 'carta 1') => ({ id: 'a', tipo: 'chave', x: 150, y: 110, v, rotulo: rot });
const B = (v, rot = 'carta 2') => ({ id: 'b', tipo: 'chave', x: 150, y: 270, v, rotulo: rot });
const X = (porta = 'xnor') => ({ id: 'g', tipo: 'porta', porta, x: 450, y: 190 });
const cx = (a, b, porta = 'xnor', fios = 3) => ({ nos: [A(a), B(b), X(porta), luz('ponto!')], fios: [['a', 'g', 0], ['b', 'g', 1], ['g', 'l']].slice(0, fios) });
const senha = (a1, a2) => ({ nos: [ch('a1', a1, 60, 'você', 0.62), { ...ch('b1', 1, 145, 'senha', 0.62), fixa: true }, ch('a2', a2, 235, 'você', 0.62), { ...ch('b2', 0, 320, 'senha', 0.62), fixa: true }, P('xnor', 'x1', 380, 102, 0.7), P('xnor', 'x2', 380, 278, 0.7), P('and', 'g', 530, 190, 0.8), luz('abre!')],
  fios: [['a1', 'x1', 0], ['b1', 'x1', 1], ['a2', 'x2', 0], ['b2', 'x2', 1], ['x1', 'g', 0], ['x2', 'g', 1], ['g', 'l']] });

export const MODULO_XNOR = {
  id: 'xnor', titulo: 'XNOR: a porta dos iguais', historia: 'O jogo da memória', capa: 'nandnor',
  fases: [
    { nome: 'Conheça', micro: 'Acende quando são iguais', ganho: 'Você conheceu a XNOR', telas: [
      { tipo: 'historia', cena: 'cartas', texto: 'No jogo da memória, você vira duas cartas.', destaque: 'Iguais: ponto! Diferentes: nada.' },
      { tipo: 'zoom', camadas: [{ titulo: 'Quem decide se são iguais?', cena: 'memXnor', legenda: 'Duas entradas iguais: a luz acende. Essa é a porta XNOR (porta dos iguais).' }] },
      { tipo: 'conceito', nome: 'PORTA XNOR (porta dos iguais)', frase: 'A XNOR acende quando as duas entradas são <b>iguais</b>: 0 e 0, ou 1 e 1. É o <b>contrário da XOR</b>.', figura: 'p-xnor-11' },
      { tipo: 'toque', instr: 'Carta com estrela = 1. Deixe a carta 2 igual à carta 1.', circ: cx(1, 0), alvo: e => e.val.l === 1, mao: 'b', ok: 'Isso! Iguais: ponto!' },
      { tipo: 'tabela', porta: 'xnor', instr: 'Complete: quando a XNOR acende?', dadas: [0, 1], ok: 'Isso! Acende em 0-0 e 1-1.', erro: 'Acende só quando as duas são IGUAIS.' },
    ] },
    { nome: 'Faça igual', micro: 'Monte o juiz', ganho: 'Você montou o juiz do jogo', telas: [
      { tipo: 'montar', instr: 'Ligue as duas cartas na XNOR.', circ: cx(0, 0, 'xnor', 0), alvoFios: [['a', 'g', 0], ['b', 'g', 1]], mao: true, ok: 'As duas cartas chegam no juiz.', erro: 'Cada chave num pino da esquerda da porta.' },
      { tipo: 'montar', instr: 'Ligue a XNOR no ponto.', circ: cx(0, 0, 'xnor', 2), alvoFios: [['g', 'l']], mao: true, ok: 'Duas em 0: iguais, ponto!', erro: 'Saia do pino da DIREITA da porta.' },
      E('0 e 1: a XNOR acende?', [['Acende', 'luz1'], ['Apaga', 'luz0']], 1, 'Isso! Diferentes: sem ponto.', 'São iguais ou diferentes?', 'p-xnor-01q'),
      { tipo: 'toque', instr: 'Apague a luz: deixe as cartas diferentes.', circ: cx(1, 1), alvo: e => e.val.l === 0, ok: 'Isso! Diferentes não pontuam.' },
    ] },
    { nome: 'Varie', micro: 'XNOR = XOR + NOT', ganho: 'Você montou uma XNOR com peças antigas', telas: [
      { tipo: 'conceito', nome: 'XNOR = XOR, DEPOIS NOT', frase: 'A XOR acende quando são <b>diferentes</b>. Um NOT depois inverte: acende quando são <b>iguais</b>.', figura: 'p-xor' },
      { tipo: 'montar', instr: 'Ligue a XOR no NOT.', circ: { nos: [A(1), B(1), { id: 'g', tipo: 'porta', porta: 'xor', x: 370, y: 190 }, { id: 'n', tipo: 'not', x: 545, y: 190 }, luz('ponto!')], fios: [['a', 'g', 0], ['b', 'g', 1]] }, alvoFios: [['g', 'n']], mao: true, ok: 'Ligado!', erro: 'Saia do pino da DIREITA da XOR.' },
      { tipo: 'montar', instr: 'Ligue o NOT no ponto.', circ: { nos: [A(1), B(1), { id: 'g', tipo: 'porta', porta: 'xor', x: 370, y: 190 }, { id: 'n', tipo: 'not', x: 545, y: 190 }, luz('ponto!')], fios: [['a', 'g', 0], ['b', 'g', 1], ['g', 'n']] }, alvoFios: [['n', 'l']], mao: true, ok: '1 e 1: iguais, luz acesa. É uma XNOR!', erro: 'Saia do pino da DIREITA do NOT.' },
      { tipo: 'simnao', instr: 'A XNOR com 0 e 0 acende?', circ: cx(0, 0, 'xnor', 3), esconde: 'l', zona: 'saida', certa: true, ok: 'Acende! 0 e 0 também são iguais.', erro: 'Iguais ou diferentes?' },
    ] },
    { nome: 'Sem ajuda', micro: 'XOR ou XNOR?', ganho: 'Você não confunde XOR e XNOR', telas: [
      { tipo: 'tabela', porta: 'xnor', instr: 'Tabela da XNOR, sem ajuda.', ok: 'Isso! 1, 0, 0, 1.', erro: 'Iguais = 1. Diferentes = 0.' },
      { tipo: 'tabela', porta: 'xor', instr: 'Agora a da XOR, o contrário.', ok: 'Isso! 0, 1, 1, 0.', erro: 'A XOR acende quando são DIFERENTES.' },
      E('Qual porta acende com 1 e 1?', [['XOR', 'p-xor'], ['XNOR', 'p-xnor']], 1, 'Isso! 1 e 1 são iguais.', 'Qual é a porta dos iguais?'),
    ] },
    { nome: 'Desafio', micro: 'A fechadura de senha', ganho: 'Medalha da XNOR', telas: [
      { tipo: 'conceito', nome: 'COMPARAR 2 BITS', frase: 'Duas XNOR comparam bit por bit. Uma AND só abre se os <b>dois</b> bits forem iguais. A senha certa é <b>10</b>.', figura: 'p-xnor' },
      { tipo: 'toque', instr: 'A senha guardada é 10. Mexa nas suas chaves (você) até abrir.', circ: senha(0, 1), alvo: e => e.val.l === 1, ok: 'Abriu! A senha digitada ficou igual à senha guardada.' },
      E('Com a senha certa, cada XNOR mostra:', [['1', 'txt'], ['0', 'txt']], 0, 'Isso! Bit igual = 1. Duas em 1 = a AND abre.', 'A XNOR acende quando são iguais.', 'p-xnor-11'),
      E('Para uma senha de 4 bits, quantas XNOR?', [['2', 'txt'], ['4', 'txt'], ['8', 'txt']], 1, 'Isso! Uma para cada bit.', 'Uma XNOR compara um bit.', 'p-xnor'),
    ] },
  ],
};
