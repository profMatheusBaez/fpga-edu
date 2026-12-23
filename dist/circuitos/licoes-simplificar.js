// Módulo 6: simplificar circuitos (4 blocos de 5 fases).
const b = v => `<span class="nbar">${v}</span>`; // barra em cima = NOT
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const K = (instr, n, f, extra) => ({ tipo: 'mapa', instr, n, f, modo: 'preencher', ...extra });
const G = (instr, n, f, grupo, extra) => ({ tipo: 'mapa', instr, n, f, modo: 'agrupar', grupo, ...extra });

// peças de circuito
const ch = (id, v, y, rotulo, s = 1) => ({ id, tipo: 'chave', x: 150, y, v, rotulo, s });
const sempre = (id, v, y) => ({ id, tipo: 'chave', x: 150, y, v, rotulo: `sempre ${v}`, fixa: true, soRotulo: true });
const P = (porta, id, x, y, s = 0.85) => ({ id, tipo: 'porta', porta, x, y, s });
const N = (id, x, y, s = 0.8) => ({ id, tipo: 'not', x, y, s });
const luz = (rotulo = '') => ({ id: 'l', tipo: 'luz', x: 760, y: 190, rotulo });
const L = (id, y, rotulo) => ({ id, tipo: 'luz', x: 760, y, rotulo });

// dois circuitos lado a lado: o comprido (luz de cima) e o curto (luz de baixo)
const notnot = (a = 0) => ({ nos: [ch('a', a, 190, 'P'), N('n1', 380, 100), N('n2', 530, 100), L('l1', 100, 'comprido'), L('l2', 270, 'curto')], fios: [['a', 'n1'], ['n1', 'n2'], ['n2', 'l1'], ['a', 'l2']] });
const aa = (porta, a = 0) => ({ nos: [ch('a', a, 190, 'P'), P(porta, 'g', 470, 100), L('l1', 100, 'comprido'), L('l2', 270, 'curto')], fios: [['a', 'g', 0], ['a', 'g', 1], ['g', 'l1'], ['a', 'l2']] });
// regras com uma entrada "sempre"
const comSempre = (porta, v, a = 0) => ({ nos: [ch('a', a, 110, 'P'), sempre('u', v, 270), P(porta, 'g', 470, 190), luz('lanche')], fios: [['a', 'g', 0], ['u', 'g', 1], ['g', 'l']] });
const comNot = porta => ({ nos: [ch('a', 0, 190, 'P'), N('n', 370, 270), P(porta, 'g', 520, 190), luz('sino')], fios: [['a', 'g', 0], ['a', 'n'], ['n', 'g', 1], ['g', 'l']] });
// De Morgan
const nanb = (porta, fios = true, a = 0, c = 0) => ({ nos: [ch('a', a, 110, 'P'), ch('b', c, 270, 'S'), N('na', 370, 110), N('nb', 370, 270), P(porta, 'g', 520, 190), luz('Bia aceita')], fios: fios ? [['a', 'na'], ['b', 'nb'], ['na', 'g', 0], ['nb', 'g', 1], ['g', 'l']] : [] });
const andDeOr = (fios = []) => ({ nos: [ch('a', 1, 110, 'P'), ch('b', 1, 270, 'S'), N('na', 345, 110, 0.65), N('nb', 345, 270, 0.65), P('or', 'g', 440, 190, 0.65), N('nf', 560, 190, 0.55), luz('lanche')], fios });

// ---------- a cantina: P = tem pão, S = tem suco, F = tem fruta ----------
const x = s => `<span class="expr">${s}</span>`;
const p = (e, f, nome) => ({ e, f, nome });
const cant = (instr, n, f, pedidos, extra = {}) => ({ tipo: 'viva', cena: 'cantina', instr, n, f, rot: [...['P', 'S', 'F'].slice(0, n), 'lanche'], regra: pedidos[0].e, resp: ['Sem lanche', 'Lanche'], ondeClicar: n === 1 ? 'no cesto de pão' : 'nos cestos', modo: 'descobrir', mao: true, ...extra, cenaOp: { pedidos, saida: extra.saida, ...extra.cenaOp } });
const aCena = (ents, sai, pedidos, op = {}) => ['cantina', ents, sai, { pedidos, ...op }];
// a cena segue as chaves do circuito
const segue = (pedidos, op = {}) => ({ val }) => aCena(val.b === undefined ? [val.a] : [val.a, val.b], val.l ?? val.l1, pedidos, op);
// numa pergunta, os pratos só aparecem depois da resposta
const pergunta = (ents, pedidos, op = {}) => ({ visto }) => aCena(ents, visto ? 1 : null, pedidos, op);
// no mapa, a cena mostra a casa tocada
const casaK = (n, f, e) => ({ e: est }) => { const ents = Array.from({ length: n }, (_, k) => (est.ku >> (n - 1 - k)) & 1); return aCena(ents, est.t.modo === 'agrupar' ? f(ents) : est.kv[est.ku], [p(e, null, 'pedido')]); };
const quebra = (instr, frase, ops, ok, extra = {}) => ({ tipo: 'traduz', instr, frase, ops, ok, ...extra });
const pao = e => e[0], suco = e => e[1], ou = e => e[0] | e[1], e2 = e => e[0] & e[1];
const nor = e => (1 - e[0]) & (1 - e[1]), nand = e => 1 - (e[0] & e[1]), maioria = e => (e[0] + e[1] + e[2] >= 2 ? 1 : 0);

const PP = [p('P · P', pao, 'comprido'), p('P', pao, 'curto')], POP = [p('P + P', pao, 'comprido'), p('P', pao, 'curto')];
export const MODULO_GEMEOS = {
  id: 'gemeos', titulo: 'Circuitos gêmeos', historia: 'Pedido comprido, pedido curto', capa: 'simplificar',
  fases: [
    { nome: 'Conheça', micro: 'O mesmo lanche', ganho: 'Você achou dois gêmeos', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'O Caio chega na cantina.', cena: 'cantPedido', legenda: 'Ele pede: "Quero pão E pão!"' },
        { titulo: 'A atendente anota só "pão".', cena: 'cantCurto', legenda: 'Pedido comprido ou curto, o lanche é o mesmo.' },
      ] },
      cant('Tire e ponha o pão. Os pratos ficam iguais?', 1, pao, PP, { inicio: [1], ok: 'Sempre iguais: os dois pedidos dizem a mesma coisa.' }),
      { tipo: 'conceito', nome: 'GÊMEOS (dão sempre a mesma resposta)', frase: '<b>P · P</b> e <b>P</b> são gêmeos. O curto faz o mesmo com menos.', figura: 'cena-cantCurto' },
      E('Qual pedido é mais rápido de anotar?', [x('P'), x('P · P')], 0, 'Isso! Mesmo lanche, pedido menor.', 'Os dois dão o mesmo lanche. Qual é mais curto?', { emLinha: true, cenario: () => aCena([1], 1, PP) }),
    ] },
    { nome: 'Faça igual', micro: 'Agora em circuito', ganho: 'Você tirou peças sem mudar nada', telas: [
      { tipo: 'toque', instr: 'Os pedidos viraram circuitos. Mexa no P.', circ: aa('and', 0), mao: 'a', alvo: e => e.vistos >= 2, cenario: segue(PP), ok: 'As duas luzes andam juntas: P · P = P.' },
      { tipo: 'toque', instr: 'Agora com dois NOT seguidos. Mexa no P.', circ: notnot(0), mao: 'a', alvo: e => e.vistos >= 2, cenario: segue([p('NÃO sem pão', pao, 'comprido'), p('P', pao, 'curto')]), ok: 'Um inverte, o outro desinverte. Sobra o P!' },
      E('Os dois fazem o mesmo. Qual ocupa menos espaço no chip?', ['O comprido, com 2 NOT', 'O curto, só o fio'], 1, 'Isso! Menos peças, mais espaço.', 'Qual deles usa menos peças?', { circ: notnot(1) }),
    ] },
    { nome: 'Varie', micro: 'Pão OU pão', ganho: 'Você viu que P + P = P', telas: [
      cant('Agora o pedido é "pão OU pão". Teste!', 1, pao, POP, { ok: 'Gêmeos de novo: P + P = P.' }),
      { tipo: 'toque', instr: 'Com a peça OR é igual. Mexa no P.', circ: aa('or', 0), mao: 'a', alvo: e => e.vistos >= 2, cenario: segue(POP), ok: 'A OR com o mesmo P dos dois lados só copia o P.' },
      E(`${x('P + P')} é gêmeo de quem?`, [x('2P'), x('1'), x('P')], 2, 'Isso! Aqui não existe 2: tem pão ou não tem.', 'Só existe 0 ou 1. Não dá para ter 2.', { emLinha: true, cenario: pergunta([1], [p('P + P', pao, 'pedido')]) }),
    ] },
    { nome: 'Sem ajuda', micro: 'Pão e suco', ganho: 'Você compara dois pedidos', telas: [
      cant('A ordem do pedido importa? Teste os 4 jeitos.', 2, e2, [p('P · S', e2, 'pão E suco'), p('S · P', e2, 'suco E pão')], { mao: false, ok: 'Iguais nos 4 jeitos: a ordem não importa.' }),
      E(`O sino avisa. ${x(b('P'))} e ${x('P')} são gêmeos?`, ['Não', 'Sim'], 0, 'Isso! Um é o contrário do outro.', 'Com pão, um dá 1 e o outro dá 0.', { emLinha: true, cenario: pergunta([1], [p('~P', e => 1 - e[0], 'sem pão'), p('P', pao, 'com pão')], { saida: 'sino' }) }),
      E(`Qual é gêmeo de ${x('P · P · P')}?`, [x('3P'), x('P'), x('P · S')], 1, 'Isso! Repetir o pão não muda o pedido.', 'P · P = P. E com mais um P?', { emLinha: true, cenario: pergunta([1, 1], [p('P · P · P', pao, 'pedido')]) }),
    ] },
    { nome: 'Desafio', micro: 'Gêmeos ou não?', ganho: 'Medalha dos gêmeos', telas: [
      cant('Cuidado: estes são gêmeos? Teste os 4 jeitos.', 2, e2, [p('P · S', e2, 'pão E suco'), p('P + S', ou, 'pão OU suco')], { mao: false, ok: 'Não são! Com um item só, os pratos ficaram diferentes.' }),
      E('Para ser gêmeo, precisa dar igual em...', ['um jeito', 'todos os jeitos', 'dois jeitos'], 1, 'Isso! Um jeito diferente já estraga.', 'Com os dois itens, os pratos eram iguais. E não eram gêmeos!', { cenario: () => aCena([1, 0], 1, [p('P · S', e2, 'pão E suco'), p('P + S', ou, 'pão OU suco')]) }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'SIMPLIFICAR (trocar por um gêmeo menor)', frase: 'Menos peças: sobra <b>mais espaço</b> dentro do chip da placa.', figura: notnot(1) },
    ] },
  ],
};

const placa = v => ({ sempre: { v, tipo: 'placa' } }), bolo = v => ({ sempre: { v, tipo: 'bolo' } });
const V1 = [p('P · 1', pao, 'comprido'), p('P', pao, 'curto')], V0 = [p('P · 0', () => 0, 'comprido'), p('0', () => 0, 'curto')];
const M1 = [p('P + 1', () => 1, 'comprido'), p('1', () => 1, 'curto')], M0 = [p('P + 0', pao, 'comprido'), p('P', pao, 'curto')];
const NUNCA = [p('P · ~P', () => 0, 'comprido'), p('0', () => 0, 'curto')], SEMPRE = [p('P + ~P', () => 1, 'comprido'), p('1', () => 1, 'curto')];
export const MODULO_REGRAS = {
  id: 'regras', titulo: 'Regras que encurtam', historia: 'O que nunca muda, some', capa: 'simplificar',
  fases: [
    { nome: 'Conheça', micro: 'A placa ABERTA', ganho: 'Você viu que P · 1 = P', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'A cantina tem uma placa.', cena: 'cantAberta', legenda: 'Só sai lanche se tem pão E a cantina está aberta.' },
        { titulo: 'E se ela nunca fecha?', cena: 'cantAberta2', legenda: 'A placa vale sempre 1. Então só o pão importa!' },
      ] },
      cant('Cantina sempre aberta. Tire e ponha o pão.', 1, pao, V1, { inicio: [1], cenaOp: placa(1), ok: 'Só o pão importa: P · 1 = P.' }),
      { tipo: 'toque', instr: 'No circuito é igual. Mexa no P.', circ: comSempre('and', 1), mao: 'a', alvo: e => e.vistos >= 2, cenario: segue(V1, placa(1)), ok: 'A luz copia o P. Dá para tirar a AND e deixar só o fio!' },
      E(`${x('P · 1')} = ?`, [x('1'), x('P'), x('0')], 1, 'Isso! Vezes 1 não muda nada, como 7 × 1 = 7.', 'Lembre: 7 × 1 = 7.', { emLinha: true, cenario: pergunta([1], [p('P · 1', pao, 'pedido')], placa(1)) }),
    ] },
    { nome: 'Faça igual', micro: 'A placa FECHADA', ganho: 'Você viu que P · 0 = 0', telas: [
      cant('Agora está sempre FECHADA. Tente ganhar o lanche.', 1, () => 0, V0, { cenaOp: placa(0), ok: 'Impossível! Fechada, nunca sai lanche: P · 0 = 0.' }),
      { tipo: 'toque', instr: 'Tente acender a luz pelo P.', circ: comSempre('and', 0), mao: 'a', alvo: e => e.vistos >= 2, cenario: segue(V0, placa(0)), ok: 'Um 0 na AND trava a luz apagada.' },
      E(`${x('P · 0')} = ?`, [x('P'), x('1'), x('0')], 2, 'Isso! Vezes 0 dá sempre 0.', 'Lembre: 7 × 0 = 0.', { emLinha: true, cenario: pergunta([1], [p('P · 0', () => 0, 'pedido')], placa(0)) }),
    ] },
    { nome: 'Varie', micro: 'Pão OU bolo', ganho: 'Você viu que P + 1 = 1', telas: [
      cant('Pão OU bolo, e sempre tem bolo. Tente ficar sem lanche!', 1, () => 1, M1, { inicio: [1], cenaOp: bolo(1), ok: 'Não dá! O bolo garante o lanche: P + 1 = 1.' }),
      cant('Agora nunca tem bolo. Mexa no pão.', 1, pao, M0, { cenaOp: bolo(0), ok: 'Sem bolo, só o pão importa: P + 0 = P.' }),
      { tipo: 'toque', instr: 'No circuito, tente apagar a luz.', circ: comSempre('or', 1, 1), mao: 'a', alvo: e => e.vistos >= 2, cenario: segue(M1, bolo(1)), ok: 'Um 1 na OR trava a luz acesa.' },
      E('Qual destes dá sempre 1?', [x('P + 1'), x('P + 0'), x('P · 1')], 0, 'Isso! Na OR, basta um 1.', 'Qual deles nem precisa olhar o pão?', { emLinha: true, cenario: () => aCena([0], null, [p('?', null, 'sempre dá 1')], bolo(1)) }),
    ] },
    { nome: 'Sem ajuda', micro: 'P e o contrário de P', ganho: 'Você achou o nunca e o sempre', telas: [
      cant('O sino toca se TEM pão E NÃO TEM pão. Tente!', 1, () => 0, NUNCA, { saida: 'sino', mao: false, rot: ['P', 'sino'], ok: 'Nunca toca! Não dá para ter e não ter ao mesmo tempo.' }),
      cant('Agora toca se TEM pão OU NÃO TEM pão.', 1, () => 1, SEMPRE, { saida: 'sino', mao: false, rot: ['P', 'sino'], ok: 'Toca sempre! Um dos dois é sempre verdade.' }),
      { tipo: 'toque', instr: `Este é P · ${b('P')}. Tente acender.`, circ: comNot('and'), mao: 'a', alvo: e => e.vistos >= 2, cenario: segue(NUNCA, { saida: 'sino' }), ok: 'Um lado é sempre 0: a luz nunca acende.' },
      E(`${x(`P + ${b('P')}`)} = ?`, [x('0'), x('1'), x('P')], 1, 'Isso! Um dos lados está sempre em 1.', 'Com pão, o P é 1. Sem pão, quem é 1?', { emLinha: true, cenario: pergunta([0], [p('P + ~P', () => 1, 'toca quando')], { saida: 'sino' }) }),
    ] },
    { nome: 'Desafio', micro: 'O suco importa?', ganho: 'Medalha das regras', telas: [
      cant('', 2, pao, [p('P + P · S', pao, 'pão, OU pão E suco')], { modo: 'linha', instr: e => `${e[0] ? 'Tem' : 'Sem'} pão, ${e[1] ? 'tem' : 'sem'} suco. Sai lanche?`, conta: e => `${e[0]} + ${e[0]} · ${e[1]}`, porque: e => `Primeiro o ponto: ${e[0]} · ${e[1]} = ${e2(e)}. Depois ${e[0]} + ${e2(e)}.`, ok: 'Olhe a tabela: o lanche copia a coluna do P!' }),
      E(`${x('P + P · S')} é gêmeo de quem?`, [x('P'), x('P · S'), x('S')], 0, 'Isso! O suco não muda nada. Basta o pão.', 'Compare a saída com a coluna do P.', { emLinha: true, cenario: pergunta([1, 0], [p('P + P · S', pao, 'pedido')]) }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'O QUE NÃO MUDA A RESPOSTA PODE SAIR', frase: 'Cada peça que sai deixa o circuito <b>menor</b>, com o mesmo resultado.', figura: 'regras4' },
    ] },
  ],
};

const DM1 = [p('~(P + S)', nor, 'NÃO (pão OU suco)'), p('~P · ~S', nor, 'NÃO pão E NÃO suco')], DM2 = [p('~(P · S)', nand, 'NÃO (pão E suco)'), p('~P + ~S', nand, 'NÃO pão OU NÃO suco')];
const BIA = { saida: 'bia' };
const bia = (instr, f, pedidos, extra) => cant(instr, 2, f, pedidos, { ...BIA, rot: ['P', 'S', 'Bia'], resp: ['Recusa', 'Aceita'], ...extra });
const linhaBia = (f, regra, ped, extra) => bia('', f, ped, { modo: 'linha', regra, instr: e => `Bandeja com ${['nada', 'suco', 'pão', 'pão e suco'][e[0] * 2 + e[1]]}. A Bia aceita?`, ...extra });
export const MODULO_DEMORGAN = {
  id: 'demorgan', titulo: 'De Morgan', historia: 'Dizer NÃO de dois jeitos', capa: 'simplificar',
  fases: [
    { nome: 'Conheça', micro: 'Não quero nenhum', ganho: 'Você usou a regra de De Morgan', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'A Bia está sem fome.', cena: 'biaNao', legenda: '"NÃO quero (pão OU suco)."' },
        { titulo: 'Dá para dizer de outro jeito.', cena: 'biaNao2', legenda: 'NÃO quero pão E NÃO quero suco. O OU virou E!' },
      ] },
      bia('Faça a Bia aceitar a bandeja.', nor, DM1, { modo: 'mexer', inicio: [1, 1], alvo: (e, s) => s === 1, ok: 'Só com a bandeja vazia. As duas frases concordam sempre!' }),
      quebra('NÃO (pão OU suco). Diga do outro jeito.', [['NÃO pão', '~P'], ['e o OU vira...', '·', 'O OU troca: vira E.'], ['NÃO suco', '~S']], ['+', '~S', 'P', '·', '~P'], 'A barra quebrou em duas e o + virou ponto.', { cenario: () => aCena([0, 0], 1, [DM1[0]], BIA) }),
      { tipo: 'conceito', nome: 'DE MORGAN (quebre a barra, troque o sinal)', frase: 'Cada letra leva o <b>seu pedaço da barra</b>, e o sinal troca.', figura: 'x-~(P + S) = ~P · ~S' },
    ] },
    { nome: 'Faça igual', micro: 'Os dois juntos, não', ganho: 'Você quebrou a barra da AND', telas: [
      bia('Agora ela só NÃO quer os dois juntos. Faça ela recusar.', nand, DM2, { modo: 'mexer', alvo: (e, s) => s === 0, ok: 'Isso! Ela só recusa pão E suco juntos.' }),
      quebra('NÃO (pão E suco). Diga do outro jeito.', [['NÃO pão', '~P'], ['e o E vira...', '+', 'O E troca: vira OU.'], ['NÃO suco', '~S']], ['~P', '·', 'S', '+', '~S'], 'Quebrou a barra: o ponto virou +.', { cenario: () => aCena([1, 0], 1, [DM2[0]], BIA) }),
      linhaBia(nand, '~P + ~S', [p('~P + ~S', nand, 'NÃO pão OU NÃO suco')], { conta: e => `${1 - e[0]} + ${1 - e[1]}`, porque: e => `Inverta os dois: ${1 - e[0]} + ${1 - e[1]}.`, ok: 'É a mesma tabela da peça NAND, do módulo 4!' }),
    ] },
    { nome: 'Varie', micro: 'Monte o gêmeo', ganho: 'Você montou uma NOR sem NOR', telas: [
      { tipo: 'montar', instr: `Monte ${b('P')} · ${b('S')}. Primeiro, uma barra para cada.`, circ: nanb('and', false), alvoFios: [['a', 'na'], ['b', 'nb']], mao: true, ok: `Agora temos ${b('P')} e ${b('S')}.`, erro: 'P vai no NOT de cima, S no NOT de baixo.' },
      { tipo: 'montar', instr: 'Agora o ponto: os dois NOT na AND, e a AND na luz.', circ: { ...nanb('and', false), fios: [['a', 'na'], ['b', 'nb']] }, alvoFios: [['na', 'g', 0], ['nb', 'g', 1], ['g', 'l']], mao: true, ok: `${b('P')} · ${b('S')} pronto!`, erro: 'NOT de cima no pino de cima da AND, o de baixo no de baixo.' },
      { tipo: 'toque', instr: 'Teste: faça a Bia aceitar.', circ: nanb('and', true, 1, 1), mao: 'a', alvo: e => e.val.l === 1, cenario: segue([p('~P · ~S', nor, 'a Bia aceita')], BIA), ok: 'Só com tudo em 0. É igual à peça NOR!' },
    ] },
    { nome: 'Sem ajuda', micro: 'Quebre a barra', ganho: 'Você usa De Morgan sem ajuda', telas: [
      quebra(`Quebre a barra: ${b('P · S')}`, [['', '~P', 'O P leva um pedaço da barra.'], ['', '+', 'O sinal troca.'], ['', '~S', 'O S leva o outro pedaço da barra.']], ['S', '+', '~S', '·', 'P', '~P'], 'Quebrou e trocou!', { cenario: () => aCena([0, 1], 1, [DM2[0]], BIA) }),
      E('"NÃO tem (pão E suco)." É o mesmo que dizer:', ['Falta pão OU falta suco', 'Falta pão E falta suco'], 0, 'Isso! Basta faltar um. O E virou OU.', 'Tem pão, mas falta suco: a frase já é verdade.', { cenario: () => aCena([1, 0], 1, [p('~(P · S)', nand, 'NÃO tem (pão E suco)')], { saida: 'sino' }) }),
      linhaBia(nor, '~P · ~S', [p('~P · ~S', nor, 'NÃO pão E NÃO suco')], { conta: e => `${1 - e[0]} · ${1 - e[1]}`, porque: e => `Inverta os dois: ${1 - e[0]} · ${1 - e[1]}.`, ok: 'Só a bandeja vazia passa: é a NOR.' }),
    ] },
    { nome: 'Desafio', micro: 'A caixa sem AND', ganho: 'Medalha de De Morgan', telas: [
      { tipo: 'zoom', camadas: [{ titulo: 'Faltou AND na caixa de peças!', cena: 'caixaPecas', legenda: 'Dá para fazer pão E suco só com NOT e OR?' }] },
      { tipo: 'montar', instr: 'Ligue cada chave no seu NOT e os dois NOT na OR.', circ: andDeOr(), alvoFios: [['a', 'na'], ['b', 'nb'], ['na', 'g', 0], ['nb', 'g', 1]], mao: false, ok: `${b('P')} + ${b('S')} quer dizer: falta alguma coisa.`, erro: 'Chave no NOT da mesma linha. Os NOT vão na OR.' },
      { tipo: 'montar', instr: 'Agora a OR no último NOT, e ele na luz.', circ: andDeOr([['a', 'na'], ['b', 'nb'], ['na', 'g', 0], ['nb', 'g', 1]]), alvoFios: [['g', 'nf'], ['nf', 'l']], mao: false, ok: '"NÃO falta nada" é o mesmo que "tem os dois"!', erro: 'A OR vai no NOT da direita. Ele vai na luz.' },
      { tipo: 'toque', instr: 'Virou AND? Tire um item e veja.', circ: andDeOr([['a', 'na'], ['b', 'nb'], ['na', 'g', 0], ['nb', 'g', 1], ['g', 'nf'], ['nf', 'l']]), mao: 'a', alvo: e => e.val.l === 0, cenario: segue([p('P · S', e2, 'pão E suco')]), ok: 'Faltou um, acabou o lanche. É uma AND feita de NOT e OR!' },
    ] },
  ],
};

export const MODULO_KARNAUGH = {
  id: 'karnaugh', titulo: 'O jogo de agrupar', historia: 'Mapa de Karnaugh', capa: 'simplificar',
  fases: [
    { nome: 'Conheça', micro: 'A tabela vira mapa', ganho: 'Você preencheu um mapa', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Pedido do dia: pão OU suco.', cena: 'cantOu', legenda: 'São 4 jeitos de ter pão e suco. Dá para ver todos juntos?' },
        { titulo: 'A tabela pode virar uma grade.', cena: 'tabGrade', legenda: 'Cada linha da tabela vira uma casa.' },
        { titulo: 'Na grade, os parecidos ficam vizinhos.', cena: 'vizinhos', legenda: 'De uma casa para a vizinha, só uma letra muda.' },
      ] },
      K('Pão OU suco: em cada casa, sai lanche?', 2, ou, { dadas: [0], cenario: casaK(2, ou, 'P + S'), ok: 'Só fica sem lanche quem não tem nada.', erro: 'Olhe a cena de cada casa: basta um item.' }),
      { tipo: 'conceito', nome: 'MAPA DE KARNAUGH (a tabela em forma de grade)', frase: 'A <b>linha</b> diz se tem pão. A <b>coluna</b> diz se tem suco.', figura: 'k2-0111' },
    ] },
    { nome: 'Faça igual', micro: 'Junte os vizinhos', ganho: 'Você fez um grupo de 2', telas: [
      G('Junte as duas casas com 1.', 2, pao, [2, 3], { cenario: casaK(2, pao, 'P · ~S + P · S'), ok: 'Com ou sem suco, sai lanche. O S some e sobra o P!', erro: 'Escolha só as casas com 1.' }),
      { tipo: 'conceito', nome: 'NO GRUPO, QUEM MUDA SOME', frase: 'A letra que <b>fica igual</b> é a resposta curta.', figura: 'k2-0011-g23' },
      E('Então, qual é o pedido curto?', [x('P'), x('S'), x('P · S')], 0, 'Isso! Só o P ficou igual.', 'Qual letra não mudou dentro do grupo?', { emLinha: true, figura: 'k2-0011-g23' }),
    ] },
    { nome: 'Varie', micro: 'Grupo em pé', ganho: 'Você juntou uma coluna', telas: [
      G('Agora os vizinhos estão em pé. Junte!', 2, suco, [1, 3], { cenario: casaK(2, suco, '~P · S + P · S'), ok: 'Com ou sem pão, sai lanche. O P some e sobra o S!', erro: 'Os dois 1 estão na coluna S = 1.' }),
      K('Pão E suco: preencha o mapa.', 2, e2, { cenario: casaK(2, e2, 'P · S'), ok: 'Um 1 sozinho, sem vizinho: não dá para encurtar.', erro: 'Precisa dos dois itens. Olhe a cena de cada casa.' }),
      E('Qual destes mapas dá para encurtar?', [['', 'k2-0001'], ['', 'k2-0110'], ['', 'k2-0101']], 2, 'Isso! Os dois 1 são vizinhos.', 'Procure dois 1 lado a lado. Na diagonal não vale.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Pão, suco e fruta', ganho: 'Você fez um grupo de 4', telas: [
      { tipo: 'conceito', nome: 'COM 3 LETRAS, 8 CASAS', frase: 'As colunas vão <b>00, 01, 11, 10</b>: assim só uma letra muda por vez.', figura: 'k3-00110011' },
      K('O combo sai com 2 itens ou mais. Complete!', 3, maioria, { dadas: [0, 1, 4, 7], cenario: casaK(3, maioria, '2 ou mais'), ok: 'Isso! Todo par de itens ganha o combo.', erro: 'Conte os itens da cena: são 2 ou mais?' }),
      G('Outro pedido: junte as quatro casas com 1.', 3, suco, [2, 3, 6, 7], { cenario: casaK(3, suco, 'P·S·F + ...'), ok: 'O P e o F mudam e somem. Sobrou só o S!', erro: 'Os 1 formam um quadrado de 4 casas.' }),
      E('Um grupo de 4 deixou quantas letras?', ['1', '2', '3'], 0, 'Isso! Grupo de 4 tira duas letras.', 'Eram P, S e F. Duas mudaram e sumiram.', { emLinha: true, figura: 'k3-00110011-g2367' }),
    ] },
    { nome: 'Desafio', micro: 'Encurte o pedido', ganho: 'Medalha do mapa', telas: [
      { tipo: 'zoom', camadas: [{ titulo: 'Que pedido comprido!', cena: 'combo', legenda: 'Pão, suco e fruta, OU pão e suco SEM fruta.' }] },
      G('Junte os vizinhos para encurtar.', 3, e2, [6, 7], { cenario: casaK(3, e2, 'P·S·F + P·S·~F'), ok: 'Com ou sem fruta, dá igual. O F some!', erro: 'Os dois 1 estão na linha P = 1, lado a lado.' }),
      E('Como fica o pedido curto?', [x('P · S · F'), x('P · S'), x('F')], 1, 'Isso! De 6 letras para 2.', 'O F mudou dentro do grupo. Quem ficou?', { emLinha: true, figura: 'k3-00000011-g67' }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'GRUPO MAIOR, CIRCUITO MENOR', frase: 'Grupo de 2 tira uma letra. Grupo de 4 tira <b>duas</b>.', figura: 'k3-00110011-g2367' },
    ] },
  ],
};
