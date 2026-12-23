// Módulo 7: o somador (4 blocos de 5 fases).
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const C = (a, b, op = {}) => {
  const n = a.length, va = parseInt(a, 2), vb = parseInt(b, 2);
  return { tipo: 'conta', passo: true, ajuda: op.ajuda ?? (op.vaium || op.dec ? 2 : 1), a: va, b: vb, n, bits: n + 1, alvo: va + vb, pesos: true,
    instr: op.instr || `Some ${a} + ${b}, uma coluna por vez.`, ok: op.ok || `Isso! ${a} + ${b} = ${(va + vb).toString(2)} (${va} + ${vb} = ${va + vb}).`,
    erro: 'Comece pela coluna da DIREITA. Não esqueça o vai-um que chega.' };
};
// calculadora de bits: o aluno mexe em A e B (sol = uma resposta certa, usada pelos testes)
const K = (instr, alvo, sol, ok, extra = {}) => ({ tipo: 'calc', n: 4, modo: 'soma', instr, alvo, sol, ok, erro: '', ...extra });
const U = (instr, alvo, sol, ok, extra = {}) => K(instr, alvo, sol, ok, { modo: 'ula', ...extra });

// peças
const ch = (id, v, y, rotulo, s = 1) => ({ id, tipo: 'chave', x: 150, y, v, rotulo, s });
const P = (porta, id, x, y, s = 0.85) => ({ id, tipo: 'porta', porta, x, y, s });
const L = (id, y, rotulo) => ({ id, tipo: 'luz', x: 760, y, rotulo });
const meioC = (fios, a = 0, c = 0) => ({ nos: [ch('a', a, 110, 'A'), ch('b', c, 270, 'B'), P('xor', 'g1', 470, 100), P('and', 'g2', 470, 270), L('s', 100, 'fica'), L('v', 270, 'vai')], fios });
const MEIO = [['a', 'g1', 0], ['b', 'g1', 1], ['a', 'g2', 0], ['b', 'g2', 1], ['g1', 's'], ['g2', 'v']];
const caixa = (bloco, chaves) => ({ nos: [...chaves, { id: 'm', tipo: 'bloco', bloco, x: 470, y: 190 }, L('s', 110, 'fica'), L('v', 270, 'vai')], fios: [...chaves.map((c, k) => [c.id, 'm', k]), ['m:0', 's'], ['m:1', 'v']] });
const caixaMeio = (a = 0, c = 0) => caixa('meio', [ch('a', a, 110, 'A'), ch('b', c, 270, 'B')]);
const caixa3 = (a = 0, c2 = 0, v = 0) => caixa('completo', [ch('a', a, 84, 'A', 0.75), ch('b', c2, 194, 'B', 0.75), ch('c', v, 304, 'Vem', 0.75)]);
const iguaisC = () => ({ nos: [ch('a', 1, 110, 'A'), ch('b', 1, 270, 'B'), { id: 'm', tipo: 'bloco', bloco: 'iguais', x: 470, y: 190 }, { id: 'l', tipo: 'luz', x: 760, y: 190, rotulo: 'iguais?' }], fios: [['a', 'm', 0], ['b', 'm', 1], ['m', 'l']] });

const xor3 = e => e[0] ^ e[1] ^ e[2];
const maioria = e => (e[0] + e[1] + e[2] >= 2 ? 1 : 0);

// ---------- o cofre da Ana e da Bia (blocos 1 a 3) e o placar do jogo (bloco 4) ----------
const S = e => e.reduce((t, v) => t ^ v, 0), V = e => (e.reduce((t, v) => t + v, 0) >= 2 ? 1 : 0);
const conta3 = e => e.join(' + ');
const cofre = (instr, n, f, extra = {}) => ({ tipo: 'viva', cena: 'cofre', instr, n, f, rot: [...['A', 'B', 'vem'].slice(0, n), f === S ? 'fica' : 'vai'], regra: f === S ? 'o que fica' : 'o que vai', conta: conta3, resp: f === S ? ['Fica 0', 'Fica 1'] : ['Vai 0', 'Vai 1'], ondeClicar: 'nas moedas', ...extra });
const linha = (n, f, dadas, extra) => cofre('', n, f, { modo: 'linha', dadas, instr: e => `${['Não chega moeda', 'Chega 1 moeda', 'Chegam 2 moedas', 'Chegam 3 moedas'][e.reduce((t, v) => t + v, 0)]} de 1. ${f === S ? 'Quanto fica na casa do 1?' : 'Vai uma para a casa do 2?'}`, porque: e => (e.reduce((t, v) => t + v, 0) >= 2 ? 'Duas moedas de 1 viram uma de 2 e mudam de casa.' : 'Cabe na casa do 1: ninguém muda de casa.'), ...extra });
const segue = ({ val }) => ['cofre', val.c === undefined ? [val.a, val.b] : [val.a, val.b, val.c], 1, {}];
const pergunta = (...ents) => ({ visto }) => ['cofre', ents, visto ? 1 : null, {}];
const cofre4 = ({ e }) => ['cofre4', [], 1, { A: e.ca, B: e.cb }];
const jogo = ({ e }) => ['placar', [], 1, { a: parseInt(e.ca.join(''), 2), b: parseInt(e.cb.join(''), 2), ordem: e.op }];
const K4 = (instr, alvo, sol, ok, extra = {}) => K(instr, alvo, sol, ok, { cenario: cofre4, ...extra });
const UJ = (instr, alvo, sol, ok, extra = {}) => U(instr, alvo, sol, ok, { cenario: jogo, ...extra });

export const MODULO_MEIO = {
  id: 'meio', titulo: 'Meio-somador', historia: 'O cofre da Ana e da Bia', capa: 'somador',
  fases: [
    { nome: 'Conheça', micro: 'Não coube!', ganho: 'Você viu a moeda mudar de casa', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Este cofre tem uma regra.', cena: 'cofreUma', legenda: 'Cada casa guarda só UMA moeda.' },
        { titulo: 'E se chegam duas moedas de 1?', cena: 'cofreDuas', legenda: 'Elas viram uma moeda de 2 e mudam de casa.' },
      ] },
      cofre('Faça uma moeda ir para a casa do 2.', 2, V, { modo: 'mexer', alvo: (e, s) => s === 1, mao: true, ok: '1 + 1 = 10: fica 0 e vai 1.' }),
      { tipo: 'conceito', nome: 'VAI-UM (o que não cabe muda de casa)', frase: 'Na conta da escola é igual: em <b>9 + 1</b>, fica 0 e vai 1.', figura: 'cena-vaiUmDec' },
      E('A Ana tem 1 e a Bia tem 0. Como fica o cofre?', ['Fica 1, vai 0', 'Fica 0, vai 1'], 0, 'Isso! Uma moeda cabe na casa do 1.', 'É só uma moeda. Ela cabe na casa do 1?', { emLinha: true, cenario: pergunta(1, 0) }),
    ] },
    { nome: 'Faça igual', micro: 'Duas perguntas', ganho: 'Você achou as peças da soma', telas: [
      linha(2, S, [0], { ok: 'Fica 1 só quando chega UMA moeda.' }),
      E('Dá 1 só quando as entradas são diferentes. Qual peça é essa?', [['XOR', 'p-xor'], ['AND', 'p-and'], ['OR', 'p-or']], 0, 'Isso! A XOR diz o que FICA.', 'Com duas moedas iguais, fica 0. Qual peça faz assim?'),
      linha(2, V, [0], { ok: 'Vai 1 só quando chegam as DUAS moedas.' }),
      E('Dá 1 só com as duas em 1. Qual peça é essa?', [['XOR', 'p-xor'], ['OR', 'p-or'], ['AND', 'p-and']], 2, 'Isso! A AND diz o que VAI.', 'Precisa das duas: uma E a outra.'),
    ] },
    { nome: 'Varie', micro: 'Monte o cofre', ganho: 'Você montou um meio-somador', telas: [
      { tipo: 'montar', instr: 'A XOR cuida do que FICA. Ligue A e B nela.', circ: meioC([]), alvoFios: [['a', 'g1', 0], ['b', 'g1', 1]], mao: true, ok: 'A XOR já recebe as duas moedas.', erro: 'A vai no pino de cima da XOR, B no de baixo.' },
      { tipo: 'montar', instr: 'A AND cuida do que VAI. Ligue A e B nela também.', circ: meioC(MEIO.slice(0, 2)), alvoFios: [['a', 'g2', 0], ['b', 'g2', 1]], mao: true, ok: 'Uma chave pode mandar energia para dois lugares.', erro: 'Saia da mesma chave de novo: A em cima, B embaixo.' },
      { tipo: 'montar', instr: 'Ligue cada peça na sua luz.', circ: meioC(MEIO.slice(0, 4)), alvoFios: [['g1', 's'], ['g2', 'v']], mao: true, ok: 'O circuito do cofre está pronto!', erro: 'XOR na luz "fica", AND na luz "vai".' },
      { tipo: 'toque', instr: 'Teste: ponha as duas moedas.', circ: meioC(MEIO), mao: 'a', alvo: e => e.val.v === 1, cenario: segue, ok: 'Fica 0 e vai 1. O circuito faz a conta sozinho!' },
    ] },
    { nome: 'Sem ajuda', micro: 'Leia o cofre', ganho: 'Você somou com portas', telas: [
      { tipo: 'toque', instr: 'Faça sobrar uma moeda só na casa do 1.', circ: meioC(MEIO, 1, 1), alvo: e => e.val.s === 1, cenario: segue, ok: 'Uma moeda só: fica 1, vai 0.' },
      E('Só a casa do 2 está cheia. Como se escreve em binário?', ['01', '10', '11'], 1, 'Isso! 10: uma moeda de 2 e nenhuma de 1.', 'Escreva 1 na casa cheia e 0 na vazia.', { emLinha: true, cenario: () => ['cofre', [1, 1], 1, { leia: true }] }),
      { tipo: 'toque', instr: 'Agora esvazie o cofre.', circ: meioC(MEIO, 1, 1), alvo: e => e.val.a + e.val.b === 0, cenario: segue, ok: '0 + 0 = 0: nada fica, nada vai.' },
    ] },
    { nome: 'Desafio', micro: 'Vira uma caixa', ganho: 'Medalha do meio-somador', telas: [
      { tipo: 'conceito', nome: 'MEIO-SOMADOR (soma duas moedas)', frase: 'A XOR e a AND cabem numa <b>caixa</b>. Só olhamos o que entra e o que sai.', figura: caixaMeio(1, 1) },
      { tipo: 'toque', instr: 'Faça a caixa mandar 1 para a casa do 2.', circ: caixaMeio(), alvo: e => e.val.s === 0 && e.val.v === 1, cenario: segue, ok: 'Isso! 1 + 1 = 10.' },
      E('Só a Bia põe uma moeda. Que luz acende na caixa?', ['Só "vai"', 'As duas', 'Só "fica"'], 2, 'Isso! 0 + 1 = 1: cabe na casa do 1.', 'Uma moeda só: ela precisa mudar de casa?', { cenario: pergunta(0, 1) }),
    ] },
  ],
};

export const MODULO_COMPLETO = {
  id: 'completo', titulo: 'Somador completo', historia: 'Mais uma moeda chegando', capa: 'somador',
  fases: [
    { nome: 'Conheça', micro: 'Três moedas', ganho: 'Você somou 1 + 1 + 1', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Às vezes chega mais uma moeda.', cena: 'cofreVem', legenda: 'Ela vem de outra casa. Agora podem ser TRÊS!' },
        { titulo: 'E se chegam as três?', cena: 'cofreTres', legenda: 'Duas mudam de casa e uma fica: 11, que é 3.' },
      ] },
      cofre('Ponha as três moedas.', 3, V, { modo: 'mexer', alvo: e => e[0] + e[1] + e[2] === 3, mao: true, ok: '1 + 1 + 1 = 11: fica 1 e vai 1.' }),
      { tipo: 'conceito', nome: 'SOMADOR COMPLETO (soma A, B e o que vem)', frase: 'O <b>vem</b> é a moeda que chegou de outra casa.', figura: caixa3(1, 1, 1) },
      E('Quanto é 1 + 1 + 1 em binário?', ['111', '10', '11'], 2, 'Isso! 11 é 3: uma moeda de 2 e uma de 1.', 'São 3 moedas de 1. Duas viram uma de 2.', { emLinha: true, cenario: pergunta(1, 1, 1) }),
    ] },
    { nome: 'Faça igual', micro: 'O que fica?', ganho: 'Você fez a tabela do "fica"', telas: [
      linha(3, S, [0, 1, 4, 6], { ok: 'Sobra uma na casa do 1 com 1 ou 3 moedas.' }),
      E('Fica 1 quando chegam...', ['duas moedas', 'uma ou três moedas', 'nenhuma moeda'], 1, 'Isso! Quando sobra uma sem par.', 'Duas viram uma de 2. Quando sobra uma?', { cenario: () => ['cofre', [1, 1, 0], null, { leia: true }] }),
    ] },
    { nome: 'Varie', micro: 'O que vai?', ganho: 'Você achou a votação no vai-um', telas: [
      linha(3, V, [0, 2, 5, 7], { ok: 'Vai 1 quando chegam 2 ou 3 moedas.' }),
      E('Vai 1 com DUAS ou mais. Você já viu essa regra! Onde?', ['No sino', 'No cinema', 'Na cantina'], 1, 'Isso! O vai-um é a votação: 2 ou mais.', 'Lembre dos três amigos: bastavam 2 votos.', { emLinha: true, figura: 'votos-110' }),
    ] },
    { nome: 'Sem ajuda', micro: 'A caixa de 3', ganho: 'Você usou o somador completo', telas: [
      { tipo: 'toque', instr: 'Acenda as duas luzes.', circ: caixa3(), alvo: e => e.val.s === 1 && e.val.v === 1, cenario: segue, ok: 'Três moedas: 11 = 3.' },
      { tipo: 'toque', instr: 'Acenda só o "vai", usando a moeda que vem.', circ: caixa3(1, 1, 1), alvo: e => e.val.c === 1 && e.val.s === 0 && e.val.v === 1, cenario: segue, ok: 'A moeda que veio entrou na conta.' },
      E('A = 1, B = 0 e vem = 1. Quanto dá?', ['10', '01', '11'], 0, 'Isso! 1 + 0 + 1 = 2, que é 10.', 'São duas moedas de 1. Elas cabem?', { emLinha: true, cenario: pergunta(1, 0, 1) }),
    ] },
    { nome: 'Desafio', micro: 'Conta com vai-um', ganho: 'Medalha do somador completo', telas: [
      { tipo: 'conceito', nome: 'CADA COLUNA É UM COFRE', frase: 'O <b>vai</b> de uma coluna é o <b>vem</b> da coluna da esquerda.', figura: 's-011-011vr' },
      C('011', '011', { vaium: true }),
      C('101', '011'),
    ] },
  ],
};

export const MODULO_SOMA4 = {
  id: 'soma4', titulo: 'Somador de 4 bits', historia: 'Um cofre com 4 casas', capa: 'somador',
  fases: [
    { nome: 'Conheça', micro: 'Quatro casas', ganho: 'Você usou o somador de 4 bits', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'A Ana tem 3 e a Bia tem 1.', cena: 'cofreQuatro', legenda: 'Cada moeda cai na casa do seu valor.' },
        { titulo: 'Duas iguais mudam de casa.', cena: 'cofreAnda', legenda: 'Duas de 1 viram uma de 2. Duas de 2 viram uma de 4!' },
      ] },
      K4('Acenda a casa do 1 da Ana (A) e da Bia (B).', c => c.a === 1 && c.b === 1, { a: '0001', b: '0001' }, 'O vai-um passou para a casa do 2.'),
      { tipo: 'conceito', nome: 'SOMADOR DE 4 BITS (4 somadores em fila)', frase: 'Cada caixa <b>+</b> cuida de uma casa e passa o vai-um para a esquerda.', figura: 'calc-0011-0001' },
    ] },
    { nome: 'Faça igual', micro: 'O vai-um anda', ganho: 'Você viu o vai-um andar', telas: [
      K4('Agora A = 3 e B = 1. Siga o vai-um!', c => c.a === 3 && c.b === 1, { a: '0011', b: '0001' }, 'O vai-um andou duas casas: 3 + 1 = 4.'),
      K4('Junte 8 no cofre.', c => c.r === 8, { a: '0100', b: '0100' }, 'O cofre tem 8: só a casa do 8 está cheia.'),
    ] },
    { nome: 'Varie', micro: 'Com e sem vai-um', ganho: 'Você controlou o vai-um', telas: [
      K4('Faça 5 + 5.', c => c.a === 5 && c.b === 5, { a: '0101', b: '0101' }, '5 + 5 = 10, que é 1010.'),
      K4('Junte 15 sem nenhuma moeda mudar de casa.', c => c.r === 15 && (c.a & c.b) === 0, { a: '1010', b: '0101' }, 'Nenhuma casa recebeu duas moedas.'),
      E('Em qual soma o vai-um passa pelas 4 casas?', ['0001 + 0001', '1111 + 0001', '0100 + 0010'], 1, 'Isso! Cada casa fica 0 e manda o vai-um.', 'Procure a que já tem moeda em todas as casas.', { cenario: () => ['cofre4', [], 1, { A: [0, 0, 0, 0], B: [0, 0, 0, 0], esconde: true, semNum: true }] }),
    ] },
    { nome: 'Sem ajuda', micro: 'Passou de 15', ganho: 'Você usou a casa do 16', telas: [
      K4('Junte 16. O vai-um vai sair da fila!', c => c.r === 16, { a: '1000', b: '1000' }, '16 não cabe em 4 casas: precisa da quinta.'),
      K4('Faça 7 + 6.', c => c.a === 7 && c.b === 6, { a: '0111', b: '0110' }, '7 + 6 = 13, que é 1101.'),
      E('A Ana e a Bia têm 15 cada, o máximo. Quanto juntam?', ['16', '15', '30'], 2, 'Isso! 30 = 11110: usou a quinta casa.', '15 + 15. Pode fazer na soma da escola.', { emLinha: true, cenario: ({ visto }) => ['cofre4', [], 1, { A: [1, 1, 1, 1], B: [1, 1, 1, 1], esconde: !visto }] }),
    ] },
    { nome: 'Desafio', micro: 'Juntar para o jogo', ganho: 'Medalha do somador de 4 bits', telas: [
      K4('A bola custa 13. A Ana tem 6: ponha 6 em A e o que falta em B.', c => c.a === 6 && c.b === 7, { a: '0110', b: '0111' }, 'Faltavam 7: 6 + 7 = 13. Dá para comprar a bola!'),
      E('O cofre juntou 1101. Quanto é?', ['13', '11', '14'], 0, 'Isso! 8 + 4 + 1 = 13.', 'Some as casas cheias: 8, 4 e 1.', { emLinha: true, cenario: () => ['cofre4', [], 1, { A: [1, 1, 0, 1], B: [0, 0, 0, 0], esconde: true, semNum: true }] }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'É ASSIM QUE O COMPUTADOR SOMA', frase: 'Dentro da CPU (o cérebro do computador) mora um somador assim.', figura: 'calc-0110-0111' },
    ] },
  ],
};

export const MODULO_ULA = {
  id: 'ula', titulo: 'ULA: somar ou comparar', historia: 'O placar do jogo', capa: 'somador',
  fases: [
    { nome: 'Conheça', micro: 'Duas ordens', ganho: 'Você trocou a ordem da ULA', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'O jogo terminou 4 a 3.', cena: 'jogoSoma', legenda: 'O placar pode SOMAR: foram 7 gols.' },
        { titulo: 'Com os mesmos números...', cena: 'jogoGanhou', legenda: 'Ele também pode COMPARAR: o time A ganhou!' },
      ] },
      UJ('Mude a ordem: clique em "o que fazer?".', c => c.op === 1, { op: 1 }, 'Mesmos números, outra ordem: agora ele compara.', { a: '0100', b: '0011' }),
      { tipo: 'conceito', nome: 'ULA (a calculadora do processador)', frase: 'Recebe <b>A</b>, <b>B</b> e uma <b>ordem</b>: somar ou comparar.', figura: 'ula' },
    ] },
    { nome: 'Faça igual', micro: 'Deu empate?', ganho: 'Você comparou dois números', telas: [
      { tipo: 'toque', instr: 'A luz acesa diz "empate". Acabe com o empate!', circ: iguaisC(), mao: 'a', alvo: e => e.val.l === 0, cenario: ({ val }) => ['placar', [], 1, { a: val.a, b: val.b, ordem: 1 }], ok: 'Ficaram diferentes: a luz "iguais?" apagou.' },
      { tipo: 'conceito', nome: 'XNOR (acende quando são iguais)', frase: 'É a peça do módulo 4. A ULA usa uma para <b>cada casa</b>.', figura: 'p-xnor' },
      UJ('Agora empate em 5 a 5.', c => c.a === 5 && c.b === 5, { a: '0101', b: '0101' }, 'As 4 casas são iguais: A = B.', { op: 1 }),
    ] },
    { nome: 'Varie', micro: 'Quem ganhou?', ganho: 'Você usou o maior e o menor', telas: [
      UJ('Faça o time A ganhar.', c => c.op === 1 && c.a > c.b, { a: '0100', b: '0011' }, 'A luz A > B acendeu.', { a: '0000', b: '0011', op: 1 }),
      UJ('Agora faça o time B virar o jogo.', c => c.op === 1 && c.a < c.b, { a: '0100', b: '0111' }, 'A luz A < B acendeu.', { a: '0100', b: '0011', op: 1 }),
      E('A = 1000 e B = 0111. Quem ganhou?', ['O time B', 'O time A'], 1, 'Isso! 8 é mais que 7. A casa do 8 vale mais que as outras juntas.', 'Olhe a casa da esquerda, a do 8.', { emLinha: true, cenario: ({ visto }) => ['placar', [], 1, { a: visto ? 8 : '?', b: visto ? 7 : '?', ordem: 1, esconde: !visto }] }),
    ] },
    { nome: 'Sem ajuda', micro: 'Escolha a ordem', ganho: 'Você deu ordens para a ULA', telas: [
      UJ('Mostre o total de gols de um jogo 4 a 3.', c => c.op === 0 && c.a === 4 && c.b === 3, { a: '0100', b: '0011', op: 0 }, '4 + 3 = 7 gols.'),
      UJ('E quem ganhou esse jogo? Peça para a ULA.', c => c.op === 1, { op: 1 }, 'Comparar: A > B.', { a: '0100', b: '0011' }),
      E('O botão "o que fazer?" da ULA é como...', ['a pilha da calculadora', 'a tela da calculadora', 'a tecla + da calculadora'], 2, 'Isso! Ele escolhe a conta.', 'Qual parte da calculadora escolhe a conta?', { figura: 'ula' }),
    ] },
    { nome: 'Desafio', micro: 'A final', ganho: 'Medalha da ULA', telas: [
      UJ('A final deu 9 a 5. Mostre quem ganhou!', c => c.op === 1 && c.a === 9 && c.b === 5, { a: '1001', b: '0101', op: 1 }, 'A > B: o time A é campeão!'),
      UJ('Quantos gols a final teve no total?', c => c.op === 0 && c.a === 9 && c.b === 5, { op: 0 }, '9 + 5 = 14, que é 1110.', { a: '1001', b: '0101', op: 1 }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'A ULA OBEDECE', frase: 'Na CPU do módulo 15, quem dá as ordens é o <b>programa</b>.', figura: 'ula' },
    ] },
  ],
};
