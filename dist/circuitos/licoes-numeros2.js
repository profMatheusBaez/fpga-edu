// Blocos 3 e 4 do Módulo 2 (converter, subtrair) e blocos 2 a 4 do Módulo 3 (hexa em bytes, octal, hexa → decimal).
const L = (bits, alvo, instr, op = {}) => ({ tipo: 'lampadas', bits, alvo, pesos: op.pesos !== false, soma: op.soma !== false, instr,
  ok: op.ok || `Isso! ${alvo} em binário é ${alvo.toString(2).padStart(bits, '0')}.`, erro: op.erro || 'Comece pela maior lâmpada que cabe. Depois veja quanto falta.' });
const E = (instr, ops, certa, ok, erro, figura) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...(figura ? { figura } : {}) });

export const MODULO_CONV = {
  id: 'conv', titulo: 'Do decimal ao binário', historia: 'Pagar com notas', capa: 'binario',
  fases: [
    { nome: 'Conheça', micro: 'A maior que cabe', ganho: 'Você aprendeu a converter', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Pagar 13 reais com notas.', cena: 'notas', legenda: 'Comece pela maior nota que cabe. Depois veja quanto falta. Repita.' },
        { titulo: 'As notas viram lâmpadas.', cena: 'notasLuz', legenda: 'Nota usada = lâmpada acesa (1). Nota que não cabe = apagada (0).' },
      ] },
      { tipo: 'conceito', nome: 'A MAIOR QUE CABE', frase: 'Para escrever um número em binário: acenda a <b>maior</b> lâmpada que cabe, veja quanto <b>falta</b> e repita.', figura: 'b-1101ps' },
      L(4, 6, 'Mostre o 6. Comece pela maior que cabe.'),
      L(4, 11, 'Mostre o 11.'),
      E('Para o 12, qual lâmpada acende primeiro?', ['8', '4', '2'], 0, 'Isso! 8 cabe no 12. Falta 4.', 'Qual é a MAIOR que cabe no 12?'),
    ] },
    { nome: 'Faça igual', micro: 'Sem a soma pronta', ganho: 'Você converte de cabeça', telas: [
      L(4, 13, 'Mostre o 13.', { soma: false }),
      L(4, 9, 'Mostre o 9.', { soma: false }),
      L(4, 14, 'Mostre o 14.', { soma: false }),
      E('Para o 7, a lâmpada do 8 acende?', ['Sim', 'Não'], 1, 'Isso! 8 é maior que 7: não cabe.', 'O 8 cabe dentro do 7?', 'b-0000p'),
    ] },
    { nome: 'Varie', micro: 'Par ou ímpar?', ganho: 'Você descobriu o truque do último bit', telas: [
      { tipo: 'conceito', nome: 'O ÚLTIMO BIT (o da direita)', frase: 'Número <b>par</b> termina em <b>0</b>. Número <b>ímpar</b> termina em <b>1</b>: só a lâmpada do 1 faz ímpar.', figura: 'b-0110ps' },
      E('Qual destes é PAR?', [['0111', 'b-0111'], ['1010', 'b-1010'], ['0011', 'b-0011']], 1, 'Isso! Termina em 0: é par (10).', 'Olhe só o último bit, o da direita.'),
      L(4, 10, 'Mostre o 10. Ele é par: o último bit fica apagado.', { soma: false }),
      E('Em binário, o 25 termina em:', ['0', '1'], 1, 'Isso! 25 é ímpar, então termina em 1.', '25 é par ou ímpar?'),
    ] },
    { nome: 'Sem ajuda', micro: 'Números grandes', ganho: 'Você converte até 255', telas: [
      { tipo: 'conceito', nome: 'NIBBLE (4 bits, meio byte)', frase: 'Um grupo de <b>4 bits</b> tem até nome: <b>nibble</b>. Dois nibbles fazem um <b>byte</b>.', figura: 'b-10110110p' },
      L(8, 100, 'Mostre o 100. Comece pela maior que cabe.'),
      L(8, 42, 'Mostre o 42.', { soma: false }),
      L(8, 200, 'Mostre o 200.', { soma: false }),
    ] },
    { nome: 'Desafio', micro: 'Números da vida real', ganho: 'Medalha da conversão', telas: [
      { tipo: 'historia', cena: 'camisa', texto: 'A camisa do seu jogador favorito é a 23.', destaque: 'Como o computador guarda esse número?' },
      L(8, 23, 'Mostre o 23.', { soma: false }),
      L(4, 13, 'Sem os valores de cima: mostre a camisa do goleiro, 13.', { pesos: false, soma: false, erro: 'Os valores são 8, 4, 2, 1, da esquerda para a direita.' }),
      E('Quantas lâmpadas precisa, no mínimo, para o 20?', ['4', '5', '8'], 1, 'Isso! 4 lâmpadas vão só até 15. Com 5 vai até 31.', 'Com 4 lâmpadas o maior é 15. O 20 cabe?'),
    ] },
  ],
};

// subtração trocando moedas: "dá para tirar?", troca, "quantas sobram?"
// moedas: mostra a fileira de moedas (sem ela, só aparecem quando o aluno erra); ajuda 3 = o balão conta a resposta
const M = (a, b, op = {}) => {
  const va = parseInt(a, 2), vb = parseInt(b, 2), sobra = (va - vb).toString(2).padStart(a.length, '0');
  return { tipo: 'troca', a: va, b: vb, n: a.length, ajuda: op.ajuda ?? 2, moedas: op.moedas !== false, pesos: op.pesos !== false, soTirar: !!op.soTirar,
    instr: (op.instr || `Faça ${a} − ${b} (${va} − ${vb}).`).replace(/ − /g, '\u00a0−\u00a0'), // a conta nunca quebra no meio da linha
    ok: `Isso! ${a} − ${b} = ${sobra} (${va} − ${vb} = ${va - vb}).` };
};

export const MODULO_SUB = {
  id: 'sub', titulo: 'Subtrair e comparar', historia: 'As moedas do jogo', capa: 'binario',
  fases: [
    { nome: 'Conheça', micro: 'Tirar e trocar', ganho: 'Você subtraiu em binário', telas: [
      { tipo: 'zoom', camadas: [{ titulo: 'Cada 1 é uma moeda.', cena: 'moedasBits', legenda: '11 em binário: uma moeda de 2 e uma de 1.' }] },
      M('11', '01', { ajuda: 3, soTirar: true }),
      { tipo: 'zoom', camadas: [
        { titulo: 'Na escola: 20 − 1.', cena: 'trocaDec', legenda: 'Falta moeda para tirar? Troque 1 nota de 10 por 10 moedas.' },
        { titulo: 'No binário: 2 − 1.', cena: 'trocaBin', legenda: 'A moeda de 2 vira só 2 moedas de 1. Agora dá para tirar.' },
      ] },
      { tipo: 'conceito', nome: 'TROCAR (na escola: "emprestar")', frase: 'Não dá para tirar? Troque <b>1</b> moeda da casa da esquerda por <b>2</b> moedas aqui.', figura: 'troca' },
      M('10', '01', { ajuda: 3 }),
      E('Uma moeda de 4 vira quantas moedas de 2?', ['1', '2', '10'], 1, 'Isso! No binário, a troca é sempre 1 por 2.', '2 + 2 = 4. Quantas moedas de 2 são?', 'moeda4'),
    ] },
    { nome: 'Faça igual', micro: 'Trocar moedas', ganho: 'Você subtrai 2 e 3 bits', telas: [
      M('11', '10'),
      M('110', '001'),
      M('100', '001', { instr: 'Faça 100 − 001: são duas trocas!' }),
      E('Quanto dá 110 − 010?', ['100', '010', '110'], 0, 'Isso! 6 − 2 = 4.', 'Coluna por coluna: 0−0, 1−1, 1−0.', 'm-110-010'),
    ] },
    { nome: 'Varie', micro: 'Quem é maior?', ganho: 'Você compara números binários', telas: [
      { tipo: 'conceito', nome: 'COMPARAR DA ESQUERDA', frase: 'Olhe da <b>esquerda</b> para a direita. Na primeira casa diferente, quem tem o <b>1</b> é o maior.', figura: 'b-1001p' },
      E('Qual é o MAIOR?', [['0111', 'b-0111'], ['1000', 'b-1000']], 1, 'Isso! 1000 é 8 e 0111 é 7.', 'Na primeira casa da esquerda, quem tem 1?'),
      E('Qual é o MAIOR?', [['1010', 'b-1010'], ['1001', 'b-1001']], 0, 'Isso! As duas começam com 10. Na 3ª casa, o 1010 tem o 1.', 'Vá da esquerda até achar uma casa diferente.'),
      E('Qual é o MENOR?', [['0110', 'b-0110'], ['0101', 'b-0101'], ['0111', 'b-0111']], 1, 'Isso! 0101 é 5.', 'Compare da esquerda, casa por casa.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Sem as moedas', ganho: 'Você subtrai 4 bits', telas: [
      M('0111', '0010', { pesos: false, ajuda: 0, moedas: false, instr: 'Faça 0111 − 0010.' }),
      M('0110', '0101', { pesos: false, ajuda: 0, moedas: false, instr: 'Faça 0110 − 0101.' }),
      M('1100', '0101', { pesos: false, ajuda: 0, moedas: false, instr: 'Faça 1100 − 0101.' }),
    ] },
    { nome: 'Desafio', micro: 'Compras no jogo', ganho: 'Medalha da subtração', telas: [
      { tipo: 'historia', cena: 'moedas', texto: 'Você tinha 13 moedas no jogo e gastou 4 numa espada.', destaque: 'Quantas moedas sobraram?' },
      M('1101', '0100', { ajuda: 0, moedas: false, instr: '13 − 4: faça 1101 − 0100.' }),
      M('1010', '0011', { pesos: false, ajuda: 0, moedas: false, instr: 'Tinha 10, gastou 3: faça 1010 − 0011.' }),
      E('Na 1ª compra sobrou 1001. Na 2ª, 0111. Onde sobrou mais?', [['1001', 'b-1001'], ['0111', 'b-0111']], 0, 'Isso! 1001 é 9 e 0111 é 7.', 'Compare da esquerda: quem tem o 1 primeiro?'),
    ] },
  ],
};

const H = (bits, alvo, instr, op = {}) => ({ tipo: 'lampadas', bits, alvo, grupo: op.grupo || 4, pesos: op.pesos !== false, soma: op.soma !== false, instr,
  ok: op.ok || 'Isso! Apelido certo.', erro: op.erro || 'Faça um grupo de cada vez: some as acesas de cada grupo.' });

export const MODULO_HEXBYTE = {
  id: 'hexbyte', titulo: 'As cores em hexa', historia: 'Pintando com bytes', capa: 'hexa',
  fases: [
    { nome: 'Conheça', micro: 'Uma cor = 3 bytes', ganho: 'Você leu uma cor em hexa', telas: [
      { tipo: 'historia', cena: 'cores', texto: 'Cada cor da tela é uma mistura de vermelho, verde e azul.', destaque: 'Cada um é um byte, escrito com 2 símbolos de hexa.' },
      { tipo: 'conceito', nome: 'COR = 3 BYTES (vermelho, verde, azul)', frase: '<b>FF</b> é a luz no máximo, <b>00</b> é apagada. FF0000: vermelho no máximo, verde e azul apagados.', figura: 'cor-FF0000' },
      E('Qual é a cor 00FF00?', [['vermelho', 'cor-FF0000'], ['verde', 'cor-00FF00'], ['azul', 'cor-0000FF']], 1, 'Isso! O FF está no meio: verde no máximo.', 'O FF está em qual dos 3 pares? 1º vermelho, 2º verde, 3º azul.'),
      H(8, 0x80, 'Vermelho pela metade é o hexa 80. Mostre o hexa 80.'),
      E('Vermelho + verde no máximo, azul apagado:', [['amarelo', 'cor-FFFF00'], ['magenta', 'cor-FF00FF']], 0, 'Isso! FFFF00: vermelho + verde = amarelo.', 'Vermelho FF, verde FF, azul 00.'),
    ] },
    { nome: 'Faça igual', micro: 'Do hexa para os bits', ganho: 'Você transforma hexa em bits', telas: [
      E('Que bits formam o C?', ['1100', '1010', '1110'], 0, 'Isso! C = 12 = 8 + 4.', 'C vale 12. Quais lâmpadas somam 12?'),
      H(8, 0x7E, 'Mostre o 7E.'),
      H(8, 0xC3, 'Mostre o C3.'),
      E('Que bits formam o 9?', ['1001', '0110', '1100'], 0, 'Isso! 9 = 8 + 1.', '9 = 8 + ?'),
    ] },
    { nome: 'Varie', micro: 'Dos bits para o hexa', ganho: 'Você dá apelido a qualquer byte', telas: [
      E('Que apelido tem este byte?', ['5A', 'A5', '55'], 0, 'Isso! 0101 = 5 e 1010 = A.', 'Grupo da esquerda primeiro.', 'g4-01011010p'),
      E('Que apelido tem este byte?', ['C9', '9C', 'CC'], 0, 'Isso! 1100 = C e 1001 = 9.', 'Esquerda: 8 + 4. Direita: 8 + 1.', 'g4-11001001p'),
      E('Que apelido tem este byte?', ['3F', 'F3', '33'], 0, 'Isso! 0011 = 3 e 1111 = F.', 'Some cada grupo de 4.', 'g4-00111111p'),
    ] },
    { nome: 'Sem ajuda', micro: 'Sem os valores', ganho: 'Você lê hexa sem ajuda', telas: [
      H(8, 0x2F, 'Sem os valores: mostre o 2F.', { pesos: false }),
      H(8, 0xB6, 'Mostre o B6.', { pesos: false }),
      H(8, 0x51, 'Mostre o 51.', { pesos: false }),
    ] },
    { nome: 'Desafio', micro: 'Misture cores', ganho: 'Medalha das cores', telas: [
      { tipo: 'historia', cena: 'cores', texto: 'Você vai escolher a cor do LED de um jogo.', destaque: 'Cada byte da cor é um grupo de lâmpadas!' },
      E('Vermelho e azul no máximo, verde apagado:', [['magenta', 'cor-FF00FF'], ['ciano', 'cor-00FFFF'], ['amarelo', 'cor-FFFF00']], 0, 'Isso! FF00FF: vermelho + azul = magenta.', 'Vermelho é o 1º par, verde o 2º, azul o 3º.'),
      H(8, 0xA0, 'Um azul médio é o hexa A0. Mostre o A0.'),
      E('Qual cor é FFFFFF?', [['preto', 'cor-000000'], ['branco', 'cor-FFFFFF']], 1, 'Isso! Tudo aceso no máximo = branco.', 'FF em tudo: todas as luzes no máximo.'),
      E('Quantos bits tem uma cor inteira (3 bytes)?', ['8', '16', '24'], 2, 'Isso! 3 × 8 = 24 bits.', 'Cada byte tem 8 bits. São 3 bytes.'),
    ] },
  ],
};

export const MODULO_OCTAL = {
  id: 'octal', titulo: 'Octal a fundo', historia: 'Grupos de 3', capa: 'hexa',
  fases: [
    { nome: 'Conheça', micro: 'Grupos de 3, da direita', ganho: 'Você separou bits em grupos de 3', telas: [
      { tipo: 'zoom', camadas: [{ titulo: 'Polvo tem 8 braços. Octal vem de oito.', cena: 'polvo', legenda: 'Com 3 lâmpadas dá para contar de 0 até 7: são 8 números.' }] },
      { tipo: 'conceito', nome: 'OCTAL (grupos de 3 bits)', frase: 'No octal, os bits são cortados em grupos de <b>3</b>, começando pela <b>direita</b>. Cada grupo vale de 0 até 7.', figura: 'g3-011101ps' },
      H(3, 5, 'Mostre o 5 num grupo de 3.', { grupo: 3 }),
      H(6, 0o35, 'Mostre o 35 em octal: o 3 na esquerda e o 5 na direita.', { grupo: 3 }),
      E('Que apelido octal tem este grupo?', ['7', '6', '3'], 1, 'Isso! 4 + 2 = 6.', 'Os valores são 4, 2, 1.', 'g3-110p'),
    ] },
    { nome: 'Faça igual', micro: 'Do octal para os bits', ganho: 'Você transforma octal em bits', telas: [
      E('Que bits formam o 4 em octal?', ['100', '010', '001'], 0, 'Isso! Só a lâmpada do 4.', 'Valores 4, 2, 1.'),
      H(6, 0o27, 'Mostre o 27 em octal.', { grupo: 3 }),
      H(6, 0o61, 'Mostre o 61 em octal.', { grupo: 3 }),
      H(9, 0o144, 'Agora 3 grupos: mostre o 144 em octal.', { grupo: 3 }),
    ] },
    { nome: 'Varie', micro: 'Dos bits para o octal', ganho: 'Você dá apelido octal', telas: [
      E('Que apelido octal tem 110 010?', ['62', '26', '64'], 0, 'Isso! 110 = 6 e 010 = 2.', 'Um grupo de cada vez.', 'g3-110010p'),
      E('Que apelido octal tem 111 001?', ['71', '17', '77'], 0, 'Isso! 111 = 7 e 001 = 1.', 'Esquerda: 4 + 2 + 1.', 'g3-111001p'),
      E('Que apelido octal tem 011 011?', ['33', '66', '36'], 0, 'Isso! 3 e 3.', 'Cada grupo: 2 + 1.', 'g3-011011p'),
    ] },
    { nome: 'Sem ajuda', micro: 'Sem os valores', ganho: 'Você lê octal sem ajuda', telas: [
      H(6, 0o52, 'Sem os valores: mostre o 52 em octal.', { grupo: 3, pesos: false }),
      H(6, 0o70, 'Mostre o 70 em octal.', { grupo: 3, pesos: false }),
      H(9, 0o325, 'Mostre o 325 em octal.', { grupo: 3, pesos: false }),
    ] },
    { nome: 'Desafio', micro: 'Octal ou hexa?', ganho: 'Medalha do octal', telas: [
      E('No octal, os bits são cortados em grupos de:', ['3 bits', '4 bits', '8 bits'], 0, 'Isso! Octal = 3, hexa = 4.', 'Octal vai de 0 a 7.'),
      E('Qual destes NÃO pode ser octal?', ['17', '58', '70'], 1, 'Isso! No octal não existe o 8: vai só até 7.', 'Os símbolos do octal vão de 0 até 7.'),
      H(6, 0o77, 'Mostre o maior número de 2 símbolos em octal: 77.', { grupo: 3, pesos: false, ok: 'Isso! Tudo aceso: 77 em octal é 63.' }),
      E('Mais fácil de ler: 111111 ou 77?', ['111111', '77'], 1, 'Isso! É para isso que servem os apelidos.', 'Qual é mais curto?'),
    ] },
  ],
};

export const MODULO_HEXDEC = {
  id: 'hexdec', titulo: 'Hexa para decimal', historia: 'Pacotes de figurinhas', capa: 'hexa',
  fases: [
    { nome: 'Conheça', micro: 'Pacotes de 16', ganho: 'Você leu um hexa como número', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Lembra das dezenas?', cena: 'dezenas', legenda: 'No 25, o 2 conta pacotes de 10 e o 5 conta as soltas.' },
        { titulo: 'No hexa, os pacotes são de 16.', cena: 'figurinhas', legenda: 'O símbolo da esquerda conta PACOTES DE 16. O da direita conta as soltas.' },
      ] },
      { tipo: 'conceito', nome: 'CASA DO 16', frase: 'Em <b>A5</b>, o A conta pacotes de 16 e o 5 conta soltas: <b>10 × 16 + 5 = 165</b>.', figura: 'g4-10100101s' },
      E('O hexa 10 vale quanto?', ['10', '16', '1'], 1, 'Isso! 1 pacote de 16 e 0 soltas.', 'O 1 da esquerda é um pacote de 16.', 'n-10'),
      E('O hexa 20 vale quanto?', ['20', '32', '36'], 1, 'Isso! 2 × 16 = 32.', '2 pacotes de 16 = ?', 'n-20'),
      E('O hexa 1F vale quanto?', ['31', '25', '16'], 0, 'Isso! 1 × 16 + 15 = 31.', 'F vale 15. 16 + 15 = ?', 'n-1F'),
    ] },
    { nome: 'Faça igual', micro: 'Conta de pacotes', ganho: 'Você converte hexa em decimal', telas: [
      E('O hexa 3C vale quanto?', ['60', '36', '312'], 0, 'Isso! 3 × 16 + 12 = 60.', 'C vale 12. 48 + 12 = ?', 'n-3C'),
      E('O hexa 80 vale quanto?', ['100', '128', '64'], 1, 'Isso! 8 × 16 = 128.', '8 pacotes de 16.', 'n-80'),
      E('O hexa FF vale quanto?', ['255', '150', '1515'], 0, 'Isso! 15 × 16 + 15 = 255, o maior byte.', 'F = 15: 15 pacotes de 16 + 15 soltas.', 'n-FF'),
    ] },
    { nome: 'Varie', micro: 'Do decimal para o hexa', ganho: 'Você converte decimal em hexa', telas: [
      { tipo: 'conceito', nome: 'QUANTOS PACOTES CABEM?', frase: 'Para o 50: cabem <b>3</b> pacotes de 16 (48) e sobram <b>2</b>. Então 50 = <b>32</b> em hexa.', figura: 'n-50 → 32' },
      E('Escreva o 20 em hexa.', ['14', '20', '1A'], 0, 'Isso! 1 pacote de 16 + 4 soltas.', 'Quantos pacotes de 16 cabem no 20? Sobra quanto?'),
      E('Escreva o 100 em hexa.', ['64', '100', '46'], 0, 'Isso! 6 × 16 = 96, sobram 4.', 'Cabem 6 pacotes de 16 (96).'),
      E('Escreva o 26 em hexa.', ['1A', '1B', '26'], 0, 'Isso! 16 + 10, e 10 é o A.', 'Sobram 10. Que símbolo vale 10?'),
    ] },
    { nome: 'Sem ajuda', micro: 'Ida e volta', ganho: 'Você vai e volta entre as bases', telas: [
      E('O hexa 2A vale quanto?', ['42', '210', '32'], 0, 'Isso! 32 + 10 = 42.', '2 pacotes = 32. A = 10.', 'n-2A'),
      H(8, 42, 'Mostre o número 42 (decimal) nas lâmpadas.', { ok: 'Isso! 42 = 2A: o 2 na esquerda e o A na direita.' }),
      E('Escreva o 255 em hexa.', ['FF', 'EE', '100'], 0, 'Isso! O maior byte.', 'Tudo aceso num byte é...'),
    ] },
    { nome: 'Desafio', micro: 'Três bases, um número', ganho: 'Medalha do hexadecimal', telas: [
      { tipo: 'conceito', nome: 'UM NÚMERO, 4 JEITOS', frase: 'O <b>65</b> (decimal) é <b>01000001</b> (binário), <b>101</b> (octal) e <b>41</b> (hexa). É o mesmo número!', figura: 'g4-01000001ps' },
      E('A letra A é guardada como 65. Escreva o 65 em hexa.', ['41', '65', 'A'], 0, 'Isso! 4 × 16 + 1 = 65.', 'Quantos pacotes de 16 cabem no 65?'),
      H(8, 0x41, 'Mostre o hexa 41.'),
      E('Qual destes NÃO é o número 255?', ['FF (hexa)', '377 (octal)', '200 (decimal)'], 2, 'Isso! FF e 377 (octal) são o 255. O 200 é outro número.', 'Converta cada um: FF = 15 × 16 + 15.'),
    ] },
  ],
};
