// Módulo 9 (blocos 2 a 4): frequência, trava SR e memória com enable e reset.
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const F = (instr, ini, alvo, ok, erro) => ({ tipo: 'freq', instr, ini, alvo, ok, erro });

// peças
const bot = (id, y, texto, rotulo, cor) => ({ id, tipo: 'chave', x: 150, y, v: 0, botao: true, texto, rotulo, cor });
const ch = (id, v, y, rotulo, s = 1) => ({ id, tipo: 'chave', x: 150, y, v, rotulo, s });
const L = (rotulo = '') => ({ id: 'l', tipo: 'luz', x: 760, y: 190, rotulo });
// trava SR com dois botões
const srC = (q = 0, rot = ['S', 'R', 'luz'], cores = ['#1fa463', '#e2467f']) => ({ nos: [bot('s', 110, rot[0], rot[0] === 'S' ? 'liga' : '', cores[0]), bot('r', 270, rot[1], rot[1] === 'R' ? 'desliga' : '', cores[1]), { id: 'm', tipo: 'bloco', bloco: 'sr', x: 470, y: 190, q }, L(rot[2])], fios: [['s', 'm', 0], ['r', 'm', 1], ['m', 'l']] });
// memória com dado, enable, pulso e reset
const memC = (q = 0, dado = 0, en = 0, rot = 'guardado') => ({ nos: [ch('d', dado, 75, 'dado', 0.6), ch('en', en, 150, 'enable', 0.6), { ...bot('clk', 228, 'pulso', '', '#0097a7'), s: 0.6 }, { ...bot('rst', 306, 'reset', '', '#e2467f'), s: 0.6 }, { id: 'm', tipo: 'bloco', bloco: 'memo', x: 470, y: 190, q, h: 250 }, L(rot)], fios: [['d', 'm', 0], ['en', 'm', 1], ['clk', 'm', 2], ['rst', 'm', 3], ['m', 'l']] });

export const MODULO_FREQ = {
  id: 'freq', titulo: 'Frequência', historia: 'Batidas por segundo', capa: 'tempo',
  fases: [
    { nome: 'Conheça', micro: 'Uma batida por segundo', ganho: 'Você ajustou a frequência', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'O relógio faz tic-tac.', cena: 'tique', legenda: 'O ponteiro dos segundos anda uma vez por segundo. É uma batida por segundo.' },
        { titulo: 'O coração também bate.', cena: 'coracao', legenda: 'Quando você corre, ele bate mais vezes por segundo. Fica mais rápido.' },
      ] },
      { tipo: 'conceito', nome: 'FREQUÊNCIA (quantas batidas por segundo)', frase: 'Frequência diz <b>quantas vezes</b> algo acontece <b>em um segundo</b>. Mais batidas = mais rápido.', figura: 'onda' },
      F('Deixe o LED piscando 1 vez por segundo.', 4, 1, 'Isso! 1 piscada por segundo.', 'Conte as piscadas entre 0 s e 1 s. Tem que ser uma só.'),
    ] },
    { nome: 'Faça igual', micro: 'Hertz', ganho: 'Você usou o hertz', telas: [
      { tipo: 'conceito', nome: 'HERTZ (Hz: batidas por segundo)', frase: 'A frequência tem uma unidade: o <b>hertz</b>. 2 Hz = 2 piscadas por segundo.', figura: 'onda' },
      F('Deixe o LED em 2 Hz.', 0.5, 2, 'Isso! 2 piscadas a cada segundo.', 'Veja o número grande: tem que mostrar 2.'),
      E('4 Hz quer dizer...', ['4 piscadas por segundo', '1 piscada a cada 4 segundos'], 0, 'Isso! Hz é por segundo.', 'Hz = piscadas em um segundo.', { figura: 'onda' }),
    ] },
    { nome: 'Varie', micro: 'Mais rápido', ganho: 'Você acelerou o pisca', telas: [
      F('Deixe o LED bem rápido: 8 Hz.', 1, 8, 'Isso! 8 piscadas por segundo.', 'Aperte "mais rápido" até chegar no 8.'),
      E('Qual pisca mais rápido?', ['8 Hz', '1 Hz'], 0, 'Isso! Mais hertz, mais rápido.', 'Mais batidas por segundo = mais rápido.'),
      E('O dobro de 2 Hz é:', ['4 Hz', '3 Hz', '1 Hz'], 0, 'Isso! Dobrar a frequência deixa duas vezes mais rápido.', '2 + 2 = ?', { figura: 'onda' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Bem devagar', ganho: 'Você entendeu Hz, kHz e MHz', telas: [
      { tipo: 'conceito', nome: 'QUILO E MEGA', frase: '<b>Quilo</b> = mil: 1 kHz = mil piscadas por segundo. <b>Mega</b> = milhão: 1 MHz = um milhão.', figura: 'onda' },
      F('Deixe o LED piscando 1 vez a cada 2 segundos.', 2, 0.5, 'Isso! 1 piscada a cada 2 segundos = 0,5 Hz.', 'Entre 0 s e 2 s tem que ter uma piscada só.'),
      E('Mil hertz se escreve...', ['1 kHz (quilohertz)', '1 MHz (megahertz)'], 0, 'Isso! Quilo = mil, como no quilograma.', 'Quilo quer dizer mil.'),
      E('1 MHz (megahertz) é...', ['1 milhão de batidas por segundo', 'mil batidas por segundo'], 0, 'Isso! Mega = milhão.', 'Mega é maior que quilo.'),
    ] },
    { nome: 'Desafio', micro: 'O clock da placa', ganho: 'Medalha da frequência', telas: [
      { tipo: 'historia', cena: 'placaClock', texto: 'A placa Tang Primer 20K tem um clock (relógio de pulsos) de 27 MHz.', destaque: 'São 27 milhões de pulsos por segundo!' },
      E('Se o LED trocar a cada batida de 27 MHz, nossos olhos veem...', ['O LED parece aceso o tempo todo', 'O LED piscando devagar'], 0, 'Isso! É rápido demais para os olhos.', 'Nossos olhos não conseguem ver 27 milhões de piscadas.'),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'PRECISAMOS DIMINUIR O CLOCK', frase: 'Para ver o LED piscar, vamos <b>dividir</b> os 27 MHz até chegar em 1 Hz. Isso é o <b>divisor de clock</b> do módulo 11.', figura: 'onda' },
    ] },
  ],
};

export const MODULO_SR = {
  id: 'travasr', titulo: 'Trava SR', historia: 'Liga e desliga com dois botões', capa: 'tempo',
  fases: [
    { nome: 'Conheça', micro: 'O botão PARE', ganho: 'Você usou uma trava', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'No ônibus, você aperta PARE.', cena: 'onibus', legenda: 'Você solta o botão, mas o aviso "parada solicitada" continua aceso.' },
        { titulo: 'Quem apaga o aviso?', cena: 'onibusPorta', legenda: 'Quando a porta abre, o aviso apaga. São dois botões: um liga, outro desliga.' },
      ] },
      { tipo: 'conceito', nome: 'TRAVA SR (S liga, R desliga, e ela lembra)', frase: '<b>S</b> (de set: ligar) acende. <b>R</b> (de reset: desligar) apaga. Quando você solta os dois, a trava <b>lembra</b> o último.', figura: 'x-S liga · R desliga' },
      { tipo: 'toque', instr: 'Aperte o S (liga) e solte.', circ: srC(0), mao: 's', alvo: e => e.val.l === 1, ok: 'Isso! Você soltou, e a luz continua acesa.' },
    ] },
    { nome: 'Faça igual', micro: 'Desligar', ganho: 'Você apagou com o R', telas: [
      { tipo: 'toque', instr: 'Agora aperte o R (desliga).', circ: srC(1), mao: 'r', alvo: e => e.val.l === 0, ok: 'Isso! O R apagou, e a luz fica apagada.' },
      E('Apertei o S e soltei. A luz...', ['Continua acesa', 'Apaga sozinha'], 0, 'Isso! A trava lembra.', 'A trava guarda o último botão.'),
    ] },
    { nome: 'Varie', micro: 'Várias vezes', ganho: 'Você controlou a trava', telas: [
      { tipo: 'toque', instr: 'Ligue, desligue, ligue de novo e desligue.', circ: srC(0), alvo: e => e.mexeu >= 4 && e.val.l === 0, ok: 'Isso! Cada botão faz sempre a mesma coisa.' },
      E('A luz já está acesa e você aperta S de novo. A luz...', ['Continua acesa', 'Apaga'], 0, 'Isso! S só liga. Não troca.', 'S quer dizer ligar. Já está ligada.', { circ: srC(1) }),
    ] },
    { nome: 'Sem ajuda', micro: 'S, R e a chave', ganho: 'Você comparou trava e chave', telas: [
      E('Para que serve o R?', ['Para desligar e apagar a memória', 'Para ligar'], 0, 'Isso! R = reset = desligar.', 'R vem de reset.', { circ: srC(1) }),
      E('Qual é a diferença entre a trava e uma chave comum?', ['A trava lembra depois que você solta o botão', 'Não tem diferença'], 0, 'Isso! Um aperto rápido já basta.', 'Na trava, você aperta e solta. A luz continua.'),
      { tipo: 'toque', instr: 'Deixe a luz acesa.', circ: srC(0), alvo: e => e.val.l === 1, ok: 'Isso! S acendeu.' },
    ] },
    { nome: 'Desafio', micro: 'O ônibus', ganho: 'Medalha da trava SR', telas: [
      { tipo: 'historia', cena: 'onibus', texto: 'O aviso "parada solicitada" do ônibus é uma trava SR.', destaque: 'O botão PARE é o S. A porta abrindo é o R.' },
      { tipo: 'toque', instr: 'Peça a parada.', circ: srC(0, ['PARE', 'porta', 'aviso'], ['#e2467f', '#2f80ed']), mao: 's', alvo: e => e.val.l === 1, ok: 'Isso! O aviso acendeu e ficou aceso.' },
      { tipo: 'toque', instr: 'O ônibus parou e a porta abriu. Apague o aviso.', circ: srC(1, ['PARE', 'porta', 'aviso'], ['#e2467f', '#2f80ed']), mao: 'r', alvo: e => e.val.l === 0, ok: 'Isso! A porta apagou o aviso.' },
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'A TRAVA É A MEMÓRIA MAIS SIMPLES', frase: 'Com dois botões, ela guarda 1 bit. No próximo bloco, a memória ganha <b>clock</b>, <b>enable</b> e <b>reset</b>.', figura: 'x-S liga · R desliga' },
    ] },
  ],
};

export const MODULO_ENRST = {
  id: 'enrst', titulo: 'Enable e reset', historia: 'Quando guardar e como apagar', capa: 'tempo',
  fases: [
    { nome: 'Conheça', micro: 'Permissão para guardar', ganho: 'Você usou o enable', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Na sala, você copia do quadro.', cena: 'quadro', legenda: 'Mas só copia quando a professora deixa. Essa permissão é o enable.' },
      ] },
      { tipo: 'conceito', nome: 'ENABLE (permissão para guardar)', frase: 'A memória só guarda o dado no <b>pulso</b> (o clock) se o <b>enable</b> estiver em 1. Com enable = 0, ela ignora o pulso.', figura: 'onda' },
      { tipo: 'toque', instr: 'O dado é 1. Ligue o enable e depois aperte o pulso.', circ: memC(0, 1, 0), mao: 'en', alvo: e => e.val.l === 1, ok: 'Isso! Com permissão, o pulso guardou o 1.' },
    ] },
    { nome: 'Faça igual', micro: 'Sem permissão', ganho: 'Você viu o enable bloquear', telas: [
      { tipo: 'toque', instr: 'Enable está em 0. Aperte o pulso e veja o que acontece.', circ: memC(1, 0, 0), mao: 'clk', alvo: e => e.ultimo === 'clk' && e.val.en === 0 && e.val.l === 1, ok: 'Isso! Sem permissão, a memória não mudou.' },
      E('Enable = 0 quer dizer...', ['A memória não pode guardar', 'A memória guarda tudo'], 0, 'Isso! Ela ignora o pulso.', 'Enable é a permissão.'),
    ] },
    { nome: 'Varie', micro: 'Apagar tudo', ganho: 'Você usou o reset', telas: [
      { tipo: 'conceito', nome: 'RESET (apagar: volta para 0)', frase: 'O botão <b>reset</b> apaga a memória na hora: ela volta para 0. É como apagar o quadro.', figura: 'x-reset → 0' },
      { tipo: 'toque', instr: 'A memória guardou 1. Apague com o reset.', circ: memC(1, 1, 1), mao: 'rst', alvo: e => e.val.l === 0, ok: 'Isso! O reset apagou tudo.' },
      E('O reset funciona mesmo com enable = 0?', ['Sim, ele apaga sempre', 'Não'], 0, 'Isso! O reset não precisa de permissão.', 'Teste de cabeça: o reset apaga sempre.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Guarde sozinho', ganho: 'Você guardou sem ajuda', telas: [
      { tipo: 'toque', instr: 'Guarde o 1 na memória.', circ: memC(0, 0, 0), alvo: e => e.val.l === 1, ok: 'Isso! Dado = 1, enable = 1 e um pulso.' },
      { tipo: 'toque', instr: 'Agora guarde o 0, sem usar o reset.', circ: memC(1, 1, 1), alvo: e => e.val.l === 0 && e.ultimo === 'clk', ok: 'Isso! Dado = 0 e um pulso.' },
    ] },
    { nome: 'Desafio', micro: 'O placar do jogo', ganho: 'Medalha do enable e reset', telas: [
      { tipo: 'historia', cena: 'quadro', texto: 'Como no quadro: o placar só marca ponto com o jogo valendo (enable). Na partida nova, ele zera (reset).', destaque: 'Quase toda memória da placa tem clock, enable e reset.' },
      { tipo: 'toque', instr: 'Jogo valendo! Guarde o ponto (1).', circ: memC(0, 1, 0, 'ponto'), alvo: e => e.val.l === 1, ok: 'Isso! Ponto marcado.' },
      { tipo: 'toque', instr: 'Nova partida: zere o placar.', circ: memC(1, 1, 1, 'ponto'), mao: 'rst', alvo: e => e.val.l === 0, ok: 'Isso! Placar zerado.' },
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'CLOCK, ENABLE E RESET', frase: '<b>Clock</b> diz quando. <b>Enable</b> diz se pode. <b>Reset</b> apaga. No módulo 10, juntamos várias dessas memórias.', figura: 'onda' },
    ] },
  ],
};
