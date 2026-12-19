// Contas em binário (fica dentro do Módulo 2) e Octal/Hexadecimal (Módulo 3).
// Mesmo molde: Conheça → Faça igual → Varie → Sem ajuda → Desafio. Uma ação por tela.

// conta A + B: o aluno acende o resultado nas lâmpadas de baixo
const C = (a, b, op = {}) => {
  const n = a.length, va = parseInt(a, 2), vb = parseInt(b, 2);
  return { tipo: 'conta', passo: true, ajuda: op.ajuda ?? 2, decimal: op.decimal, a: va, b: vb, n, bits: n + 1, alvo: va + vb, pesos: op.pesos !== false,
    instr: op.instr || `Some ${a} + ${b}, uma coluna por vez.`,
    ok: op.ok || `Isso! Na escola, ${va} + ${vb} = ${va + vb}. Em binário, ${va + vb} se escreve ${[...(va + vb).toString(2)].join(' ')}.`,
    erro: op.erro || 'Comece pela coluna da DIREITA. 1 + 1 = 10: fica 0 e vai um para a esquerda.' };
};

// conta da escola (base 10), no mesmo molde de colunas
const D = (a, b, op = {}) => ({ tipo: 'conta', passo: true, base: 10, ajuda: op.ajuda ?? 2, a: Number(a), b: Number(b), n: a.length, bits: a.length + 1, alvo: Number(a) + Number(b), pesos: true,
  instr: op.instr || `Some ${Number(a)} + ${Number(b)}, uma coluna por vez.`, ok: op.ok || `Isso! ${Number(a)} + ${Number(b)} = ${Number(a) + Number(b)}.`, erro: '' });

export const MODULO_SOMA = {
  id: 'soma', titulo: 'Contas em binário', historia: 'O placar que soma', capa: 'binario',
  fases: [
    { nome: 'Conheça', micro: 'A conta da escola', ganho: 'Você lembrou do vai-um', telas: [
      { tipo: 'conceito', titulo: 'Primeiro, a conta que você já sabe.', nome: 'SOMA DECIMAL (a conta da escola)', frase: 'Cada casa vai de <b>0 a 9</b>. Quando a soma passa de 9, ela <b>não cabe</b>: fica um número e <b>vai um</b> para a esquerda.', figura: 'cena-vaiUmDec' },
      D('3', '4', { ajuda: 3, instr: 'Some 3 + 4. Clique no que fica embaixo.' }),
      D('7', '5', { ajuda: 3, instr: '7 + 5 = 12. O que fica na coluna amarela?' }),
      D('18', '05', { ajuda: 2, instr: 'Some 18 + 5, começando pelas unidades.' }),
      D('26', '17', { ajuda: 1 }),
    ] },
    { nome: 'Faça igual', micro: 'Agora em binário: 1 + 1 = 10', ganho: 'Você descobriu o vai-um do binário', telas: [
      { tipo: 'conceito', titulo: 'Agora em binário: cada casa só tem 0 ou 1.', nome: 'SOMA BINÁRIA (só 0 e 1)', frase: 'A regra é a mesma. Mas cada casa só vai até <b>1</b>. Então <b>1 + 1</b> já não cabe: fica <b>0</b> e <b>vai 1</b>.', figura: 'cena-vaiUmBin' },
      C('1', '0', { ajuda: 3, decimal: 'na escola: 1 + 0 = 1', instr: 'Some 1 + 0 em binário. Clique no que fica embaixo.', ok: 'Isso! 1 + 0 = 1. Sem vai-um.' }),
      C('1', '1', { ajuda: 3, decimal: 'na escola: 1 + 1 = 2', instr: 'Agora 1 + 1. Lembre: a casa só vai até 1!' }),
      { tipo: 'escolha', instr: 'Em binário, 1 + 1 é:', ops: [['11', 'txt'], ['0', 'txt'], ['10', 'txt']], certa: 2,
        ok: 'Isso! 10 em binário é o número 2.', erro: '1 + 1 não cabe numa casa: fica 0 e vai um. Fica 1 e 0.' },
    ] },
    { nome: 'Varie', micro: 'Números pequenos, coluna por coluna', ganho: 'Você somou números de 2 bits', telas: [
      C('01', '01', { decimal: 'na escola: 1 + 1 = 2' }),
      C('10', '01', { decimal: 'na escola: 2 + 1 = 3' }),
      C('11', '01', { decimal: 'na escola: 3 + 1 = 4', instr: 'Some 11 + 01. Aqui o vai-um pula duas vezes!' }),
      { tipo: 'escolha', instr: 'Em binário, quanto dá 10 + 10?', figura: 's-10-10', ops: [['100', 'txt'], ['1000', 'txt'], ['11', 'txt']], certa: 0,
        ok: 'Isso! 2 + 2 = 4, e 4 em binário é 100.', erro: 'Na coluna do meio, 1 + 1 = 10: fica 0 e vai um.' },
    ] },
    { nome: 'Sem ajuda', micro: 'O balão ajuda menos', ganho: 'Você soma 3 e 4 bits', telas: [
      { tipo: 'conceito', titulo: 'Agora o balão ajuda menos.', nome: 'SEM AJUDA', frase: 'O balão só mostra a conta da coluna. <b>Quanto fica</b> é você que descobre.', figura: 's-0101-0011x' },
      C('011', '001', { ajuda: 1, decimal: 'na escola: 3 + 1' }),
      C('101', '011', { ajuda: 1, decimal: 'na escola: 5 + 3' }),
      C('0110', '0011', { ajuda: 0 }),
      C('1001', '0110', { ajuda: 0 }),
    ] },
    { nome: 'Desafio', micro: 'O placar do jogo', ganho: 'Medalha das contas em binário', telas: [
      { tipo: 'historia', cena: 'placarSoma', texto: 'Seu time fez 6 pontos. Depois fez mais 7.', destaque: 'Quanto mostra o placar?' },
      C('0110', '0111', { ajuda: 0, instr: '6 + 7 em binário: some 0110 + 0111.' }),
      { tipo: 'escolha', instr: 'Em binário, quanto dá 1111 + 0001?', figura: 's-1111-0001x', ops: [['1111', 'txt'], ['10000', 'txt'], ['0000', 'txt']], certa: 1,
        ok: 'Isso! O vai-um atravessa tudo: 15 + 1 = 16 = 10000.', erro: 'Cada coluna dá 1 + 1 = 10. O vai-um vai pulando até o fim.' },
      C('1011', '0101', { ajuda: 0, instr: 'Última conta: some 1011 + 0101.' }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'SOMADOR (peça que soma bits)', frase: 'Dentro do computador, quem faz essa conta é um <b>circuito de portas</b> (peças que decidem). Você vai montar um no módulo do somador!', figura: 'somador' },
    ] },
  ],
};

// lâmpadas em grupos: grupo 4 = hexadecimal, grupo 3 = octal
const H = (bits, alvo, instr, op = {}) => ({ tipo: 'lampadas', bits, alvo, grupo: op.grupo || 4, pesos: op.pesos !== false, soma: op.soma !== false, instr,
  ok: op.ok || 'Isso! Apelido certo.', erro: op.erro || 'Some os valores das lâmpadas acesas de cada grupo.' });

export const MODULO_HEX = {
  id: 'hex', titulo: 'Octal e hexadecimal', historia: 'Apelidos para os bits', capa: 'hexa',
  fases: [
    { nome: 'Conheça', micro: 'Um apelido para 4 bits', ganho: 'Você conheceu os grupos de 4 bits', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Nome comprido cansa.', cena: 'apelido', legenda: 'Ninguém chama a Maria Eduarda pelo nome inteiro. Chama de Duda.' },
        { titulo: 'Os bits também são compridos.', cena: 'byteApelido', foco: [450, 255], legenda: 'Então a gente corta em grupos de 4 bits e dá um apelido curto para cada grupo.' },
      ] },
      { tipo: 'conceito', nome: 'GRUPO DE 4 BITS', frase: 'Cada grupo de <b>4 lâmpadas</b> vale de 0 até 15, com os valores <b>8, 4, 2, 1</b>.', figura: 'g4-0101ps' },
      H(4, 5, 'Mostre o 5 no grupo.'),
      H(4, 9, 'Mostre o 9 no grupo.'),
      { tipo: 'escolha', instr: 'Que apelido tem este grupo?', figura: 'g4-0011p', ops: [['3', 'txt'], ['11', 'txt'], ['6', 'txt']], certa: 0,
        ok: 'Isso! 2 + 1 = 3.', erro: 'Some só as acesas: 2 e 1.' },
    ] },
    { nome: 'Faça igual', micro: 'Depois do 9 vêm letras', ganho: 'Você conheceu o A até o F', telas: [
      { tipo: 'conceito', nome: 'HEXADECIMAL (apelido com 16 símbolos)', frase: 'Depois do 9 não tem número de um símbolo só. Então o 10 vira <b>A</b>, o 11 vira <b>B</b>... até o 15, que vira <b>F</b>.', figura: 'letrasHex' },
      H(4, 10, 'Mostre o A (que vale 10).'),
      H(4, 12, 'Mostre o C (que vale 12).'),
      H(4, 15, 'Mostre o F (o maior: 15).'),
      { tipo: 'escolha', instr: 'Que apelido tem 1011?', figura: 'g4-1011p', ops: [['A', 'txt'], ['B', 'txt'], ['C', 'txt']], certa: 1,
        ok: 'Isso! 8 + 2 + 1 = 11, e 11 é o B.', erro: 'Some: 8 + 2 + 1. Depois troque pela letra (A=10, B=11...).' },
    ] },
    { nome: 'Varie', micro: 'Um byte vira 2 símbolos', ganho: 'Você escreve um byte em hexa', telas: [
      { tipo: 'conceito', nome: 'UM BYTE = 2 APELIDOS', frase: 'Um byte (8 bits) são <b>2 grupos</b> de 4. Cada grupo vira um símbolo: 1010 0101 = <b>A5</b>.', figura: 'g4-10100101s' },
      H(8, 0x3C, 'Mostre o 3C: o 3 no grupo da esquerda, o C no da direita.'),
      H(8, 0xA5, 'Mostre o A5.'),
      H(8, 0xFF, 'Mostre o FF.', { ok: 'Isso! FF é o byte com tudo aceso: o maior que existe.' }),
      { tipo: 'escolha', instr: 'Que apelido tem este byte?', figura: 'g4-11110000p', ops: [['0F', 'txt'], ['F0', 'txt'], ['FF', 'txt']], certa: 1,
        ok: 'Isso! Esquerda F, direita 0: F0.', erro: 'Leia grupo por grupo, da esquerda para a direita.' },
    ] },
    { nome: 'Grupos de 3', micro: 'O octal', ganho: 'Você conheceu o octal', telas: [
      { tipo: 'conceito', nome: 'OCTAL (apelido com grupos de 3 bits)', frase: 'Com grupos de <b>3</b> lâmpadas (valores 4, 2, 1) cada apelido vai de <b>0 até 7</b>. Esse é o octal.', figura: 'g3-110ps' },
      H(3, 6, 'Mostre o 6 em octal.', { grupo: 3 }),
      H(6, 0o27, 'Mostre o 27 em octal: o 2 na esquerda, o 7 na direita.', { grupo: 3 }),
      { tipo: 'escolha', instr: 'Todas as 3 acesas. Que apelido é?', figura: 'g3-111p', ops: [['7', 'txt'], ['8', 'txt'], ['F', 'txt']], certa: 0,
        ok: 'Isso! 4 + 2 + 1 = 7.', erro: 'Acenda as 3: 4 + 2 + 1 = ?' },
      { tipo: 'escolha', instr: 'Qual apelido usa grupos de 4 bits?', ops: [['Octal', 'txt'], ['Hexadecimal', 'txt'], ['Decimal', 'txt']], certa: 1,
        ok: 'Isso! Hexa = grupos de 4 (0 a F). Octal = grupos de 3 (0 a 7).', erro: 'O que tem letras A até F usa grupos de 4.' },
    ] },
    { nome: 'Desafio', micro: 'Onde o hexa aparece', ganho: 'Medalha do hexadecimal', telas: [
      { tipo: 'historia', cena: 'cores', texto: 'No Canva e nos jogos, as cores são escritas em hexadecimal.', destaque: 'FF0000 é vermelho no máximo, sem verde e sem azul!' },
      H(8, 0xB4, 'O rosa FF69B4 termina em B4. Mostre o B4.', { ok: 'Isso! B = 1011 e 4 = 0100.' }),
      { tipo: 'escolha', instr: 'Quantos bits cabem em 2 símbolos de hexa?', figura: 'g4-11111111s', ops: [['4', 'txt'], ['8', 'txt'], ['16', 'txt']], certa: 1,
        ok: 'Isso! Cada símbolo guarda 4 bits: 2 símbolos = 8 bits = 1 byte.', erro: 'Cada símbolo de hexa é um grupo de 4 bits.' },
      H(8, 0x80, 'Mostre o 80: só a lâmpada mais da esquerda acesa.', { pesos: false }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'HEXA NA PLACA', frase: 'Quando formos programar a placa, muitos números vão aparecer em <b>hexa</b>. Agora você já sabe ler: <b>FF</b> é o byte com tudo aceso.', figura: 'g4-11111111s' },
    ] },
  ],
};
