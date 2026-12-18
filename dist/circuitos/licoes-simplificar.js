// Módulo 6: simplificar circuitos (4 blocos de 5 fases).
const b = v => `<span class="nbar">${v}</span>`; // barra em cima = NOT
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const T = (instr, n, f, rot, dadas, figura, ok, erro) => ({ tipo: 'tabela', n, f, rot, dadas, figura, instr, ok, erro });
const K = (instr, n, f, extra) => ({ tipo: 'mapa', instr, n, f, modo: 'preencher', ...extra });
const G = (instr, n, f, grupo, extra) => ({ tipo: 'mapa', instr, n, f, modo: 'agrupar', grupo, ...extra });

// peças de circuito
const ch = (id, v, y, rotulo, s = 1) => ({ id, tipo: 'chave', x: 150, y, v, rotulo, s });
const sempre = (id, v, y) => ({ id, tipo: 'chave', x: 150, y, v, rotulo: `sempre ${v}`, fixa: true, soRotulo: true });
const P = (porta, id, x, y, s = 0.85) => ({ id, tipo: 'porta', porta, x, y, s });
const N = (id, x, y, s = 0.8) => ({ id, tipo: 'not', x, y, s });
const luz = (rotulo = '') => ({ id: 'l', tipo: 'luz', x: 760, y: 190, rotulo });
const L = (id, y, rotulo) => ({ id, tipo: 'luz', x: 760, y, rotulo });

// dois circuitos lado a lado: o longo (luz de cima) e o curto (luz de baixo)
const notnot = (a = 0) => ({ nos: [ch('a', a, 190, 'A'), N('n1', 380, 100), N('n2', 530, 100), L('l1', 100, 'longo'), L('l2', 270, 'curto')], fios: [['a', 'n1'], ['n1', 'n2'], ['n2', 'l1'], ['a', 'l2']] });
const aa = (porta, a = 0) => ({ nos: [ch('a', a, 190, 'A'), P(porta, 'g', 470, 100), L('l1', 100, 'longo'), L('l2', 270, 'curto')], fios: [['a', 'g', 0], ['a', 'g', 1], ['g', 'l1'], ['a', 'l2']] });
const abba = () => ({ nos: [ch('a', 0, 110, 'A'), ch('b', 0, 270, 'B'), P('and', 'g1', 470, 100), P('and', 'g2', 470, 270), L('l1', 100, 'A · B'), L('l2', 270, 'B · A')], fios: [['a', 'g1', 0], ['b', 'g1', 1], ['b', 'g2', 0], ['a', 'g2', 1], ['g1', 'l1'], ['g2', 'l2']] });
// regras com uma entrada "sempre"
const comSempre = (porta, v) => ({ nos: [ch('a', 0, 110, 'A'), sempre('u', v, 270), P(porta, 'g', 470, 190), luz()], fios: [['a', 'g', 0], ['u', 'g', 1], ['g', 'l']] });
const comNot = porta => ({ nos: [ch('a', 0, 190, 'A'), N('n', 370, 270), P(porta, 'g', 520, 190), luz()], fios: [['a', 'g', 0], ['a', 'n'], ['n', 'g', 1], ['g', 'l']] });
// De Morgan
const nanb = (porta, fios = true, a = 0, c = 0) => ({ nos: [ch('a', a, 110, 'A'), ch('b', c, 270, 'B'), N('na', 370, 110), N('nb', 370, 270), P(porta, 'g', 520, 190), luz()], fios: fios ? [['a', 'na'], ['b', 'nb'], ['na', 'g', 0], ['nb', 'g', 1], ['g', 'l']] : [] });
const andDeOr = (fios = []) => ({ nos: [ch('a', 1, 110, 'A'), ch('b', 1, 270, 'B'), N('na', 330, 110, 0.7), N('nb', 330, 270, 0.7), P('or', 'g', 440, 190, 0.7), N('nf', 572, 190, 0.6), luz()], fios });

const maioria = e => (e[0] + e[1] + e[2] >= 2 ? 1 : 0);

export const MODULO_GEMEOS = {
  id: 'gemeos', titulo: 'Circuitos gêmeos', historia: 'O mesmo resultado, menos peças', capa: 'simplificar',
  fases: [
    { nome: 'Conheça', micro: 'Dois caminhos', ganho: 'Você achou circuitos gêmeos', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Dois caminhos até a escola.', cena: 'caminhos', legenda: 'Os dois chegam no mesmo lugar. O curto gasta menos tempo.' },
        { titulo: 'Com circuitos é igual.', cena: 'gemeosCirc', legenda: 'Dois NOT seguidos fazem o mesmo que um fio só.' },
      ] },
      { tipo: 'toque', instr: 'Mexa na chave A e olhe as duas luzes.', circ: notnot(0), mao: 'a', alvo: e => e.vistos >= 2, ok: 'Isso! As duas luzes fazem sempre a mesma coisa.' },
      { tipo: 'conceito', nome: 'CIRCUITOS GÊMEOS (fazem a mesma coisa)', frase: 'Se dois circuitos têm a <b>mesma tabela</b>, eles são gêmeos. Escolha sempre o <b>menor</b>: menos peças, menos gasto.', figura: 'notnot' },
      E('Qual você usaria no chip?', ['O longo, com 2 NOT', 'O curto, só o fio'], 1, 'Isso! Faz o mesmo com menos peças.', 'Os dois fazem o mesmo. Qual gasta menos?', { circ: notnot(1) }),
    ] },
    { nome: 'Faça igual', micro: 'A · A', ganho: 'Você viu que A · A = A', telas: [
      { tipo: 'toque', instr: 'O A entra duas vezes na AND. Mexa no A.', circ: aa('and', 0), mao: 'a', alvo: e => e.vistos >= 2, ok: 'Isso! A AND com o mesmo A dos dois lados só copia o A.' },
      T('Complete a tabela de A · A.', 1, e => e[0], ['A', 'A · A'], [], 'x-A · A', 'Isso! A tabela é igual à do A sozinho.', 'Se A = 1, fica 1 · 1. Se A = 0, fica 0 · 0.'),
      E('A · A é gêmeo de quem?', ['A', '1', '0'], 0, 'Isso! A · A = A.', 'Olhe a tabela: a saída copia o A.', { figura: 'x-A · A' }),
    ] },
    { nome: 'Varie', micro: 'A + A', ganho: 'Você viu que A + A = A', telas: [
      { tipo: 'toque', instr: 'Agora com OR. Mexa no A.', circ: aa('or', 0), mao: 'a', alvo: e => e.vistos >= 2, ok: 'Isso! A + A também só copia o A.' },
      T('Complete a tabela de A + A.', 1, e => e[0], ['A', 'A + A'], [], 'x-A + A', 'Isso! Igual ao A.', 'Se A = 1, fica 1 + 1 = 1. Se A = 0, fica 0 + 0 = 0.'),
      E('A + A é gêmeo de quem?', ['2A', 'A', '1'], 1, 'Isso! Aqui não existe 2: A + A = A.', 'Na OR não tem 2. A luz acende ou não.', { figura: 'x-A + A' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Compare tabelas', ganho: 'Você compara pela tabela', telas: [
      T('Complete a tabela de B · A.', 2, e => e[0] & e[1], ['A', 'B', 'B · A'], [], 'x-B · A', 'Isso! Igualzinha à tabela de A · B.', 'Só dá 1 quando os dois são 1.'),
      E('A · B e B · A são gêmeos?', ['Sim', 'Não'], 0, 'Isso! A ordem não muda nada.', 'Compare com a tabela da AND.', { figura: 'p-and' }),
      E(`${b('A')} e A são gêmeos?`, ['Sim', 'Não'], 1, 'Isso! Um é o contrário do outro.', 'A barra inverte. A tabela fica diferente.', { figura: 'c-1not' }),
      E('Qual é gêmeo de A · A · A?', ['A', 'A · A · A · A', '3A'], 0, 'Isso! Pode juntar quantos A quiser: continua A.', 'A · A = A. Então A · A · A também.'),
    ] },
    { nome: 'Desafio', micro: 'Os quatro jeitos', ganho: 'Medalha dos gêmeos', telas: [
      { tipo: 'toque', instr: 'Teste os 4 jeitos de A e B. As luzes ficam sempre iguais?', circ: abba(), alvo: e => e.vistos >= 4, ok: 'Isso! Nos 4 jeitos as luzes ficaram iguais: são gêmeos.' },
      E('Para provar que dois circuitos são gêmeos, preciso testar...', ['Só um jeito', 'Todos os jeitos', 'Só quando acende'], 1, 'Isso! A tabela inteira tem que ser igual.', 'Se um único jeito der diferente, não são gêmeos.'),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'SIMPLIFICAR (deixar mais curto)', frase: 'Simplificar é trocar um circuito por um gêmeo <b>menor</b>. Na placa, isso ocupa menos espaço dentro do chip.', figura: 'x-A · A = A' },
    ] },
  ],
};

export const MODULO_REGRAS = {
  id: 'regras', titulo: 'Regras que encurtam', historia: 'Atalhos como no chat', capa: 'simplificar',
  fases: [
    { nome: 'Conheça', micro: 'Vezes 1', ganho: 'Você viu que A · 1 = A', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'No chat, a gente encurta.', cena: 'abrevia', legenda: 'A mensagem fica menor, mas quer dizer a mesma coisa.' },
        { titulo: 'A matemática também tem atalhos.', cena: 'vezesUm', legenda: 'Vezes 1 não muda nada. Vezes 0 dá sempre 0. Na AND é igual.' },
      ] },
      { tipo: 'toque', instr: 'Um lado da AND está sempre em 1. Mexa no A.', circ: comSempre('and', 1), mao: 'a', alvo: e => e.vistos >= 2, ok: 'Isso! A luz copia o A. Então A · 1 = A.' },
      { tipo: 'conceito', nome: 'A · 1 = A (vezes 1 não muda nada)', frase: 'Uma AND com um lado <b>sempre em 1</b> só copia o outro lado. Dá para tirar a AND e deixar só o fio.', figura: 'x-A · 1 = A' },
      E('A · 1 = ?', ['1', 'A', '0'], 1, 'Isso! Vezes 1 não muda nada.', 'Lembre: 7 × 1 = 7.', { figura: 'x-A · 1' }),
    ] },
    { nome: 'Faça igual', micro: 'Vezes 0', ganho: 'Você viu que A · 0 = 0', telas: [
      { tipo: 'toque', instr: 'Agora um lado está sempre em 0. Tente acender a luz.', circ: comSempre('and', 0), mao: 'a', alvo: e => e.vistos >= 2, ok: 'Viu? Com um 0 na AND, a luz nunca acende. A · 0 = 0.' },
      E('A · 0 = ?', ['A', '0', '1'], 1, 'Isso! Vezes 0 dá sempre 0.', 'Lembre: 7 × 0 = 0.', { figura: 'x-A · 0' }),
      E('B · 1 = ?', ['B', '1', '0'], 0, 'Isso! Vale para qualquer letra.', 'Vezes 1 não muda nada.', { figura: 'x-B · 1' }),
    ] },
    { nome: 'Varie', micro: 'Regras da OR', ganho: 'Você viu que A + 1 = 1', telas: [
      { tipo: 'toque', instr: 'Uma OR com um lado sempre em 1. Tente apagar a luz.', circ: comSempre('or', 1), mao: 'a', alvo: e => e.vistos >= 2, ok: 'Viu? Com um 1 na OR, a luz fica sempre acesa. A + 1 = 1.' },
      { tipo: 'toque', instr: 'Agora o lado fixo está em 0. Mexa no A.', circ: comSempre('or', 0), mao: 'a', alvo: e => e.vistos >= 2, ok: 'Isso! A luz copia o A. A + 0 = A.' },
      E('A + 1 = ?', ['A', '1', '2'], 1, 'Isso! Basta um 1 na OR.', 'Na OR, basta um lado em 1 para acender.', { figura: 'x-A + 1' }),
      E('A + 0 = ?', ['A', '0', '1'], 0, 'Isso! O 0 não acende nada: sobra o A.', 'O 0 não ajuda a acender. Quem decide é o A.', { figura: 'x-A + 0' }),
    ] },
    { nome: 'Sem ajuda', micro: 'A e o contrário de A', ganho: `Você viu que A · ${'Ā'} = 0`, telas: [
      { tipo: 'toque', instr: `O A e o contrário do A (${b('A')}) entram na AND. Mexa no A.`, circ: comNot('and'), mao: 'a', alvo: e => e.vistos >= 2, ok: 'A luz nunca acende! Um dos lados é sempre 0.' },
      E(`A · ${b('A')} = ? (${b('A')} = o contrário do A)`, ['A', '0', '1'], 1, 'Isso! A e o contrário dele nunca são 1 juntos.', 'Se A = 1, o outro lado é 0. Se A = 0, este lado é 0.'),
      { tipo: 'toque', instr: 'Agora com OR. Mexa no A.', circ: comNot('or'), mao: 'a', alvo: e => e.vistos >= 2, ok: 'A luz nunca apaga! Um dos lados é sempre 1.' },
      E(`A + ${b('A')} = ?`, ['0', '1', 'A'], 1, 'Isso! Sempre tem um lado em 1.', 'Um dos dois está sempre em 1.'),
    ] },
    { nome: 'Desafio', micro: 'O lanche', ganho: 'Medalha das regras', telas: [
      { tipo: 'historia', cena: 'lanche', texto: 'A cantina diz: você pode lanchar se tiver pão, OU se tiver pão E suco.', destaque: 'Expressão: P + P · S. Será que o suco importa?' },
      T('Complete a tabela de P + P · S.', 2, e => e[0], ['P', 'S', 'lancha?'], [0], 'x-P + P · S', 'Isso! A saída é igual ao P.', 'Se tem pão (P = 1), já pode. Sem pão, não pode.'),
      E('P + P · S é gêmeo de quem?', ['P', 'S', 'P · S'], 0, 'Isso! O suco não muda nada: basta o pão.', 'Compare a saída com a coluna do P.'),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'REGRAS QUE ENCURTAM', frase: 'A · 1 = A<br>A · 0 = 0<br>A + 0 = A<br>A + 1 = 1<br>e também <b>A + A · B = A</b>', figura: 'x-A + A · B = A' },
    ] },
  ],
};

export const MODULO_DEMORGAN = {
  id: 'demorgan', titulo: 'De Morgan', historia: 'Trocar AND por OR', capa: 'simplificar',
  fases: [
    { nome: 'Conheça', micro: 'Não quero nenhum', ganho: 'Você usou a regra de De Morgan', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Na hora da sobremesa...', cena: 'sobremesa1', legenda: 'Ela não quer sorvete OU bolo. O que isso quer dizer?' },
        { titulo: 'Dá para dizer de outro jeito.', cena: 'sobremesa', legenda: 'Não quer o sorvete E não quer o bolo. O OU virou E!' },
      ] },
      { tipo: 'conceito', nome: 'DE MORGAN (quebre a barra, troque o sinal)', frase: `Quando a barra cobre tudo, você pode <b>quebrar a barra</b> em pedaços e <b>trocar</b> o + pelo ·.`, figura: 'x-~(A + B) = ~A · ~B' },
      T(`Complete a tabela de ${b('A')} · ${b('B')}.`, 2, e => (1 - e[0]) & (1 - e[1]), ['A', 'B', 'sai'], [0], 'x-~A · ~B', 'Isso! Igual à NOR: só dá 1 com os dois em 0.', 'Inverta os dois. Só dá 1 se os dois invertidos forem 1.'),
      E(`${b('A + B')} é gêmeo de quem?`, [`${b('A')} · ${b('B')}`, `${b('A')} + ${b('B')}`], 0, 'Isso! Quebrou a barra, o + virou ·.', 'Quebre a barra e TROQUE o sinal.', { figura: 'p-nor' }),
    ] },
    { nome: 'Faça igual', micro: 'O outro lado', ganho: `Você viu que ${'NAND'} = ${'Ā'} + ${'B̄'}`, telas: [
      { tipo: 'conceito', nome: 'VALE PARA A AND TAMBÉM', frase: 'A barra sobre <b>A · B</b> quebra em duas, e o · vira +. É a NAND escrita de outro jeito.', figura: 'x-~(A · B) = ~A + ~B' },
      T(`Complete a tabela de ${b('A')} + ${b('B')}.`, 2, e => (1 - e[0]) | (1 - e[1]), ['A', 'B', 'sai'], [0], 'x-~A + ~B', 'Isso! Igual à NAND: só dá 0 com os dois em 1.', 'Basta um dos dois ser 0 para sair 1.'),
      { tipo: 'toque', instr: `Este é ${b('A')} + ${b('B')}. Apague a luz.`, circ: nanb('or', true, 0, 0), mao: 'a', alvo: e => e.val.l === 0, ok: 'Isso! Só apaga com A = 1 e B = 1, igual à NAND.' },
      E(`${b('A · B')} é gêmeo de quem?`, [`${b('A')} · ${b('B')}`, `${b('A')} + ${b('B')}`], 1, 'Isso! Quebrou a barra, o · virou +.', 'Quebre a barra e TROQUE o sinal.', { figura: 'p-nand' }),
    ] },
    { nome: 'Varie', micro: 'Monte o gêmeo', ganho: 'Você montou uma NOR com NOT e AND', telas: [
      { tipo: 'montar', instr: 'Monte o gêmeo da NOR: ligue cada chave no seu NOT.', circ: nanb('and', false), alvoFios: [['a', 'na'], ['b', 'nb']], mao: true, ok: `Agora temos ${b('A')} e ${b('B')}.`, erro: 'A vai no NOT de cima, B no NOT de baixo.' },
      { tipo: 'montar', instr: 'Ligue os dois NOT na AND e a AND na luz.', circ: { ...nanb('and', false), fios: [['a', 'na'], ['b', 'nb']] }, alvoFios: [['na', 'g', 0], ['nb', 'g', 1], ['g', 'l']], mao: true, ok: `${b('A')} · ${b('B')} pronto!`, erro: 'Cada NOT vai num pino da AND.' },
      { tipo: 'toque', instr: 'É uma NOR? Acenda a luz.', circ: nanb('and', true, 1, 1), mao: 'a', alvo: e => e.val.l === 1, ok: 'Isso! Só acende com os dois em 0, igual à NOR.' },
    ] },
    { nome: 'Sem ajuda', micro: 'Quebre a barra', ganho: 'Você usa De Morgan sozinho', telas: [
      E(`Quebre a barra: ${b('A · B')} = ?`, [`${b('A')} + ${b('B')}`, `${b('A')} · ${b('B')}`, 'A + B'], 0, 'Isso! Quebrou a barra: o · virou +.', 'Quebre a barra em duas e troque o · pelo +.'),
      E(`Quebre a barra: ${b('A + B')} = ?`, ['A · B', `${b('A')} · ${b('B')}`, `${b('A')} + ${b('B')}`], 1, 'Isso! Quebrou a barra: o + virou ·.', 'Cada letra ganha a sua barra e o + vira ·.'),
      E(`"Não é verdade que (choveu E fez frio)." É o mesmo que:`, ['Não choveu OU não fez frio', 'Não choveu E não fez frio'], 0, 'Isso! O E virou OU.', 'Quebre a frase: o E vira OU.'),
      T(`Tabela de ${b('A')} · ${b('B')} sem ajuda.`, 2, e => (1 - e[0]) & (1 - e[1]), ['A', 'B', 'sai'], [], 'x-~A · ~B', 'Isso! É a NOR.', 'Inverta A e B e faça a AND.'),
    ] },
    { nome: 'Desafio', micro: 'A caixa sem AND', ganho: 'Medalha de De Morgan', telas: [
      { tipo: 'historia', cena: 'pecasNotOr', texto: 'Você precisa de uma AND, mas a caixa só tem NOT e OR.', destaque: `Truque: A · B = contrário de (${'Ā'} + ${'B̄'})` },
      { tipo: 'montar', instr: 'Ligue cada chave no seu NOT e os dois NOT na OR.', circ: andDeOr(), alvoFios: [['a', 'na'], ['b', 'nb'], ['na', 'g', 0], ['nb', 'g', 1]], mao: false, ok: `Pronto: ${b('A')} + ${b('B')}.`, erro: 'Chave no NOT da mesma linha. Os NOT vão na OR.' },
      { tipo: 'montar', instr: 'Agora a OR no último NOT, e o NOT na luz.', circ: andDeOr([['a', 'na'], ['b', 'nb'], ['na', 'g', 0], ['nb', 'g', 1]]), alvoFios: [['g', 'nf'], ['nf', 'l']], mao: false, ok: 'Montado!', erro: 'A OR vai no NOT da direita. Ele vai na luz.' },
      { tipo: 'toque', instr: 'Virou AND? Apague a luz.', circ: andDeOr([['a', 'na'], ['b', 'nb'], ['na', 'g', 0], ['nb', 'g', 1], ['g', 'nf'], ['nf', 'l']]), mao: 'a', alvo: e => e.val.l === 0, ok: 'Isso! Basta um 0 para apagar: é uma AND feita de NOT e OR.' },
    ] },
  ],
};

export const MODULO_KARNAUGH = {
  id: 'karnaugh', titulo: 'O jogo de agrupar', historia: 'Mapa de Karnaugh', capa: 'simplificar',
  fases: [
    { nome: 'Conheça', micro: 'A tabela vira grade', ganho: 'Você montou um mapa', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'A tabela pode virar uma grade.', cena: 'tabGrade', legenda: 'Cada linha da tabela vira uma casa. A linha do A e a coluna do B dizem qual.' },
        { titulo: 'Na grade, os vizinhos ficam juntos.', cena: 'vizinhos', legenda: 'Casas vizinhas mudam só uma letra. Isso ajuda a simplificar.' },
      ] },
      { tipo: 'conceito', nome: 'MAPA DE KARNAUGH (a tabela em forma de grade)', frase: 'Cada casa é uma linha da tabela. Ache a casa pela <b>linha do A</b> e pela <b>coluna do B</b>.', figura: 'k2-0111' },
      K('A OR dá 1 se A ou B for 1. Passe para o mapa.', 2, e => e[0] | e[1], { dadas: [0], figura: 'p-or', ok: 'Isso! Só a casa A = 0, B = 0 fica em 0.', erro: 'Na OR, basta um ser 1. Só 0 e 0 dá 0.' }),
      E('Quantas casas tem um mapa de 2 entradas?', ['2', '4', '8'], 1, 'Isso! Uma para cada linha da tabela.', 'Conte as linhas da tabela: 00, 01, 10, 11.'),
    ] },
    { nome: 'Faça igual', micro: 'O primeiro grupo', ganho: 'Você agrupou dois vizinhos', telas: [
      { tipo: 'conceito', nome: 'AGRUPE OS 1 VIZINHOS', frase: 'Junte casas com 1 que ficam lado a lado. No grupo, a letra que <b>muda some</b>. A letra que <b>fica igual em 1</b> é a resposta.', figura: 'k2-0011-g23' },
      G('Junte os dois 1 vizinhos.', 2, e => e[0], [2, 3], { ok: 'Isso! No grupo o B muda (0 e 1) e some. O A fica em 1.', erro: 'Escolha só as casas com 1. Elas estão na linha A = 1.' }),
      E('Então esse mapa vale:', ['A', 'B', 'A · B'], 0, 'Isso! Só o A ficou igual no grupo.', 'Qual letra não mudou dentro do grupo?', { figura: 'k2-0011-g23' }),
    ] },
    { nome: 'Varie', micro: 'Grupo em pé', ganho: 'Você agrupou uma coluna', telas: [
      G('Junte os 1 vizinhos. Agora o grupo fica em pé.', 2, e => e[1], [1, 3], { ok: 'Isso! O A muda e some. O B fica em 1.', erro: 'Os dois 1 estão na coluna B = 1.' }),
      E('Esse mapa vale:', ['A', 'B', 'A + B'], 1, 'Isso! Só o B ficou igual.', 'Dentro do grupo, quem mudou? Quem ficou?', { figura: 'k2-0101-g13' }),
      K('Passe a AND para o mapa.', 2, e => e[0] & e[1], { figura: 'p-and', ok: 'Isso! Um 1 sozinho, sem vizinho: não dá para encurtar.', erro: 'Na AND, só A = 1 e B = 1 dá 1.' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Mapa de 3 entradas', ganho: 'Você fez um grupo de 4', telas: [
      { tipo: 'conceito', nome: 'MAPA COM 3 ENTRADAS', frase: 'As colunas são B e C: 00, 01, <b>11</b>, 10. O 11 vem antes do 10 para que os vizinhos mudem <b>só uma letra</b>.', figura: 'k3-00110011' },
      K('Passe a maioria para o mapa. Ana é o A, Bia o B, Caio o C.', 3, maioria, { dadas: [0, 1], figura: 'votos', ok: 'Isso! 011, 101, 110 e 111.', erro: 'Conte os 1 de cada casa: A, depois B e C.' }),
      G('Outro mapa: junte o grupo de 4.', 3, e => e[1], [2, 3, 6, 7], { ok: 'Isso! A e C mudam e somem. Só o B fica em 1.', erro: 'Os 1 formam um quadrado de 4 casas.' }),
      E('Esse grupo de 4 vale:', ['B', 'A · B · C', 'A + C'], 0, 'Isso! Grupo de 4: sobra uma letra só.', 'Quem ficou igual nas 4 casas?', { figura: 'k3-00110011-g2367' }),
    ] },
    { nome: 'Desafio', micro: 'Encurtar o alarme', ganho: 'Medalha do mapa', telas: [
      { tipo: 'historia', cena: 'alarme3', texto: 'O alarme toca com a chave A ligada e a porta B aberta. A janela C tanto faz.', destaque: `Expressão longa: A·B·C + A·B·${'C̄'}` },
      G('Junte os dois 1 vizinhos.', 3, e => e[0] & e[1], [6, 7], { ok: 'Isso! No grupo o C muda e some.', erro: 'Os dois 1 estão na linha A = 1, lado a lado.' }),
      E('A expressão curta é:', ['A · B', 'A · B · C', 'C'], 0, 'Isso! A janela não importa.', 'O C mudou dentro do grupo. Sobrou o quê?', { figura: 'k3-00000011-g67' }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'O MAPA ENCURTA O CIRCUITO', frase: 'Grupo de 2 tira uma letra. Grupo de 4 tira duas. Quanto <b>maior o grupo</b>, menor o circuito.', figura: 'x-A · B' },
    ] },
  ],
};
