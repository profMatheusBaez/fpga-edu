// Módulo 7: o somador (4 blocos de 5 fases).
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const T = (instr, n, f, rot, dadas, figura, ok, erro) => ({ tipo: 'tabela', n, f, rot, dadas, figura, instr, ok, erro });
const C = (a, b, op = {}) => {
  const n = a.length, va = parseInt(a, 2), vb = parseInt(b, 2);
  return { tipo: 'conta', passo: true, ajuda: op.ajuda ?? (op.vaium || op.dec ? 2 : 1), a: va, b: vb, n, bits: n + 1, alvo: va + vb, pesos: true,
    instr: op.instr || `Some ${a} + ${b}, uma coluna por vez.`, ok: op.ok || `Isso! ${a} + ${b} = ${(va + vb).toString(2)} (${va} + ${vb} = ${va + vb}).`,
    erro: 'Comece pela coluna da DIREITA. Não esqueça o vai-um que chega.' };
};
// calculadora de bits: o aluno mexe em A e B (sol = uma resposta certa, usada pelos testes)
const K = (instr, alvo, sol, ok, extra = {}) => ({ tipo: 'calc', n: 4, modo: 'soma', instr, alvo, sol, ok, erro: '', ...extra });
const U = (instr, alvo, sol, ok, extra = {}) => K(instr, alvo, sol, ok, { modo: 'ula', ...extra });

// peças
const ch = (id, v, y, rotulo, s = 1) => ({ id, tipo: 'chave', x: 150, y, v, rotulo, s });
const P = (porta, id, x, y, s = 0.85) => ({ id, tipo: 'porta', porta, x, y, s });
const L = (id, y, rotulo) => ({ id, tipo: 'luz', x: 760, y, rotulo });
const meioC = (fios, a = 0, c = 0) => ({ nos: [ch('a', a, 110, 'A'), ch('b', c, 270, 'B'), P('xor', 'g1', 470, 100), P('and', 'g2', 470, 270), L('s', 100, 'S (fica)'), L('v', 270, 'Vai (vai um)')], fios });
const MEIO = [['a', 'g1', 0], ['b', 'g1', 1], ['a', 'g2', 0], ['b', 'g2', 1], ['g1', 's'], ['g2', 'v']];
const caixa = (bloco, chaves) => ({ nos: [...chaves, { id: 'm', tipo: 'bloco', bloco, x: 470, y: 190 }, L('s', 110, 'S (fica)'), L('v', 270, 'Vai (vai um)')], fios: [...chaves.map((c, k) => [c.id, 'm', k]), ['m:0', 's'], ['m:1', 'v']] });
const caixaMeio = () => caixa('meio', [ch('a', 0, 110, 'A'), ch('b', 0, 270, 'B')]);
const caixa3 = () => caixa('completo', [ch('a', 0, 70, 'A', 0.8), ch('b', 0, 190, 'B', 0.8), ch('c', 0, 310, 'Vem', 0.8)]);
const iguaisC = () => ({ nos: [ch('a', 1, 110, 'A'), ch('b', 1, 270, 'B'), { id: 'm', tipo: 'bloco', bloco: 'iguais', x: 470, y: 190 }, { id: 'l', tipo: 'luz', x: 760, y: 190, rotulo: 'iguais?' }], fios: [['a', 'm', 0], ['b', 'm', 1], ['m', 'l']] });

const xor3 = e => e[0] ^ e[1] ^ e[2];
const maioria = e => (e[0] + e[1] + e[2] >= 2 ? 1 : 0);

export const MODULO_MEIO = {
  id: 'meio', titulo: 'Meio-somador', historia: 'Portas que fazem conta', capa: 'somador',
  fases: [
    { nome: 'Conheça', micro: '1 + 1 = 10', ganho: 'Você viu as 2 respostas da soma', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Na escola, 9 + 1 não cabe numa casa.', cena: 'vaiUmDec', legenda: 'Fica 0 e vai 1 para a casa da esquerda.' },
        { titulo: 'No binário, é o 1 + 1 que não cabe.', cena: 'vaiUmBin', legenda: '1 + 1 = 10: fica 0 e vai 1.' },
      ] },
      { tipo: 'conceito', nome: 'SOMAR 2 BITS DÁ 2 RESPOSTAS', frase: 'O <b>S</b> (soma: o que fica na casa) e o <b>Vai</b> (vai-um: o que passa para a casa da esquerda).', figura: 'somador' },
      E('1 + 0 = ?', ['Fica 1, vai 0', 'Fica 0, vai 1'], 0, 'Isso! 1 + 0 = 1, sem vai-um.', 'O 1 cabe na casa. Não sobra nada.', { figura: 'x-1 + 0' }),
      E('1 + 1 = ?', ['Fica 1, vai 0', 'Fica 0, vai 1', 'Fica 2'], 1, 'Isso! 1 + 1 = 10.', 'No binário não existe o 2 numa casa só.', { figura: 'x-1 + 1' }),
    ] },
    { nome: 'Faça igual', micro: 'Duas portas', ganho: 'Você achou a XOR e a AND na soma', telas: [
      T('Complete a coluna S (o que fica).', 2, e => e[0] ^ e[1], ['A', 'B', 'S'], [0], 'somador', 'Isso! S é 1 quando só um dos dois é 1.', '0 + 0 = 0. 0 + 1 = 1. 1 + 1 = 10: fica 0.'),
      E('A coluna S (0, 1, 1, 0) é igual à tabela de qual porta?', ['AND', 'OR', 'XOR'], 2, 'Isso! A soma é feita pela porta XOR.', 'Qual porta dá 1 só quando as entradas são diferentes?', { figura: 'b-0110' }),
      T('Agora a coluna Vai (o vai-um).', 2, e => e[0] & e[1], ['A', 'B', 'Vai'], [0], 'somador', 'Isso! Só vai um quando os dois são 1.', 'Só 1 + 1 passa da casa.'),
      E('A coluna Vai (0, 0, 0, 1) é igual à tabela de qual porta?', ['AND', 'OR', 'XOR'], 0, 'Isso! O vai-um é feito pela porta AND.', 'Qual porta só dá 1 quando os dois são 1?'),
    ] },
    { nome: 'Varie', micro: 'Monte', ganho: 'Você montou um meio-somador', telas: [
      { tipo: 'conceito', nome: 'MEIO-SOMADOR (soma 2 bits)', frase: 'Uma <b>XOR</b> faz a soma e uma <b>AND</b> faz o vai-um. Juntas, elas somam dois bits.', figura: 'somador' },
      { tipo: 'montar', instr: 'Ligue A e B na XOR.', circ: meioC([]), alvoFios: [['a', 'g1', 0], ['b', 'g1', 1]], mao: true, ok: 'A XOR vai fazer a soma.', erro: 'A vai no pino de cima da XOR, B no de baixo.' },
      { tipo: 'montar', instr: 'Ligue A e B na AND também.', circ: meioC(MEIO.slice(0, 2)), alvoFios: [['a', 'g2', 0], ['b', 'g2', 1]], mao: true, ok: 'A AND vai fazer o vai-um.', erro: 'A chave pode mandar energia para dois lugares. Saia dela de novo.' },
      { tipo: 'montar', instr: 'Ligue cada porta na sua luz.', circ: meioC(MEIO.slice(0, 4)), alvoFios: [['g1', 's'], ['g2', 'v']], mao: true, ok: 'Meio-somador pronto!', erro: 'XOR na luz S, AND na luz Vai.' },
    ] },
    { nome: 'Sem ajuda', micro: 'Teste a soma', ganho: 'Você somou com portas', telas: [
      { tipo: 'toque', instr: 'Faça 1 + 0. Que luz acende?', circ: meioC(MEIO), alvo: e => e.val.a + e.val.b === 1, ok: 'Isso! Só a S: 1 + 0 = 1.' },
      { tipo: 'toque', instr: 'Agora faça 1 + 1.', circ: meioC(MEIO, 1, 0), alvo: e => e.val.a === 1 && e.val.b === 1, ok: 'Isso! S apaga e Vai acende: 10, que é 2!' },
      E('S apagada e Vai acesa. Quanto deu?', ['1', '2', '0'], 1, 'Isso! 10 em binário é 2.', 'Vai = casa do 2. S = casa do 1.', { circ: meioC(MEIO, 1, 1) }),
    ] },
    { nome: 'Desafio', micro: 'Vira uma caixa', ganho: 'Medalha do meio-somador', telas: [
      { tipo: 'conceito', nome: 'O CIRCUITO VIRA UMA CAIXA', frase: 'Você já sabe o que tem dentro. Agora guardamos o meio-somador numa <b>caixa</b> e só olhamos as entradas e as saídas.', figura: 'somador' },
      { tipo: 'toque', instr: 'Faça a caixa dar 10 (só a luz Vai acesa).', circ: caixaMeio(), alvo: e => e.val.s === 0 && e.val.v === 1, ok: 'Isso! 1 + 1 = 10.' },
      E('Com A = 0 e B = 0, o que acende?', ['Nada', 'A luz S', 'A luz Vai'], 0, 'Isso! 0 + 0 = 0.', 'Não tem nada para somar.'),
    ] },
  ],
};

export const MODULO_COMPLETO = {
  id: 'completo', titulo: 'Somador completo', historia: 'O vai-um que chega', capa: 'somador',
  fases: [
    { nome: 'Conheça', micro: 'Três bits', ganho: 'Você somou 1 + 1 + 1', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Numa conta grande, o vai-um chega.', cena: 'vaiUmDec', legenda: 'O vai-um chega na coluna da esquerda e entra na soma dela.' },
        { titulo: 'No binário pode chegar 1 + 1 + 1.', cena: 'tresUns', legenda: '1 + 1 + 1 = 3 = 11: fica 1 e vai 1.' },
      ] },
      { tipo: 'conceito', nome: 'SOMADOR COMPLETO (soma 3 bits)', frase: 'Ele soma A, B e o <b>Vem</b> (o vai-um que chegou da casa da direita). Também tem 2 saídas: S e Vai.', figura: 'x-A + B + Vem' },
      E('1 + 1 + 1 em binário dá:', ['11', '10', '111'], 0, 'Isso! 3 = 11: fica 1 e vai 1.', '1 + 1 = 10. Mais 1 dá 11.', { figura: 'x-1 + 1 + 1' }),
    ] },
    { nome: 'Faça igual', micro: 'A coluna S', ganho: 'Você fez a tabela do S', telas: [
      T('Complete a coluna S (o que fica).', 3, xor3, ['A', 'B', 'Vem', 'S'], [0, 1, 2], 'x-A + B + Vem', 'Isso! S = 1 quando tem um ou três 1.', 'Conte os 1. Se der 1 ou 3, fica 1. Se der 2, fica 0.'),
      E('S dá 1 quando a linha tem...', ['um ou três bits em 1', 'dois bits em 1'], 0, 'Isso! Número ímpar de 1.', 'Olhe a linha 011: dois 1 dão 10, fica 0.'),
    ] },
    { nome: 'Varie', micro: 'A coluna Vai', ganho: 'Você achou a maioria no vai-um', telas: [
      T('Complete a coluna Vai.', 3, maioria, ['A', 'B', 'Vem', 'Vai'], [0, 1], 'x-A + B + Vem', 'Isso! Vai um quando tem dois ou três 1.', 'Dois 1 ou mais passam da casa.'),
      E('Você já viu essa regra! É a...', ['maioria (a votação do cinema)', 'AND de 3', 'OR de 3'], 0, 'Isso! O vai-um é a votação: 2 ou mais em 1.', 'Lembre dos três amigos e o cinema.', { figura: 'votos' }),
    ] },
    { nome: 'Sem ajuda', micro: 'A caixa de 3', ganho: 'Você usou o somador completo', telas: [
      { tipo: 'toque', instr: 'Faça 1 + 1 + 1.', circ: caixa3(), alvo: e => e.val.a + e.val.b + e.val.c === 3, ok: 'Isso! As duas luzes: 11 = 3.' },
      { tipo: 'toque', instr: 'Faça dar 10 (só a luz Vai) usando o Vem.', circ: caixa3(), alvo: e => e.val.c === 1 && e.val.s === 0 && e.val.v === 1, ok: 'Isso! O vai-um que chegou entrou na conta.' },
      E('A = 1, B = 0 e Vem = 1. Quanto dá?', ['10', '01', '11'], 0, 'Isso! 1 + 0 + 1 = 2 = 10.', 'Conte os 1: são dois.'),
    ] },
    { nome: 'Desafio', micro: 'Conta com vai-um', ganho: 'Medalha do somador completo', telas: [
      { tipo: 'conceito', nome: 'CADA COLUNA É UM SOMADOR', frase: 'Na conta, cada coluna é um somador completo. O <b>Vai</b> de uma coluna vira o <b>Vem</b> da coluna da esquerda.', figura: 's-011-011vr' },
      C('011', '011', { vaium: true }),
      C('101', '011'),
    ] },
  ],
};

export const MODULO_SOMA4 = {
  id: 'soma4', titulo: 'Somador de 4 bits', historia: 'Somadores em fila', capa: 'somador',
  fases: [
    { nome: 'Conheça', micro: 'A fila de somadores', ganho: 'Você usou o somador de 4 bits', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Uma fila que passa a bola.', cena: 'filaBola', legenda: 'Cada um cuida da sua casa e passa o vai-um para quem está à esquerda.' },
        { titulo: 'Quatro somadores em fila.', cena: 'filaSoma', legenda: 'Assim a placa soma números de 4 bits, de 0 até 15.' },
      ] },
      { tipo: 'conceito', nome: 'SOMADOR DE 4 BITS (4 somadores em fila)', frase: 'Cada caixa com <b>+</b> soma uma coluna. A seta laranja é o vai-um passando para a esquerda.', figura: 'calc-0011-0001' },
      K('Faça 1 + 1: acenda a casa 1 de A e de B.', c => c.a === 1 && c.b === 1, { a: '0001', b: '0001' }, 'Viu? O vai-um passou para a casa do 2.'),
    ] },
    { nome: 'Faça igual', micro: 'O vai-um anda', ganho: 'Você viu o vai-um andar', telas: [
      K('Faça A = 3 e B = 1. Olhe o vai-um.', c => c.a === 3 && c.b === 1, { a: '0011', b: '0001' }, 'Isso! O vai-um andou duas casas: 3 + 1 = 4.'),
      K('Faça a soma dar 8.', c => c.r === 8, { a: '0100', b: '0100' }, 'Isso! A soma deu 8 = 1000.'),
    ] },
    { nome: 'Varie', micro: 'Sem vai-um', ganho: 'Você controlou o vai-um', telas: [
      K('Faça 5 + 5.', c => c.a === 5 && c.b === 5, { a: '0101', b: '0101' }, 'Isso! 5 + 5 = 10 = 1010.'),
      K('Faça a soma dar 15 sem nenhum vai-um.', c => c.r === 15 && (c.a & c.b) === 0, { a: '1010', b: '0101' }, 'Isso! Nenhuma coluna teve 1 + 1.', { erro: '' }),
      E('Qual soma faz o vai-um passar pelas 4 casas?', ['1111 + 0001', '0001 + 0001', '0100 + 0010'], 0, 'Isso! Cada casa fica 0 e manda o vai-um.', 'Procure a que tem 1 + 1 na direita e 1 em todas as casas de cima.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Passou de 15', ganho: 'Você usou o 5º bit', telas: [
      K('Faça a soma dar 16. O vai-um vai sair da fila!', c => c.r === 16, { a: '1000', b: '1000' }, 'Isso! 16 não cabe em 4 bits: precisa do 5º bit.'),
      K('Faça 7 + 6.', c => c.a === 7 && c.b === 6, { a: '0111', b: '0110' }, 'Isso! 7 + 6 = 13 = 1101.'),
      E('Com 4 bits, a maior soma é 15 + 15 =', ['30', '16', '15'], 0, 'Isso! 30 = 11110, com o 5º bit aceso.', '15 + 15. Faça de cabeça em decimal.'),
    ] },
    { nome: 'Desafio', micro: 'O placar', ganho: 'Medalha do somador de 4 bits', telas: [
      { tipo: 'historia', cena: 'placarSoma', texto: 'O placar soma os pontos de duas jogadas: 6 e 7.', destaque: 'Coloque os dois no somador e descubra o total.' },
      K('Coloque 6 em A e 7 em B.', c => c.a === 6 && c.b === 7, { a: '0110', b: '0111' }, 'Isso! Total: 13 = 1101.'),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'É ASSIM QUE O COMPUTADOR SOMA', frase: 'Todo processador (o cérebro do computador) tem um somador assim. Na CPU do módulo 15, ele vai morar dentro da <b>ULA</b>.', figura: 'calc-0110-0111' },
    ] },
  ],
};

export const MODULO_ULA = {
  id: 'ula', titulo: 'ULA: somar ou comparar', historia: 'A calculadora do processador', capa: 'somador',
  fases: [
    { nome: 'Conheça', micro: 'O botão da operação', ganho: 'Você trocou a operação da ULA', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'A calculadora tem várias teclas.', cena: 'calculadora', legenda: 'Os mesmos números podem ser somados ou comparados. A tecla escolhe.' },
        { titulo: 'O processador também tem uma calculadora.', cena: 'ulaCaixa', legenda: 'Ela se chama ULA. Recebe A, B e uma ordem: o que fazer.' },
      ] },
      { tipo: 'conceito', nome: 'ULA (unidade lógica e aritmética: a parte que faz contas)', frase: 'A ULA recebe <b>A</b>, <b>B</b> e a <b>ordem</b> (somar ou comparar). A saída muda com a ordem.', figura: 'ula' },
      U('Troque para comparar: clique em "o que fazer?".', c => c.op === 1, { op: 1 }, 'Isso! Agora a ULA compara A e B.'),
    ] },
    { nome: 'Faça igual', micro: 'Iguais?', ganho: 'Você comparou dois números', telas: [
      { tipo: 'conceito', nome: 'IGUAIS? A XNOR RESPONDE', frase: 'Para ver se dois bits são iguais, a ULA usa a <b>XNOR</b> (o comparador de iguais do módulo 4).', figura: 'p-xnor' },
      { tipo: 'toque', instr: 'Deixe A e B diferentes. O que acontece?', circ: iguaisC(), alvo: e => e.val.l === 0, ok: 'Isso! Diferentes: a luz "iguais?" apaga.' },
      U('Faça A e B iguais a 5.', c => c.a === 5 && c.b === 5, { a: '0101', b: '0101' }, 'Isso! A luz A = B acendeu.', { op: 1 }),
    ] },
    { nome: 'Varie', micro: 'Quem é maior?', ganho: 'Você usou o A > B', telas: [
      U('Faça a luz A > B acender.', c => c.op === 1 && c.a > c.b, { a: '0010', b: '0001' }, 'Isso! A é maior que B.', { op: 1 }),
      E('A = 1000 e B = 0111. Quem é maior?', ['A', 'B'], 0, 'Isso! Compare da esquerda: 8 é mais que 7.', 'Olhe o primeiro bit da esquerda: quem tem 1 ali?', { figura: 'calc-1000-0111' }),
    ] },
    { nome: 'Sem ajuda', micro: 'As duas ordens', ganho: 'Você usou as duas ordens', telas: [
      U('Some 4 + 3.', c => c.op === 0 && c.a === 4 && c.b === 3, { a: '0100', b: '0011', op: 0 }, 'Isso! 4 + 3 = 7 = 0111.'),
      U('Agora troque para comparar.', c => c.op === 1, { op: 1 }, 'Isso! A ULA está comparando.', { a: '0100', b: '0011' }),
      U('Deixe A igual a B.', c => c.op === 1 && c.a === c.b, { a: '0100', b: '0100', op: 1 }, 'Isso! A = B.', { a: '0100', b: '0011', op: 1 }),
      E('O botão "o que fazer?" da ULA é como...', ['a tecla da calculadora', 'o fio de energia'], 0, 'Isso! Ele escolhe a conta.', 'Ele escolhe o que fazer com A e B.'),
    ] },
    { nome: 'Desafio', micro: 'Quem ganhou?', ganho: 'Medalha da ULA', telas: [
      { tipo: 'historia', cena: 'placarTimes', texto: 'Fim de jogo! Time A: 9 pontos. Time B: 5 pontos.', destaque: 'Use a ULA para mostrar quem ganhou.' },
      U('Coloque 9 em A e 5 em B.', c => c.op === 1 && c.a === 9 && c.b === 5, { a: '1001', b: '0101', op: 1 }, 'Isso! A luz A > B acendeu: o time A ganhou.', { op: 1 }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'A ULA DA CPU', frase: 'A ULA recebe A, B e uma ordem. Na CPU do módulo 15, as ordens vêm do <b>programa</b>.', figura: 'ula' },
    ] },
  ],
};
