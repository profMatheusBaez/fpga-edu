// Módulo 11: contadores e divisor de clock (4 blocos de 5 fases).
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const F = (instr, ini, alvo, ok, erro) => ({ tipo: 'freq', instr, ini, alvo, ok, erro });
// contador de 4 bits: sol = passos que resolvem (usado pelos testes): 'p' pulso, 'r' zerar
const K = (instr, alvo, sol, ok, extra = {}) => ({ tipo: 'reg', modo: 'contador', n: 4, instr, alvo, sol, ok, erro: '', ...extra });
const P = k => Array(k).fill('p');
const q = v => v.toString(2).padStart(4, '0');

export const MODULO_CONT = {
  id: 'contar', titulo: 'Contador de 4 bits', historia: 'O contador de pessoas', capa: 'contador',
  fases: [
    { nome: 'Conheça', micro: 'Soma 1 a cada pulso', ganho: 'Você usou um contador', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Na porta do show, alguém conta quem entra.', cena: 'clicker', legenda: 'A cada clique, o número soma 1. Ninguém precisa fazer conta.' },
      ] },
      { tipo: 'conceito', titulo: 'Contador: um registrador (fila de memórias) que soma 1.', nome: 'CONTADOR (soma 1 a cada pulso)', frase: 'São 4 flip-flops (cada um guarda um bit). A cada <b>pulso</b> do clock (o relógio que marca o passo), o número guardado vira o <b>próximo</b>.', figura: 'c4-0011' },
      K('Dê um pulso.', r => r.n === 1, P(1), 'Isso! 0000 virou 0001: o número 1.', { mao: 'p' }),
      K('Agora conte até 3.', r => r.n === 3, P(2), 'Isso! 0011 é o 3.', { inicio: { q: '0001' } }),
    ] },
    { nome: 'Faça igual', micro: 'O vai-um dentro do contador', ganho: 'Você viu os bits virarem', telas: [
      K('Conte até 5.', r => r.n === 5, P(5), 'Isso! 0101 é o 5.'),
      E('Depois de 0111 (o 7), o contador mostra...', ['1000', '0110', '1111'], 0, 'Isso! 7 + 1 = 8, e 8 é 1000.', 'Some 1: o vai-um passa por todos os 1.', { figura: 'c4-0111' }),
      K('O contador está no 7. Dê um pulso e veja os bits virarem.', r => r.n === 8, P(1), 'Isso! Três bits apagaram e um acendeu: 1000.', { inicio: { q: '0111' } }),
    ] },
    { nome: 'Varie', micro: 'Depois do 15, volta', ganho: 'Você viu o contador dar a volta', telas: [
      K('O contador está no 14. Dê pulsos até ele voltar para 0.', r => r.n === 0 && r.pulsos >= 2, P(2), 'Isso! 4 bits só vão até 15. Depois, volta para 0.', { inicio: { q: '1110' } }),
      E('Com 4 bits, depois do 1111 (o 15) vem...', ['0000', '10000'], 0, 'Isso! Não tem lugar para o 5º bit: volta ao começo.', 'Só cabem 4 lâmpadas. O 1 da frente não cabe.', { figura: 'c4-1111' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Chegue no número', ganho: 'Você controla o contador', telas: [
      K('Chegue no 10.', r => r.n === 10, P(10), 'Isso! 1010 é o 10.'),
      K('Está no 9. Chegue no 12.', r => r.n === 12, P(3), 'Isso! 1100 é o 12.', { inicio: { q: '1001' } }),
      E('O contador está em 0110 (o 6). Quantos pulsos até 1000 (o 8)?', ['2', '1', '8'], 0, 'Isso! 6 → 7 → 8.', '0110 é o 6. Quanto falta para 8?', { figura: 'c4-0110' }),
    ] },
    { nome: 'Desafio', micro: 'O placar automático', ganho: 'Medalha do contador', telas: [
      { tipo: 'historia', cena: 'clicker', texto: 'O contador de pessoas marca 4. Entram mais 5 pessoas.', destaque: 'Use o contador para descobrir o total.' },
      K('O contador já está no 4. Entraram 5 pessoas: dê 5 pulsos.', r => r.n === 9 && r.pulsos === 5, P(5), 'Isso! 4 + 5 = 9 pessoas. 1001.', { inicio: { q: '0100' } }),
      K('O show acabou: zere o contador.', r => r.n === 0 && r.ultimo === 'r', ['r'], 'Isso! O botão ZERAR põe tudo em 0.', { inicio: { q: '1001' }, reset: true, mao: 'r' }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'CONTADOR NA CPU', frase: 'Na CPU do módulo 15, um contador diz <b>qual linha do programa</b> vem agora. Ele se chama <b>PC</b> (contador de programa, não é o computador!).', figura: 'c4-0010' },
    ] },
  ],
};

export const MODULO_DIVIDE = {
  id: 'divide', titulo: 'Cada bit divide por 2', historia: 'As ondas do contador', capa: 'contador',
  fases: [
    { nome: 'Conheça', micro: 'O bit vale 1 muda sempre', ganho: 'Você viu as ondas', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Desenhe cada lâmpada ao longo do tempo.', cena: 'ondas4', legenda: 'Em cima, aceso. Embaixo, apagado. A de cima muda a cada pulso. As outras, cada vez mais devagar.' },
      ] },
      K('Dê 4 pulsos e olhe as ondas embaixo.', r => r.pulsos >= 4, P(4), 'Viu? O "vale 1" muda a cada pulso. O "vale 2", a cada dois.', { ondas: true, mao: 'p' }),
      E('Qual lâmpada muda a CADA pulso?', ['vale 1', 'vale 8'], 0, 'Isso! A mais rápida é a de cima: o "vale 1".', 'Olhe a onda que sobe e desce mais vezes.', { figura: 'cena-ondas4' }),
    ] },
    { nome: 'Faça igual', micro: 'Metade da velocidade', ganho: 'Você viu a divisão por 2', telas: [
      K('Dê 8 pulsos. Conte quantas vezes o "vale 4" acendeu.', r => r.pulsos >= 8, P(8), 'Isso! O "vale 4" acendeu 1 vez em 8 pulsos.', { ondas: true }),
      E('O "vale 2" pisca ____ que o "vale 1".', ['2 vezes mais devagar', '2 vezes mais rápido', 'igual'], 0, 'Isso! Cada bit vai na metade da velocidade do vizinho.', 'Compare as duas ondas de cima.', { figura: 'cena-ondas4' }),
    ] },
    { nome: 'Varie', micro: 'Clock rápido, LED devagar', ganho: 'Você dividiu a velocidade', telas: [
      { tipo: 'conceito', titulo: 'Para que serve?', nome: 'DIVISOR DE CLOCK (deixa o clock mais lento)', frase: 'O clock é rápido demais para o olho. Pegando um bit do contador, a luz pisca <b>mais devagar</b>: metade, um quarto, um oitavo...', figura: 'cena-ondas4' },
      F('O clock pisca 8 vezes por segundo. Deixe a lâmpada na velocidade do "vale 1" (÷2, metade).', 8, 4, 'Isso! 8 ÷ 2 = 4 piscadas por segundo.', 'O "vale 1" é a metade do clock.'),
      F('O clock pisca 8 vezes por segundo. Agora a velocidade do "vale 2" (÷4).', 8, 2, 'Isso! 8 ÷ 4 = 2 piscadas por segundo.', 'O "vale 2" divide por 4.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Escolha o bit', ganho: 'Você escolhe a velocidade', telas: [
      F('O clock pisca 8 vezes por segundo. Velocidade do "vale 4" (÷8)?', 8, 1, 'Isso! O "vale 4" divide por 8: 8 ÷ 8 = 1 piscada por segundo.', 'O "vale 4" divide por 8.'),
      E('O clock pisca 8 vezes por segundo. Qual bit pisca 1 vez a cada 2 segundos?', ['vale 8', 'vale 1', 'vale 2'], 0, 'Isso! 8 ÷ 16 = meia piscada por segundo.', 'Cada bit divide por mais 2: ÷2, ÷4, ÷8, ÷16.'),
    ] },
    { nome: 'Desafio', micro: 'Mais bits, mais devagar', ganho: 'Medalha do divisor', telas: [
      E('Para dividir o clock por 16, quantos bits o contador precisa?', ['4', '16', '2'], 0, 'Isso! 2 × 2 × 2 × 2 = 16.', 'Cada bit divide por 2. Quantas vezes até 16?', { figura: 'cena-ondas4' }),
      E('E para dividir por 256?', ['8 bits', '256 bits', '16 bits'], 0, 'Isso! Dividir por 2, oito vezes seguidas, é dividir por 256.', 'Lembre do byte: 8 bits vão até 255.'),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'CADA BIT DIVIDE POR 2', frase: 'O contador é também um <b>divisor</b>. Quanto mais para baixo no gráfico, mais devagar o bit pisca.', figura: 'cena-ondas4' },
    ] },
  ],
};

export const MODULO_MILHOES = {
  id: 'milhoes', titulo: 'De 27 milhões a 1 piscada', historia: 'O clock da placa', capa: 'contador',
  fases: [
    { nome: 'Conheça', micro: 'O clock da placa é rápido demais', ganho: 'Você conheceu o 27 MHz', telas: [
      { tipo: 'historia', cena: 'placaClock', texto: 'O clock da nossa placa bate 27 milhões de vezes por segundo (27 MHz, megahertz).', destaque: 'Se o LED piscasse nessa velocidade, você veria só uma luz parada.' },
      E('O LED piscando 27 milhões de vezes por segundo parece...', ['Aceso o tempo todo', 'Piscando devagar'], 0, 'Isso! O olho não acompanha.', 'Seu olho vê no máximo umas 20 piscadas por segundo.'),
      E('Qual velocidade dá para ver o LED piscar?', ['1 vez por segundo', '27 milhões de vezes por segundo'], 0, 'Isso! 1 piscada por segundo é fácil de ver.', 'Rápido demais parece luz parada.', { figura: 'cena-placaClock' }),
    ] },
    { nome: 'Faça igual', micro: 'Contar e trocar', ganho: 'Você entendeu o truque', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'O truque: contar os pulsos.', cena: 'milhoes', legenda: 'O contador conta 13,5 milhões de pulsos (meio segundo). Aí troca o LED e começa de novo.' },
      ] },
      E('Por que contar até 13,5 milhões, e não 27 milhões?', ['Porque meio segundo aceso + meio apagado = 1 piscada', 'Porque 27 milhões não cabe no contador'], 0, 'Isso! Acende meio segundo, apaga meio segundo.', 'Uma piscada tem duas partes: aceso e apagado.', { figura: 'cena-milhoes' }),
    ] },
    { nome: 'Varie', micro: 'Ensaio pequeno', ganho: 'Você fez um pisca no contador', telas: [
      K('Ensaio com números pequenos: conte até 8 e veja o "vale 8" acender.', r => r.n === 8, P(8), 'Isso! Igual ao real: conta até um número, troca o LED e começa de novo.', { ondas: true }),
      E('No ensaio, o "vale 8" fica aceso por quantos pulsos?', ['8', '1', '2'], 0, 'Isso! Do 8 ao 15: 8 pulsos aceso.', 'Ele acende no 1000 (8) e apaga no 0000 (16).'),
    ] },
    { nome: 'Sem ajuda', micro: 'Quantos bits?', ganho: 'Você calculou o divisor', telas: [
      E('Para contar até 13,5 milhões, precisamos de um contador com...', ['24 bits', '4 bits', '8 bits'], 0, 'Isso! 24 bits contam até uns 16 milhões.', '4 bits vão até 15, 8 bits até 255. Precisa de muito mais!', { figura: 'cena-milhoes' }),
      E('Se o clock fosse 2 vezes mais rápido, o LED piscaria...', ['2 vezes mais rápido', 'igual', 'mais devagar'], 0, 'Isso! Para ficar igual, teria que contar até o dobro.', 'Mais pulsos por segundo, contagem chega antes.'),
    ] },
    { nome: 'Desafio', micro: 'O pisca-pisca da placa', ganho: 'Medalha do divisor de clock', telas: [
      { tipo: 'historia', cena: 'milhoes', texto: 'Este é o primeiro circuito que vamos mandar para a placa.', destaque: 'Clock de 27 MHz → contador → LED piscando 1 vez por segundo.' },
      E('Qual contador faz o LED piscar 1 vez por segundo?', ['conta até 13,5 milhões', 'conta até 27 milhões', 'conta até 8'], 0, 'Isso! Meio segundo aceso, meio apagado.', 'O clock dá 27 milhões de pulsos em 1 segundo. Meia piscada é meio segundo.', { figura: 'cena-milhoes' }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'DIVISOR DE CLOCK', frase: 'Clock rápido + contador = luz devagar. É assim que a Tang Primer 20K faz o LED piscar.', figura: 'cena-milhoes' },
    ] },
  ],
};

export const MODULO_DECADA = {
  id: 'decada', titulo: 'Contar até 9 e voltar', historia: 'O placar de 0 a 9', capa: 'contador',
  fases: [
    { nome: 'Conheça', micro: 'Parar no 9', ganho: 'Você usou um contador até 9', telas: [
      { tipo: 'conceito', titulo: 'Para mostrar no display, 0 a 9 basta.', nome: 'CONTADOR ATÉ 9 (depois do 9 vem o 0)', frase: 'Quando chega no <b>10</b> (1010), o circuito <b>zera</b> sozinho. Assim o número cabe num dígito.', figura: 'seg-9' },
      K('Conte até 9.', r => r.n === 9, P(9), 'Isso! 1001 é o 9.', { ate: 9 }),
      K('Agora dê mais um pulso.', r => r.n === 0 && r.pulsos === 1, P(1), 'Viu? Depois do 9 voltou para 0.', { ate: 9, inicio: { q: '1001' }, mao: 'p' }),
    ] },
    { nome: 'Faça igual', micro: 'Quem avisa o 10', ganho: 'Você viu o detector do 10', telas: [
      E('Qual número o circuito precisa perceber para zerar?', ['1010 (o 10)', '1001 (o 9)', '1111 (o 15)'], 0, 'Isso! Quando aparece o 10, ele zera na hora.', 'Depois do 9 não pode aparecer o 10.', { figura: 'c4-1010' }),
      E('Para perceber o 1010, basta olhar os bits "vale 8" e "vale 2" com uma...', ['AND (os dois em 1)', 'OR (pelo menos um em 1)', 'NOT (inverte)'], 0, 'Isso! Os dois em 1 ao mesmo tempo só acontece no 10.', 'Os dois precisam estar acesos JUNTOS.', { figura: 'c4-1010' }),
    ] },
    { nome: 'Varie', micro: 'Começar de qualquer lugar', ganho: 'Você deu a volta', telas: [
      K('Está no 7. Dê pulsos até chegar no 2.', r => r.n === 2, P(5), 'Isso! 7, 8, 9, 0, 1, 2.', { ate: 9, inicio: { q: '0111' } }),
      K('Use o ZERAR e depois chegue no 4.', r => r.n === 4 && r.hist.includes('0000'), ['r', ...P(4)], 'Isso! Zerou e contou até 4.', { ate: 9, reset: true, inicio: { q: '0110' } }),
    ] },
    { nome: 'Sem ajuda', micro: 'Conta de cabeça', ganho: 'Você prevê o contador', telas: [
      E('O contador até 9 está no 8. Depois de 3 pulsos fica...', ['1', '11', '0'], 0, 'Isso! 9, 0, 1.', 'Depois do 9 vem o 0.', { figura: 'seg-8' }),
      K('Está no 6. Chegue no 1.', r => r.n === 1, P(5), 'Isso! 7, 8, 9, 0, 1.', { ate: 9, inicio: { q: '0110' } }),
    ] },
    { nome: 'Desafio', micro: 'O relógio de dois dígitos', ganho: 'Medalha do contador até 9', telas: [
      E('Num cronômetro de 00 a 99, quando as unidades voltam de 9 para 0, as dezenas...', ['Somam 1', 'Zeram', 'Não mudam'], 0, 'Isso! É o vai-um (passa 1 para a casa da esquerda) entre dois contadores.', 'Lembre do vai-um da soma.', { figura: 'seg-9' }),
      K('Última: o placar está no 5. Faça ele mostrar 0 sem usar ZERAR.', r => r.n === 0 && r.ultimo === 'p', P(5), 'Isso! Deu a volta: 6, 7, 8, 9, 0.', { ate: 9, inicio: { q: '0101' } }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'CONTADOR + DISPLAY', frase: 'Contador até 9 + decodificador de 7 segmentos (módulo 8) = um placar de verdade.', figura: 'seg-0' },
    ] },
  ],
};
