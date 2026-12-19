// Módulo NOT em microlições (5 fases). História: "A luz que acende sozinha".
// Cada tela tem UMA ação. O conceito aparece aos poucos e é testado na mesma hora.
const C = (v = 1, rotulo = 'sensor') => ({ id: 'c', tipo: 'chave', x: 150, y: 190, v, rotulo });
const N = (x = 450, id = 'n', s = 1, y = 190) => ({ id, tipo: 'not', x, y, s });
const L = (id = 'l', y = 190, rotulo = 'abajur') => ({ id, tipo: 'luz', x: 750, y, rotulo });

export const MODULO_NOT = {
  id: 'not', titulo: 'Porta NOT', historia: 'A luz que acende sozinha', capa: 'portas',
  fases: [
    { nome: 'Conheça', micro: 'A NOT entrega o contrário', ganho: 'Você conheceu a porta NOT', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'O poste da rua acende sozinho.', cena: 'poste', foco: [387, 96], legenda: 'Quando escurece, o poste acende. Ninguém apertou botão. Como ele sabe?' },
        { titulo: 'Zoom: o que tem no poste', cena: 'posteSensor', foco: [450, 190], legenda: 'Um sensor (peça que sente) percebe a luz. A lâmpada age. E no meio?' },
        { titulo: 'Zoom: a peça do meio', cena: 'posteNot', legenda: 'No meio tem uma porta lógica (peça que segue uma regra). Ela inverte: escuro (0) vira luz (1).' },
      ] },
      { tipo: 'conceito', nome: 'PORTA NOT (porta do contrário)', frase: 'A <b>porta lógica</b> (peça que segue uma regra) <b>NOT</b> entrega o <b class="cnot">contrário</b> do que recebe.', figura: 'not10' },
      { tipo: 'historia', cena: 'quarto', texto: 'Você tropeça no escuro do quarto...', destaque: 'Bora fazer igual ao poste: uma luz que acende sozinha?' },
      { tipo: 'toque', instr: 'Toque na chave e veja a luz.', circ: { nos: [C(0), N(), L('l', 190, '')], fios: [['c', 'n'], ['n', 'l']] }, zona: 'entrada',
        alvo: e => e.mexeu >= 2, ok: 'Isso! Chave em 1, luz em 0. A NOT inverte o bit.', mao: 'c' },
      { tipo: 'escolha', instr: 'A chave está em 0. Como fica a luz?', circ: { nos: [C(0), N()], fios: [['c', 'n']] }, ops: [['Acesa', 'luz1'], ['Apagada', 'luz0']], certa: 0,
        ok: 'Isso! Entra 0, sai 1: a luz acende.', erro: 'A NOT entrega o contrário. Se entra 0, sai...?' },
      { tipo: 'simnao', instr: 'Escuro lá fora: o sensor manda 0. O abajur acende?', circ: { nos: [C(0), N()], fios: [['c', 'n']] }, zona: 'saida', certa: true,
        ok: 'Acende! Escuro (0) vira luz (1). Essa é a luz noturna.', erro: 'O sensor manda 0. A NOT inverte: sai 1. Então o abajur...' },
    ] },
    { nome: 'Faça igual', micro: 'A porta recebe pela esquerda e envia pela direita', ganho: 'Você aprendeu a ligar a porta', telas: [
      { tipo: 'conceito', nome: 'PINOS DA PORTA', frase: 'O bit <b>entra</b> pela esquerda e <b>sai</b> pela direita.', figura: 'pinos' },
      { tipo: 'escolha', instr: 'Por qual lado o bit ENTRA na porta?', ops: [['Esquerda', 'seta-esq'], ['Direita', 'seta-dir']], certa: 0,
        ok: 'Isso! O pino da esquerda recebe o bit.', erro: 'Lembre: o bit anda da ENTRADA para a SAÍDA, da esquerda para a direita.' },
      { tipo: 'montar', instr: 'Ligue a chave na porta.', circ: { nos: [C(1), N(), L('l', 190, '')], fios: [] }, alvoFios: [['c', 'n']], mao: true,
        ok: 'Ligado! O bit da chave chega na porta.', erro: 'Comece no pino da DIREITA da chave e termine no da ESQUERDA da porta.' },
      { tipo: 'montar', instr: 'Agora ligue a porta na luz.', circ: { nos: [C(1), N(), L('l', 190, '')], fios: [['c', 'n']] }, alvoFios: [['n', 'l']], mao: true,
        ok: 'Circuito completo: ENTRADA, REGRA e SAÍDA ligadas!', erro: 'Saia do pino da DIREITA da porta e vá até a luz.' },
      { tipo: 'toque', instr: 'Teste: deixe a luz ACESA.', circ: { nos: [C(1), N(), L('l', 190, '')], fios: [['c', 'n'], ['n', 'l']] }, alvo: e => e.val.l === 1,
        ok: 'Isso! Chave em 0, luz acesa.', mao: 'c' },
    ] },
    { nome: 'Varie', micro: 'Inverter duas vezes volta ao começo', ganho: 'Você descobriu o NOT do NOT', telas: [
      { tipo: 'conceito', nome: 'DUAS NOT SEGUIDAS', frase: 'Inverter <b>duas vezes</b> volta ao começo.', figura: 'notnot' },
      { tipo: 'simnao', instr: 'Chave em 1 e duas NOT seguidas. A luz acende?', circ: { nos: [C(1), N(390, 'n1', 0.8), N(520, 'n2', 0.8)], fios: [['c', 'n1'], ['n1', 'n2']] }, zona: 'saida', certa: true,
        ok: 'Acende! 1 vira 0, e 0 vira 1 de novo.', erro: 'Siga o bit: 1 → primeira NOT → 0 → segunda NOT → ...' },
      { tipo: 'toque', instr: 'Apague a luz.', circ: { nos: [C(1), N(390, 'n1', 0.8), N(520, 'n2', 0.8), L('l', 190, '')], fios: [['c', 'n1'], ['n1', 'n2'], ['n2', 'l']] }, alvo: e => e.val.l === 0,
        ok: 'Isso! Com duas NOT, a luz copia a chave.', mao: 'c' },
      { tipo: 'escolha', instr: 'Chave em 1. Qual circuito ACENDE a luz?', ops: [['Uma NOT', 'c-1not'], ['Duas NOT', 'c-2not']], certa: 1,
        ok: 'Isso! Duas NOT devolvem o 1.', erro: 'Uma NOT transforma o 1 em 0. Quantas NOT fazem voltar a 1?' },
    ] },
    { nome: 'Sem ajuda', micro: 'Montar a luz noturna sozinho', ganho: 'Luz noturna instalada na casa', telas: [
      { tipo: 'historia', cena: 'quarto', texto: 'Hora de instalar a luz noturna.', destaque: 'Agora é com você, sem ajuda!' },
      { tipo: 'montar', instr: 'Monte a luz noturna.', circ: { nos: [C(1), N(), L()], fios: [] }, alvoFios: [['c', 'n'], ['n', 'l']], mao: false,
        ok: 'Montado! Sensor, regra e abajur ligados.', erro: 'O bit vai da chave para a porta, e da porta para a luz.' },
      { tipo: 'simnao', instr: 'É dia: o sensor manda 1. O abajur fica aceso?', circ: { nos: [C(1), N(), L()], fios: [['c', 'n'], ['n', 'l']] }, esconde: 'l', zona: 'saida', certa: false,
        ok: 'Apagado! De dia não precisa de luz.', erro: 'Sensor em 1, a NOT inverte: sai 0. O abajur...' },
      { tipo: 'toque', instr: 'Faça anoitecer: o abajur tem que acender.', circ: { nos: [C(1), N(), L()], fios: [['c', 'n'], ['n', 'l']] }, alvo: e => e.val.l === 1,
        ok: 'Funcionou! A luz acende sozinha quando escurece.', mao: null },
    ] },
    { nome: 'Desafio', micro: 'Uma entrada pode ir para dois lugares', ganho: 'Medalha da porta NOT', telas: [
      { tipo: 'historia', cena: 'varanda', texto: 'Novo pedido: duas luzes na mesma chave.', destaque: 'Quando a varanda acende, o quarto apaga!' },
      { tipo: 'conceito', nome: 'UM FIO, DOIS CAMINHOS', frase: 'O mesmo bit pode ir para <b>duas peças</b> ao mesmo tempo.', figura: 'dois' },
      { tipo: 'montar', instr: 'Ligue: chave → varanda e chave → NOT → quarto.', circ: { nos: [C(1, 'chave'), N(450, 'n', 0.9, 270), L('a', 100, 'varanda'), L('b', 270, 'quarto')], fios: [] },
        alvoFios: [['c', 'a'], ['c', 'n'], ['n', 'b']], mao: false,
        ok: 'Montado! Um bit, dois caminhos.', erro: 'A varanda copia a chave. O quarto passa pela NOT.' },
      { tipo: 'escolha', instr: 'Chave em 1. Quais luzes acendem?', circ: { nos: [C(1, 'chave'), N(450, 'n', 0.9, 270), L('a', 100, 'varanda'), L('b', 270, 'quarto')], fios: [['c', 'a'], ['c', 'n'], ['n', 'b']] }, esconde: 'ab',
        ops: [['Só a varanda', 'txt'], ['Só o quarto', 'txt'], ['As duas', 'txt']], certa: 0,
        ok: 'Isso! A varanda recebe 1, e o quarto recebe o contrário: 0.', erro: 'A varanda copia a chave. O quarto recebe o contrário.' },
      { tipo: 'toque', instr: 'Acenda a luz do QUARTO.', circ: { nos: [C(1, 'chave'), N(450, 'n', 0.9, 270), L('a', 100, 'varanda'), L('b', 270, 'quarto')], fios: [['c', 'a'], ['c', 'n'], ['n', 'b']] }, alvo: e => e.val.b === 1,
        ok: 'Perfeito! Quarto aceso, varanda apagada. Desafio vencido!', mao: null },
    ] },
  ],
};
