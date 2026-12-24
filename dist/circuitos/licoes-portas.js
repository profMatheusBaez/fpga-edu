// Portas de duas entradas (AND, OR, XOR) no mesmo molde da NOT: 5 fases cada.
// Conheça → Faça igual → Varie → Sem ajuda → Desafio. Cada tela pede UMA ação.
const A = (v = 0, rotulo = 'A', y = 110) => ({ id: 'a', tipo: 'chave', x: 150, y, v, rotulo });
const B = (v = 0, rotulo = 'B', y = 270) => ({ id: 'b', tipo: 'chave', x: 150, y, v, rotulo });
const G = (porta, x = 450, y = 190, s = 1) => ({ id: 'g', tipo: 'porta', porta, x, y, s });
const L = (rotulo = '') => ({ id: 'l', tipo: 'luz', x: 750, y: 190, rotulo });
const ligado = [['a', 'g', 0], ['b', 'g', 1], ['g', 'l']];
const circ = (porta, a, b, ra, rb, rl, luz = true) => ({ nos: [A(a, ra), B(b, rb), G(porta), ...(luz ? [L(rl)] : [])], fios: luz ? ligado : ligado.slice(0, 2) });

function basico(p, ra, rb, rl) {
  const N = p.toUpperCase();
  return {
    faca: { nome: 'Faça igual', micro: 'Duas entradas, uma saída', ganho: `Você aprendeu a ligar a ${N}`, telas: [
      { tipo: 'conceito', nome: 'DOIS PINOS QUE RECEBEM', frase: `A ${N} tem <b>dois</b> pinos que recebem e <b>um</b> que envia.`, figura: 'p-' + p },
      { tipo: 'montar', instr: 'Ligue a chave de cima na porta.', circ: { nos: [A(1, ra), B(0, rb), G(p), L(rl)], fios: [] }, alvoFios: [['a', 'g']], mao: true,
        ok: 'Ligado! Primeira entrada pronta.', erro: 'Saia do pino da DIREITA da chave e entre num pino da ESQUERDA da porta.' },
      { tipo: 'montar', instr: 'Agora a chave de baixo.', circ: { nos: [A(1, ra), B(0, rb), G(p), L(rl)], fios: [['a', 'g', 0]] }, alvoFios: [['b', 'g', 1]], mao: true,
        ok: 'As duas entradas chegam na porta.', erro: 'Use o pino livre da esquerda da porta.' },
      { tipo: 'montar', instr: 'Ligue a porta na saída.', circ: { nos: [A(1, ra), B(0, rb), G(p), L(rl)], fios: ligado.slice(0, 2) }, alvoFios: [['g', 'l']], mao: true,
        ok: 'Circuito completo: ENTRADA, REGRA e SAÍDA!', erro: 'Saia do pino da DIREITA da porta e vá até a saída.' },
    ] },
    sem: (historia, simnao, alvoToque, inicio) => ({ nome: 'Sem ajuda', micro: 'Montar sozinho', ganho: `${rl[0].toUpperCase() + rl.slice(1)} instalado na casa`, telas: [
      historia,
      { tipo: 'montar', instr: 'Monte o circuito inteiro.', circ: { nos: [A(0, ra), B(0, rb), G(p), L(rl)], fios: [] }, alvoFios: [['a', 'g'], ['b', 'g'], ['g', 'l']], mao: false,
        ok: 'Montado sem ajuda!', erro: 'Cada chave vai num pino da esquerda da porta. A porta vai na saída.' },
      simnao,
      { tipo: 'toque', instr: alvoToque[0], circ: circ(p, inicio[0], inicio[1], ra, rb, rl), alvo: alvoToque[1], ok: alvoToque[2], mao: null },
    ] }),
  };
}

// ---------- AND ----------
const bAnd = basico('and', 'porta', 'botão', 'micro-ondas');
export const MODULO_AND = {
  id: 'and', titulo: 'Porta AND', historia: 'O micro-ondas seguro', capa: 'portas',
  fases: [
    { nome: 'Conheça', micro: 'A AND só liga com as duas em 1', ganho: 'Você conheceu a porta AND', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'O micro-ondas é seguro.', cena: 'micro', foco: [420, 200], legenda: 'Ele só liga com a porta fechada E o botão pressionado. Como ele decide?' },
        { titulo: 'Zoom: duas entradas', cena: 'microEnt', foco: [450, 190], legenda: 'Ele sente DUAS coisas: a porta e o botão. Duas entradas (coisas que ele sente).' },
        { titulo: 'Zoom: a peça da regra', cena: 'microAnd', legenda: 'Na simulação, cada entrada vira uma chave e o micro-ondas vira um LED (luzinha). Só acende se as DUAS forem 1: porta AND (porta E).' },
      ] },
      { tipo: 'conceito', nome: 'PORTA AND (porta E)', frase: 'Só liga se a <b>primeira E a segunda</b> entrada forem 1.', figura: 'p-and-11' },
      { tipo: 'toque', instr: 'Ligue o micro-ondas.', circ: circ('and', 0, 0, 'porta', 'botão', 'micro-ondas'), alvo: e => e.val.l === 1, mao: 'a',
        ok: 'Isso! Porta fechada E botão pressionado: liga.' },
      { tipo: 'escolha', instr: 'Uma entrada em 1 e a outra em 0. Liga?', figura: 'p-and-10q', ops: [['Liga', 'luz1'], ['Não liga', 'luz0']], certa: 1,
        ok: 'Isso! A AND precisa das DUAS em 1.', erro: 'A AND é exigente: as duas precisam ser 1.' },
      { tipo: 'simnao', instr: 'Porta fechada, mas ninguém apertou o botão. Liga?', circ: circ('and', 1, 0, 'porta', 'botão', '', false), zona: 'saida', certa: false,
        ok: 'Não liga! Falta o botão.', erro: 'O botão está em 0. A AND precisa das duas em 1.' },
    ] },
    { ...bAnd.faca, telas: [...bAnd.faca.telas, { tipo: 'toque', instr: 'Teste: ligue o micro-ondas.', circ: circ('and', 1, 0, 'porta', 'botão', 'micro-ondas'), alvo: e => e.val.l === 1, mao: 'b', ok: 'Funcionou! As duas em 1.' }] },
    { nome: 'Varie', micro: 'Os 4 jeitos de juntar dois bits', ganho: 'Você completou a tabela da AND', telas: [
      { tipo: 'tabela', porta: 'and', instr: 'Complete: quando a AND acende?', dadas: [0], ok: 'Isso! Só acende na última linha: 1 e 1.', erro: 'Só tem UM jeito de acender: as duas em 1.' },
      { tipo: 'escolha', instr: 'Qual destes LIGA?', ops: [['1 e 0', 'p-and-10q'], ['1 e 1', 'p-and-11q'], ['0 e 1', 'p-and-01q']], certa: 1,
        ok: 'Isso! Só com as duas em 1.', erro: 'Procure a que tem as DUAS entradas em 1.' },
      { tipo: 'toque', instr: 'Desligue o micro-ondas mexendo em UMA chave.', circ: circ('and', 1, 1, 'porta', 'botão', 'micro-ondas'), alvo: e => e.val.l === 0,
        ok: 'Isso! Basta uma ir para 0 e a AND desliga.', mao: null },
    ] },
    bAnd.sem({ tipo: 'historia', cena: 'cozinha', texto: 'Agora a cozinha é sua: monte o micro-ondas seguro.', destaque: 'Agora é com você, sem ajuda!' },
      { tipo: 'simnao', instr: 'Porta ABERTA e botão pressionado. Liga?', circ: circ('and', 0, 1, 'porta', 'botão', 'micro-ondas'), esconde: 'l', zona: 'saida', certa: false,
        ok: 'Não liga! Com a porta aberta seria perigoso.', erro: 'A porta está em 0. A AND precisa das duas.' },
      ['Ligue o micro-ondas.', e => e.val.l === 1, 'Micro-ondas seguro funcionando!'], [0, 0]),
    { nome: 'Desafio', micro: 'NOT e AND juntas', ganho: 'Medalha da porta AND', telas: [
      { tipo: 'historia', cena: 'jardim', texto: 'A luz do jardim fica acesa de dia...', destaque: 'Ela deve acender só se estiver ESCURO e tiver GENTE.' },
      { tipo: 'conceito', nome: 'PORTAS EM SEQUÊNCIA', frase: 'O bit que <b>sai</b> de uma porta pode <b>entrar</b> em outra.', figura: 'notand' },
      { tipo: 'montar', instr: 'Ligue: sensor → NOT → AND, gente → AND, AND → luz.', circ: { nos: [A(1, 'sensor'), B(0, 'gente'), { id: 'n', tipo: 'not', x: 370, y: 110, s: 0.75 }, G('and', 520, 190, 0.9), L('jardim')], fios: [] },
        alvoFios: [['a', 'n'], ['n', 'g'], ['b', 'g'], ['g', 'l']], mao: false,
        ok: 'Montado! Duas portas trabalhando juntas.', erro: 'O sensor passa pela NOT antes de chegar na AND.' },
      { tipo: 'simnao', instr: 'É dia (sensor 1) e tem gente. A luz do jardim acende?', circ: { nos: [A(1, 'sensor'), B(1, 'gente'), { id: 'n', tipo: 'not', x: 370, y: 110, s: 0.75 }, G('and', 520, 190, 0.9), L('jardim')], fios: [['a', 'n'], ['n', 'g', 0], ['b', 'g', 1], ['g', 'l']] }, esconde: 'l', zona: 'saida', certa: false,
        ok: 'Não acende! De dia a NOT manda 0 para a AND.', erro: 'Siga o bit: sensor 1 → NOT → 0. A AND recebe 0 e...' },
      { tipo: 'toque', instr: 'Faça anoitecer: acenda a luz do jardim.', circ: { nos: [A(1, 'sensor'), B(1, 'gente'), { id: 'n', tipo: 'not', x: 370, y: 110, s: 0.75 }, G('and', 520, 190, 0.9), L('jardim')], fios: [['a', 'n'], ['n', 'g', 0], ['b', 'g', 1], ['g', 'l']] }, alvo: e => e.val.l === 1,
        ok: 'Perfeito! Escuro E gente: luz acesa. Desafio vencido!', mao: null },
    ] },
  ],
};

// ---------- OR ----------
const bOr = basico('or', 'frente', 'fundos', 'campainha');
export const MODULO_OR = {
  id: 'or', titulo: 'Porta OR', historia: 'A campainha das duas portas', capa: 'portas',
  fases: [
    { nome: 'Conheça', micro: 'A OR liga com qualquer uma em 1', ganho: 'Você conheceu a porta OR', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'A luz de dentro do carro.', cena: 'carro', tresD: true, foco: [450, 120], dica: 'nas portas do carro', legenda: 'Ela acende quando QUALQUER porta abre. Não precisa abrir todas.' },
        { titulo: 'Zoom: a peça da regra', cena: 'carroRegra', legenda: 'Basta UMA entrada em 1. Essa porta lógica se chama OR (porta OU).' },
      ] },
      { tipo: 'historia', cena: 'campainha', texto: 'Na sua casa tem duas portas, mas só uma campainha...', destaque: 'Bora usar a OR para as duas tocarem?' },
      { tipo: 'conceito', nome: 'PORTA OR (porta OU)', frase: 'Liga se a <b>primeira OU a segunda</b> entrada for 1.', figura: 'p-or-10' },
      { tipo: 'toque', instr: 'Toque a campainha.', circ: circ('or', 0, 0, 'frente', 'fundos', 'campainha'), alvo: e => e.val.l === 1, mao: 'a',
        ok: 'Isso! Basta um botão em 1.' },
      { tipo: 'escolha', instr: 'As duas entradas em 0. Toca?', figura: 'p-or-00q', ops: [['Toca', 'luz1'], ['Não toca', 'luz0']], certa: 1,
        ok: 'Isso! Ninguém apertou: a OR fica em 0.', erro: 'A OR precisa de pelo menos UM 1.' },
      { tipo: 'simnao', instr: 'Apertaram os dois botões. Toca?', circ: circ('or', 1, 1, 'frente', 'fundos', '', false), zona: 'saida', certa: true,
        ok: 'Toca! Com as duas em 1 também vale.', erro: 'A OR liga com UMA ou com AS DUAS em 1.' },
    ] },
    { ...bOr.faca, telas: [
      { tipo: 'escolha', instr: 'Qual porta liga com UMA entrada só?', ops: [['AND', 'p-and'], ['OR', 'p-or']], certa: 1,
        ok: 'Isso! A OR basta uma. A AND exige as duas.', erro: 'A AND é a exigente. A outra é a que basta uma.' },
      ...bOr.faca.telas.slice(1),
      { tipo: 'toque', instr: 'Teste: toque a campainha pelos FUNDOS.', circ: circ('or', 0, 0, 'frente', 'fundos', 'campainha'), alvo: e => e.val.l === 1 && e.val.b === 1, mao: 'b', ok: 'Funcionou pelos fundos!' }] },
    { nome: 'Varie', micro: 'AND ou OR?', ganho: 'Você completou a tabela da OR', telas: [
      { tipo: 'tabela', porta: 'or', instr: 'Complete: quando a OR acende?', dadas: [3], ok: 'Isso! Só apaga quando as duas são 0.', erro: 'A OR só fica em 0 quando NINGUÉM está em 1.' },
      { tipo: 'escolha', instr: 'Com 1 e 0, qual porta acende?', ops: [['AND', 'p-and-10q'], ['OR', 'p-or-10q']], certa: 1,
        ok: 'Isso! A OR acende com um 1 só.', erro: 'A AND precisa das duas. Qual basta uma?' },
      { tipo: 'toque', instr: 'Silêncio: faça a campainha parar.', circ: circ('or', 1, 1, 'frente', 'fundos', 'campainha'), alvo: e => e.val.l === 0,
        ok: 'Isso! Para a OR apagar, as DUAS precisam ir para 0.', mao: null },
    ] },
    bOr.sem({ tipo: 'historia', cena: 'campainha', texto: 'Hora de instalar a campainha.', destaque: 'Agora é com você, sem ajuda!' },
      { tipo: 'simnao', instr: 'Só apertaram o botão dos fundos. Toca?', circ: circ('or', 0, 1, 'frente', 'fundos', 'campainha'), esconde: 'l', zona: 'saida', certa: true,
        ok: 'Toca! Um botão basta.', erro: 'Fundos está em 1. Para a OR, isso basta.' },
      ['Toque a campainha pela FRENTE.', e => e.val.l === 1 && e.val.a === 1, 'Campainha instalada!'], [0, 0]),
    { nome: 'Desafio', micro: 'NOT e OR juntas', ganho: 'Medalha da porta OR', telas: [
      { tipo: 'historia', cena: 'garagem', texto: 'Luz da garagem: deve acender quando ESCURECE ou quando o CARRO chega.', destaque: 'Use uma NOT e uma OR.' },
      { tipo: 'montar', instr: 'Ligue: sensor → NOT → OR, carro → OR, OR → luz.', circ: { nos: [A(1, 'sensor'), B(0, 'carro'), { id: 'n', tipo: 'not', x: 370, y: 110, s: 0.75 }, G('or', 520, 190, 0.9), L('garagem')], fios: [] },
        alvoFios: [['a', 'n'], ['n', 'g'], ['b', 'g'], ['g', 'l']], mao: false,
        ok: 'Montado!', erro: 'O sensor passa pela NOT antes de chegar na OR.' },
      { tipo: 'escolha', instr: 'É dia (sensor 1) e o carro chegou (1). A luz...', circ: { nos: [A(1, 'sensor'), B(1, 'carro'), { id: 'n', tipo: 'not', x: 370, y: 110, s: 0.75 }, G('or', 520, 190, 0.9), L('garagem')], fios: [['a', 'n'], ['n', 'g', 0], ['b', 'g', 1], ['g', 'l']] }, esconde: 'l',
        ops: [['Acende', 'luz1'], ['Fica apagada', 'luz0']], certa: 0,
        ok: 'Acende! O carro chegou, e para a OR um 1 basta.', erro: 'A NOT manda 0, mas o carro manda 1. A OR...' },
      { tipo: 'toque', instr: 'É dia e não tem carro: apague a luz.', circ: { nos: [A(0, 'sensor'), B(1, 'carro'), { id: 'n', tipo: 'not', x: 370, y: 110, s: 0.75 }, G('or', 520, 190, 0.9), L('garagem')], fios: [['a', 'n'], ['n', 'g', 0], ['b', 'g', 1], ['g', 'l']] }, alvo: e => e.val.l === 0,
        ok: 'Perfeito! Dia e sem carro: luz apagada. Desafio vencido!', mao: null },
    ] },
  ],
};

// ---------- XOR ----------
const bXor = basico('xor', 'embaixo', 'em cima', 'escada');
export const MODULO_XOR = {
  id: 'xor', titulo: 'Porta XOR', historia: 'A luz da escada', capa: 'portas',
  fases: [
    { nome: 'Conheça', micro: 'A XOR liga quando são diferentes', ganho: 'Você conheceu a porta XOR', telas: [
      { tipo: 'historia', cena: 'escada', texto: 'Na escada tem um interruptor embaixo e outro em cima...', destaque: 'Bora fazer os dois mandarem na mesma luz?' },
      { tipo: 'zoom', camadas: [
        { titulo: 'Zoom: a peça da regra', cena: 'escadaXor', legenda: 'Acende quando os interruptores estão DIFERENTES. É a porta XOR (OU exclusivo).' },
      ] },
      { tipo: 'conceito', nome: 'PORTA XOR (OU exclusivo)', frase: 'Liga quando as entradas são <b>diferentes</b>.', figura: 'p-xor-10' },
      { tipo: 'toque', instr: 'Acenda a luz da escada.', circ: circ('xor', 0, 0, 'embaixo', 'em cima', 'escada'), alvo: e => e.val.l === 1, mao: 'a',
        ok: 'Isso! Uma em 1 e outra em 0: diferentes, acende.' },
      { tipo: 'escolha', instr: 'As duas em 1. Acende?', figura: 'p-xor-11q', ops: [['Acende', 'luz1'], ['Apaga', 'luz0']], certa: 1,
        ok: 'Isso! Iguais: a XOR apaga.', erro: 'As duas estão iguais. A XOR só acende com diferentes.' },
      { tipo: 'simnao', instr: 'Embaixo 0 e em cima 1. Acende?', circ: circ('xor', 0, 1, 'embaixo', 'em cima', '', false), zona: 'saida', certa: true,
        ok: 'Acende! 0 e 1 são diferentes.', erro: '0 e 1 são diferentes. A XOR...' },
    ] },
    { ...bXor.faca, telas: [...bXor.faca.telas, { tipo: 'toque', instr: 'Teste: acenda a luz.', circ: circ('xor', 1, 1, 'embaixo', 'em cima', 'escada'), alvo: e => e.val.l === 1, mao: 'b', ok: 'Funcionou! Ficaram diferentes.' }] },
    { nome: 'Varie', micro: 'Iguais apaga, diferentes acende', ganho: 'Você completou a tabela da XOR', telas: [
      { tipo: 'tabela', porta: 'xor', instr: 'Complete: quando a XOR acende?', dadas: [0], ok: 'Isso! Acende no meio: quando são diferentes.', erro: 'Iguais (0 e 0, 1 e 1) apagam. Diferentes acendem.' },
      { tipo: 'escolha', instr: 'As duas em 1. Qual porta APAGA?', ops: [['OR', 'p-or-11q'], ['XOR', 'p-xor-11q']], certa: 1,
        ok: 'Isso! Essa é a diferença da XOR para a OR.', erro: 'A OR acende com as duas em 1. A outra não.' },
      { tipo: 'toque', instr: 'Você subiu: apague a luz pelo interruptor de CIMA.', circ: circ('xor', 1, 0, 'embaixo', 'em cima', 'escada'), alvo: e => e.val.l === 0 && e.val.a === 1,
        ok: 'Isso! Qualquer interruptor muda a luz.', mao: 'b' },
    ] },
    bXor.sem({ tipo: 'historia', cena: 'escada', texto: 'Hora de instalar a luz da escada.', destaque: 'Agora é com você, sem ajuda!' },
      { tipo: 'simnao', instr: 'Os dois interruptores em 0. Acende?', circ: circ('xor', 0, 0, 'embaixo', 'em cima', 'escada'), esconde: 'l', zona: 'saida', certa: false,
        ok: 'Apagada! Iguais: a XOR fica em 0.', erro: '0 e 0 são iguais. A XOR...' },
      ['Acenda pelo interruptor de BAIXO.', e => e.val.l === 1 && e.val.a === 1, 'Luz da escada instalada!'], [0, 0]),
    { nome: 'Desafio', micro: 'Por que a escada usa XOR?', ganho: 'Medalha da porta XOR', telas: [
      { tipo: 'historia', cena: 'escada', texto: 'Você é o eletricista da casa.', destaque: 'Prove que a XOR funciona em todas as situações!' },
      { tipo: 'tabela', porta: 'xor', rot: ['embaixo', 'em cima', 'luz'], instr: 'Complete sem ajuda: a luz da escada.', ok: 'Tabela perfeita!', erro: 'Diferentes acendem. Iguais apagam.' },
      { tipo: 'escolha', instr: 'Por que a XOR é perfeita para a escada?', ops: [['Mudar QUALQUER interruptor muda a luz', 'txt'], ['Só o de baixo funciona', 'txt'], ['Precisa dos dois em 1', 'txt']], certa: 0,
        ok: 'Isso! De cima ou de baixo, você sempre consegue mudar a luz.', erro: 'Teste: mexer em UM interruptor sempre deixa as entradas diferentes ou iguais...' },
      { tipo: 'toque', instr: 'Último teste: acenda a luz.', circ: circ('xor', 1, 1, 'embaixo', 'em cima', 'escada'), alvo: e => e.val.l === 1,
        ok: 'Perfeito! Desafio vencido. Você domina as portas lógicas!', mao: null },
    ] },
  ],
};
