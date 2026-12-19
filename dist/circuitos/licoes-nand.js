// Módulo 4: NAND e NOR, as portas do contrário. Reaproveita as histórias do micro-ondas (AND) e do carro (OR).
const A = (v = 0, rotulo = 'A', y = 110) => ({ id: 'a', tipo: 'chave', x: 150, y, v, rotulo });
const B = (v = 0, rotulo = 'B', y = 270) => ({ id: 'b', tipo: 'chave', x: 150, y, v, rotulo });
const G = (porta, id = 'g', x = 450, y = 190) => ({ id, tipo: 'porta', porta, x, y });
const L = (rotulo = '') => ({ id: 'l', tipo: 'luz', x: 750, y: 190, rotulo });
const ligado = [['a', 'g', 0], ['b', 'g', 1], ['g', 'l']];
const circ = (porta, a, b, ra, rb, rl, luz = true) => ({ nos: [A(a, ra), B(b, rb), G(porta), ...(luz ? [L(rl)] : [])], fios: luz ? ligado : ligado.slice(0, 2) });
const N1 = (v = 1) => ({ id: 'a', tipo: 'chave', x: 150, y: 190, v, rotulo: 'A' });

export const MODULO_NAND = {
  id: 'nand', titulo: 'NAND e NOR', historia: 'As portas do contrário', capa: 'nandnor',
  fases: [
    { nome: 'Conheça', micro: 'NAND: o contrário do AND', ganho: 'Você conheceu a porta NAND', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Lembra do micro-ondas?', cena: 'microAndT', legenda: 'Tampa fechada E botão pressionado: ele liga. Isso é uma AND.' },
        { titulo: 'A luz "pode abrir" fica acesa...', cena: 'microNand0', legenda: 'Com a tampa aberta, o micro-ondas não liga. Então pode abrir: a luz fica acesa.' },
        { titulo: '...e apaga quando ele liga.', cena: 'microNand', legenda: 'Ela só apaga com as DUAS em 1. É o contrário da AND.' },
      ] },
      { tipo: 'conceito', nome: 'PORTA NAND (AND + NOT: o contrário do AND)', frase: 'A NAND <b>apaga</b> só quando as <b>duas</b> entradas são 1. No resto, fica acesa. A bolinha na ponta quer dizer "contrário".', figura: 'p-nand-11' },
      { tipo: 'toque', instr: 'Apague a luz "pode abrir".', circ: circ('nand', 0, 1, 'tampa', 'botão', 'pode abrir'), alvo: e => e.val.l === 0, mao: 'a',
        ok: 'Isso! Tampa fechada E botão pressionado: a luz apaga.' },
      { tipo: 'escolha', instr: 'Uma entrada em 1 e a outra em 0. A NAND acende?', figura: 'p-nand-10q', ops: [['Acende', 'luz1'], ['Apaga', 'luz0']], certa: 0,
        ok: 'Isso! Só apaga com as DUAS em 1.', erro: 'A NAND é o contrário da AND. A AND daria 0, então a NAND dá...' },
      { tipo: 'tabela', porta: 'nand', instr: 'Complete: quando a NAND acende?', dadas: [0, 1], ok: 'Isso! Só a última linha apaga.', erro: 'Pense na AND e inverta a resposta.' },
    ] },
    { nome: 'Faça igual', micro: 'NOR: o contrário do OR', ganho: 'Você conheceu a porta NOR', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Lembra da luz do carro?', cena: 'carroOr', legenda: 'Abriu QUALQUER porta, a luz de dentro acende. Isso é uma OR.' },
        { titulo: 'Agora a luz "pode andar".', cena: 'carroNor', legenda: 'Ela só acende quando NENHUMA porta está aberta. É o contrário da OR.' },
      ] },
      { tipo: 'conceito', nome: 'PORTA NOR (OR + NOT: o contrário do OR)', frase: 'A NOR só <b>acende</b> quando as <b>duas</b> entradas são 0. Basta uma em 1 para apagar.', figura: 'p-nor-00' },
      { tipo: 'toque', instr: 'Acenda a luz "pode andar": feche as portas.', circ: circ('nor', 1, 0, 'motorista', 'passageiro', 'pode andar'), alvo: e => e.val.l === 1, mao: 'a',
        ok: 'Isso! Nenhuma porta aberta: pode andar.' },
      { tipo: 'escolha', instr: 'Qual destes ACENDE a NOR?', ops: [['0 e 0', 'p-nor-00q'], ['1 e 0', 'p-nor-10q'], ['1 e 1', 'p-nor-11q']], certa: 0,
        ok: 'Isso! Só com as duas em 0.', erro: 'A NOR quer as duas em 0.' },
      { tipo: 'tabela', porta: 'nor', instr: 'Complete: quando a NOR acende?', dadas: [0], ok: 'Isso! Só a primeira linha acende.', erro: 'Basta UMA entrada em 1 para a NOR apagar.' },
    ] },
    { nome: 'Varie', micro: 'Monte uma NAND com AND e NOT', ganho: 'Você montou uma NAND com peças antigas', telas: [
      { tipo: 'conceito', nome: 'NAND = AND, DEPOIS NOT', frase: 'Uma AND seguida de um NOT faz o mesmo que uma NAND. A bolinha da NAND é o NOT grudado.', figura: 'p-nand' },
      { tipo: 'montar', instr: 'Ligue a AND no NOT.', circ: { nos: [A(1), B(1), G('and', 'g', 370, 190), { id: 'n', tipo: 'not', x: 545, y: 190 }, { id: 'l', tipo: 'luz', x: 750, y: 190 }], fios: [['a', 'g', 0], ['b', 'g', 1]] }, alvoFios: [['g', 'n']], mao: true,
        ok: 'Ligado! A resposta da AND entra no NOT.', erro: 'Saia do pino da DIREITA da AND e entre no NOT.' },
      { tipo: 'montar', instr: 'Agora ligue o NOT na luz.', circ: { nos: [A(1), B(1), G('and', 'g', 370, 190), { id: 'n', tipo: 'not', x: 545, y: 190 }, { id: 'l', tipo: 'luz', x: 750, y: 190 }], fios: [['a', 'g', 0], ['b', 'g', 1], ['g', 'n']] }, alvoFios: [['n', 'l']], mao: true,
        ok: 'Duas em 1, luz apagada: igualzinho à NAND!', erro: 'Saia do pino da DIREITA do NOT e vá até a luz.' },
      { tipo: 'simnao', instr: 'A em 1 e B em 0. A NAND acende?', circ: circ('nand', 1, 0, 'A', 'B', '', false), zona: 'saida', certa: true,
        ok: 'Acende! Só apaga com as duas em 1.', erro: 'A AND daria 0. O contrário de 0 é...' },
      { tipo: 'simnao', instr: 'A em 0 e B em 1. A NOR acende?', circ: circ('nor', 0, 1, 'A', 'B', '', false), zona: 'saida', certa: false,
        ok: 'Não acende! Uma entrada em 1 já apaga a NOR.', erro: 'A NOR só acende com as DUAS em 0.' },
    ] },
    { nome: 'Sem ajuda', micro: 'As duas tabelas inteiras', ganho: 'Você domina NAND e NOR', telas: [
      { tipo: 'tabela', porta: 'nand', instr: 'Tabela da NAND, sem ajuda.', ok: 'Isso! 1, 1, 1, 0.', erro: 'Só apaga com as duas em 1.' },
      { tipo: 'tabela', porta: 'nor', instr: 'Tabela da NOR, sem ajuda.', ok: 'Isso! 1, 0, 0, 0.', erro: 'Só acende com as duas em 0.' },
      { tipo: 'escolha', instr: 'Qual porta é o contrário da OR?', ops: [['NAND', 'p-nand'], ['NOR', 'p-nor'], ['XOR', 'p-xor']], certa: 1,
        ok: 'Isso! NOR = OR + NOT.', erro: 'Procure o símbolo da OR com a bolinha na ponta.' },
      { tipo: 'toque', instr: 'Deixe a NAND apagada.', circ: circ('nand', 0, 0, 'A', 'B', 'luz'), alvo: e => e.val.l === 0, mao: null,
        ok: 'Isso! As duas em 1 apagam a NAND.' },
    ] },
    { nome: 'Desafio', micro: 'A porta que faz todas', ganho: 'Medalha das portas do contrário', telas: [
      { tipo: 'historia', cena: 'fabrica', texto: 'As fábricas de chips adoram a NAND: só com ela dá para montar qualquer outra porta.', destaque: 'Vamos fazer um NOT só com uma NAND?' },
      { tipo: 'montar', instr: 'Ligue a chave na entrada de CIMA da NAND.', circ: { nos: [N1(1), G('nand'), L('luz')], fios: [] }, alvoFios: [['a', 'g', 0]], mao: true,
        ok: 'Ligado!', erro: 'Saia do pino da DIREITA da chave e entre no pino de CIMA da NAND.' },
      { tipo: 'montar', instr: 'Ligue a MESMA chave na entrada de BAIXO.', circ: { nos: [N1(1), G('nand'), L('luz')], fios: [['a', 'g', 0]] }, alvoFios: [['a', 'g', 1]], mao: true,
        ok: 'Um fio só, dividido em dois!', erro: 'A mesma chave pode mandar energia para dois lugares. Use o pino de baixo da NAND.' },
      { tipo: 'montar', instr: 'Ligue a NAND na luz.', circ: { nos: [N1(1), G('nand'), L('luz')], fios: [['a', 'g', 0], ['a', 'g', 1]] }, alvoFios: [['g', 'l']], mao: true,
        ok: 'Entra 1, sai 0. Parece alguém que você conhece...', erro: 'Saia do pino da DIREITA da NAND.' },
      { tipo: 'toque', instr: 'Mude a chave para 0. O que acontece?', circ: { nos: [N1(1), G('nand'), L('luz')], fios: [['a', 'g', 0], ['a', 'g', 1], ['g', 'l']] }, alvo: e => e.val.l === 1, mao: 'a',
        ok: 'Entra 0, sai 1! Uma NAND com as entradas juntas vira um NOT.' },
      { tipo: 'escolha', instr: 'NAND com as duas entradas juntas vira:', ops: [['AND', 'p-and'], ['NOT', 'c-1not'], ['OR', 'p-or']], certa: 1,
        ok: 'Isso! Ela inverte: é um NOT. Por isso a NAND "faz todas".', erro: 'Entrou 1 e saiu 0. Entrou 0 e saiu 1. Quem faz isso?' },
    ] },
  ],
};
