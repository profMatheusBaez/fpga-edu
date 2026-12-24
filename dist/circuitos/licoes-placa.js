// Módulo 13: conhecendo a Tang Primer 20K (4 blocos de 5 fases).
// Só usamos os pinos conferidos: H11 (clock de 27 MHz) e L14 (LED). Nada de pino inventado.
import { MAQ } from './maquinas.js';
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const G = (nome, frase, figura, titulo) => ({ tipo: 'conceito', ...(titulo ? { titulo } : {}), nome, frase, figura });
const Z = camadas => ({ tipo: 'zoom', camadas: camadas.map(([titulo, cena, legenda]) => ({ titulo, cena, legenda })) });
const A = (instr, certo, ok, erro, extra = {}) => ({ tipo: 'achar', instr, certo, ok, erro, ...extra });
const P = (instr, certo, ok, erro, extra = {}) => A(instr, certo, ok, erro, { modo: 'pinos', ...extra });
// cenas em que o aluno pressiona os botões: caminho até a placa e onde o circuito fica guardado
const passo = (nome, instr, alvo, sol, ok, onde, extra = {}) => ({ tipo: 'maq', maq: MAQ[nome], instr, alvo: typeof alvo === 'string' ? (r => r.estado === alvo) : alvo, sol, ok, erro: '', soCena: true, ondeClicar: onde,
  cenario: ({ e, toca, guia }) => [nome === 'caminho' ? 'caminho' : 'guarda', [], 1, { e: e.maq.estado, tipo: nome, toca, guia }], ...extra });
const memorias = certo => ({ visto }) => ['memorias', [], 1, visto ? { certo } : {}];
// regra de segurança: depois da resposta, a cena mostra o que acontece
const S = (instr, certa, ok, erro, caso) => ({ tipo: 'simnao', instr, certa, ok, erro, cenario: ({ fez }) => ['cuidado', [], 1, { caso, fez }] });

export const MODULO_PARTES = {
  id: 'partes', titulo: 'As partes da placa', historia: 'Conhecendo a placa', capa: 'placa',
  fases: [
    { nome: 'Conheça', micro: 'Explore a placa', ganho: 'Você conheceu a placa', telas: [
      Z([['Você pressiona o botão e o jogo responde.', 'controleFora', 'O que tem dentro do controle?'], ['Uma placa!', 'controleAberto', 'Botões mandam, o chip trabalha, a luz mostra. A nossa é parecida.']]),
      { tipo: 'achar', instr: 'Esta é a nossa placa. Descubra o que 4 peças fazem.', explora: 4, certo: 'fpga', guia: 'fpga', ok: 'Cada peça tem um trabalho.', erro: '' },
      G('TANG PRIMER 20K (a nossa placa)', 'O <b>chip FPGA</b> fica na placa do núcleo, encaixada na placa maior.', 'placa'),
    ] },
    { nome: 'Faça igual', micro: 'Chip, clock e USB', ganho: 'Você achou três peças', telas: [
      A('Onde fica o chip que vira circuito?', 'fpga', 'É o chip FPGA, da GOWIN.', 'É o quadrado escuro escrito GOWIN.', { rotulos: true }),
      A('Qual peça bate 27 milhões de vezes por segundo?', 'cristal', 'É o clock do contador do módulo 11!', 'Procure a peça prateada escrita 27M.', { rotulos: true }),
      A('Por onde o circuito chega do computador?', 'usb', 'O cabo do computador entra aqui.', 'Fica na beirada esquerda.', { rotulos: true }),
    ] },
    { nome: 'Varie', micro: 'Sem os nomes', ganho: 'Você achou LEDs e botões', telas: [
      A('Agora sem os nomes: onde ficam os LEDs?', 'leds', 'As 6 luzinhas em fila.', 'São 6 retângulos claros em fila.'),
      A('E onde ficam os botões?', 'botoes', 'Os 5 quadrados com bolinha no meio.', 'São 5 quadrados com uma bolinha no meio.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Quem faz o quê', ganho: 'Você sabe o caminho', telas: [
      A('O pisca-pisca precisa de um ritmo. Qual peça dá o ritmo?', 'cristal', 'O cristal do clock.', 'Lembre do contador: quem dá os pulsos?'),
      A('O contador fica dentro de qual peça?', 'fpga', 'O circuito inteiro vive no chip FPGA.', 'Qual peça vira o circuito?'),
    ] },
    { nome: 'Desafio', micro: 'O caminho do pisca-pisca', ganho: 'Medalha da placa', telas: [
      E('No pisca-pisca, por quais peças o sinal passa?', ['LED, USB, botão', 'cristal, chip FPGA, LED', 'HDMI, LED, cristal'], 1, 'Isso! O clock entra, o circuito conta, o LED mostra.', 'Quem dá o pulso? Quem conta? Quem mostra?', { emLinha: true, figura: 'placa' }),
      G('A PLACA TEM ENTRADA, REGRA E SAÍDA', 'Igual a todos os seus circuitos, só que <b>de verdade</b>.', 'placa-zonas', 'Guarde isso!'),
    ] },
  ],
};

export const MODULO_PINOS = {
  id: 'pinos', titulo: 'Pinos: clock H11 e LED L14', historia: 'A batalha naval do chip', capa: 'placa',
  fases: [
    { nome: 'Conheça', micro: 'Letra + número', ganho: 'Você achou o navio', telas: [
      P('Batalha naval! O navio está em C4. Acerte.', 'C4', 'Linha C, coluna 4: acertou o navio!', 'Siga a linha C até a coluna 4.', { n: 5, guia: 'C4' }),
      Z([['Este é o chip, visto de cima.', 'chipCima', 'Onde os fios se ligam nele?'], ['Virando o chip: 256 bolinhas!', 'chipBaixo', 'Cada bolinha tem um nome, como na batalha naval.']]),
      G('PINO (ponto de ligação do chip)', 'Cada pino tem uma <b>letra</b> e um <b>número</b>.', 'bga'),
    ] },
    { nome: 'Faça igual', micro: 'O pino do clock', ganho: 'Você achou o H11', telas: [
      P('Ache o pino H11: linha H, coluna 11.', 'H11', 'Aqui chega o clock do cristal.', 'As faixas amarelas se cruzam nele.', { guia: 'H11' }),
      G('H11 = CLOCK', 'No pino <b>H11</b> chegam as batidas do cristal.', 'pino-H11'),
    ] },
    { nome: 'Varie', micro: 'O pino do LED', ganho: 'Você achou o L14', telas: [
      P('Agora só com uma dica: linha L, coluna 14.', 'L14', 'Esse pino vai até um LED.', 'Siga a linha L até a coluna 14.'),
      G('L14 = LED', 'O pino <b>L14</b> acende um dos 6 LEDs da placa.', 'pino-L14'),
    ] },
    { nome: 'Sem ajuda', micro: 'Qual é qual?', ganho: 'Você lembra os pinos', telas: [
      P('Ache o pino por onde entra o clock.', 'H11', 'H11, o clock.', 'O clock está em H11.'),
      P('Ache o pino que acende o LED do pisca-pisca.', 'L14', 'L14, o LED.', 'O LED está em L14.'),
      E('Faltam as letras I e O na grade. Por quê?', ['Por erro', 'O chip é pequeno', 'Parecem os números 1 e 0'], 2, 'Isso! Assim ninguém confunde.', 'Escreva I e O: parecem quais números?', { emLinha: true, figura: 'bga' }),
    ] },
    { nome: 'Desafio', micro: 'Ligar o pisca-pisca', ganho: 'Medalha dos pinos', telas: [
      E('O pisca-pisca precisa de uma entrada e uma saída. Quais pinos?', ['Entra L14, sai H11', 'Entra H11, sai L14', 'Entra A1, sai A2'], 1, 'Isso! Entra o clock, sai para o LED.', 'Quem entra no contador: o clock ou o LED?', { emLinha: true, figura: 'placa' }),
      E('O manual diz: LED em L14. Posso ligar em outro pino qualquer?', ['Não, só no pino do manual', 'Sim, tanto faz'], 0, 'Isso! Em outro pino, esse LED não acende.', 'O LED está ligado a um pino só.', { emLinha: true, figura: 'pino-L14' }),
      G('SÓ PINOS DO MANUAL', 'Cada peça da placa já está ligada a um <b>pino certo</b>.', 'placa', 'Guarde isso!'),
    ] },
  ],
};

export const MODULO_GRAVAR = {
  id: 'gravar', titulo: 'Da montagem à placa: SRAM e Flash', historia: 'Mandando o circuito', capa: 'placa',
  fases: [
    { nome: 'Conheça', micro: 'O caminho', ganho: 'Você mandou um circuito', telas: [
      passo('caminho', 'Leve o pisca-pisca até a placa: monte, traduza e mande.', 'G', ['montar', 'traduzir', 'mandar'], 'O LED da placa está piscando!', 'nos botões, na ordem', { mao: 'montar' }),
      G('BITSTREAM (fila de 0 e 1)', 'É o seu circuito <b>traduzido</b> para a FPGA entender.', 'cena-camTraduz'),
    ] },
    { nome: 'Faça igual', micro: 'A ordem importa', ganho: 'Você sabe a ordem', telas: [
      E('O circuito está montado. Qual é o próximo passo?', ['mandar', 'traduzir', 'montar de novo'], 1, 'Isso! A placa só entende 0 e 1.', 'A placa entende desenho ou 0 e 1?', { cenario: ({ visto }) => ['caminho', [], 1, { e: visto ? 'T' : 'M' }] }),
      E('O que viaja pelo cabo USB?', ['o desenho', 'um vídeo', 'a fila de 0 e 1'], 2, 'Isso! O bitstream.', 'O que aparece na tela depois de traduzir?', { cenario: ({ visto }) => ['caminho', [], 1, visto ? { e: 'G' } : { e: 'M', esconde: true }] }),
    ] },
    { nome: 'Varie', micro: 'SRAM: a lousa', ganho: 'Você entendeu a SRAM', telas: [
      passo('sram', 'Mande o circuito. Depois tire o cabo e olhe a lousa.', 'D', ['mandar', 'cabo'], 'Desligou, apagou!', 'em mandar e depois no cabo', { mao: 'mandar' }),
      G('SRAM (memória que apaga sem energia)', 'É como a <b>lousa</b>: rápida de usar, e some ao desligar.', 'cena-guardaSram'),
    ] },
    { nome: 'Sem ajuda', micro: 'Flash: o caderno', ganho: 'Você sabe a diferença', telas: [
      passo('flash', 'Agora na Flash: mande, tire o cabo e ligue de novo.', r => r.estado === 'C' && r.hist.includes('DC'), ['mandar', 'cabo', 'cabo'], 'O circuito continuou lá!', 'em mandar e no cabo', { mao: 'mandar' }),
      G('FLASH (memória que fica)', 'É como o <b>caderno</b>: o circuito continua depois de desligar.', 'cena-guardaFlash'),
      E('O teste deu errado e quero que ele suma ao desligar. Uso qual?', ['SRAM', 'Flash'], 0, 'Isso! Desligou, apagou.', 'Qual delas é a lousa?', { cenario: memorias('sram') }),
    ] },
    { nome: 'Desafio', micro: 'Qual memória?', ganho: 'Medalha do caminho', telas: [
      E('O pisca-pisca precisa funcionar na feira, mesmo depois de desligar. Qual?', ['SRAM', 'Flash'], 1, 'Isso! A Flash guarda.', 'Qual delas é o caderno?', { cenario: memorias('flash') }),
      E('A Flash já tem o projeto de outra turma. O que eu faço?', ['Gravo por cima', 'Desligo a placa', 'Falo com o professor'], 2, 'Isso! Gravar por cima apaga o que estava lá.', 'O que acontece com o projeto deles?', { cenario: ({ visto }) => ['cuidado', [], 1, { caso: 'outra', fez: false, visto }] }),
      G('NA AULA: SRAM', 'Testou, errou? É só <b>desligar</b>. Flash, só com o professor.', 'cena-guardaSram', 'Guarde isso!'),
    ] },
  ],
};

export const MODULO_SEGURA = {
  id: 'segura', titulo: 'Regras de segurança', historia: 'Cuidando da placa', capa: 'placa',
  fases: [
    { nome: 'Conheça', micro: 'Onde colocar a placa', ganho: 'Você protegeu a placa', telas: [
      S('Posso ligar a placa em cima de uma régua de metal?', false, 'O metal liga os pinos entre si: isso é um curto.', 'Metal deixa a energia passar.', 'regua'),
      S('E em cima da mesa limpa e seca?', true, 'Mesa limpa e seca não conduz energia.', 'A mesa conduz energia como o metal?', 'mesa'),
      G('CURTO (energia no caminho errado)', 'Longe de <b>metal</b>, <b>água</b> e migalhas.', 'cena-cuidaRegua'),
    ] },
    { nome: 'Faça igual', micro: 'Tirar e pôr o cabo', ganho: 'Você cuida do cabo', telas: [
      S('Posso tirar o cabo puxando pelo fio?', false, 'Segure sempre pelo plugue.', 'O que pode acontecer com o fio?', 'puxar'),
      S('Vou mexer nos fios da placa. Tiro o cabo USB antes?', true, 'Sem energia, não dá curto.', 'Com energia, um fio solto pode dar curto.', 'fios'),
    ] },
    { nome: 'Varie', micro: 'Ajuda e água', ganho: 'Você evita acidentes', telas: [
      S('O computador não acha a placa. Chamo o professor?', true, 'Trocar programa do cabo (driver) sozinho pode piorar.', 'Mexer no computador sozinho pode piorar.', 'driver'),
      S('Posso deixar um copo de água ao lado da placa?', false, 'Um esbarrão e a água cai na placa.', 'E se alguém esbarrar no copo?', 'agua'),
    ] },
    { nome: 'Sem ajuda', micro: 'Pinos e calor', ganho: 'Você evita os erros comuns', telas: [
      S('Posso inventar um pino, como Z99?', false, 'Só pinos do manual, como H11 e L14.', 'A grade tem linha Z?', 'pino'),
      S('A placa esquentou muito. Tiro o cabo e chamo o professor?', true, 'Calor demais é sinal de problema.', 'Placa muito quente não é normal.', 'quente'),
    ] },
    { nome: 'Desafio', micro: 'As 5 regras', ganho: 'Medalha da segurança', telas: [
      E('Qual destas três coisas pode?', ['Puxar o cabo pelo fio', 'Gravar na Flash sozinho', 'Testar na SRAM'], 2, 'Isso! Errou o teste, é só desligar.', 'Qual delas dá para desfazer desligando?', { cenario: ({ fez }) => ['cuidado', [], 1, { caso: 'mesa', fez }] }),
      G('AS 5 REGRAS DA PLACA', 'Com elas, você pode <b>testar sem medo</b>.', 'cena-cuidaRegras', 'Guarde isso!'),
    ] },
  ],
};
