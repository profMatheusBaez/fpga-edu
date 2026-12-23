// Módulo 2 (números binários) e Módulo 3 (tempo e memória) no molde das microlições.
const L = (bits, alvo, pesos = true, soma = true, instr) => ({ tipo: 'lampadas', bits, alvo, pesos, soma, instr: instr || `Mostre o número ${alvo}.`,
  ok: `Isso! ${alvo} aceso nas lâmpadas.`, erro: pesos ? 'Some os valores das lâmpadas acesas. Falta ou sobra alguma?' : 'Lembre os valores: cada lâmpada vale o dobro da vizinha da direita.' });

export const MODULO_BIN = {
  id: 'bin', titulo: 'Números binários', historia: 'O placar de luzes', capa: 'binario',
  fases: [
    { nome: 'Conheça', micro: 'Cada lâmpada vale um número', ganho: 'Você contou até 3 com luzes', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Lembra? O computador só tem 0 e 1.', cena: 'soLuzes', legenda: 'Então como ele escreve um número, como o 5, só com luzes acesas e apagadas? Com o binário (contar só com 0 e 1).' },
      ] },
      { tipo: 'historia', cena: 'placar', texto: 'Vamos treinar num placar de videogame que só tem lâmpadas.', destaque: 'Bora mostrar os pontos só com luzes?' },
      { tipo: 'conceito', nome: 'LÂMPADA COM VALOR', frase: 'Cada lâmpada <b>acesa</b> vale o número de cima. Apagada vale 0.', figura: 'b-10ps' },
      L(2, 1), L(2, 2), L(2, 3, true, true, 'Mostre o 3. Dica: some as duas.'),
      { tipo: 'escolha', instr: 'Que número está aceso?', figura: 'b-11p', ops: [['1', 'txt'], ['2', 'txt'], ['3', 'txt']], certa: 2,
        ok: 'Isso! 2 + 1 = 3.', erro: 'Some os valores das lâmpadas acesas.' },
    ] },
    { nome: 'Faça igual', micro: 'Cada lâmpada vale o dobro', ganho: 'Você contou até 15', telas: [
      { tipo: 'conceito', nome: 'O DOBRO DA VIZINHA', frase: 'Cada lâmpada vale o <b>dobro</b> da vizinha da direita: 8, 4, 2, 1.', figura: 'b-0000p' },
      L(4, 5), L(4, 9), L(4, 13),
      { tipo: 'escolha', instr: 'Qual mostra o número 6?', ops: [['4 + 2', 'b-0110p'], ['4 + 1', 'b-0101p'], ['8 + 2', 'b-1010p']], certa: 0,
        ok: 'Isso! 4 + 2 = 6.', erro: 'Procure duas lâmpadas que somam 6.' },
    ] },
    { nome: 'Varie', micro: 'Sem a soma pronta', ganho: 'Você soma de cabeça', telas: [
      { tipo: 'conceito', nome: 'NÚMERO BINÁRIO (escrito só com 0 e 1)', frase: 'Lendo os bits: <b class="c1">1</b>0<b class="c1">1</b> é o número <b>5</b> em binário.', figura: 'b-101ps' },
      L(4, 10, true, false), L(4, 7, true, false), L(4, 14, true, false),
      { tipo: 'escolha', instr: 'Quanto vale 1011?', figura: 'b-1011p', ops: [['9', 'txt'], ['11', 'txt'], ['13', 'txt']], certa: 1,
        ok: 'Isso! 8 + 2 + 1 = 11.', erro: 'Some só as acesas: 8, 2 e 1.' },
    ] },
    { nome: 'Sem ajuda', micro: 'Sem soma e sem pesos', ganho: 'Placar de 4 lâmpadas pronto', telas: [
      { tipo: 'historia', cena: 'placar', texto: 'Os números de cima sumiram do placar.', destaque: 'Você lembra quanto vale cada lâmpada?' },
      { tipo: 'escolha', instr: 'Quanto vale a lâmpada da ESQUERDA?', figura: 'b-1000', ops: [['1', 'txt'], ['4', 'txt'], ['8', 'txt']], certa: 2,
        ok: 'Isso! Da direita para a esquerda: 1, 2, 4, 8.', erro: 'Comece da direita: 1, depois o dobro...' },
      L(4, 3, false, false), L(4, 12, false, false), L(4, 15, false, false, 'Mostre o maior número que cabe: 15.'),
    ] },
    { nome: 'Desafio', micro: 'Um byte inteiro', ganho: 'Medalha do binário', telas: [
      { tipo: 'conceito', nome: 'BYTE (8 bits juntos)', frase: '<b>8 lâmpadas</b> formam um <b>byte</b> (8 bits juntos): dá para contar de 0 até 255.', figura: 'b-10000000p' },
      L(8, 57, true, true, 'Mostre o 57. Dica: comece pela maior que cabe.'),
      L(8, 152, true, true),
      { tipo: 'escolha', instr: 'Todas as 8 acesas. Que número é?', figura: 'b-11111111p', ops: [['128', 'txt'], ['200', 'txt'], ['255', 'txt']], certa: 2,
        ok: 'Isso! 255 é o maior número de um byte.', erro: '128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = ?' },
      L(8, 65, true, false, 'A letra A é guardada como 65. Mostre o 65.'),
    ] },
  ],
};

// ---------- módulo 9, bloco 1: a aula de dança. A Bia (memória) só copia a professora (dado) quando o tambor (pulso) bate ----------
const P = (instr, legenda, cond) => ({ acao: 'pulso', instr, legenda, cond });
const D = (instr, legenda, cond) => ({ acao: 'dado', instr, legenda, cond });
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const LINHAS = { dado: [['tambor', 'p', '#0097a7'], ['Bia', 'q', '#1fa463']], pisca: [['tambor', 'p', '#0097a7'], ['Bia', 'q', '#1fa463']], conta: [['vale 2', 'a', '#ff8a00'], ['vale 1', 'b', '#ff8a00']] };
const MODO = { dado: 'copia', pisca: 'contrario', conta: 'conta' };
// a cena acompanha o circuito: os mesmos valores, a mesma batida
const naDanca = ({ e, toca, guia }) => { const st = e.mem, m = e.t.modo; return ['danca', [st.dado, m === 'conta' ? st.n : st.q], 1, { modo: MODO[m], bate: st.bate, auto: st.auto, toca, guia, onda: st.hist.length ? st.hist : [{ p: 0, q: st.q, a: st.n >> 1, b: st.n & 1 }], linhas: LINHAS[m] }]; };
const memo = (modo, etapas, ok, extra = {}) => ({ tipo: 'memo', modo, etapas, ok, cenario: naDanca, ...extra });
const pergDanca = (antes, depois, op = {}) => ({ visto }) => ['danca', visto ? depois : antes, visto || op.mostra ? 1 : null, { ...op, bate: visto && !op.semBater }];

export const MODULO_MEM = {
  id: 'mem', titulo: 'Memória e clock', historia: 'A aula de dança', capa: 'tempo',
  fases: [
    { nome: 'Conheça', micro: 'Copiar na batida', ganho: 'Você conheceu a memória', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Aula de dança: a Bia copia a professora.', cena: 'dancaCopia', legenda: 'Mas só no momento em que o tambor bate.' },
        { titulo: 'A professora abaixou o braço. E a Bia?', cena: 'dancaLembra', legenda: 'O tambor não bateu. A Bia continua igual: ela lembra.' },
      ] },
      memo('dado', [
        D('Levante o braço da professora.', 'A Bia nem se mexeu. Falta a batida!', st => st.dado === 1),
        P('Agora bata o tambor.', 'Tum! A Bia copiou: braço levantado, 1.'),
        D('Abaixe o braço da professora.', 'A Bia continua com o braço levantado: ela lembra!', st => st.dado === 0),
        P('Bata o tambor de novo.', 'Tum! Agora ela copiou o 0.'),
      ], 'Ela só muda na batida. No resto do tempo, lembra.', { soCena: true }),
      E('A professora levantou o braço. O tambor ainda não bateu. E a Bia?', [['Levantado', 'txt'], ['Abaixado', 'txt']], 1, 'Isso! Sem batida, ela não copia.', 'O que faz a Bia copiar?', { emLinha: true, cenario: pergDanca([1, null], [1, 0], { semBater: true }) }),
      { tipo: 'conceito', nome: 'MEMÓRIA (guarda um bit)', frase: 'No <b>pulso</b> (a batida), ela copia o <b>dado</b> (o bit que chega). Depois, lembra.', figura: 'm-dado-1-1' },
    ] },
    { nome: 'Faça igual', micro: 'O tambor que toca sozinho', ganho: 'Você ligou o clock', telas: [
      memo('dado', [
        D('No circuito é igual. Ponha o dado em 1.', 'O dado mudou. A memória ainda guarda 0.', st => st.dado === 1),
        P('Agora dê o PULSO.', 'A memória copiou: guarda 1!'),
      ], 'Professora = dado. Tambor = pulso. Bia = memória.'),
      { tipo: 'zoom', camadas: [
        { titulo: 'E se o tambor tocar sozinho?', cena: 'dancaSozinho', legenda: 'Tum, tum, tum... sempre no mesmo ritmo. Ninguém precisa bater.' },
      ] },
      { tipo: 'conceito', nome: 'CLOCK (o tambor do computador)', frase: 'O <b>clock</b> dá pulsos sozinho, sem parar.', figura: 'onda' },
      memo('dado', [
        { acao: 'clock', instr: 'Ligue o clock.', legenda: 'Os pulsos chegam sozinhos.' },
        D('Ponha o dado em 1.', 'Espere a próxima batida...', st => st.dado === 1),
        P('Espere o pulso.', 'Bateu! A memória copiou o 1.', st => st.q === 1),
      ], 'O clock dá o ritmo. A memória copia a cada batida.', { clock: true }),
    ] },
    { nome: 'Varie', micro: 'Sempre o contrário', ganho: 'Você fez a luz piscar', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Agora a Bia faz diferente.', cena: 'dancaContrario', legenda: 'Em cada batida, ela faz o contrário do que estava fazendo.' },
      ] },
      memo('pisca', [
        P('Bata o tambor.', 'Levantou! 0 virou 1.'),
        P('Bata de novo.', 'Abaixou! 1 virou 0.'),
        P('Mais uma vez.', 'Levantou de novo: sobe, desce, sobe...'),
      ], 'Trocar a cada batida faz uma luz piscar.', { soCena: true }),
      { tipo: 'conceito', nome: 'PISCA-PISCA (blink)', frase: 'O <b>NOT</b> entrega à memória o <b>contrário</b> do que ela guarda.', figura: 'm-pisca-1' },
      E('A luz está acesa. O que acontece no próximo pulso?', [['Continua acesa', 'txt'], ['Apaga', 'txt']], 1, 'Isso! Ela troca a cada pulso.', 'O NOT manda o contrário de 1.', { figura: 'm-pisca-1' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Pisca sozinha', ganho: 'Blink funcionando', telas: [
      memo('pisca', [
        { acao: 'clock', instr: 'Faça a luz piscar sozinha.', legenda: 'Olhe a luz e a Bia...' },
        P('Veja: 4 batidas.', 'Esse é o blink, o primeiro projeto de toda placa!', st => st.pulsos >= 4),
      ], 'Clock + NOT + memória = luz que pisca.', { clock: true, semMao: true }),
      E('Para piscar, o que a memória precisa receber?', ['O contrário do que guarda', 'Sempre 1', 'Sempre 0'], 0, 'Isso! É o trabalho do NOT.', 'Se recebesse sempre o mesmo, a luz não trocaria.', { cenario: () => ['danca', [0, 1], 1, { modo: 'contrario', semBalao: true }] }),
      E('A Bia está em 0. Depois de 2 batidas, ela fica em...', ['0', '1'], 0, 'Isso! 0 vira 1, e 1 vira 0.', 'Faça uma batida de cada vez.', { emLinha: true, cenario: () => ['danca', [0, 0], null, { modo: 'contrario' }] }),
    ] },
    { nome: 'Desafio', micro: 'Duas dançarinas contam', ganho: 'Medalha do tempo', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Duas dançarinas formam um número.', cena: 'dancaConta', legenda: 'A Ana vale 2 e a Bia vale 1. Ana levantada, Bia abaixada: 2.' },
      ] },
      memo('conta', [
        P('Bata o tambor.', 'Ana 0, Bia 1: número 1.'), P('De novo.', 'Ana 1, Bia 0: número 2.'), P('De novo.', 'As duas em 1: número 3.'), P('Mais uma batida.', 'Depois do 3, volta para o 0!'),
      ], 'Elas contaram as batidas em binário!'),
      { tipo: 'conceito', nome: 'CONTADOR (conta os pulsos)', frase: 'Duas memórias juntas <b>contam</b>: 0, 1, 2, 3 e de volta ao 0.', figura: 'm-conta-2' },
      E('Está no 3. Uma batida depois, mostra...', ['4', '0', '2'], 1, 'Isso! Com 2 memórias, depois do 3 volta ao 0.', 'Duas dançarinas só chegam até 3. E depois?', { emLinha: true, cenario: ({ visto }) => ['danca', [0, visto ? 0 : 3], 1, { modo: 'conta', bate: visto }] }),
    ] },
  ],
};
