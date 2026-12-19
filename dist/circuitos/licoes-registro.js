// Módulo 10: flip-flops e registradores (4 blocos de 5 fases).
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
// tela de registrador: sol = passos que resolvem (usado pelos testes): 'p' pulso, 'dK' muda o dado K, 'e' muda a entrada, 'l' muda a carga
const R = (instr, n, modo, alvo, sol, ok, extra = {}) => ({ tipo: 'reg', instr, n, modo, alvo, sol, ok, erro: '', ...extra });
const FF = (instr, alvo, sol, ok, extra) => R(instr, 1, 'paralelo', alvo, sol, ok, extra);
const R4 = (instr, alvo, sol, ok, extra) => R(instr, 4, 'paralelo', alvo, sol, ok, extra);
const D4 = (instr, alvo, sol, ok, extra) => R(instr, 4, 'desloca', alvo, sol, ok, extra);
const C4 = (instr, alvo, sol, ok, extra) => R(instr, 4, 'carga', alvo, sol, ok, extra);
// passos para escrever um número nos dados (a partir de 0000)
const escreve = (bits, de = '0000') => [...bits].flatMap((b, i) => (b !== de[i] ? ['d' + i] : []));

export const MODULO_FFD = {
  id: 'ffd', titulo: 'Flip-flop D', historia: 'A foto do instante', capa: 'flipflop',
  fases: [
    { nome: 'Conheça', micro: 'Guardar no pulso', ganho: 'Você usou um flip-flop', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Uma foto guarda um instante.', cena: 'foto', legenda: 'A foto guarda o que estava na frente no momento do clique. Depois, pode mudar tudo: a foto não muda.' },
      ] },
      { tipo: 'conceito', nome: 'FLIP-FLOP D (guarda o dado no pulso)', titulo: 'Flip-flop D: a câmera dos bits.', frase: 'O flip-flop olha o <b>dado</b> (o bit que chega) só no <b>pulso</b> do clock, como o clique da foto. No resto do tempo, ele segura o que guardou.', figura: 'onda' },
      FF('Coloque 1 no dado e dê um pulso.', r => r.q === '1', ['d0', 'p'], 'Isso! No pulso, o 1 foi guardado.', { mao: 'd0' }),
    ] },
    { nome: 'Faça igual', micro: 'Sem pulso, sem mudança', ganho: 'Você viu o flip-flop segurar', telas: [
      FF('Mude o dado para 0, mas não dê pulso. A saída mudou?', r => r.ultimo === 'd0' && r.d === '0' && r.q === '1', ['d0'], 'Não mudou! Sem pulso, ele segura o 1.', { inicio: { d: '1', q: '1' }, mao: 'd0' }),
      E('Quando o flip-flop copia o dado?', ['Só no pulso do clock', 'A todo momento'], 0, 'Isso! Como o clique da foto.', 'Lembre da foto: só no clique.', { figura: 'onda' }),
    ] },
    { nome: 'Varie', micro: 'Guardar o 0', ganho: 'Você guardou 1 e 0', telas: [
      FF('O flip-flop guardou 1. Agora guarde o 0.', r => r.q === '0' && r.ultimo === 'p', ['d0', 'p'], 'Isso! Dado 0 e um pulso.', { inicio: { d: '1', q: '1' } }),
      E('Qual a diferença para a trava SR?', ['O flip-flop só muda no pulso do clock', 'Não tem diferença'], 0, 'Isso! O clock diz quando.', 'Na trava, o botão muda na hora.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Um, zero, um', ganho: 'Você controlou cada pulso', telas: [
      FF('Guarde 1, depois 0, depois 1. Um pulso para cada.', r => r.hist.slice(-3).join('') === '101', ['d0', 'p', 'd0', 'p', 'd0', 'p'], 'Isso! A cada pulso, um novo dado.'),
      E('Dado = 1, saída = 0, e ninguém deu pulso. A saída fica...', ['0', '1'], 0, 'Isso! Sem pulso, nada muda.', 'Quem manda mudar é o pulso.'),
    ] },
    { nome: 'Desafio', micro: 'A peça das memórias', ganho: 'Medalha do flip-flop', telas: [
      { tipo: 'historia', cena: 'foto', texto: 'Cada flip-flop guarda 1 bit, como uma foto em preto ou branco.', destaque: 'A FPGA da nossa placa (a Tang Primer 20K) tem milhares de flip-flops.' },
      FF('Guarde 1. Depois troque o dado para 0: o 1 continua guardado?', r => r.hist.includes('1') && r.q === '1' && r.d === '0', ['d0', 'p', 'd0'], 'Isso! Guardou o 1 e segurou.'),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'FLIP-FLOP = 1 BIT DE MEMÓRIA', frase: 'Juntando vários flip-flops com o mesmo clock, guardamos números inteiros. Isso é o <b>registrador</b>.', figura: 'r4-1010' },
    ] },
  ],
};

export const MODULO_REG4 = {
  id: 'reg4', titulo: 'Registrador de 4 bits', historia: 'Quatro gavetas', capa: 'flipflop',
  fases: [
    { nome: 'Conheça', micro: 'Quatro de uma vez', ganho: 'Você guardou 4 bits', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Um armário com 4 gavetas.', cena: 'armario', legenda: 'Cada gaveta guarda um bit. Com um clique, as 4 gavetas fecham juntas.' },
      ] },
      { tipo: 'conceito', titulo: 'Registrador: 4 flip-flops juntos.', nome: 'REGISTRADOR (vários flip-flops com o mesmo clock)', frase: 'Um registrador de 4 bits são <b>4 flip-flops</b> lado a lado. Um <b>único pulso</b> guarda os 4 dados juntos.', figura: 'r4-1010' },
      R4('Guarde 1010 com um pulso.', r => r.q === '1010', [...escreve('1010'), 'p'], 'Isso! 4 bits de uma vez: 1010 = 10.'),
    ] },
    { nome: 'Faça igual', micro: 'Guardar um número', ganho: 'Você guardou o 5', telas: [
      R4('Guarde o número 5.', r => r.n === 5, [...escreve('0101'), 'p'], 'Isso! 5 = 0101.'),
      E('Quantos pulsos para guardar 4 bits?', ['1', '4'], 0, 'Isso! O clock chega nos 4 ao mesmo tempo.', 'Todos os flip-flops recebem o mesmo pulso.'),
    ] },
    { nome: 'Varie', micro: 'O maior', ganho: 'Você guardou o 15', telas: [
      R4('Guarde o maior número que cabe: 15.', r => r.n === 15, [...escreve('1111'), 'p'], 'Isso! 1111 = 15.'),
      E('Um registrador de 8 bits guarda até...', ['255', '16', '8'], 0, 'Isso! 8 bits vão de 0 a 255.', 'Lembre do byte: 11111111.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Um depois do outro', ganho: 'Você trocou o número guardado', telas: [
      R4('Guarde o 6. Depois troque para o 9.', r => r.hist.length >= 2 && r.hist.at(-2) === '0110' && r.q === '1001', [...escreve('0110'), 'p', ...escreve('1001', '0110'), 'p'], 'Isso! O registrador guarda um número por vez.'),
      E('Depois de guardar o 9, onde está o 6?', ['Foi apagado: entrou o 9 no lugar', 'Ficou junto com o 9'], 0, 'Isso! Cada pulso troca o que estava guardado.', 'São só 4 gavetas.'),
    ] },
    { nome: 'Desafio', micro: 'O registrador da CPU', ganho: 'Medalha do registrador', telas: [
      { tipo: 'historia', cena: 'armario', texto: 'A CPU (o processador, o cérebro do computador) tem registradores chamados A e B. É neles que ficam os números da conta.', destaque: 'Vamos guardar o 3 no registrador A.' },
      R4('Guarde o 3 no registrador A.', r => r.n === 3, [...escreve('0011'), 'p'], 'Isso! A = 0011.'),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'REGISTRADOR = UM NÚMERO GUARDADO', frase: 'Na CPU do módulo 15, os registradores A e B guardam os números que a ULA (a calculadora da CPU) vai somar.', figura: 'b-0011p' },
    ] },
  ],
};

export const MODULO_DESLOCA = {
  id: 'desloca', titulo: 'Luzes que andam', historia: 'O registrador que desloca', capa: 'flipflop',
  fases: [
    { nome: 'Conheça', micro: 'Um passo por pulso', ganho: 'Você fez o bit andar', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Uma fila anda um passo por vez.', cena: 'filaAnda', legenda: 'A cada apito, todos andam um lugar →. Quem chega entra no começo, à esquerda.' },
      ] },
      { tipo: 'conceito', titulo: 'Os bits andam como a fila.', nome: 'REGISTRADOR QUE DESLOCA (os bits andam uma casa por pulso)', frase: 'Em cada pulso, cada flip-flop passa o seu bit para o vizinho. A <b>entrada</b> ocupa a primeira casa.', figura: 'b-1000' },
      D4('Coloque 1 na entrada e dê um pulso.', r => r.q === '1000', ['e', 'p'], 'Isso! O 1 entrou na primeira casa.', { mao: 'e' }),
    ] },
    { nome: 'Faça igual', micro: 'Até o fim', ganho: 'Você levou o bit até o fim', telas: [
      D4('Dê pulsos até o 1 chegar na última casa.', r => r.q === '0001', ['p', 'p', 'p'], 'Isso! Três pulsos, três passos.', { inicio: { q: '1000' }, mao: 'p' }),
      E('Com 0001 e entrada 0, depois de mais um pulso fica...', ['0000', '1000', '0001'], 0, 'Isso! O 1 saiu pela ponta.', 'Tudo anda uma casa. O último cai fora.'),
    ] },
    { nome: 'Varie', micro: 'Dois juntos', ganho: 'Você montou 1100', telas: [
      D4('Faça 1100.', r => r.q === '1100', ['e', 'p', 'p'], 'Isso! Dois 1 entraram, um atrás do outro.'),
      E('Para fazer 1100, a entrada fica em 1 por quantos pulsos?', ['2', '1', '4'], 0, 'Isso! Um 1 entra em cada pulso.', 'Conte os 1 que precisam entrar.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Um sim, um não', ganho: 'Você montou 1010', telas: [
      D4('Faça 1010.', r => r.q === '1010', ['e', 'p', 'e', 'p', 'e', 'p'], 'Isso! Entrou 1, depois 0, depois 1.'),
      E('Para que serve um registrador que desloca?', ['Fazer luzes que andam, como um letreiro', 'Somar números'], 0, 'Isso! E também mandar bits um por um, por um fio.', 'Pense nas luzes andando.'),
    ] },
    { nome: 'Desafio', micro: 'O letreiro', ganho: 'Medalha das luzes que andam', telas: [
      { tipo: 'historia', cena: 'letreiro', texto: 'Como a fila, as luzes do letreiro andam um lugar a cada pulso.', destaque: 'Por dentro, é um registrador que desloca.' },
      D4('Faça uma luz andar de uma ponta à outra: 1000, 0100, 0010, 0001.', r => r.hist.slice(-4).join(',') === '1000,0100,0010,0001', ['e', 'p', 'e', 'p', 'p', 'p'], 'Isso! A luz atravessou o letreiro.'),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'NA PLACA, O CLOCK FAZ SOZINHO', frase: 'Ligado ao clock, o registrador anda sozinho. Com um divisor de clock (peça que deixa o clock mais lento, módulo 11), vira um <b>pisca que anda</b> nos LEDs da placa.', figura: 'b-0100' },
    ] },
  ],
};

export const MODULO_CARGA = {
  id: 'carga', titulo: 'Carregar só quando mandar', historia: 'O botão salvar', capa: 'flipflop',
  fases: [
    { nome: 'Conheça', micro: 'O botão salvar', ganho: 'Você usou a carga', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'No jogo, você aperta SALVAR.', cena: 'salvar', legenda: 'O jogo só guarda quando você manda. Se não mandar, o que estava salvo continua.' },
      ] },
      { tipo: 'conceito', titulo: 'Carga: só guarda quando mandar.', nome: 'CARGA (a chave que deixa guardar)', frase: 'O registrador ganha uma chave <b>carga</b>. Com carga = 1, o pulso guarda. Com carga = 0, o pulso não muda nada.', figura: 'b-0110p' },
      C4('O dado é 0110. Ligue a carga e dê um pulso.', r => r.q === '0110', ['l', 'p'], 'Isso! Carregou 0110.', { inicio: { d: '0110' }, mao: 'l' }),
    ] },
    { nome: 'Faça igual', micro: 'Sem carga', ganho: 'Você viu a carga bloquear', telas: [
      C4('A carga está em 0. Mude um dado e dê um pulso.', r => r.ultimo === 'p' && r.load === 0 && r.q === '0110' && r.d !== '0110', ['d0', 'p'], 'Viu? Sem carga, o registrador não mudou.', { inicio: { d: '0110', q: '0110' } }),
      E('Carga = 0 e chega um pulso. O registrador...', ['Fica igual', 'Guarda o dado novo'], 0, 'Isso! É como não apertar salvar.', 'A carga é a permissão.'),
    ] },
    { nome: 'Varie', micro: 'Carregar o 9', ganho: 'Você carregou o 9', telas: [
      C4('Carregue o 9.', r => r.n === 9, [...escreve('1001'), 'l', 'p'], 'Isso! 1001 = 9.'),
      E('A carga é parecida com qual peça do módulo 9?', ['A chave que deixa guardar', 'O botão que zera'], 0, 'Isso! É a permissão para guardar.', 'Qual dava permissão para guardar?'),
    ] },
    { nome: 'Sem ajuda', micro: 'Guardar e proteger', ganho: 'Você protegeu o número', telas: [
      C4('Carregue o 12. Depois desligue a carga para proteger.', r => r.n === 12 && r.load === 0, [...escreve('1100'), 'l', 'p', 'l'], 'Isso! O 12 está protegido.'),
      E('Com o 12 protegido (carga = 0), alguém muda os dados e dá pulso. Fica...', ['12', 'o número novo'], 0, 'Isso! Sem carga, nada entra.', 'A carga está desligada.'),
    ] },
    { nome: 'Desafio', micro: 'Carregar na CPU', ganho: 'Medalha da carga', telas: [
      { tipo: 'historia', cena: 'salvar', texto: 'Na CPU, o programa diz quando carregar cada registrador.', destaque: 'A ordem "carregar A" quer dizer: guarde um número no registrador A.' },
      C4('Ordem "carregar A com 5": guarde o 5 no registrador.', r => r.n === 5, [...escreve('0101'), 'l', 'p'], 'Isso! O 5 está no registrador A.'),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'REGISTRADOR COM CARGA', frase: 'Dado + carga + pulso: é assim que os registradores A e B da CPU recebem números. Você vai ver essa ordem de novo no módulo 15.', figura: 'b-0101p' },
    ] },
  ],
};
