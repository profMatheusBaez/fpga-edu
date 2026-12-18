// Módulo 5: tabela verdade e expressões (4 blocos de 5 fases).
const b = v => `<span class="nbar">${v}</span>`; // barra em cima = NOT
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const maioria = e => (e[0] + e[1] + e[2] >= 2 ? 1 : 0);
const T3 = (instr, f, rot, dadas, ok, erro, figura = 'votos') => ({ tipo: 'tabela', n: 3, f, rot, dadas, instr, ok, erro, figura });

// peças de circuito
const ch = (id, v, y, rotulo, s = 1) => ({ id, tipo: 'chave', x: 150, y, v, rotulo, s });
const P = (porta, id, x, y, s = 0.85) => ({ id, tipo: 'porta', porta, x, y, s });
const N = (id, x, y, s = 0.8) => ({ id, tipo: 'not', x, y, s });
const luz = (rotulo = '') => ({ id: 'l', tipo: 'luz', x: 760, y: 190, rotulo });
// A · B̄
const aNotB = (a = 1, c = 0, fios = 4) => ({ nos: [ch('a', a, 110, 'A'), ch('b', c, 270, 'B'), N('n', 370, 270), P('and', 'g', 520, 190), luz()], fios: [['a', 'g', 0], ['b', 'n'], ['n', 'g', 1], ['g', 'l']].slice(0, fios) });
// Ā + B
const notAoB = (a = 1, c = 0, fios = 4) => ({ nos: [ch('a', a, 110, 'A'), ch('b', c, 270, 'B'), N('n', 370, 110), P('or', 'g', 520, 190), luz()], fios: [['a', 'n'], ['n', 'g', 0], ['b', 'g', 1], ['g', 'l']].slice(0, fios) });
// (A · B) + C
const abC = (a = 0, c2 = 0, c = 0, fios = 6) => ({ nos: [ch('a', a, 70, 'A', 0.8), ch('b', c2, 190, 'B', 0.8), ch('c', c, 310, 'C', 0.8), P('and', 'g1', 380, 130), P('or', 'g2', 540, 210), luz()],
  fios: [['a', 'g1', 0], ['b', 'g1', 1], ['g1', 'g2', 0], ['c', 'g2', 1], ['g2', 'l']].slice(0, fios) });
// NOT (A · B)
const nAB = (a = 1, c = 1, fios = 4) => ({ nos: [ch('a', a, 110, 'A'), ch('b', c, 270, 'B'), P('and', 'g', 380, 190), N('n', 545, 190), luz()], fios: [['a', 'g', 0], ['b', 'g', 1], ['g', 'n'], ['n', 'l']].slice(0, fios) });

export const MODULO_TAB3 = {
  id: 'tab3', titulo: 'Tabela com 3 entradas', historia: 'A votação do cinema', capa: 'tabela',
  fases: [
    { nome: 'Conheça', micro: 'Três amigos votam', ganho: 'Você montou uma tabela de 8 linhas', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Três amigos decidem: cinema ou não?', cena: 'votacao', legenda: 'Se 2 ou mais quiserem, eles vão. Isso é a maioria.' },
        { titulo: 'Quantos jeitos de votar?', cena: 'jeitos', legenda: 'Com 2 chaves são 4 jeitos. Com 3 chaves são 8: é só contar em binário.' },
      ] },
      { tipo: 'conceito', nome: 'TABELA VERDADE (lista de todos os jeitos)', frase: 'A tabela verdade mostra <b>todos</b> os jeitos das entradas e o que sai em cada um. Com 3 entradas, são <b>8 linhas</b>.', figura: 'votos' },
      T3('Complete: eles vão ao cinema?', maioria, ['Ana', 'Bia', 'Caio', 'vão?'], [0, 1, 2, 4], 'Isso! 2 ou mais "quero" = vão.', 'Conte os 1 da linha. 2 ou mais = 1.'),
      E('Quantas linhas tem uma tabela de 3 entradas?', ['3', '6', '8'], 2, 'Isso! 2 × 2 × 2 = 8.', 'Cada entrada a mais dobra: 2, 4, 8...'),
    ] },
    { nome: 'Faça igual', micro: 'Contar em binário', ganho: 'Você nunca esquece uma linha', telas: [
      { tipo: 'conceito', nome: 'AS LINHAS CONTAM EM BINÁRIO', frase: 'As linhas da tabela vão de <b>000</b> até <b>111</b>, contando: 0, 1, 2... até 7. Assim nenhuma fica de fora.', figura: 'b-111ps' },
      E('Que linha vem depois de 011?', ['100', '012', '110'], 0, 'Isso! 3 + 1 = 4 = 100.', 'Conte em binário: 011 é o 3.'),
      T3('Tabela do "todos querem" (AND de 3).', e => e[0] & e[1] & e[2], ['Ana', 'Bia', 'Caio', 'todos?'], [0, 1, 2, 3], 'Isso! Só a última linha: 111.', 'Só sai 1 quando os TRÊS são 1.'),
      E('Quantas linhas para 4 entradas?', ['8', '12', '16'], 2, 'Isso! 2 × 2 × 2 × 2 = 16.', 'Dobre o 8.'),
    ] },
    { nome: 'Varie', micro: 'Alguém quer?', ganho: 'Você fez a tabela do OR de 3', telas: [
      T3('Tabela do "alguém quer" (OR de 3).', e => e[0] | e[1] | e[2], ['Ana', 'Bia', 'Caio', 'alguém?'], [4, 5, 6, 7], 'Isso! Só 000 dá 0.', 'Basta UM 1 para sair 1.'),
      E('Na maioria, a linha 101 dá:', ['1', '0'], 0, 'Isso! Ana e Caio querem: 2 votos.', 'Conte os 1: 1, 0, 1.'),
      T3('De novo a maioria, agora com menos ajuda.', maioria, ['Ana', 'Bia', 'Caio', 'vão?'], [0, 7], 'Isso!', 'Conte os 1 de cada linha.'),
    ] },
    { nome: 'Sem ajuda', micro: 'A tabela inteira', ganho: 'Tabela de 8 linhas sem ajuda', telas: [
      T3('Maioria, sem nenhuma ajuda.', maioria, ['Ana', 'Bia', 'Caio', 'vão?'], [], 'Isso! 4 linhas dão 1.', '2 ou mais "quero" = 1.'),
      E('Quantas linhas da maioria dão 1?', ['3', '4', '5'], 1, 'Isso! 011, 101, 110 e 111.', 'Procure as linhas com dois ou três 1: 011, 101...', { figura: 'votos' }),
    ] },
    { nome: 'Desafio', micro: 'O alarme de 3 sensores', ganho: 'Medalha da tabela verdade', telas: [
      { tipo: 'historia', cena: 'alarme3', texto: 'Um alarme tem 3 sensores: A (chave ligada), B (porta) e C (janela).', destaque: 'Ele toca se A estiver ligado E (a porta OU a janela abrir).' },
      T3('Alarme: A E (B OU C).', e => e[0] & (e[1] | e[2]), ['A', 'B', 'C', 'toca?'], [0, 1, 2, 3], 'Isso! Só toca com A = 1 e mais um.', 'Se A for 0, não toca. Se A for 1, precisa de B ou C.', 'x-A E (B OU C)'),
      E('Com A = 1, B = 0 e C = 0, toca?', ['Toca', 'Não toca'], 1, 'Isso! Falta B ou C.', 'A está em 1. B OU C está em 1?'),
    ] },
  ],
};

export const MODULO_EXPR = {
  id: 'expr', titulo: 'Expressões', historia: 'O circuito em poucos símbolos', capa: 'tabela',
  fases: [
    { nome: 'Conheça', micro: 'E vira ponto', ganho: 'Você escreveu A · B', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Receita comprida, conta curta.', cena: 'bolo', legenda: 'Em vez de frases, a gente escreve com símbolos. Fica curtinho.' },
        { titulo: 'O circuito também vira conta.', cena: 'circExpr', legenda: 'A AND vira um ponto: A · B (lê-se "A e B").' },
      ] },
      { tipo: 'conceito', nome: 'EXPRESSÃO (o circuito escrito como conta)', frase: 'A <b>AND</b> se escreve com um ponto: <b>A · B</b>. É como a vezes: só dá 1 se os dois forem 1.', figura: 'x-A · B' },
      E('1 · 1 = ?', ['1', '0', '2'], 0, 'Isso! Igual a 1 × 1.', 'É como multiplicar.', { figura: 'p-and-11q' }),
      E('1 · 0 = ?', ['1', '0'], 1, 'Isso! 1 × 0 = 0.', 'Multiplique.', { figura: 'p-and-10q' }),
      E('Qual expressão é a AND?', ['A · B', 'A + B'], 0, 'Isso! O ponto é a AND.', 'A AND é o ponto.', { figura: 'p-and' }),
    ] },
    { nome: 'Faça igual', micro: 'OU vira mais', ganho: 'Você escreveu A + B', telas: [
      { tipo: 'conceito', nome: 'A + B (lê-se "A ou B")', frase: 'A <b>OR</b> se escreve com um mais: <b>A + B</b>. Mas cuidado: aqui <b>1 + 1 = 1</b>, porque a luz não acende "duas vezes".', figura: 'x-A + B' },
      E('1 + 0 = ?', ['1', '0'], 0, 'Isso! Basta um.', 'É uma OR: basta uma em 1.', { figura: 'p-or-10q' }),
      E('Na lógica, 1 + 1 = ?', ['1', '2', '10'], 0, 'Isso! A luz já está acesa: continua 1.', 'Na OR não tem 2: é acesa ou apagada.', { figura: 'p-or-11q' }),
      E('Qual expressão é a OR?', ['A · B', 'A + B'], 1, 'Isso! O mais é a OR.', 'A OR é o mais.', { figura: 'p-or' }),
    ] },
    { nome: 'Varie', micro: 'A barra é o NOT', ganho: `Você escreveu ${'Ā'}`, telas: [
      { tipo: 'conceito', nome: 'BARRA EM CIMA = NOT', frase: `Uma <b>barra em cima</b> quer dizer o contrário: <span class="expr">${b('A')}</span> (lê-se "não A") vale 0 quando A vale 1.`, figura: 'x-~A' },
      E(`Se A = 1, quanto vale ${b('A')}?`, ['1', '0'], 1, 'Isso! A barra inverte.', 'A barra é o NOT.', { figura: 'c-1not' }),
      E(`Se A = 0 e B = 1, quanto vale ${b('A')} · B?`, ['1', '0'], 0, `Isso! ${b('A')} = 1, e 1 · 1 = 1.`, 'Primeiro inverta o A. Depois faça a AND.'),
      E(`Qual expressão é a NAND?`, [[`<span class="expr">${b('A · B')}</span>`, 'txt'], [`<span class="expr">${b('A')} · B</span>`, 'txt']], 0, 'Isso! A barra cobre tudo: o contrário da AND inteira.', 'NAND = NOT da AND inteira.', { figura: 'p-nand' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Calcular a expressão', ganho: 'Você calcula expressões', telas: [
      { tipo: 'conceito', nome: 'PRIMEIRO O PONTO, DEPOIS O MAIS', frase: 'Igual na matemática: em 2 × 3 + 1, a vezes vem antes. Em A · B + C, faça <b>A · B primeiro</b>. O que está entre <b>parênteses</b> vem antes de tudo.', figura: 'x-A · B + C' },
      E('A = 1, B = 0, C = 1. Quanto vale A · B + C?', ['1', '0'], 0, 'Isso! A · B = 0, e 0 + 1 = 1.', 'Primeiro o ponto, depois o mais (como na matemática).'),
      E(`A = 1, B = 1. Quanto vale ${b('A')} + ${b('B')}?`, ['1', '0'], 1, 'Isso! 0 + 0 = 0.', 'Inverta cada um primeiro.'),
      E('A = 0, B = 1, C = 1. Quanto vale A · (B + C)?', ['1', '0'], 1, 'Isso! A = 0 zera tudo.', 'Qualquer coisa vezes 0 é...'),
    ] },
    { nome: 'Desafio', micro: 'Frase → expressão', ganho: 'Medalha das expressões', telas: [
      E('"Acende se a porta estiver aberta E for noite." (P = porta, N = noite)', ['P · N', 'P + N'], 0, 'Isso! E = ponto.', '"E" vira ponto.'),
      E('"Toca se apertar o botão da frente OU o de trás." (F = frente, T = trás)', ['F · T', 'F + T'], 1, 'Isso! OU = mais.', '"OU" vira mais.'),
      E(`"Liga se NÃO estiver chovendo." (C = chuva)`, [[`<span class="expr">${b('C')}</span>`, 'txt'], ['<span class="expr">C</span>', 'txt']], 0, 'Isso! NÃO = barra.', '"NÃO" vira barra.'),
      E(`"Abre se tiver o cartão E NÃO estiver trancado." (C = cartão, T = trancado)`, [[`<span class="expr">C · ${b('T')}</span>`, 'txt'], [`<span class="expr">C + ${b('T')}</span>`, 'txt'], ['<span class="expr">C · T</span>', 'txt']], 0, 'Isso! E vira ponto, NÃO vira barra.', 'Junte as duas regras: ponto e barra.'),
    ] },
  ],
};

export const MODULO_C2E = {
  id: 'c2e', titulo: 'Do circuito à expressão', historia: 'Ler o circuito', capa: 'tabela',
  fases: [
    { nome: 'Conheça', micro: 'Siga os fios', ganho: 'Você leu um circuito', telas: [
      { tipo: 'conceito', nome: 'LER DA ESQUERDA PARA A DIREITA', frase: 'Comece nas <b>entradas</b> e siga os fios. Cada peça vira um símbolo: NOT = barra, AND = ponto, OR = mais.', figura: 'x-A · ~B' },
      E('Que expressão é este circuito?', [[`<span class="expr">A · ${b('B')}</span>`, 'txt'], ['<span class="expr">A · B</span>', 'txt'], [`<span class="expr">A + ${b('B')}</span>`, 'txt']], 0, 'Isso! O B passa por um NOT e depois vai na AND.', 'O B passa pelo NOT antes de chegar na AND.', { circ: aNotB() }),
      E('Que expressão é este circuito?', [[`<span class="expr">${b('A')} + B</span>`, 'txt'], [`<span class="expr">${b('A')} · B</span>`, 'txt']], 0, 'Isso! NOT no A, depois OR.', 'A peça do meio é uma OR: mais.', { circ: notAoB() }),
    ] },
    { nome: 'Faça igual', micro: 'Duas portas seguidas', ganho: 'Você leu circuitos de 3 entradas', telas: [
      E('Que expressão é este circuito?', ['<span class="expr">A · B + C</span>', '<span class="expr">A + B · C</span>'], 0, 'Isso! A e B entram na AND; o resultado e o C entram na OR.', 'Quem entra na AND? E na OR?', { circ: abC() }),
      { tipo: 'toque', instr: 'Acenda a luz mexendo só no C.', circ: abC(0, 0, 0), alvo: e => e.val.l === 1, mao: 'c', ok: 'Isso! A · B + C: o C sozinho já acende.' },
      { tipo: 'toque', instr: 'Agora deixe C em 0 e acenda com A e B.', circ: abC(0, 0, 0), alvo: e => e.val.l === 1 && e.val.c === 0 && e.mexeu >= 2, mao: 'a', ok: 'Isso! A · B = 1 também acende.' },
    ] },
    { nome: 'Varie', micro: 'A barra que cobre tudo', ganho: 'Você leu um NOT no final', telas: [
      E('Que expressão é este circuito?', [[`<span class="expr">${b('A · B')}</span>`, 'txt'], [`<span class="expr">${b('A')} · ${b('B')}</span>`, 'txt']], 0, 'Isso! O NOT vem depois da AND: a barra cobre tudo.', 'O NOT está no FIM, depois da AND.', { circ: nAB() }),
      { tipo: 'simnao', instr: 'A = 1 e B = 1. A luz acende?', circ: nAB(1, 1), esconde: 'l', zona: 'saida', certa: false, ok: 'Isso! A · B = 1, e a barra vira 0.', erro: 'Calcule A · B e depois inverta.' },
      { tipo: 'toque', instr: 'Apague a luz.', circ: nAB(0, 1), mao: 'a', alvo: e => e.val.l === 0, ok: `Isso! Só apaga com A · B = 1.` },
    ] },
    { nome: 'Sem ajuda', micro: 'Ler e calcular', ganho: 'Você lê e calcula sozinho', telas: [
      { tipo: 'simnao', instr: 'A = 0 e B = 0. Acende?', circ: aNotB(0, 0), esconde: 'l', zona: 'saida', certa: false, ok: 'Isso! A = 0 zera a AND.', erro: `A · ${b('B')}: com A em 0...` },
      { tipo: 'simnao', instr: 'A = 1 e B = 1. Acende?', circ: notAoB(1, 1), esconde: 'l', zona: 'saida', certa: true, ok: 'Isso! B = 1 já basta na OR.', erro: 'É uma OR: basta uma entrada em 1.' },
    ] },
    { nome: 'Desafio', micro: 'Circuito → tabela', ganho: 'Medalha da leitura', telas: [
      { tipo: 'tabela', n: 2, f: e => e[0] & (1 - e[1]), rot: ['A', 'B', 'sai'], dadas: [0], instr: `Complete a tabela de A · ${b('B')}.`, figura: 'x-A · ~B', ok: 'Isso! Só acende com A = 1 e B = 0.', erro: 'Inverta o B e faça a AND com o A.' },
      { tipo: 'tabela', n: 3, f: e => (e[0] & e[1]) | e[2], rot: ['A', 'B', 'C', 'sai'], dadas: [0, 1], instr: 'Complete a tabela de A · B + C.', figura: 'x-A · B + C', ok: 'Isso! C acende sozinho, ou A e B juntos.', erro: 'Sai 1 se C = 1, ou se A e B forem 1.' },
    ] },
  ],
};

export const MODULO_E2C = {
  id: 'e2c', titulo: 'Da expressão ao circuito', historia: 'Montar a partir da conta', capa: 'tabela',
  fases: [
    { nome: 'Conheça', micro: 'Cada símbolo, uma peça', ganho: `Você montou A · ${'B̄'}`, telas: [
      { tipo: 'conceito', nome: 'DA CONTA PARA AS PEÇAS', frase: 'Leia a expressão e pegue uma peça para cada símbolo: barra = NOT, ponto = AND, mais = OR.', figura: 'x-A · ~B' },
      { tipo: 'montar', instr: `Monte A · ${b('B')}: ligue o B no NOT.`, circ: aNotB(1, 0, 0), alvoFios: [['b', 'n']], mao: true, ok: `Agora o NOT faz o ${b('B')}.`, erro: 'Saia do pino da DIREITA da chave B.' },
      { tipo: 'montar', instr: 'Ligue o A e o NOT na AND.', circ: { ...aNotB(1, 0, 0), fios: [['b', 'n']] }, alvoFios: [['a', 'g', 0], ['n', 'g', 1]], mao: true, ok: 'As duas partes chegam na AND.', erro: 'A vai no pino de cima da AND, o NOT no de baixo.' },
      { tipo: 'montar', instr: 'Ligue a AND na luz.', circ: { ...aNotB(1, 0, 0), fios: [['b', 'n'], ['a', 'g', 0], ['n', 'g', 1]] }, alvoFios: [['g', 'l']], mao: true, ok: `A · ${b('B')} pronto!`, erro: 'Saia do pino da DIREITA da AND.' },
    ] },
    { nome: 'Faça igual', micro: 'Monte com OR', ganho: `Você montou ${'Ā'} + B`, telas: [
      { tipo: 'montar', instr: `Monte ${b('A')} + B. Comece pelo NOT do A.`, circ: notAoB(1, 0, 0), alvoFios: [['a', 'n']], mao: true, ok: `${b('A')} pronto.`, erro: 'A chave A vai no NOT.' },
      { tipo: 'montar', instr: 'Ligue o NOT e o B na OR, e a OR na luz.', circ: { ...notAoB(1, 0, 0), fios: [['a', 'n']] }, alvoFios: [['n', 'g', 0], ['b', 'g', 1], ['g', 'l']], mao: true, ok: `${b('A')} + B montado!`, erro: 'O NOT vai no pino de cima da OR, o B no de baixo.' },
      { tipo: 'toque', instr: 'Apague a luz.', circ: notAoB(0, 0), mao: 'a', alvo: e => e.val.l === 0, ok: 'Isso! Só apaga com A = 1 e B = 0.' },
    ] },
    { nome: 'Varie', micro: 'Duas portas', ganho: 'Você montou A · B + C', telas: [
      { tipo: 'montar', instr: 'Monte A · B + C: ligue A e B na AND.', circ: abC(0, 0, 0, 0), alvoFios: [['a', 'g1', 0], ['b', 'g1', 1]], mao: true, ok: 'A · B pronto.', erro: 'A e B vão na AND (a de cima).' },
      { tipo: 'montar', instr: 'Ligue a AND e o C na OR. Depois a OR na luz.', circ: abC(0, 0, 0, 2), alvoFios: [['g1', 'g2', 0], ['c', 'g2', 1], ['g2', 'l']], mao: true, ok: 'A · B + C montado!', erro: 'A AND vai no pino de cima da OR, o C no de baixo.' },
      { tipo: 'toque', instr: 'Acenda a luz sem usar o C.', circ: abC(0, 0, 0), alvo: e => e.val.l === 1 && e.val.c === 0, ok: 'Isso! A · B = 1.' },
    ] },
    { nome: 'Sem ajuda', micro: 'Monte sozinho', ganho: 'Você monta sem ajuda', telas: [
      { tipo: 'montar', instr: `Monte ${b('A · B')} inteiro.`, circ: nAB(1, 1, 0), alvoFios: [['a', 'g', 0], ['b', 'g', 1], ['g', 'n'], ['n', 'l']], mao: false, ok: 'Montado! É uma NAND feita de AND e NOT.', erro: 'A e B na AND, a AND no NOT, o NOT na luz.' },
      { tipo: 'montar', instr: `Monte A · ${b('B')} inteiro.`, circ: aNotB(1, 0, 0), alvoFios: [['b', 'n'], ['a', 'g', 0], ['n', 'g', 1], ['g', 'l']], mao: false, ok: 'Montado sem ajuda!', erro: 'B no NOT. A e NOT na AND. AND na luz.' },
    ] },
    { nome: 'Desafio', micro: 'Da frase ao circuito', ganho: 'Medalha da montagem', telas: [
      { tipo: 'historia', cena: 'jardim', texto: 'A luz do jardim deve acender se for noite E NÃO tiver ninguém em casa.', destaque: `Expressão: N · ${b('C')} (N = noite, C = casa)` },
      { tipo: 'montar', instr: `Monte N · ${b('C')}.`, circ: { nos: [ch('a', 1, 110, 'noite'), ch('b', 0, 270, 'casa'), N('n', 370, 270), P('and', 'g', 520, 190), luz('jardim')], fios: [] }, alvoFios: [['b', 'n'], ['a', 'g', 0], ['n', 'g', 1], ['g', 'l']], mao: false, ok: 'A luz do jardim funciona!', erro: 'Casa vai no NOT. Noite e o NOT vão na AND.' },
      { tipo: 'toque', instr: 'Chegou alguém em casa. O que acontece? Teste!', circ: { nos: [ch('a', 1, 110, 'noite'), ch('b', 0, 270, 'casa'), N('n', 370, 270), P('and', 'g', 520, 190), luz('jardim')], fios: [['b', 'n'], ['a', 'g', 0], ['n', 'g', 1], ['g', 'l']] }, alvo: e => e.val.b === 1, mao: 'b', ok: 'Isso! Com gente em casa, a luz do jardim apaga.' },
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'EXPRESSÃO = CIRCUITO = TABELA', frase: 'A mesma ideia tem 3 jeitos: a <b>expressão</b>, o <b>circuito</b> e a <b>tabela</b>. Quando formos programar a placa, vamos escrever a expressão!', figura: 'x-N · ~C' },
    ] },
  ],
};
