// Módulo 11: contadores e divisor de clock (4 blocos de 5 fases).
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const F = (instr, ini, alvo, ok, erro, extra = {}) => ({ tipo: 'freq', instr, ini, alvo, ok, erro, led: true, ...extra });
// contador de 4 bits: sol = passos que resolvem (usado pelos testes): 'p' pulso, 'r' zerar
const K = (instr, alvo, sol, ok, extra = {}) => ({ tipo: 'reg', modo: 'contador', n: 4, instr, alvo, sol, ok, erro: '', ...extra });
const P = k => Array(k).fill('p');
const q = v => v.toString(2).padStart(4, '0');

// ---------- cenas: a catraca do show (blocos 1 e 2), o caminho do clock (bloco 3) e o cronômetro do micro-ondas (bloco 4) ----------
const amostra = b => ({ b0: +b[3], b1: +b[2], b2: +b[1], b3: +b[0] });
const naCatraca = ({ e, toca, guia }) => { const r = e.reg, ini = (e.t.inicio && e.t.inicio.q) || '0000'; return ['catraca', [], 1, { q: r.q, passou: parseInt(ini, 2) + r.pulsos, bate: r.bate, zera: e.t.reset, toca, guia, ...(e.t.ondas ? { onda: [ini, ...r.hist].map(amostra) } : {}) }]; };
const C = (instr, alvo, sol, ok, extra = {}) => K(instr, alvo, sol, ok, { cenario: naCatraca, ...extra });
const ondasAte = k => Array.from({ length: k + 1 }, (_, v) => amostra(q(v % 16)));
const pergC = (antes, depois = antes, op = {}) => ({ visto }) => ['catraca', [], 1, { q: q(visto ? depois : antes), bate: visto && depois !== antes, ...op }];
const comOndas = (k = 15) => () => ['catraca', [], 1, { q: q(k), onda: ondasAte(k) }];
const noRelogio = ({ e, numero }) => ['micro', [], 1, { digito: numero(parseInt(e.reg.q.join(''), 2)) }];
const Z = (instr, alvo, sol, ok, extra = {}) => K(instr, alvo, sol, ok, { ate: 9, cenario: noRelogio, ...extra });
const mostra = (antes, depois = antes) => ({ visto, numero }) => ['micro', [], 1, { digito: numero(visto ? depois : antes) }];

export const MODULO_CONT = {
  id: 'contar', titulo: 'Contador de 4 bits', historia: 'A catraca do show', capa: 'contador',
  fases: [
    { nome: 'Conheça', micro: 'Passou um, soma um', ganho: 'Você usou um contador', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Quantas pessoas já entraram no show?', cena: 'catracaAntes', legenda: 'O painel mostra 3, com luzes: 0011.' },
        { titulo: 'Passou mais uma: 4!', cena: 'catracaDepois', legenda: 'A catraca somou 1 sozinha. As luzes viraram 0100.' },
      ] },
      C('Gire a catraca até entrarem 3 pessoas.', r => r.n === 3, P(3), '1, 2, 3: uma volta para cada pessoa.', { soCena: true, ondeClicar: 'na catraca', mao: r => (r.pulsos < 1 ? 'p' : null) }),
      { tipo: 'conceito', nome: 'CONTADOR (soma 1 a cada pulso)', frase: 'Ele <b>guarda</b> um número e soma 1 a cada pulso.', figura: 'c4-0011' },
    ] },
    { nome: 'Faça igual', micro: 'As luzes viram', ganho: 'Você viu os bits virarem', telas: [
      C('No circuito, conte até 5.', r => r.n === 5, P(5), '0101 é o 5.', { mao: 'p' }),
      E('Já entraram 7. Passou mais uma pessoa. Como ficam as luzes?', ['0110', '1111', '1000'], 2, 'Isso! 7 + 1 = 8, e 8 é 1000.', 'Que número vem depois do 7?', { emLinha: true, cenario: pergC(7, 8) }),
      C('Confira: dê um pulso e veja as 4 luzes trocarem juntas.', r => r.n === 8, P(1), 'Três apagaram e uma acendeu: é o vai-um!', { inicio: { q: '0111' } }),
    ] },
    { nome: 'Varie', micro: 'Depois do 15', ganho: 'Você viu o contador dar a volta', telas: [
      C('Está no 14. Continue até acontecer algo estranho!', r => r.n === 0 && r.pulsos >= 2, P(2), 'Voltou para 0! Com 4 luzes, o maior número é 15.', { inicio: { q: '1110' } }),
      E('Por que depois do 15 ele mostra 0?', ['Falta lugar para mais um bit', 'O show acabou', 'A catraca quebrou'], 0, 'Isso! 16 é 10000: precisa de 5 bits.', 'Quantas luzes o 16 precisa?', { cenario: pergC(15) }),
    ] },
    { nome: 'Sem ajuda', micro: 'Chegue no número', ganho: 'Você controla o contador', telas: [
      C('Está no 6. Chegue no 10.', r => r.n === 10, P(4), '1010 é o 10.', { inicio: { q: '0110' } }),
      E('Entraram 6. Quantas pessoas faltam para acender 1000?', ['1', '2', '8'], 1, 'Isso! 1000 é 8, e 8 menos 6 é 2.', 'Que número é 1000?', { emLinha: true, cenario: pergC(6, 8) }),
    ] },
    { nome: 'Desafio', micro: 'O total do show', ganho: 'Medalha do contador', telas: [
      C('Já entraram 4. Chegou um grupo de 5 amigos: conte todos.', r => r.n === 9 && r.pulsos === 5, P(5), '4 + 5 = 9. O contador fez a soma!', { inicio: { q: '0100' } }),
      C('O show acabou: zere a catraca para amanhã.', r => r.n === 0 && r.ultimo === 'r', ['r'], 'Tudo em 0, pronto para o próximo show.', { inicio: { q: '1001' }, reset: true }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'CONTADOR NA CPU', frase: 'Na CPU (o cérebro do computador), ele diz <b>qual ordem</b> vem agora.', figura: 'c4-0010' },
    ] },
  ],
};

export const MODULO_DIVIDE = {
  id: 'divide', titulo: 'Cada bit divide por 2', historia: 'As luzes da catraca', capa: 'contador',
  fases: [
    { nome: 'Conheça', micro: 'Umas correm, outras não', ganho: 'Você viu as ondas', telas: [
      C('Passe 8 pessoas e olhe o desenho de cada luz.', r => r.pulsos >= 8, P(8), 'A luz "vale 1" trocou toda vez. A "vale 8", uma vez só.', { soCena: true, ondas: true, ondeClicar: 'na catraca', mao: r => (r.pulsos < 2 ? 'p' : null) }),
      E('Qual luz troca toda vez que alguém passa?', ['vale 8', 'vale 4', 'vale 1'], 2, 'Isso! É a mais rápida.', 'Olhe qual linha sobe e desce mais vezes.', { emLinha: true, cenario: comOndas() }),
      { tipo: 'conceito', nome: 'CADA LUZ DIVIDE POR 2', frase: 'Cada luz pisca na <b>metade</b> da velocidade da luz de cima.', figura: 'cena-catracaOndas' },
    ] },
    { nome: 'Faça igual', micro: 'Conte os degraus', ganho: 'Você viu a divisão por 2', telas: [
      C('Passe 8 pessoas e conte as vezes que a luz "vale 2" acende.', r => r.pulsos >= 8, P(8), 'Duas vezes! A "vale 1" acendeu quatro.', { ondas: true }),
      E('A luz "vale 1" acendeu 8 vezes. E a "vale 2"?', ['8 vezes', '4 vezes', '16 vezes'], 1, 'Isso! A metade.', 'Conte os degraus altos da linha "vale 2".', { emLinha: true, cenario: comOndas() }),
    ] },
    { nome: 'Varie', micro: 'Trocar pessoas por clock', ganho: 'Você dividiu a velocidade', telas: [
      { tipo: 'conceito', nome: 'DIVISOR DE CLOCK (deixa mais lento)', frase: 'Ligue o clock na catraca: cada luz vira um <b>pisca mais lento</b>.', figura: 'cena-catracaOndas' },
      F('O clock bate 8 vezes por segundo. A luz "vale 1" pisca na metade.', 8, 4, '8 ÷ 2 = 4 piscadas por segundo.', 'Metade de 8 é...', { nota: 'clock: 8 por segundo', nome: 'luz vale 1' }),
      F('E a luz "vale 2"? É a metade da metade.', 8, 2, '8 ÷ 2 ÷ 2 = 2 piscadas por segundo.', 'Divida 8 por 2, e depois por 2 de novo.', { nota: 'clock: 8 por segundo', nome: 'luz vale 2' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Escolha a luz', ganho: 'Você escolhe a velocidade', telas: [
      F('O clock bate 8 vezes por segundo. Como pisca a luz "vale 4"?', 8, 1, 'Dividiu três vezes: 8, 4, 2, 1.', 'Vale 1: 4. Vale 2: 2. Vale 4: ...', { nota: 'clock: 8 por segundo', nome: 'luz vale 4' }),
      E('Quero a luz mais lenta de todas. Qual eu uso?', ['vale 8', 'vale 2', 'vale 1'], 0, 'Isso! Ela troca só a cada 8 pulsos.', 'Procure a linha com menos degraus.', { emLinha: true, cenario: comOndas() }),
    ] },
    { nome: 'Desafio', micro: 'Mais luzes, mais devagar', ganho: 'Medalha do divisor', telas: [
      E('4 luzes dividem por 2 quatro vezes. O clock fica quantas vezes mais lento?', ['8', '16', '4'], 1, 'Isso! 2 × 2 × 2 × 2 = 16.', 'Faça 2 × 2 × 2 × 2.', { emLinha: true, cenario: comOndas() }),
      E('Com mais uma luz, a "vale 16", fica quantas vezes mais lento?', ['17 vezes', '20 vezes', '32 vezes'], 2, 'Isso! Mais uma luz, o dobro: 32.', 'Cada luz a mais divide por 2 de novo.', { emLinha: true, cenario: comOndas() }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'CONTADOR TAMBÉM É FREIO', frase: 'Quanto mais bits, <b>mais devagar</b> pisca a última luz.', figura: 'cena-catracaOndas' },
    ] },
  ],
};

const caminho = (op = {}) => ({ visto }) => ['divisor', [], 1, visto ? {} : op];
export const MODULO_MILHOES = {
  id: 'milhoes', titulo: 'De 27 milhões a 1 piscada', historia: 'O clock da placa', capa: 'contador',
  fases: [
    { nome: 'Conheça', micro: 'Rápido demais', ganho: 'Você entendeu o problema', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'O clock da placa: 27 milhões de batidas.', cena: 'ritmoPlaca', legenda: 'Em cada segundo! Uma luz nesse ritmo parece parada.' },
        { titulo: 'O truque: contar antes de trocar.', cena: 'divisorCaminho', legenda: 'O contador enche, troca a luz e começa de novo.' },
      ] },
      E('Qual ritmo dá para ver o LED piscando?', ['27 milhões por segundo', '1 por segundo'], 1, 'Isso! Nossos olhos acompanham.', 'Qual dos dois é mais lento?', { cenario: () => ['ritmo', [1], 1, { placa: true, borrao: true, numero: '27', unidade: 'milhões por segundo' }] }),
    ] },
    { nome: 'Faça igual', micro: 'Contar e trocar', ganho: 'Você entendeu o truque', telas: [
      E('Quando o contador enche, o que acontece com o LED?', ['Ele troca: acende ou apaga', 'Ele queima', 'Nada'], 0, 'Isso! Encheu, trocou.', 'Olhe a barra laranja e o LED juntos.', { cenario: caminho() }),
      E('1 segundo tem 27 milhões de batidas. E meio segundo?', ['27 milhões', '54 milhões', '13,5 milhões'], 2, 'Isso! É a metade de 27.', 'Quanto é 27 dividido por 2?', { cenario: caminho({ esconde: true }) }),
      { tipo: 'conceito', nome: 'UMA PISCADA TEM DUAS METADES', frase: '<b>Meio segundo</b> aceso, <b>meio segundo</b> apagado.', figura: 'cena-divisorCaminho' },
    ] },
    { nome: 'Varie', micro: 'Ensaio pequeno', ganho: 'Você fez um pisca no contador', telas: [
      K('Ensaio pequeno: dê pulsos até a luz "vale 8" acender.', r => r.n === 8, P(8), 'Contou 8 e trocou a luz. Na placa, conta 13,5 milhões!'),
      E('A luz "vale 8" acendeu. Depois de quantos pulsos ela apaga?', ['1', '8', '4'], 1, 'Isso! Fica acesa do 8 até o 15.', 'Conte: 8, 9, 10... até o 15.', { emLinha: true, figura: 'c4-1000' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Quantos bits?', ganho: 'Você calculou o divisor', telas: [
      E('4 bits contam até 15. Dá para contar 13,5 milhões?', ['Sim, dá', 'Não, precisa de mais bits'], 1, 'Isso! São 24 bits, que vão até quase 17 milhões.', '13,5 milhões é maior que 15?', { figura: 'c4-1111' }),
      E('E se o contador contasse só até a metade? O LED piscaria...', ['Mais rápido', 'Mais devagar', 'Igual'], 0, 'Isso! Enche antes, troca antes.', 'Um copo menor enche antes ou depois?', { emLinha: true, cenario: caminho() }),
    ] },
    { nome: 'Desafio', micro: 'O pisca da placa', ganho: 'Medalha do divisor de clock', telas: [
      E('Contando 13,5 milhões, o LED pisca 1 vez por segundo. E para piscar 2 vezes?', ['27 milhões', '6,75 milhões', '2 milhões'], 1, 'Isso! Dobro da velocidade, metade da conta.', 'Para piscar mais rápido, o contador tem que encher antes.', { cenario: caminho({ esconde: true }) }),
      F('Agora mostre o LED piscando 2 vezes por segundo.', 8, 2, '2 piscadas em cada segundo!', 'Entre 0 s e 1 s têm que caber 2 piscadas.', { nome: 'LED da placa' }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'O PRIMEIRO CIRCUITO DA PLACA', frase: '<b>Clock</b>, <b>contador</b>, <b>LED</b>: é isso que vamos mandar para a placa.', figura: 'cena-divisorCaminho' },
    ] },
  ],
};

export const MODULO_DECADA = {
  id: 'decada', titulo: 'Contar até 9 e voltar', historia: 'O cronômetro do micro-ondas', capa: 'contador',
  fases: [
    { nome: 'Conheça', micro: 'Depois do 9', ganho: 'Você usou um contador até 9', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'O micro-ondas no modo cronômetro: 7, 8, 9...', cena: 'cronometro', legenda: 'Em um espaço só cabem os números de 0 a 9. E depois do 9?' },
      ] },
      Z('Está no 7. Dê 3 pulsos e veja o que vem depois do 9.', r => r.n === 0 && r.pulsos >= 3, P(3), 'Voltou para 0!', { inicio: { q: '0111' }, mao: 'p' }),
      { tipo: 'conceito', nome: 'CONTADOR ATÉ 9', frase: 'Quando chega no 10, ele <b>zera sozinho</b>.', figura: 'c9-1001' },
    ] },
    { nome: 'Faça igual', micro: 'Quem avisa o 10?', ganho: 'Você achou o detector do 10', telas: [
      E('O 10 é 1010. Quais luzes vão acender?', ['vale 4 e vale 1', 'vale 8 e vale 2', 'vale 8 e vale 1'], 1, 'Isso! 8 + 2 = 10.', 'Quais valores somam 10?', { figura: 'c4-0000', emLinha: true }),
      E('Qual porta avisa só quando as duas luzes estão em 1?', [['AND', 'p-and'], ['OR', 'p-or']], 0, 'Isso! A AND só dá 1 quando os dois são 1.', 'O aviso precisa dos dois juntos.', { figura: 'c4-1010', emLinha: true }),
    ] },
    { nome: 'Varie', micro: 'Dar a volta', ganho: 'Você deu a volta', telas: [
      Z('Está no 7. Chegue no 2.', r => r.n === 2, P(5), '8, 9, 0, 1, 2.', { inicio: { q: '0111' } }),
      Z('Zere e depois chegue no 4.', r => r.n === 4 && r.hist.includes('0000'), ['r', ...P(4)], 'Zerou e contou até 4.', { reset: true, inicio: { q: '0110' } }),
    ] },
    { nome: 'Sem ajuda', micro: 'De cabeça', ganho: 'Você prevê o contador', telas: [
      E('Está no 8. Daqui a 3 segundos, o que ele mostra?', ['11', '0', '1'], 2, 'Isso! 9, 0, 1.', 'Conte: 9, depois...', { emLinha: true, cenario: mostra(8, 1) }),
      Z('Está no 5. Chegue no 0 só com pulsos.', r => r.n === 0 && r.ultimo === 'p', P(5), 'Deu a volta: 6, 7, 8, 9, 0.', { inicio: { q: '0101' } }),
    ] },
    { nome: 'Desafio', micro: 'Dois dígitos', ganho: 'Medalha do contador até 9', telas: [
      E('O relógio está em 29. Um segundo depois mostra...', ['20', '30', '210'], 1, 'Isso! O 9 vira 0 e o 2 ganha 1: é o vai-um!', 'Lembre da conta da escola: 29 + 1.', { emLinha: true, figura: 'seg-29' }),
      E('Quais peças formam um relógio de verdade?', ['Contador até 9 e decodificador do display', 'Só uma AND', 'Um MUX e um cadeado'], 0, 'Isso! Um conta, o outro desenha o número.', 'Uma peça conta. Qual acende os risquinhos?', { cenario: mostra(9, 0) }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'CONTADOR + DISPLAY', frase: 'Um <b>conta</b>, o outro <b>mostra</b>.', figura: 'cena-cronometro' },
    ] },
  ],
};
