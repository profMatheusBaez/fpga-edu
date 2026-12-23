// Módulo 9 (blocos 2 a 4): frequência, trava SR e memória com enable e reset.
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const F = (instr, ini, alvo, ok, erro, extra = {}) => ({ tipo: 'freq', instr, ini, alvo, ok, erro, ...extra });

// peças
const bot = (id, y, texto, rotulo, cor) => ({ id, tipo: 'chave', x: 150, y, v: 0, botao: true, texto, rotulo, cor });
const ch = (id, v, y, rotulo, s = 1) => ({ id, tipo: 'chave', x: 150, y, v, rotulo, s });
const L = (rotulo = '') => ({ id: 'l', tipo: 'luz', x: 760, y: 190, rotulo });
// trava SR com dois botões
const srC = (q = 0, rot = ['S', 'R', 'aviso'], cores = ['#1fa463', '#e2467f']) => ({ nos: [bot('s', 110, rot[0], rot[0] === 'S' ? 'liga' : '', cores[0]), bot('r', 270, rot[1], rot[1] === 'R' ? 'desliga' : '', cores[1]), { id: 'm', tipo: 'bloco', bloco: 'sr', x: 470, y: 190, q }, L(rot[2])], fios: [['s', 'm', 0], ['r', 'm', 1], ['m', 'l']] });
// memória com dado, enable, pulso e reset
const memC = (q = 0, dado = 0, en = 0, rot = 'guardado') => ({ nos: [ch('d', dado, 75, 'dado', 0.6), ch('en', en, 150, 'enable', 0.6), { ...bot('clk', 228, '', 'pulso', '#0097a7'), s: 0.6 }, { ...bot('rst', 306, '', 'reset', '#e2467f'), s: 0.6 }, { id: 'm', tipo: 'bloco', bloco: 'memo', x: 470, y: 190, q, h: 250 }, L(rot)], fios: [['d', 'm', 0], ['en', 'm', 1], ['clk', 'm', 2], ['rst', 'm', 3], ['m', 'l']] });

// ---------- cenas: o tambor (bloco 2), o ônibus (bloco 3) e a aula de dança com permissão (bloco 4) ----------
const noOnibus = ({ val, e, toca, guia }) => ['onibus', [val.s, val.r], val.l, { toca, guia, onda: e.hist, linhas: [['PARE', 's', '#1fa463'], ['porta', 'r', '#e2467f'], ['aviso', 'l', '#ff8a00']] }];
const pergOnibus = (ents, sai) => ({ visto }) => ['onibus', ents, visto ? sai : null, {}];
const BUS = [['PARE', 'porta', 'aviso'], ['#1fa463', '#e2467f']];
const naDanca = ({ val, e, toca, guia }) => ['danca', [val.d, val.l], 1, { pode: val.en, zera: val.rst, bate: val.clk, toca, guia, onda: e.hist, linhas: [['tambor', 'clk', '#0097a7'], e.hist.some(h => h.rst) || e.t.apito ? ['apito', 'rst', '#e2467f'] : ['placa', 'en', '#8b4fd8'], ['Bia', 'l', '#ff8a00']] }];
const pergDanca = (antes, depois, op, opDepois = op) => ({ visto }) => ['danca', visto ? depois : antes, visto ? 1 : null, visto ? opDepois : op];

export const MODULO_FREQ = {
  id: 'freq', titulo: 'Frequência', historia: 'O ritmo do tambor', capa: 'tempo',
  fases: [
    { nome: 'Conheça', micro: 'Devagar e rápido', ganho: 'Você mudou o ritmo', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Música lenta: tum... tum...', cena: 'ritmo1', legenda: 'Uma batida em cada segundo. Veja o desenho embaixo.' },
        { titulo: 'Música rápida: tum tum tum tum!', cena: 'ritmo4', legenda: 'Quatro batidas em cada segundo. No desenho, elas ficam mais juntas.' },
      ] },
      F('Esta música está rápida. Deixe 1 batida por segundo.', 4, 1, 'Entre 0 s e 1 s cabe uma batida só.', 'Conte as batidas entre 0 s e 1 s. Tem que ser uma só.'),
      { tipo: 'conceito', nome: 'FREQUÊNCIA (batidas em 1 segundo)', frase: 'Mais batidas no mesmo segundo = <b>mais rápido</b>.', figura: 'onda-4' },
    ] },
    { nome: 'Faça igual', micro: 'Hertz', ganho: 'Você usou o hertz', telas: [
      F('Agora 2 batidas por segundo.', 0.5, 2, 'Duas batidas em cada segundo.', 'O número grande tem que mostrar 2.'),
      { tipo: 'conceito', nome: 'HERTZ (Hz: vezes por segundo)', frase: '2 batidas por segundo se escreve <b>2 Hz</b>.', figura: 'onda-2' },
      E('Quantos hertz tem esta batida?', ['5 Hz', '3 Hz', '1 Hz'], 1, 'Isso! 3 batidas em 1 segundo.', 'Conte os degraus altos dentro de 1 segundo.', { emLinha: true, figura: 'onda-3' }),
    ] },
    { nome: 'Varie', micro: 'Do tambor para a luz', ganho: 'Você acelerou o pisca', telas: [
      F('Uma luz também tem ritmo. Faça ela piscar a 8 Hz.', 1, 8, '8 piscadas em cada segundo.', 'Use "mais rápido" até chegar no 8.', { led: true }),
      E('Qual das duas pisca mais rápido?', [['', 'onda-2'], ['', 'onda-6']], 1, 'Isso! Mais batidas no mesmo segundo.', 'Conte os degraus altos de cada uma.'),
      E('A luz pisca a 2 Hz. E no dobro da velocidade?', ['4 Hz', '3 Hz', '1 Hz'], 0, 'Isso! Dobro de batidas, dobro da velocidade.', '2 + 2 = ?', { emLinha: true, cenario: () => ['ritmo', [2], 1, { led: true }] }),
    ] },
    { nome: 'Sem ajuda', micro: 'Bem devagar e muito rápido', ganho: 'Você entendeu Hz, kHz e MHz', telas: [
      F('Faça a luz piscar 1 vez a cada 2 segundos.', 2, 0.5, '1 vez em 2 segundos = 0,5 Hz.', 'Entre 0 s e 2 s tem que caber uma piscada só.', { led: true }),
      { tipo: 'conceito', nome: 'QUILO E MEGA', frase: '<b>Quilo</b> é mil, como no quilograma. <b>Mega</b> é um milhão.', figura: 'escada-hz' },
      E('Mil batidas por segundo se escreve...', ['1 MHz', '1 kHz'], 1, 'Isso! k de quilo: mil.', 'Quilo quer dizer mil.', { emLinha: true, cenario: () => ['ritmo', [8], 1, { borrao: true, numero: '1000' }] }),
    ] },
    { nome: 'Desafio', micro: 'O clock da placa', ganho: 'Medalha da frequência', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'A placa também tem um tambor: o clock.', cena: 'ritmoPlaca', legenda: 'Ele bate a 27 MHz: 27 milhões de vezes por segundo!' },
      ] },
      E('Uma luz piscando a 27 MHz: o que os seus olhos veem?', ['Uma luz sempre acesa', 'Uma luz piscando devagar'], 0, 'Isso! É rápido demais para os olhos.', 'Alguém consegue contar milhões de piscadas num segundo?', { cenario: () => ['ritmo', [8], 1, { led: true, borrao: true, numero: '27', unidade: 'milhões por segundo' }] }),
      F('Então vamos deixar bem mais lento: 1 Hz.', 8, 1, 'Agora dá para ver! No módulo 11 você faz isso na placa.', 'Use "mais devagar" até chegar no 1.', { led: true }),
    ] },
  ],
};

export const MODULO_SR = {
  id: 'travasr', titulo: 'Trava SR', historia: 'O botão PARE do ônibus', capa: 'tempo',
  fases: [
    { nome: 'Conheça', micro: 'Pressionou, ficou aceso', ganho: 'Você usou uma trava', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'A Bia quer descer: pressiona PARE.', cena: 'onibusPede', legenda: 'O aviso acende lá em cima.' },
        { titulo: 'Ela já soltou o botão.', cena: 'onibusSolta', legenda: 'O botão voltou para 0. O aviso continua aceso!' },
      ] },
      { tipo: 'toque', soCena: true, instr: 'Sua vez: pressione PARE.', ondeClicar: 'no botão PARE', circ: srC(0, ...BUS), mao: 's', alvo: e => e.val.l === 1, cenario: noOnibus, ok: 'Foi só um toque, mas o aviso ficou em 1.' },
      { tipo: 'toque', soCena: true, instr: 'O ônibus parou. Abra a porta.', ondeClicar: 'na porta', circ: srC(1, ...BUS), mao: 'r', alvo: e => e.val.l === 0, cenario: noOnibus, ok: 'A porta apagou o aviso.' },
      { tipo: 'conceito', nome: 'TRAVA SR (dois botões, um bit)', frase: '<b>S</b> liga. <b>R</b> desliga. Soltou os dois? Ela <b>lembra</b>.', figura: srC(1) },
    ] },
    { nome: 'Faça igual', micro: 'No circuito', ganho: 'Você ligou e desligou a trava', telas: [
      { tipo: 'toque', instr: 'No circuito, pressione o S (liga).', circ: srC(0, ['S', 'R', 'aviso']), mao: 's', alvo: e => e.val.l === 1, cenario: noOnibus, ok: 'S é o botão PARE: acende e fica.' },
      { tipo: 'toque', instr: 'Agora o R (desliga).', circ: srC(1, ['S', 'R', 'aviso']), mao: 'r', alvo: e => e.val.l === 0, cenario: noOnibus, ok: 'R é a porta: apaga e fica apagado.' },
      E('Alguém pressionou PARE e já soltou. Como está o aviso?', ['Apagado', 'Aceso'], 1, 'Isso! A trava lembra.', 'O aviso apaga sozinho no ônibus?', { emLinha: true, cenario: pergOnibus([0, 0], 1) }),
    ] },
    { nome: 'Varie', micro: 'Várias vezes', ganho: 'Você controlou a trava', telas: [
      { tipo: 'toque', instr: 'Duas viagens: ligue, desligue, ligue e desligue.', circ: srC(0), alvo: e => e.mexeu >= 4 && e.val.l === 0, sol: ['s', 'r'], cenario: noOnibus, ok: 'Cada botão faz sempre a mesma coisa.' },
      E('O aviso já está aceso. Outra pessoa pressiona PARE. E agora?', ['Continua aceso', 'Apaga', 'Pisca'], 0, 'Isso! S só liga, nunca troca.', 'O PARE serve só para ligar.', { cenario: pergOnibus([1, 0], 1) }),
    ] },
    { nome: 'Sem ajuda', micro: 'Quem faz o quê?', ganho: 'Você entendeu a trava', telas: [
      { tipo: 'toque', instr: 'Deixe o aviso aceso.', circ: srC(0), alvo: e => e.val.l === 1, cenario: noOnibus, ok: 'Um toque no S já basta.' },
      E('No ônibus, quem faz o papel do R?', ['O botão PARE', 'O motorista', 'A porta abrindo'], 2, 'Isso! R desliga o aviso.', 'O que apaga o aviso?', { cenario: () => ['onibus', [0, 0], 1, {}] }),
      E('O que a trava tem que uma campainha não tem?', ['Ela lembra depois que você solta', 'Ela faz mais barulho'], 0, 'Isso! A campainha para quando você solta.', 'Pense em quando você tira o dedo do botão.', { figura: srC(1) }),
    ] },
    { nome: 'Desafio', micro: 'A viagem inteira', ganho: 'Medalha da trava SR', telas: [
      E('A porta está aberta. Como está o aviso?', ['Aceso', 'Apagado'], 1, 'Isso! A porta é o R.', 'O que a porta faz com o aviso?', { emLinha: true, cenario: pergOnibus([0, 1], 0) }),
      { tipo: 'toque', instr: 'Apague o aviso e depois acenda de novo.', circ: srC(1), alvo: e => e.mexeu >= 2 && e.val.l === 1, sol: ['r', 's'], cenario: noOnibus, ok: 'Desligou e ligou de novo. A última ordem é a que vale.' },
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'A TRAVA É A MEMÓRIA MAIS SIMPLES', frase: 'Dois botões e <b>1 bit</b> guardado.', figura: 'cena-onibusSolta' },
    ] },
  ],
};

export const MODULO_ENRST = {
  id: 'enrst', titulo: 'Enable e reset', historia: 'Dançar com permissão', capa: 'tempo',
  fases: [
    { nome: 'Conheça', micro: 'Pode ou não pode?', ganho: 'Você usou o enable', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'A aula ganhou uma placa: NÃO.', cena: 'dancaPode', legenda: 'O tambor bateu, mas a Bia não copiou. Falta permissão.' },
        { titulo: 'Agora a placa diz PODE.', cena: 'dancaPode1', legenda: 'O tambor bateu e ela copiou.' },
      ] },
      { tipo: 'toque', soCena: true, instr: e => (e.circ.nos.find(n => n.id === 'en').v ? 'Agora bata o tambor.' : 'Vire a placa para PODE.'), ondeClicar: 'na placa e no tambor', circ: memC(0, 1, 0), mao: e => (e.circ.nos.find(n => n.id === 'en').v ? 'clk' : 'en'), alvo: e => e.val.l === 1, sol: ['en', 'clk'], cenario: naDanca, ok: 'Com permissão, a batida vale.' },
      { tipo: 'conceito', nome: 'ENABLE (permissão para copiar)', frase: '<b>1</b>: a memória copia no pulso. <b>0</b>: ela ignora o pulso.', figura: 'cena-dancaPode' },
    ] },
    { nome: 'Faça igual', micro: 'Sem permissão', ganho: 'Você viu o enable bloquear', telas: [
      { tipo: 'toque', instr: 'O enable está em 0. Dê um pulso e observe a Bia.', circ: memC(1, 0, 0), mao: 'clk', alvo: e => e.ultimo === 'clk' && e.val.en === 0 && e.val.l === 1, cenario: naDanca, ok: 'Nada mudou: ela ignorou a batida.' },
      E('Placa em NÃO. O tambor vai bater. A Bia vai copiar?', ['Sim, vai levantar o braço', 'Não, vai continuar igual'], 1, 'Isso! Sem permissão, nada muda.', 'O que a placa está dizendo?', { cenario: pergDanca([1, 0], [1, 0], { pode: 0 }, { pode: 0, bate: true }) }),
    ] },
    { nome: 'Varie', micro: 'O apito', ganho: 'Você usou o reset', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Piiii! O apito faz abaixar o braço.', cena: 'dancaZera', legenda: 'Não importa a placa nem o tambor: ela volta para 0 na hora.' },
      ] },
      { tipo: 'toque', soCena: true, apito: true, instr: 'Use o apito.', ondeClicar: 'no apito', circ: memC(1, 1, 0), mao: 'rst', alvo: e => e.val.l === 0, cenario: naDanca, ok: 'Voltou para 0, mesmo com a placa em NÃO.' },
      { tipo: 'conceito', nome: 'RESET (volta para 0)', frase: 'O <b>reset</b> apaga a memória na hora.', figura: memC(0, 1, 0) },
    ] },
    { nome: 'Sem ajuda', micro: 'Guarde e apague', ganho: 'Você guardou sem ajuda', telas: [
      { tipo: 'toque', instr: 'Guarde o 1 na memória.', circ: memC(0, 0, 0), alvo: e => e.val.l === 1, sol: ['d', 'en', 'clk'], cenario: naDanca, ok: 'Dado 1, enable 1 e um pulso.' },
      { tipo: 'toque', instr: 'Agora guarde o 0 sem usar o reset.', circ: memC(1, 1, 1), alvo: e => e.val.l === 0 && e.ultimo === 'clk', sol: ['d', 'clk'], cenario: naDanca, ok: 'Dado 0 e um pulso.' },
      E('Qual funciona mesmo com o enable em 0?', ['O pulso', 'O dado', 'O reset'], 2, 'Isso! O reset não pede permissão.', 'Lembre do apito.', { emLinha: true, cenario: () => ['danca', [1, 1], 1, { pode: 0 }] }),
    ] },
    { nome: 'Desafio', micro: 'A aula completa', ganho: 'Medalha do enable e reset', telas: [
      { tipo: 'toque', instr: 'Faça a Bia levantar o braço.', cenario: naDanca, circ: memC(0, 0, 0), alvo: e => e.val.l === 1, sol: ['d', 'en', 'clk'], ok: 'Dado, permissão e batida: precisou dos três.' },
      { tipo: 'toque', instr: 'Fim da aula! Abaixe o braço da Bia com um toque só.', apito: true, cenario: naDanca, circ: memC(1, 1, 1), alvo: e => e.val.l === 0 && e.ultimo === 'rst', sol: ['rst'], ok: 'O reset resolve com um toque.' },
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'CLOCK, ENABLE E RESET', frase: '<b>Clock</b>: quando. <b>Enable</b>: se pode. <b>Reset</b>: apaga.', figura: memC(1, 1, 1) },
    ] },
  ],
};
