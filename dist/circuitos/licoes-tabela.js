// Módulo 5: tabela verdade e expressões (4 blocos de 5 fases).
const b = v => `<span class="nbar">${v}</span>`; // barra em cima = NOT
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const maioria = e => (e[0] + e[1] + e[2] >= 2 ? 1 : 0);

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
const abC = (a = 0, c2 = 0, c = 0, fios = 6) => ({ nos: [ch('a', a, 84, 'A', 0.75), ch('b', c2, 194, 'B', 0.75), ch('c', c, 304, 'C', 0.75), P('and', 'g1', 380, 130), P('or', 'g2', 540, 210), luz()],
  fios: [['a', 'g1', 0], ['b', 'g1', 1], ['g1', 'g2', 0], ['c', 'g2', 1], ['g2', 'l']].slice(0, fios) });
// (A + B) · C
const ouE = (...v) => { const c = abC(...v), troca = { g1: 'or', g2: 'and' }; return { ...c, nos: c.nos.map(n => (troca[n.id] ? { ...n, porta: troca[n.id] } : n)) }; };
// NOT (A · B)
const nAB = (a = 1, c = 1, fios = 4) => ({ nos: [ch('a', a, 110, 'A'), ch('b', c, 270, 'B'), P('and', 'g', 380, 190), N('n', 545, 190), luz()], fios: [['a', 'g', 0], ['b', 'g', 1], ['g', 'n'], ['n', 'l']].slice(0, fios) });

// os três amigos: a mesma cena do começo ao fim; o que muda é a regra
const AMIGOS = ['Ana', 'Bia', 'Caio'];
const junta = l => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l.at(-1));
const quem = e => { const q = AMIGOS.filter((_, k) => e[k]); return q.length === 3 ? 'Os três querem.' : q.length === 0 ? 'Ninguém quer.' : q.length === 1 ? `Só ${q[0]} quer.` : `${junta(q)} querem.`; };
const votos = e => e[0] + e[1] + e[2];
const nVotos = e => `${votos(e)} "quero"`;
const conte = e => `Conte as plaquinhas laranja: ${votos(e) === 0 ? 'nenhuma' : votos(e)}.`;
const cine = extra => ({ tipo: 'viva', cena: 'cinema', n: 3, f: maioria, rot: [...AMIGOS, 'vão?'], regra: '2 ou mais', placa: ['HOJE NÃO', 'VÃO!'], pergunta: 'VÃO?', resp: ['Não vão', 'Vão'], conta: nVotos,
  ondeClicar: 'nos amigos para mudar o voto', instr: e => `${quem(e)} Eles vão?`, porque: e => `${conte(e)} Precisa de 2 ou mais.`, ...extra });
const todos = extra => cine({ f: e => e[0] & e[1] & e[2], rot: [...AMIGOS, 'ganha?'], regra: 'só com os 3', placa: ['SEM PROMOÇÃO', 'PROMOÇÃO!'], pergunta: 'PROMOÇÃO?', resp: ['Não ganha', 'Ganha'], instr: e => `Promoção: só com os TRÊS. ${quem(e)} Ganha?`, porque: e => `${conte(e)} Precisa das 3.`, ...extra });
const alguem = extra => cine({ f: e => e[0] | e[1] | e[2], rot: [...AMIGOS, 'compra?'], regra: 'basta 1', placa: ['SEM PIPOCA', 'PIPOCA!'], pergunta: 'PIPOCA?', resp: ['Não compra', 'Compra'], instr: e => `Pipoca: basta UM querer. ${quem(e)} Compram?`, porque: e => `${conte(e)} Basta uma para comprar.`, ...extra });
const casaAlarme = extra => ({ tipo: 'viva', cena: 'alarme', n: 3, f: e => e[0] & (e[1] | e[2]), rot: ['alarme', 'porta', 'janela', 'sirene'], regra: 'alarme E', conta: () => '(porta OU janela)', resp: ['Não toca', 'Toca'],
  ondeClicar: 'no alarme, na porta e na janela', instr: e => `Alarme ${e[0] ? 'ligado' : 'desligado'}, porta ${e[1] ? 'aberta' : 'fechada'}, janela ${e[2] ? 'aberta' : 'fechada'}. Toca?`,
  porque: e => (e[0] ? 'O alarme está ligado. Tem porta OU janela aberta?' : 'O alarme está desligado. Assim a sirene pode tocar?'), ...extra });

export const MODULO_TAB3 = {
  id: 'tab3', titulo: 'Tabela com 3 entradas', historia: 'A votação do cinema', capa: 'tabela',
  fases: [
    { nome: 'Conheça', micro: 'Três amigos votam', ganho: 'Você descobriu a tabela verdade', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Três amigos na porta do cinema.', cena: 'cineConvite', legenda: 'Ana, Bia e Caio precisam decidir juntos: entrar ou não?' },
        { titulo: 'Eles fazem um combinado.', cena: 'cineCombinado', legenda: 'Se 2 ou mais quiserem, eles vão. Isso se chama maioria.' },
      ] },
      cine({ modo: 'mexer', instr: 'Mude os votos até eles irem ao cinema.', alvo: (e, s) => s === 1, mao: true, ok: 'Isso! Com 2 "quero", a maioria venceu.' }),
      { tipo: 'escolha', instr: 'Cada voto virou um número. "QUERO" virou qual?', figura: 'votos-110', emLinha: true, ops: [['<span class="bmini b1">1</span>', 'txt'], ['<span class="bmini b0">0</span>', 'txt']], certa: 0, ok: 'Isso! Quero = 1. Não quero = 0. Cada amigo é uma entrada.', erro: 'A plaquinha QUERO é laranja, como o fio com energia.' },
      cine({ modo: 'descobrir', instr: 'De quantos jeitos eles podem votar? Ache todos!', mao: true, ok: 'São 8 jeitos, e você achou todos!' }),
      { tipo: 'conceito', titulo: 'Você anotou todos os jeitos de votar!', nome: 'TABELA VERDADE (lista de todos os jeitos)', frase: 'Cada linha é <b>um jeito de votar</b> e o que acontece com ele.', figura: 'tabviva' },
    ] },
    { nome: 'Faça igual', micro: 'Uma linha de cada vez', ganho: 'Você completou a tabela da maioria', telas: [
      cine({ modo: 'linha', dadas: [0, 2, 5, 7], ok: 'Tabela pronta! 4 jeitos dão "vão".' }),
      { tipo: 'conceito', titulo: 'Como não esquecer nenhum jeito?', nome: 'CONTE EM BINÁRIO', frase: 'As linhas contam: <b>0, 1, 2... até 7</b>. Assim nenhum jeito fica de fora.', figura: 'tabconta' },
      { tipo: 'escolha', instr: 'Contando em binário: que linha vem depois desta?', figura: 'peso-011', emLinha: true, ops: [['110', 'txt'], ['100', 'txt'], ['101', 'txt']], certa: 1, ok: 'Isso! 011 é o 3. Depois vem o 4, que é 100.', erro: '011 é 2 + 1 = 3. Qual delas é o 4?' },
      { tipo: 'escolha', instr: 'Entrou mais um amigo na votação. Quantas linhas agora?', figura: 'dobra', emLinha: true, ops: [['9', 'txt'], ['12', 'txt'], ['16', 'txt']], certa: 2, ok: 'Isso! Cada entrada nova dobra as linhas: 8 × 2 = 16.', erro: 'Siga as setas: 2, 4, 8... sempre dobra.' },
    ] },
    { nome: 'Varie', micro: 'Os mesmos amigos, outras regras', ganho: 'Você fez as tabelas do "todos" e do "alguém"', telas: [
      todos({ modo: 'linha', dadas: [0, 1, 2, 4], ok: 'Só uma linha ganha: 111. É a AND com 3 entradas!' }),
      alguem({ modo: 'linha', dadas: [3, 5, 6, 7], ok: 'Só 000 fica sem pipoca. É a OR com 3 entradas!' }),
      { tipo: 'escolha', instr: 'Voltando à maioria (2 ou mais): em qual eles vão?', ops: [['100', 'votos-100'], ['010', 'votos-010'], ['101', 'votos-101']], certa: 2, ok: 'Isso! Ana e Caio querem: 2 votos.', erro: 'Procure a cena com 2 plaquinhas laranja.' },
    ] },
    { nome: 'Sem ajuda', micro: 'A tabela inteira', ganho: 'Tabela de 8 linhas sem ajuda', telas: [
      cine({ modo: 'linha', conta: null, ok: 'As 8 linhas, sem ajuda!' }),
      { tipo: 'escolha', instr: 'Alguém copiou a tabela e errou UMA linha. Qual?', figura: 'taberro', emLinha: true, ops: [['011', 'txt'], ['100', 'txt'], ['101', 'txt']], certa: 2, ok: 'Isso! Em 101, dois querem: tinha que dar 1.', erro: 'Em cada linha, conte os 1. Com 2 ou mais, tem que dar 1.' },
    ] },
    { nome: 'Desafio', micro: 'O alarme da casa', ganho: 'Medalha da tabela verdade', telas: [
      casaAlarme({ modo: 'mexer', instr: 'Ligado, o alarme toca se algo abrir. Faça a sirene tocar!', alvo: (e, s) => s === 1, mao: true, ok: 'Tocou! Alarme ligado E alguma coisa aberta.' }),
      casaAlarme({ modo: 'linha', dadas: [0, 1, 2], ok: 'Tabela do alarme pronta! Ele só toca em 3 linhas.' }),
      casaAlarme({ modo: 'mexer', inicio: [1, 1, 1], instr: 'Faça silêncio SEM desligar o alarme.', ondeClicar: 'na porta e na janela', alvo: (e, s) => s === 0 && e[0] === 1, ok: 'Isso! Tudo fechado: é a linha 100.' }),
    ] },
  ],
};

// ---------- blocos 2, 3 e 4: a mesma casa do começo ao fim. P = porta aberta, N = noite, B = botão pressionado ----------
const sn = v => (v ? '1' : '0');
const casaV = extra => ({ tipo: 'viva', cena: 'casa', n: 2, mapa: [0, 1], f: e => e[0] & e[1], rot: ['P', 'N', 'luz'], regra: 'P · N', resp: ['Apagada', 'Acesa'], ondeClicar: 'na porta e no céu',
  instr: e => `Porta ${e[0] ? 'aberta' : 'fechada'}, ${e[1] ? 'noite' : 'dia'}. E a luz?`, ...extra });
const casa3 = extra => casaV({ n: 3, mapa: [0, 1, 2], rot: ['P', 'N', 'B', 'luz'], ondeClicar: 'na porta, no céu e no botão', instr: e => `Porta ${e[0] ? 'aberta' : 'fechada'}, ${e[1] ? 'noite' : 'dia'}, botão ${e[2] ? 'pressionado' : 'solto'}. E a luz?`, ...extra });
const caoV = extra => casaV({ saida: 'cao', rot: ['P', 'N', 'cão sai?'], resp: ['Dorme', 'Sai'], instr: e => `Porta ${e[0] ? 'aberta' : 'fechada'}, ${e[1] ? 'noite' : 'dia'}. O cão sai?`, ...extra });
const traduz = (instr, frase, ops, ok, extra = {}) => ({ tipo: 'traduz', instr, frase, ops, ok, ...extra });
const cen = (p, n, bt, sai, saida) => () => ['casa', [p, n, bt], sai, { saida }];
// a cena acompanha o circuito: a chave vira a porta, o céu ou o botão, e a luz vira a saída
const liga = (saida, b3 = false) => ({ val }) => ['casa', [val.a, val.b, b3 ? val.c : null], val.l === undefined ? null : val.l, { saida }];
const ligaQ = (saida, b3 = false) => ({ val, visto }) => ['casa', [val.a, val.b, b3 ? val.c : null], visto ? val.l : null, { saida }];
const nomear = (c, nomes) => ({ ...c, nos: c.nos.map(n => (nomes[n.id] ? { ...n, rotulo: nomes[n.id] } : n)) });
const PN = { a: 'P', b: 'N', c: 'B', l: 'luz' }, CAO = { a: 'P', b: 'N', l: 'cão' };
const x = s => `<span class="expr">${s}</span>`;

export const MODULO_EXPR = {
  id: 'expr', titulo: 'Expressões', historia: 'A regra em poucos símbolos', capa: 'tabela',
  fases: [
    { nome: 'Conheça', micro: 'E vira ponto', ganho: 'Você escreveu P · N', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'A luz da entrada tem uma regra.', cena: 'casaRegra', legenda: 'Ela acende se a porta estiver aberta E for noite.' },
        { titulo: 'Escrever isso toda hora cansa...', cena: 'casaCurta', legenda: 'Então a gente encurta: P é a porta aberta, N é a noite.' },
      ] },
      casaV({ modo: 'mexer', instr: 'Acenda a luz da entrada.', regra: 'porta E noite', alvo: (e, s) => s === 1, mao: true, ok: 'Isso! Porta aberta E noite: acende.' }),
      traduz('Troque cada pedaço da frase por um símbolo.', [['porta aberta', 'P', 'Porta começa com P.'], ['E', '·', 'Aqui o "E" vira um ponto.'], ['noite', 'N', 'Noite começa com N.']], ['·', 'N', 'P'], 'P · N: a frase inteira em 3 símbolos.', { cenario: cen(1, 1, null, 1) }),
      { tipo: 'conceito', nome: 'EXPRESSÃO (a regra escrita em símbolos)', frase: 'O <b>E</b> da peça AND vira <b>ponto</b>. É como a vezes: <nobr>1 · 1 = 1.</nobr>', figura: 'cena-casaCurta' },
      E('Porta aberta, mas é dia. Quanto dá 1 · 0?', ['1', '0'], 1, 'Isso! 1 × 0 = 0: a luz fica apagada.', 'É como a vezes: 1 × 0.', { emLinha: true, cenario: ({ visto }) => ['casa', [1, 0, null], visto ? 0 : null] }),
    ] },
    { nome: 'Faça igual', micro: 'OU vira mais', ganho: 'Você escreveu P + N', telas: [
      casaV({ modo: 'mexer', inicio: [1, 1], f: e => e[0] | e[1], regra: 'porta OU noite', instr: 'Regra nova: porta OU noite. Apague a luz.', alvo: (e, s) => s === 0, mao: true, ok: 'Isso! Só apaga com a porta fechada e de dia.' }),
      traduz('Escreva a regra nova.', [['porta aberta', 'P'], ['OU', '+', 'O "OU" vira mais.'], ['noite', 'N']], ['P', '·', 'N', '+'], 'P + N: lê-se "P ou N".', { cenario: cen(0, 1, null, 1) }),
      casaV({ modo: 'linha', f: e => e[0] | e[1], regra: 'P + N', conta: e => `${sn(e[0])} + ${sn(e[1])}`, porque: () => 'Na OU, basta um 1 para acender.', ok: '1 + 1 deu 1: a luz já está acesa, não acende duas vezes.' }),
      E('É dia, a porta abriu e a luz acendeu. Qual é a regra?', [x('P + N'), x('P · N')], 0, 'Isso! Bastou a porta: é OU.', 'No ponto, precisa dos dois. Aqui só a porta bastou.', { emLinha: true, cenario: cen(1, 0, null, 1) }),
    ] },
    { nome: 'Varie', micro: 'A barra é o NÃO', ganho: 'Você usou a barra em cima', telas: [
      caoV({ n: 1, mapa: [1], modo: 'mexer', inicio: [1], f: e => 1 - e[0], rot: ['N', 'acorda?'], regra: 'NÃO noite', instr: 'O cão só acorda se NÃO for noite. Acorde ele!', ondeClicar: 'no céu', alvo: (e, s) => s === 1, mao: true, ok: 'Bom dia! NÃO é noite: ele acorda.' }),
      { tipo: 'conceito', nome: 'BARRA EM CIMA (quer dizer NÃO)', frase: `${b('N')} (lê-se "não N") é o contrário de N: a peça NOT.`, figura: 'cena-casaBarra' },
      traduz('Quando o cão sai para brincar?', [['porta aberta', 'P'], ['E', '·'], ['NÃO é noite', '~N', 'O "NÃO" vira a barra em cima do N.']], ['N', '·', '~N', 'P', '+'], `P · ${b('N')}: porta aberta e não é noite.`, { cenario: cen(1, 0, null, 1, 'cao') }),
      caoV({ modo: 'linha', f: e => e[0] & (1 - e[1]), regra: 'P · ~N', conta: e => `${sn(e[0])} · ${sn(1 - e[1])}`, porque: e => `${e[1] ? 'É noite, então N com barra vale 0.' : 'É dia, então N com barra vale 1.'} E a porta?`, ok: 'Só sai na linha 1 0: porta aberta, de dia.' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Quem vem primeiro?', ganho: 'Você calcula expressões', telas: [
      { tipo: 'conceito', nome: 'PRIMEIRO O PONTO, DEPOIS O MAIS', frase: 'Igual na escola: em <nobr>2 × 3 + 1</nobr>, o <b>×</b> vem antes do <b>+</b>.', figura: 'ordem' },
      casa3({ modo: 'linha', dadas: [0, 1, 3, 6], f: e => (e[0] & e[1]) | e[2], regra: 'P · N + B', conta: e => `${sn(e[0])} · ${sn(e[1])} + ${sn(e[2])}`, porque: e => `Primeiro o ponto: ${sn(e[0])} · ${sn(e[1])} = ${sn(e[0] & e[1])}. Depois + ${sn(e[2])}.`, ok: 'O botão acende sozinho. Sem ele, precisa de porta e noite.' }),
      { tipo: 'conceito', titulo: 'E se o mais precisar vir primeiro?', nome: 'PARÊNTESES VÊM ANTES DE TUDO', frase: 'O que está <b>dentro</b> deles é calculado primeiro.', figura: 'ordemp' },
      casa3({ modo: 'mexer', f: e => e[0] & (e[1] | e[2]), regra: 'P · (N + B)', instr: 'Acenda a luz de DIA.', alvo: (e, s) => s === 1 && e[1] === 0, ok: 'Isso! Porta aberta e botão: 1 · (0 + 1) = 1.' }),
    ] },
    { nome: 'Desafio', micro: 'Da frase à expressão', ganho: 'Medalha das expressões', telas: [
      traduz('A luz acende quando...', [['é noite', 'N'], ['OU', '+'], ['botão pressionado', 'B']], ['B', '+', 'P', 'N', '·'], 'N + B pronto!', { cenario: cen(0, 0, 1, 1) }),
      traduz('A luz acende quando...', [['porta aberta', 'P'], ['E', '·'], ['noite', 'N'], ['OU', '+'], ['botão pressionado', 'B']], ['N', '+', 'P', '·', 'B'], 'P · N + B: cinco símbolos no lugar da frase toda.', { cenario: cen(1, 1, 0, 1) }),
      E(`O que quer dizer ${x(`${b('N')} · B`)}?`, ['É noite E botão', 'NÃO é noite OU botão', 'NÃO é noite E botão'], 2, 'Isso! A barra é NÃO, o ponto é E.', 'A barra está só no N. E o ponto, é E ou OU?', { cenario: ({ visto }) => ['casa', visto ? [0, 0, 1] : [0, 0, 0], visto ? 1 : null] }),
    ] },
  ],
};

const lerCirc = (circ, frase, ops, ok, extra = {}) => traduz('Siga os fios e escreva a expressão.', frase, ops, ok, { circ, ...extra });
export const MODULO_C2E = {
  id: 'c2e', titulo: 'Do circuito à expressão', historia: 'Ler o circuito da casa', capa: 'tabela',
  fases: [
    { nome: 'Conheça', micro: 'Siga os fios', ganho: 'Você leu um circuito', telas: [
      { tipo: 'toque', instr: 'Este circuito cuida do cão. Faça ele sair!', circ: nomear(aNotB(0, 1), CAO), alvo: e => e.val.l === 1, mao: 'a', cenario: liga('cao'), ok: 'Porta aberta e dia: ele sai!' },
      { tipo: 'conceito', titulo: 'Dá para ler o circuito como uma frase.', nome: 'SIGA OS FIOS, DA ESQUERDA PARA A DIREITA', frase: 'NOT vira <b>barra</b>. AND vira <b>ponto</b>. OR vira <b>mais</b>.', figura: nomear(aNotB(1, 0), CAO) },
      lerCirc(nomear(aNotB(1, 0), CAO), [['P vai direto', 'P'], ['peça AND', '·', 'A AND é o "E": ponto.'], ['N passa pelo NOT', '~N', 'O NOT vira o bit: barra no N.']], ['N', '·', 'P', '+', '~N'], `P · ${b('N')}: a regra do cão!`),
    ] },
    { nome: 'Faça igual', micro: 'Duas portas seguidas', ganho: 'Você leu circuitos de 3 entradas', telas: [
      { tipo: 'toque', instr: 'Acenda a luz só com o botão B.', circ: nomear(abC(0, 0, 0), PN), alvo: e => e.val.l === 1 && e.val.a + e.val.b === 0, mao: 'c', cenario: liga('luz', true), ok: 'O B vai direto para a OR: basta ele.' },
      { tipo: 'toque', instr: 'Agora acenda SEM o botão.', circ: nomear(abC(0, 0, 0), PN), alvo: e => e.val.l === 1 && e.val.c === 0, mao: 'a', cenario: liga('luz', true), ok: 'Porta E noite também acendem.' },
      lerCirc(nomear(abC(1, 1, 0), PN), [['P', 'P'], ['peça AND', '·'], ['N', 'N'], ['peça OR', '+', 'A OR é o "OU": mais.'], ['B', 'B']], ['+', 'B', '·', 'N', 'P'], 'P · N + B. Leu o circuito inteiro!'),
    ] },
    { nome: 'Varie', micro: 'A barra que cobre tudo', ganho: 'Você leu um NOT no final', telas: [
      { tipo: 'toque', instr: 'Agora o NOT está no fim. Apague a luz.', circ: nomear(nAB(0, 1), PN), mao: 'a', alvo: e => e.val.l === 0, cenario: liga('luz'), ok: 'Só apaga com P · N = 1: o NOT vira o resultado.' },
      E('O NOT vem depois da AND. Onde fica a barra?', [x(`${b('P')} · N`), x(b('P · N')), x(`P · ${b('N')}`)], 1, 'Isso! O NOT pega o resultado todo: a barra cobre tudo.', 'O NOT não está em uma entrada só: está no fim.', { circ: nomear(nAB(), PN) }),
      { tipo: 'simnao', instr: 'Porta aberta, mas é dia. A luz acende?', circ: nomear(nAB(1, 0), PN), esconde: 'l', zona: 'saida', cenario: ligaQ('luz'), certa: true, ok: 'P · N = 0, e o NOT vira 1.', erro: 'Calcule P · N. Depois o NOT inverte.' },
    ] },
    { nome: 'Sem ajuda', micro: 'Ler e calcular', ganho: 'Você lê e calcula sozinho', telas: [
      lerCirc(nomear(notAoB(1, 0), PN), [['', '~P', 'O P passa pelo NOT.'], ['', '+', 'Olhe a peça do meio: é uma OR.'], ['', 'N', 'O N vai direto.']], ['N', 'P', '·', '~P', '+', '~N'], `${b('P')} + N, sem ajuda!`),
      { tipo: 'simnao', instr: 'Porta aberta e é noite. A luz acende?', circ: nomear(notAoB(1, 1), PN), esconde: 'l', zona: 'saida', cenario: ligaQ('luz'), certa: true, ok: 'O N em 1 já basta na OR.', erro: 'Na OR basta uma entrada em 1. Olhe o N.' },
      { tipo: 'simnao', instr: 'Porta fechada e é dia. O cão sai?', circ: nomear(aNotB(0, 0), CAO), esconde: 'l', zona: 'saida', cenario: ligaQ('cao'), certa: false, ok: 'P = 0 zera a AND.', erro: 'A AND precisa das duas. E o P?' },
    ] },
    { nome: 'Desafio', micro: 'Circuito, expressão e tabela', ganho: 'Medalha da leitura', telas: [
      lerCirc(nomear(ouE(1, 0, 1), PN), [['', '(P + N)', 'P e N entram em qual peça?'], ['', '·', 'A última peça é uma AND.'], ['', 'B', 'O B vai direto para a última peça.']], ['+', '(P · N)', 'B', '·', '(P + N)'], 'Parênteses: a OR vem primeiro.'),
      casa3({ modo: 'linha', dadas: [0, 1, 2, 7], f: e => (e[0] | e[1]) & e[2], regra: '(P + N) · B', conta: e => `(${sn(e[0])} + ${sn(e[1])}) · ${sn(e[2])}`, porque: e => `Parênteses primeiro: dão ${sn(e[0] | e[1])}. Depois · ${sn(e[2])}.`, ok: 'Expressão virou tabela. Você domina as duas!' }),
    ] },
  ],
};

const passo = (instr, circ, alvoFios, ok, erro, extra = {}) => ({ tipo: 'montar', instr, circ, alvoFios, mao: true, ok, erro, ...extra });
const cCao = (p, n, k) => nomear(aNotB(p, n, k), CAO), varanda = (p, n, k = 4) => { const c = nomear(notAoB(p, n, k), PN); return { ...c, nos: c.nos.map(q => (q.id === 'g' ? { ...q, porta: 'and' } : q)) }; };
export const MODULO_E2C = {
  id: 'e2c', titulo: 'Da expressão ao circuito', historia: 'Montar a partir da expressão', capa: 'tabela',
  fases: [
    { nome: 'Conheça', micro: 'Cada símbolo, uma peça', ganho: 'Você montou a regra do cão', telas: [
      E(`Para montar ${x(`P · ${b('N')}`)}, quais peças você pega?`, ['AND e NOT', 'OR e NOT', 'só AND'], 0, 'Isso! Ponto = AND. Barra = NOT.', 'O ponto é a AND. E a barra?', { cenario: cen(1, 0, null, 1, 'cao') }),
      passo(`A barra está no N: ligue o N no NOT.`, { ...cCao(1, 0, 0) }, [['b', 'n']], `O NOT faz o ${b('N')}.`, 'Saia do pino da DIREITA da chave N.'),
      passo('O ponto junta os dois: ligue o P e o NOT na AND.', { ...cCao(1, 0, 0), fios: [['b', 'n']] }, [['a', 'g', 0], ['n', 'g', 1]], 'As duas partes chegam na AND.', 'P no pino de cima da AND, o NOT no de baixo.'),
      passo('Falta a saída: ligue a AND no cão.', { ...cCao(1, 0, 0), fios: [['b', 'n'], ['a', 'g', 0], ['n', 'g', 1]] }, [['g', 'l']], `P · ${b('N')} montado!`, 'Saia do pino da DIREITA da AND.'),
      { tipo: 'toque', instr: 'Faça anoitecer: mude o N.', circ: cCao(1, 0), alvo: e => e.val.b === 1, mao: 'b', cenario: liga('cao'), ok: 'De noite ele dorme. O circuito funciona!' },
    ] },
    { nome: 'Faça igual', micro: 'Monte com OR', ganho: 'Você montou com OR e NOT', telas: [
      passo(`Monte ${b('P')} + N. Comece pela barra.`, nomear(notAoB(1, 0, 0), PN), [['a', 'n']], `${b('P')} pronto.`, 'A barra está no P: ele vai no NOT.'),
      passo('Agora o mais: NOT e N na OR, e a OR na luz.', { ...nomear(notAoB(1, 0, 0), PN), fios: [['a', 'n']] }, [['n', 'g', 0], ['b', 'g', 1], ['g', 'l']], `${b('P')} + N montado!`, 'O NOT vai no pino de cima da OR, o N no de baixo.'),
      { tipo: 'toque', instr: 'Teste: apague a luz.', circ: nomear(notAoB(0, 0), PN), mao: 'a', alvo: e => e.val.l === 0, cenario: liga('luz'), ok: 'Só apaga com a porta aberta e de dia.' },
    ] },
    { nome: 'Varie', micro: 'Duas portas', ganho: 'Você montou P · N + B', telas: [
      passo('Monte P · N + B. Primeiro o ponto: P e N na AND.', nomear(abC(0, 0, 0, 0), PN), [['a', 'g1', 0], ['b', 'g1', 1]], 'P · N pronto.', 'P e N vão na AND (a de cima).'),
      passo('Depois o mais: AND e B na OR, e a OR na luz.', nomear(abC(0, 0, 0, 2), PN), [['g1', 'g2', 0], ['c', 'g2', 1], ['g2', 'l']], 'P · N + B montado!', 'A AND vai no pino de cima da OR, o B no de baixo.'),
      { tipo: 'toque', instr: 'Teste: acenda a luz sem usar o botão B.', circ: nomear(abC(0, 0, 0), PN), alvo: e => e.val.l === 1 && e.val.c === 0, cenario: liga('luz', true), ok: 'Porta aberta E noite: P · N = 1.' },
    ] },
    { nome: 'Sem ajuda', micro: 'Monte sozinho', ganho: 'Você monta sem ajuda', telas: [
      passo(`Monte ${b('P · N')} inteiro.`, nomear(nAB(1, 1, 0), PN), [['a', 'g', 0], ['b', 'g', 1], ['g', 'n'], ['n', 'l']], 'A barra cobre tudo: o NOT ficou no fim.', 'P e N na AND, a AND no NOT, o NOT na luz.', { mao: false }),
      passo(`Monte P · ${b('N')} inteiro.`, cCao(1, 0, 0), [['b', 'n'], ['a', 'g', 0], ['n', 'g', 1], ['g', 'l']], 'Montado sem ajuda!', 'N no NOT. P e NOT na AND. AND na saída.', { mao: false }),
    ] },
    { nome: 'Desafio', micro: 'Da frase ao circuito', ganho: 'Medalha da montagem', telas: [
      traduz('A luz acende quando...', [['porta NÃO está aberta', '~P', 'O "NÃO" vira a barra em cima do P.'], ['E', '·'], ['é noite', 'N']], ['P', 'N', '+', '~P', '·'], 'Frase traduzida. Agora o circuito!', { cenario: cen(0, 1, null, 1) }),
      passo(`Monte ${b('P')} · N.`, varanda(0, 1, 0), [['a', 'n'], ['n', 'g', 0], ['b', 'g', 1], ['g', 'l']], 'Montado! Da frase até o circuito.', 'P vai no NOT. NOT e N vão na AND. AND na luz.', { mao: false }),
      { tipo: 'toque', instr: 'Abra a porta. O que acontece com a luz?', circ: varanda(0, 1), alvo: e => e.val.a === 1, mao: 'a', cenario: liga('luz'), ok: 'Porta aberta: o NOT manda 0 e a luz apaga.' },
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'FRASE = EXPRESSÃO = CIRCUITO = TABELA', frase: 'São jeitos diferentes de dizer <b>a mesma regra</b>. Na placa, você vai escrever a expressão!', figura: varanda(0, 1) },
    ] },
  ],
};
