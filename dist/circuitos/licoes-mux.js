// Módulo 8: escolher e decodificar (4 blocos de 5 fases).
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const T = (instr, n, f, rot, dadas, figura, ok, erro) => ({ tipo: 'tabela', n, f, rot, dadas, figura, instr, ok, erro });
const S = (instr, d, extra = {}) => ({ tipo: 'seg', instr, d, ok: `Isso! Esse é o ${d}.`, erro: 'Compare com o número de verdade. Faltou ou sobrou algum risquinho.', ...extra });

// peças
const ch = (id, v, y, rotulo, s = 1) => ({ id, tipo: 'chave', x: 150, y, v, rotulo, s });
const L = (id, y, rotulo, s) => ({ id, tipo: 'luz', x: 760, y, rotulo, ...(s ? { s } : {}) });
const bloco = (bloco, extra = {}) => ({ id: 'm', tipo: 'bloco', bloco, x: 470, y: 190, ...extra });
// MUX: canal 0, canal 1 e a chave que escolhe
const muxC = (e0, e1, esc, rot = ['canal 0', 'canal 1', 'tela']) => ({ nos: [ch('e0', e0, 70, rot[0], 0.8), ch('e1', e1, 190, rot[1], 0.8), ch('esc', esc, 310, 'escolhe', 0.8), bloco('mux'), L('l', 190, rot[2])], fios: [['e0', 'm', 0], ['e1', 'm', 1], ['esc', 'm', 2], ['m', 'l']] });
// decodificador: 2 bits viram 4 luzes
const decC = (a = 0, b = 0, rot = ['luz']) => ({ nos: [ch('a', a, 110, 'A (vale 2)'), ch('b', b, 270, 'B (vale 1)'), bloco('dec'), ...[0, 1, 2, 3].map(k => ({ id: 'l' + k, tipo: 'luz', x: 700, y: [96, 159, 221, 284][k], rotulo: `${rot[0]} ${k}`, s: 0.55 }))], fios: [['a', 'm', 0], ['b', 'm', 1], ...[0, 1, 2, 3].map(k => [`m:${k}`, 'l' + k])] });
// display com 4 chaves (8, 4, 2, 1)
const dispC = (bits = '0000') => ({ nos: [...[0, 1, 2, 3].map(k => ch('b' + k, Number(bits[k]), 60 + k * 82, ['8', '4', '2', '1'][k], 0.62)), { id: 'd', tipo: 'display', x: 720, y: 180, caixa: true }], fios: [0, 1, 2, 3].map(k => ['b' + k, 'd', k]) });
// codificador: 4 teclas viram 2 bits
const codC = () => ({ nos: [...[0, 1, 2, 3].map(k => ch('t' + k, 0, 60 + k * 82, 'tecla ' + k, 0.62)), bloco('cod', { w: 190 }), L('c2', 128, 'casa 2', 0.7), L('c1', 252, 'casa 1', 0.7)], fios: [...[0, 1, 2, 3].map(k => ['t' + k, 'm', k]), ['m:0', 'c2'], ['m:1', 'c1']], exclusivas: true });
// comparador de 1 bit
const compC = (a = 0, b = 0) => ({ nos: [ch('a', a, 110, 'A'), ch('b', b, 270, 'B'), bloco('comp'), L('g', 110, 'A > B', 0.6), L('q', 190, 'A = B', 0.6), L('p', 270, 'A < B', 0.6)], fios: [['a', 'm', 0], ['b', 'm', 1], ['m:0', 'g'], ['m:1', 'q'], ['m:2', 'p']] });
const so = (e, id) => ['l0', 'l1', 'l2', 'l3'].every(k => e.val[k] === (k === id ? 1 : 0));

export const MODULO_MUX = {
  id: 'mux', titulo: 'Multiplexador', historia: 'O controle da TV', capa: 'mux',
  fases: [
    { nome: 'Conheça', micro: 'Escolher o canal', ganho: 'Você usou um MUX', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Uma TV, vários canais.', cena: 'tv', legenda: 'Os canais chegam todos juntos. O controle escolhe qual aparece na tela.' },
        { titulo: 'No circuito, é uma caixa que escolhe.', cena: 'muxCaixa', legenda: 'Duas entradas chegam. A chave "escolhe" decide qual passa para a saída.' },
      ] },
      { tipo: 'conceito', nome: 'MULTIPLEXADOR (MUX: escolhe qual entrada passa)', frase: 'Com <b>escolhe = 0</b>, passa a entrada E0 (entrada 0). Com <b>escolhe = 1</b>, passa a E1. A outra fica de fora.', figura: 'c-mux' },
      { tipo: 'toque', instr: 'O canal 1 está ligado, mas a tela está apagada. Mude o "escolhe".', circ: muxC(0, 1, 0), mao: 'esc', alvo: e => e.val.l === 1, ok: 'Isso! Com escolhe = 1, o canal 1 aparece na tela.' },
    ] },
    { nome: 'Faça igual', micro: 'Voltar ao canal 0', ganho: 'Você trocou de canal', telas: [
      { tipo: 'toque', instr: 'Agora volte para o canal 0.', circ: muxC(1, 0, 1), mao: 'esc', alvo: e => e.val.esc === 0, ok: 'Isso! O canal 0 voltou para a tela.' },
      E('Com escolhe = 1, quem passa?', ['E0 (canal 0)', 'E1 (canal 1)'], 1, 'Isso! 1 escolhe o canal 1.', 'O número do "escolhe" é o número do canal.', { circ: muxC(0, 1, 1) }),
      E('E a entrada que não foi escolhida?', ['Fica de fora', 'Soma com a outra'], 0, 'Isso! Só uma passa por vez.', 'O MUX deixa passar só uma.'),
    ] },
    { nome: 'Varie', micro: 'A tabela do MUX', ganho: 'Você fez a tabela do MUX', telas: [
      T('Complete: o que sai na tela?', 3, e => (e[2] ? e[1] : e[0]), ['E0', 'E1', 'escolhe', 'tela'], [0, 1, 2, 3], 'c-mux', 'Isso! Com esc = 1, a tela copia o E1.', 'Olhe o esc. Se for 1, copie o E1. Se for 0, copie o E0.'),
      { tipo: 'toque', instr: 'Acenda a tela sem mexer no "escolhe".', circ: muxC(0, 0, 1), alvo: e => e.val.l === 1 && e.val.esc === 1, ok: 'Isso! Com escolhe = 1, ligar o canal 1 acende a tela.' },
    ] },
    { nome: 'Sem ajuda', micro: 'Do jeito certo', ganho: 'Você controla o MUX', telas: [
      { tipo: 'toque', instr: 'Acenda a tela usando o canal 0.', circ: muxC(0, 1, 1), alvo: e => e.val.l === 1 && e.val.esc === 0 && e.val.e0 === 1, ok: 'Isso! Canal 0 ligado e escolhido.' },
      E('Canal 0 = 1, canal 1 = 0, escolhe = 1. A tela fica...', ['Acesa', 'Apagada'], 1, 'Isso! O canal 1 está escolhido, e ele está em 0.', 'Qual canal está escolhido? Ele está ligado?'),
      E('O MUX é como...', ['o controle da TV', 'uma lâmpada'], 0, 'Isso! Ele escolhe o que aparece.', 'O MUX escolhe uma entrada.'),
    ] },
    { nome: 'Desafio', micro: 'Videogame ou TV', ganho: 'Medalha do MUX', telas: [
      { tipo: 'historia', cena: 'tv', texto: 'Na sala tem um videogame (E0) e uma antena de TV (E1). Os dois ligados na mesma tela.', destaque: 'O "escolhe" decide quem aparece.' },
      { tipo: 'toque', instr: 'Hora do videogame! A tela deve mostrar o E0.', circ: muxC(1, 0, 1, ['videogame', 'antena', 'tela']), mao: 'esc', alvo: e => e.val.esc === 0 && e.val.l === 1, ok: 'Isso! Escolhe = 0: videogame na tela.' },
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'O MUX NA CPU', frase: 'Dentro do processador, o MUX escolhe <b>de onde vem</b> o número: da memória (onde ele fica guardado) ou da conta que acabou de ser feita. Ele aparece de novo no módulo 15.', figura: 'c-mux' },
    ] },
  ],
};

export const MODULO_DEC = {
  id: 'dec', titulo: 'Decodificador', historia: 'Qual luz acende', capa: 'mux',
  fases: [
    { nome: 'Conheça', micro: 'O painel do elevador', ganho: 'Você usou um decodificador', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'O elevador mostra o andar.', cena: 'elevador', legenda: 'Ele sabe o andar como um número. Mas no painel, só UMA luz acende.' },
        { titulo: 'Um número vira uma luz.', cena: 'decCaixa', legenda: 'Entram 2 bits. Sai uma luz acesa, só a do número que chegou.' },
      ] },
      { tipo: 'conceito', nome: 'DECODIFICADOR (transforma um número numa luz só)', frase: 'O número em binário entra. Das 4 saídas, só <b>uma</b> acende: a do número. 10 é 2, então acende a luz 2.', figura: 'b-10p' },
      { tipo: 'toque', instr: 'Acenda a luz 3.', circ: decC(0, 0), alvo: e => so(e, 'l3'), ok: 'Isso! 11 = 3. Só a luz 3 acende.' },
    ] },
    { nome: 'Faça igual', micro: 'Cada número, uma luz', ganho: 'Você acendeu cada luz', telas: [
      { tipo: 'toque', instr: 'Acenda a luz 2.', circ: decC(0, 0), alvo: e => so(e, 'l2'), ok: 'Isso! 10 em binário é 2.' },
      { tipo: 'toque', instr: 'Acenda a luz 1.', circ: decC(1, 1), alvo: e => so(e, 'l1'), ok: 'Isso! 01 em binário é 1.' },
      E('A = 0 e B = 0. Qual luz acende?', ['Nenhuma', 'A luz 0', 'A luz 3'], 1, 'Isso! 00 = 0: acende a luz 0.', 'Lembre: sempre acende uma. 00 é o número 0.'),
    ] },
    { nome: 'Varie', micro: 'Por dentro', ganho: 'Você viu a AND dentro do decodificador', telas: [
      T('Complete a tabela da luz 2.', 2, e => e[0] & (1 - e[1]), ['A', 'B', 'luz 2'], [0], 'b-10p', 'Isso! Só acende com A = 1 e B = 0.', 'A luz 2 só acende quando o número é 10.'),
      E('Quantas luzes acendem de cada vez?', ['Uma', 'Duas', 'Todas'], 0, 'Isso! Sempre uma só.', 'Cada número tem a sua luz.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Sem olhar', ganho: 'Você decodifica de cabeça', telas: [
      E('Para acender a luz 1, A e B devem ser:', ['A = 0, B = 1', 'A = 1, B = 0', 'A = 1, B = 1'], 0, 'Isso! 01 = 1.', 'A vale 2 e B vale 1. Quanto dá 1?'),
      { tipo: 'toque', instr: 'Acenda a luz 0.', circ: decC(1, 1), alvo: e => so(e, 'l0'), ok: 'Isso! 00 em binário é 0.' },
      E('Com 3 bits, quantas luzes o decodificador teria?', ['3', '6', '8'], 2, 'Isso! 3 bits contam de 0 a 7: 8 luzes.', 'Lembre da tabela de 3 entradas: 8 linhas.'),
    ] },
    { nome: 'Desafio', micro: 'O elevador', ganho: 'Medalha do decodificador', telas: [
      { tipo: 'historia', cena: 'elevador', texto: 'O elevador tem 4 andares: 0, 1, 2 e 3. O número do andar chega em binário.', destaque: 'O decodificador acende a luz do andar certo.' },
      { tipo: 'toque', instr: 'Leve o elevador ao andar 3.', circ: decC(0, 1, ['andar']), alvo: e => so(e, 'l3'), ok: 'Isso! Andar 3 = 11.' },
      { tipo: 'toque', instr: 'Agora desça para o térreo (andar 0).', circ: decC(1, 1, ['andar']), alvo: e => so(e, 'l0'), ok: 'Isso! Térreo = 00.' },
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'O DECODIFICADOR NA CPU', frase: 'Na CPU, o decodificador lê a ordem (somar, guardar, mostrar) e <b>acende só o fio dela</b>.', figura: 'b-10p' },
    ] },
  ],
};

export const MODULO_SEG7 = {
  id: 'seg7', titulo: 'Display de 7 segmentos', historia: 'Os números do relógio', capa: 'mux',
  fases: [
    { nome: 'Conheça', micro: 'Sete risquinhos', ganho: 'Você formou o 1', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'O relógio do micro-ondas.', cena: 'relogio', legenda: 'Os números são feitos de risquinhos acesos.' },
        { titulo: 'O mostrador tem 7 risquinhos.', cena: 'segmentos', legenda: 'Eles têm nomes: a, b, c, d, e, f e g. Acendendo alguns, aparece o número.' },
      ] },
      { tipo: 'conceito', nome: 'DISPLAY DE 7 SEGMENTOS (7 risquinhos que formam números)', frase: 'Cada risquinho é um <b>LED</b> (uma luzinha). Acesos juntos, formam um número.', figura: 'seg-8' },
      S('Acenda os risquinhos para formar o 1.', 1, { letras: true, figura: 'seg-1' }),
    ] },
    { nome: 'Faça igual', micro: 'Copie o número', ganho: 'Você formou o 7 e o 4', telas: [
      S('Forme o 7.', 7, { letras: true, figura: 'seg-7' }),
      S('Forme o 4.', 4, { letras: true, figura: 'seg-4' }),
      E('Quantos risquinhos o 8 acende?', ['5', '6', '7'], 2, 'Isso! O 8 acende todos.', 'O 8 usa todos os risquinhos.', { figura: 'seg-8' }),
    ] },
    { nome: 'Varie', micro: 'Números com curva', ganho: 'Você formou o 2 e o 3', telas: [
      S('Forme o 2.', 2, { letras: true, figura: 'seg-2' }),
      S('Forme o 3.', 3, { letras: true, figura: 'seg-3' }),
      E('Que número é este?', ['5', '2', '6'], 0, 'Isso! É o 5.', 'Olhe o risquinho de cima e o de baixo.', { figura: 'seg-5' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Sem modelo', ganho: 'Você forma números sem modelo', telas: [
      S('Forme o 0, sem modelo.', 0),
      S('Forme o 9, sem modelo.', 9),
      E('Qual número usa menos risquinhos?', ['1', '7', '4'], 0, 'Isso! O 1 usa só 2.', 'Conte: o 1 usa b e c.'),
    ] },
    { nome: 'Desafio', micro: 'Do binário ao display', ganho: 'Medalha do display', telas: [
      { tipo: 'conceito', nome: 'O DECODIFICADOR DO DISPLAY', frase: 'Um decodificador especial transforma o número em binário nos risquinhos certos. Você mexe em 4 bits e o display mostra o número.', figura: 'seg-5' },
      { tipo: 'toque', instr: 'Faça o display mostrar 5.', circ: dispC('0000'), alvo: e => e.val.d === 5, ok: 'Isso! 0101 = 5.' },
      { tipo: 'toque', instr: 'Agora mostre o 9.', circ: dispC('0000'), alvo: e => e.val.d === 9, ok: 'Isso! 1001 = 9.' },
      { tipo: 'toque', instr: 'Desafio: mostre o A do hexadecimal (contar até 15 usando letras): A = 10.', circ: dispC('0000'), alvo: e => e.val.d === 10, ok: 'Isso! 1010 = A. O display também mostra hexa!' },
    ] },
  ],
};

export const MODULO_CODCOMP = {
  id: 'codcomp', titulo: 'Codificador e comparador', historia: 'Teclas e balanças', capa: 'mux',
  fases: [
    { nome: 'Conheça', micro: 'A tecla vira número', ganho: 'Você usou um codificador', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Você aperta uma tecla.', cena: 'teclado', legenda: 'O computador não recebe a tecla: recebe um número em binário.' },
      ] },
      { tipo: 'conceito', nome: 'CODIFICADOR (o contrário do decodificador)', frase: 'Ele recebe <b>uma tecla</b> pressionada e devolve o <b>número</b> dela em binário. A tecla 2 vira 10.', figura: 'b-10p' },
      { tipo: 'toque', instr: 'Aperte a tecla 2 (ligue a chave dela).', circ: codC(), mao: 't2', alvo: e => e.val.t2 === 1 && e.val.c2 === 1 && e.val.c1 === 0, ok: 'Isso! Tecla 2 virou 10.' },
    ] },
    { nome: 'Faça igual', micro: 'Outras teclas', ganho: 'Você codificou 3 teclas', telas: [
      { tipo: 'toque', instr: 'Aperte a tecla 3.', circ: codC(), alvo: e => e.val.t3 === 1 && e.val.c2 === 1 && e.val.c1 === 1, ok: 'Isso! Tecla 3 virou 11.' },
      E('A tecla 1 vira qual número?', ['01', '10', '11'], 0, 'Isso! 1 em binário é 01.', 'A casa 2 apaga e a casa 1 acende.', { figura: 'b-01p' }),
    ] },
    { nome: 'Varie', micro: 'Quem é maior?', ganho: 'Você usou o comparador', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'A balança compara dois pesos.', cena: 'balanca', legenda: 'Ela mostra quem é maior, ou se os dois são iguais.' },
      ] },
      { tipo: 'conceito', nome: 'COMPARADOR (diz quem é maior)', frase: 'Ele recebe A e B e acende <b>uma</b> de três luzes: A&nbsp;&gt;&nbsp;B (A maior), A&nbsp;=&nbsp;B (iguais) ou A&nbsp;&lt;&nbsp;B (B maior).', figura: 'balanca' },
      { tipo: 'toque', instr: 'Faça a luz A > B acender.', circ: compC(0, 0), mao: 'a', alvo: e => e.val.g === 1, ok: 'Isso! A = 1 e B = 0: A é maior.' },
    ] },
    { nome: 'Sem ajuda', micro: 'As três luzes', ganho: 'Você comparou sem ajuda', telas: [
      { tipo: 'toque', instr: 'Faça a luz A < B acender.', circ: compC(1, 0), alvo: e => e.val.p === 1, ok: 'Isso! B é maior.' },
      T('Complete a tabela da luz A > B (A ligado E B desligado).', 2, e => e[0] & (1 - e[1]), ['A', 'B', 'A > B'], [], 'balanca', 'Isso! Só com A em 1 e B em 0.', 'A só é maior quando A = 1 e B = 0.'),
      E('A = 1 e B = 1. Qual luz acende?', ['A > B', 'A = B', 'A < B'], 1, 'Isso! São iguais.', 'Os dois valem 1.'),
    ] },
    { nome: 'Desafio', micro: 'Comparar 4 bits', ganho: 'Medalha do comparador', telas: [
      { tipo: 'calc', n: 4, modo: 'ula', op: 1, semOp: true, instr: 'Agora com 4 bits, na ULA (parte da CPU que faz contas): faça A maior que B.', alvo: c => c.op === 1 && c.a > c.b, sol: { a: '0010', b: '0001', op: 1 }, ok: 'Isso! A ULA usa um comparador assim.', erro: '' },
      E('Para comparar 4 bits, por onde começar?', ['Pelo bit da esquerda (o que vale mais)', 'Pelo bit da direita'], 0, 'Isso! Quem tiver 1 primeiro, da esquerda, é maior.', 'Pense: 1000 e 0111. Qual bit decide?'),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'ESCOLHER E DECODIFICAR', frase: '<b>MUX</b> escolhe. <b>Decodificador</b> acende uma luz. <b>Codificador</b> faz o contrário. <b>Comparador</b> diz quem é maior. Todos estão dentro da CPU.', figura: 'resumo8' },
    ] },
  ],
};
