// Módulo 13: conhecendo a Tang Primer 20K (4 blocos de 5 fases).
// Só usamos os pinos conferidos: H11 (clock de 27 MHz) e L14 (LED). Nada de pino inventado.
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const S = (instr, certa, ok, erro, figura) => ({ tipo: 'simnao', instr, certa, ok, erro, figura });
const C = (titulo, nome, frase, figura) => ({ tipo: 'conceito', titulo, nome, frase, figura });
const A = (instr, certo, ok, erro, extra = {}) => ({ tipo: 'achar', instr, certo, ok, erro, ...extra });
const P = (instr, certo, ok, erro, extra = {}) => A(instr, certo, ok, erro, { modo: 'pinos', ...extra });

export const MODULO_PARTES = {
  id: 'partes', titulo: 'As partes da placa', historia: 'Conhecendo a placa', capa: 'placa',
  fases: [
    { nome: 'Conheça', micro: 'O chip FPGA', ganho: 'Você achou o chip', telas: [
      C('Esta é a nossa placa: a Tang Primer 20K.', 'TANG PRIMER 20K (a placa com FPGA)', 'No meio fica a placa do núcleo com o <b>chip FPGA</b>. É ali dentro que os seus circuitos vão funcionar.', 'placa'),
      A('Clique no chip FPGA.', 'fpga', 'Isso! O chip da GOWIN: é a FPGA.', 'É o quadrado escuro no meio, com o nome GOWIN.', { rotulos: true }),
    ] },
    { nome: 'Faça igual', micro: 'Clock e USB', ganho: 'Você achou o clock e o USB', telas: [
      C('O coração da placa.', 'CRISTAL DO CLOCK (bate 27 milhões de vezes por segundo)', 'Esse pedacinho prateado é o <b>cristal do clock</b>: bate 27 milhões de vezes por segundo (27 MHz).', 'placa'),
      A('Clique no cristal do clock.', 'cristal', 'Isso! Ele marca o passo de tudo, como o clock do contador.', 'Procure o oval prateado escrito 27M.', { rotulos: true }),
      A('Agora clique na entrada USB (por onde o computador manda o circuito).', 'usb', 'Isso! O cabo do computador entra aqui.', 'Fica na beirada esquerda.', { rotulos: true }),
    ] },
    { nome: 'Varie', micro: 'Sem os nomes', ganho: 'Você achou LEDs e botões', telas: [
      A('Sem os nomes: onde ficam os LEDs?', 'leds', 'Isso! As luzinhas em fila.', 'São os retângulos pequenos em fila, embaixo à direita.'),
      A('E onde ficam os botões?', 'botoes', 'Isso! Os quadrados com bolinha no meio.', 'Embaixo à esquerda.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Para que serve cada uma', ganho: 'Você sabe o caminho', telas: [
      E('Por onde o circuito chega do computador na placa?', ['Pela entrada USB', 'Pelos LEDs', 'Pela saída HDMI'], 0, 'Isso! Pelo cabo USB.', 'Por onde entra o cabo do computador?', { figura: 'placa' }),
      A('Ache o chip FPGA sem ajuda.', 'fpga', 'Isso! O chip que vira circuito.', 'O quadrado escuro escrito GOWIN.'),
    ] },
    { nome: 'Desafio', micro: 'ENTRADA, REGRA e SAÍDA na placa', ganho: 'Medalha da placa', telas: [
      E('No pisca-pisca da placa, qual é a ordem ENTRADA → REGRA → SAÍDA?', ['clock → chip FPGA → LED', 'LED → USB → botão', 'HDMI → LED → clock'], 0, 'Isso! O clock entra, a FPGA decide, o LED mostra.', 'O que dá o pulso? Quem decide? Quem mostra?', { figura: 'placa' }),
      C('Guarde isso!', 'A PLACA TAMBÉM TEM ENTRADA, REGRA E SAÍDA', '<b>ENTRADA:</b> botões e clock. <b>REGRA:</b> o chip FPGA. <b>SAÍDA:</b> LEDs.', 'placa-led'),
    ] },
  ],
};

export const MODULO_PINOS = {
  id: 'pinos', titulo: 'Pinos: clock H11 e LED L14', historia: 'A batalha naval do chip', capa: 'placa',
  fases: [
    { nome: 'Conheça', micro: 'Letra + número', ganho: 'Você achou um pino', telas: [
      C('Cada ponto do chip tem um nome.', 'PINO (ponto de ligação do chip)', 'Embaixo do chip há 256 bolinhas. Cada uma tem <b>letra + número</b>, como na batalha naval.', 'pinos'),
      P('Ache o pino A1: linha A, coluna 1.', 'A1', 'Isso! Lá no canto.', 'Linha A é a de cima. Coluna 1 é a primeira.', { guia: 'A1' }),
    ] },
    { nome: 'Faça igual', micro: 'O pino do clock', ganho: 'Você achou o H11', telas: [
      P('Ache o pino H11: linha H, coluna 11.', 'H11', 'Isso! Esse é o pino do clock.', 'Siga a linha H até a coluna 11.', { guia: 'H11' }),
      C('Guarde esse nome.', 'H11 = CLOCK', 'No pino <b>H11</b> chega o clock de <b>27 MHz</b> do cristal.', 'pino-H11'),
    ] },
    { nome: 'Varie', micro: 'O pino do LED', ganho: 'Você achou o L14', telas: [
      P('Ache o pino L14: linha L, coluna 14.', 'L14', 'Isso! Esse pino vai até um LED.', 'Siga a linha L até a coluna 14.', { guia: 'L14' }),
      C('E esse também.', 'L14 = LED', 'O pino <b>L14</b> está ligado a um LED da placa. É nele que o pisca-pisca vai aparecer.', 'pino-L14'),
    ] },
    { nome: 'Sem ajuda', micro: 'Sem as linhas azuis', ganho: 'Você lembra os pinos', telas: [
      P('Sem ajuda: ache o pino do clock.', 'H11', 'Isso! H11, o clock.', 'O clock está na linha H, coluna 11.'),
      P('Sem ajuda: ache o pino do LED.', 'L14', 'Isso! L14, o LED.', 'O LED está na linha L, coluna 14.'),
      E('Na grade não tem as linhas I e O. Por quê?', ['Para não confundir com 1 e 0', 'Esqueceram de colocar'], 0, 'Isso! I parece 1, O parece 0.', 'Olhe bem as letras I e O. Parecem números?', { figura: 'pinos' }),
    ] },
    { nome: 'Desafio', micro: 'Nada de pino inventado', ganho: 'Medalha dos pinos', telas: [
      E('Posso escolher qualquer pino para o meu LED?', ['Não: só os que conferimos no manual da placa', 'Sim, qualquer um'], 0, 'Isso! Um pino errado não acende nada, ou liga no lugar errado.', 'Pino errado = fio ligado no lugar errado.', { figura: 'pinos' }),
      C('Uma coisa para conferir juntos.', 'O LED ACENDE COM 1 OU COM 0?', 'Em algumas placas, o LED acende com <b>0</b>! Na primeira vez com a placa, vamos testar e conferir.', 'placa-led'),
    ] },
  ],
};

export const MODULO_GRAVAR = {
  id: 'gravar', titulo: 'Da montagem à placa: SRAM e Flash', historia: 'Mandando o circuito', capa: 'placa',
  fases: [
    { nome: 'Conheça', micro: 'O caminho', ganho: 'Você viu o caminho até a placa', telas: [
      { tipo: 'zoom', camadas: [{ titulo: 'Do seu circuito até a placa.', cena: 'caminho', legenda: 'Montar, traduzir em 0 e 1, mandar pelo cabo, e a FPGA liga as chavinhas.' }] },
      E('O que vem primeiro?', ['Montar o circuito', 'Mandar para a placa'], 0, 'Isso! Primeiro o circuito, depois a placa.', 'Não dá para mandar o que ainda não existe.', { figura: 'cena-caminho' }),
    ] },
    { nome: 'Faça igual', micro: 'O bitstream', ganho: 'Você sabe o que é bitstream', telas: [
      C('A tradução.', 'BITSTREAM (o arquivo de 0 e 1 para a FPGA)', 'O computador transforma o circuito numa lista de <b>0 e 1</b> que diz quais chavinhas da FPGA ligar.', 'cena-caminho'),
      E('O bitstream é...', ['uma lista de 0 e 1 para a FPGA', 'um vídeo', 'um tipo de fio'], 0, 'Isso! Bit + stream (fila de bits).', 'Lembre: a FPGA só entende 0 e 1.'),
    ] },
    { nome: 'Varie', micro: 'SRAM: a lousa', ganho: 'Você entendeu a SRAM', telas: [
      { tipo: 'zoom', camadas: [{ titulo: 'Dois jeitos de guardar o circuito.', cena: 'sramflash', legenda: 'Na SRAM, é como escrever na lousa: desligou, apagou. Na Flash, é como escrever no caderno.' }] },
      E('Mandei o circuito para a SRAM e desliguei a placa. O circuito...', ['Some', 'Continua lá'], 0, 'Isso! Como a lousa: desligou, apagou.', 'SRAM é a lousa.', { figura: 'cena-sramflash' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Flash: o caderno', ganho: 'Você sabe quando usar cada uma', telas: [
      C('O caderno.', 'FLASH (memória que fica guardada)', 'Na Flash, o circuito <b>continua</b> na placa mesmo depois de desligar. Só muda quando alguém grava outro circuito.', 'cena-sramflash'),
      E('Para testar na aula, usamos...', ['SRAM', 'Flash'], 0, 'Isso! Se der errado, é só desligar: o teste some da placa.', 'Qual delas apaga sozinha se der errado?', { figura: 'cena-sramflash' }),
    ] },
    { nome: 'Desafio', micro: 'A ordem certa', ganho: 'Medalha do caminho', telas: [
      E('Qual é a ordem certa?', ['montar → bitstream → SRAM', 'SRAM → montar → bitstream', 'bitstream → montar → SRAM'], 0, 'Isso! Montar, traduzir, mandar.', 'O que precisa existir antes de mandar?', { figura: 'cena-caminho' }),
      E('Gravar na Flash muda a placa até alguém gravar outro circuito. Quem decide gravar?', ['O professor', 'Qualquer um, sem perguntar'], 0, 'Isso! Na aula, Flash só com o professor.', 'É uma mudança que fica. Quem cuida da placa?', { figura: 'cena-sramflash' }),
      C('Guarde isso!', 'NA AULA: SRAM', 'Testamos sempre na <b>SRAM</b>: é rápido e, se errar, é só desligar: o teste some da placa.', 'cena-sramflash'),
    ] },
  ],
};

export const MODULO_SEGURA = {
  id: 'segura', titulo: 'Regras de segurança', historia: 'Cuidando da placa', capa: 'placa',
  fases: [
    { nome: 'Conheça', micro: 'Onde colocar a placa', ganho: 'Você protegeu a placa', telas: [
      C('A placa é sensível.', 'CUIDADO COM A PLACA', 'A parte de baixo da placa não pode encostar em <b>metal</b>, água ou migalhas: pode dar curto (energia indo pelo caminho errado).', 'placa'),
      S('Posso apoiar a placa ligada em cima de uma régua de metal?', false, 'Isso! Metal liga os pinos entre si: curto.', 'Metal conduz energia entre os pinos.', 'placa'),
      S('Posso usar a placa em cima da mesa limpa e seca?', true, 'Isso! Mesa limpa e seca é o lugar certo.', 'Mesa limpa e seca não conduz energia.', 'placa'),
    ] },
    { nome: 'Faça igual', micro: 'Tirar e pôr o cabo', ganho: 'Você cuida do cabo', telas: [
      S('Posso puxar o cabo USB pelo fio?', false, 'Isso! Segure pelo plugue, não pelo fio.', 'O fio pode soltar por dentro.', 'placa'),
      S('Antes de mexer nos fios da placa, eu tiro o cabo USB?', true, 'Isso! Sem energia, é mais seguro.', 'Mexer com a placa ligada pode dar curto.', 'placa'),
    ] },
    { nome: 'Varie', micro: 'O que pedir ao professor', ganho: 'Você sabe quando chamar ajuda', telas: [
      S('O computador não acha a placa. Posso trocar o driver (o programa do cabo) sozinho?', false, 'Isso! Chame o professor: trocar driver pode estragar a conexão.', 'Driver mexe no computador todo. Peça ajuda.', 'placa'),
      S('Posso gravar na Flash sem o professor?', false, 'Isso! Flash só com o professor.', 'Lembre: na aula usamos SRAM.', 'cena-sramflash'),
    ] },
    { nome: 'Sem ajuda', micro: 'Pinos e LED', ganho: 'Você evita os erros comuns', telas: [
      S('Posso usar um pino que eu inventei, como Z99?', false, 'Isso! Só pinos conferidos no manual, como H11 e L14.', 'Pino inventado = fio no lugar errado.', 'pinos'),
      S('A placa esquentou muito. Eu tiro o cabo e chamo o professor?', true, 'Isso! Calor demais é sinal de problema.', 'Placa quente demais não é normal.', 'placa'),
    ] },
    { nome: 'Desafio', micro: 'As 5 regras', ganho: 'Medalha da segurança', telas: [
      E('Qual destas é uma regra da aula?', ['Testar na SRAM e chamar o professor para a Flash', 'Gravar tudo na Flash', 'Trocar o driver quando der erro'], 0, 'Isso! Testar na SRAM; Flash só com o professor.', 'Pense no que pode ser desfeito.', { figura: 'cena-sramflash' }),
      C('Guarde isso!', 'AS 5 REGRAS DA PLACA', '✔ Mesa limpa e seca<br>✔ Segure o cabo pelo plugue<br>✔ Só pinos conferidos (H11, L14)<br>✔ Teste na SRAM; Flash só com o professor<br>✔ Driver ou placa quente: chame o professor', 'placa'),
    ] },
  ],
};
