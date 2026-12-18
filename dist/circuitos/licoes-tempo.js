// Módulo 2 (números binários) e Módulo 3 (tempo e memória) no molde das microlições.
const L = (bits, alvo, pesos = true, soma = true, instr) => ({ tipo: 'lampadas', bits, alvo, pesos, soma, instr: instr || `Mostre o número ${alvo}.`,
  ok: `Isso! ${alvo} aceso nas lâmpadas.`, erro: pesos ? 'Some os valores das lâmpadas acesas. Falta ou sobra alguma?' : 'Lembre os valores: cada lâmpada vale o dobro da vizinha da direita.' });

export const MODULO_BIN = {
  id: 'bin', titulo: 'Números binários', historia: 'O placar de luzes', capa: 'binario',
  fases: [
    { nome: 'Conheça', micro: 'Cada lâmpada vale um número', ganho: 'Você contou até 3 com luzes', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Lembra do "oi"?', cena: 'oiNumero', foco: [560, 190], legenda: 'Cada letra vira um número. A letra "o" é o 111.' },
        { titulo: 'Mas no fio só tem 1 e 0...', cena: 'soLuzes', legenda: 'Como escrever 111 só com luzes acesas e apagadas? Com o sistema binário (contar só com 0 e 1).' },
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

const P = (instr, legenda, cond) => ({ acao: 'pulso', instr, legenda, cond });
const D = (instr, legenda, cond) => ({ acao: 'dado', instr, legenda, cond });

export const MODULO_MEM = {
  id: 'mem', titulo: 'Memória e clock', historia: 'A casa que lembra', capa: 'tempo',
  fases: [
    { nome: 'Conheça', micro: 'A memória guarda um bit', ganho: 'Você conheceu a memória', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'O elevador lembra.', cena: 'elevador', foco: [705, 140], legenda: 'Você aperta o 5 e solta. O elevador continua sabendo para onde ir.' },
        { titulo: 'Zoom: dentro do elevador', cena: 'elevMem', legenda: 'O botão já voltou para 0, mas uma memória (peça que guarda um bit) guardou o 1.' },
      ] },
      { tipo: 'conceito', nome: 'MEMÓRIA (guarda um bit)', frase: 'A memória <b>copia</b> o dado (o bit que chega) só quando recebe um <b>pulso</b> (um toque rápido). No resto do tempo, ela <b>lembra</b>.', figura: 'm-dado-1-1' },
      { tipo: 'memo', modo: 'dado', etapas: [
        D('Coloque o dado (o bit que chega) em 1.', 'O dado mudou, mas a memória ainda guarda 0.', st => st.dado === 1),
        P('Agora aperte PULSO (um toque rápido).', 'No pulso, a memória copia o dado: guarda 1!'),
        D('Volte o dado para 0.', 'A luz continua acesa: a memória LEMBRA o 1.', st => st.dado === 0),
        P('Aperte PULSO de novo.', 'Novo pulso: agora ela copia o 0.'),
      ], ok: 'A memória só muda no pulso. No resto do tempo, ela lembra.' },
      { tipo: 'escolha', instr: 'Dado em 1, memória guardando 0. A luz está...', figura: 'm-dado-1-0', ops: [['Acesa', 'luz1'], ['Apagada', 'luz0']], certa: 1,
        ok: 'Isso! Sem pulso, a memória não copia.', erro: 'A luz mostra o que a MEMÓRIA guarda, não o dado.' },
      { tipo: 'escolha', instr: 'E depois de um PULSO?', figura: 'm-dado-1-0', ops: [['Acende', 'luz1'], ['Fica apagada', 'luz0']], certa: 0,
        ok: 'Acende! No pulso ela copia o 1.', erro: 'No pulso, a memória copia o dado.' },
    ] },
    { nome: 'Faça igual', micro: 'O clock bate sozinho', ganho: 'Você ligou o clock', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Numa banda...', cena: 'banda', foco: [450, 90], legenda: 'O baterista marca a batida, e todo mundo toca junto, no mesmo tempo.' },
        { titulo: 'Zoom: a batida do computador', cena: 'ondaClock', legenda: 'No computador, quem marca a batida é o clock (relógio que marca o passo).' },
      ] },
      { tipo: 'conceito', nome: 'CLOCK (relógio que marca o passo)', frase: 'O <b>clock</b> dá pulsos <b>sozinho</b>, sem parar. A cada pulso, as memórias copiam juntas.', figura: 'onda' },
      { tipo: 'memo', modo: 'dado', clock: true, etapas: [
        { acao: 'clock', instr: 'Ligue o clock.', legenda: 'Agora os pulsos chegam sozinhos.' },
        D('Coloque o dado em 1.', 'Espere o próximo pulso...', st => st.dado === 1),
        P('Espere o pulso.', 'O clock bateu e a memória copiou o 1!', st => st.q === 1),
      ], ok: 'O clock dá o ritmo. A memória copia a cada batida.' },
      { tipo: 'escolha', instr: 'O clock da placa bate quantas vezes por segundo?', ops: [['1 vez', 'txt'], ['100 vezes', 'txt'], ['27 milhões', 'txt']], certa: 2,
        ok: 'Isso! 27 MHz: 27 milhões de pulsos por segundo.', erro: 'É muito, MUITO rápido. Mais rápido que piscar o olho!' },
    ] },
    { nome: 'Varie', micro: 'NOT na volta faz piscar', ganho: 'Você fez a luz piscar', telas: [
      { tipo: 'conceito', nome: 'PISCA-PISCA (blink)', frase: 'Se a memória recebe o <b>contrário</b> do que guarda, ela troca a cada pulso.', figura: 'm-pisca-0' },
      { tipo: 'memo', modo: 'pisca', etapas: [
        P('Aperte PULSO.', 'Acendeu! A NOT mandou 1.'),
        P('Aperte de novo.', 'Apagou! Agora a NOT mandou 0.'),
        P('Mais uma vez.', 'Acendeu de novo: é um pisca-pisca!'),
      ], ok: 'A memória guarda, a NOT inverte, e a luz troca a cada pulso.' },
      { tipo: 'escolha', instr: 'Luz acesa. Depois do pulso, ela fica...', figura: 'm-pisca-1', ops: [['Acesa', 'luz1'], ['Apagada', 'luz0']], certa: 1,
        ok: 'Isso! Ela troca a cada pulso.', erro: 'A NOT manda o contrário de 1 para a memória.' },
    ] },
    { nome: 'Sem ajuda', micro: 'O blink com clock', ganho: 'Blink funcionando', telas: [
      { tipo: 'historia', cena: 'lembrar', texto: 'Todo programador começa pelo mesmo projeto: o blink.', destaque: 'Faça a luz piscar sozinha!' },
      { tipo: 'memo', modo: 'pisca', clock: true, semMao: true, etapas: [
        { acao: 'clock', instr: 'Ligue o clock.', legenda: 'Olhe a luz...' },
        P('Veja a luz piscar sozinha.', 'Esse é o blink: o primeiro programa de toda placa!', st => st.pulsos >= 4),
      ], ok: 'Na placa, o blink usa o clock de 27 MHz.' },
      { tipo: 'escolha', instr: 'Para piscar, a memória recebe...', ops: [['O contrário do que guarda', 'txt'], ['Sempre 1', 'txt'], ['Sempre 0', 'txt']], certa: 0,
        ok: 'Isso! A NOT faz a memória trocar a cada pulso.', erro: 'Se recebesse sempre o mesmo, a luz não trocaria.' },
    ] },
    { nome: 'Desafio', micro: 'Duas memórias contam', ganho: 'Medalha do tempo', telas: [
      { tipo: 'conceito', nome: 'CONTADOR (conta os pulsos)', frase: 'Duas memórias juntas <b>contam</b>: 00, 01, 10, 11, e voltam ao 00.', figura: 'm-conta-2' },
      { tipo: 'memo', modo: 'conta', etapas: [
        P('Aperte PULSO.', '01 = 1'), P('De novo.', '10 = 2'), P('De novo.', '11 = 3'), P('Mais um pulso.', 'Depois do 3, volta para 0!'),
      ], ok: 'Você contou em binário com o clock!' },
      { tipo: 'escolha', instr: 'Que número o contador mostra?', figura: 'm-conta-2', ops: [['1', 'txt'], ['2', 'txt'], ['3', 'txt']], certa: 1,
        ok: 'Isso! A lâmpada que vale 2 está acesa.', erro: 'Some os valores das luzes acesas.' },
      { tipo: 'escolha', instr: 'O contador mostra 3. Depois do pulso, mostra...', figura: 'm-conta-3', ops: [['0', 'txt'], ['4', 'txt']], certa: 0,
        ok: 'Isso! Com 2 memórias, depois do 3 volta ao 0.', erro: 'Duas lâmpadas só chegam até 3. Depois disso...' },
    ] },
  ],
};
