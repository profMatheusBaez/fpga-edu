// Unidade "O que é um bit": a explicação mora dentro da cena e o aluno descobre clicando.
export const MODULO_BIT = {
  id: 'bit', titulo: 'O bit', historia: 'Do "oi" ao menor pedaço de informação', capa: 'portas',
  fases: [
    { nome: 'Do "oi" ao bit', micro: 'O bit é o menor pedaço de informação', ganho: 'Você descobriu o bit', telas: [
      { tipo: 'chat', ok: 'Agora vamos seguir a mensagem por dentro, passo a passo.' },
      { tipo: 'zoom', camadas: [
        { titulo: 'Passo 1: cada letra vira um número', cena: 'passoNumero', legenda: 'Como a lista de chamada: cada letra tem o seu número. o = 111.' },
        { titulo: 'Passo 2: o número vira 8 lampadinhas', cena: 'passoLuzes', legenda: 'O 111 é escrito com 8 lampadinhas: acesa (1) ou apagada (0).' },
        { titulo: 'Passo 3: os sinais viajam pelo cabo', cena: 'passoCabo', foco: [420, 330], legenda: 'Eles vão um atrás do outro pelo cabo azul, como vagões de um trem.' },
        { titulo: 'Passo 4: zoom num vagão do cabo', cena: 'passoVagao', legenda: 'Um sinal só: tem energia (1) ou não (0). É o BIT (menor pedaço de informação).' },
        { titulo: 'Passo 5: o computador 2 monta de volta', cena: 'passoChega', legenda: 'Sinais viram o número 111, que vira a letra o. Chegou o "oi"!' },
      ] },
      { tipo: 'zoom', camadas: [
        { titulo: 'Agora é você quem manda os bits!', cena: 'ponte', legenda: 'O computador 1 manda energia (1) ou não (0). No computador 2, a lâmpada mostra o que chegou.' },
      ] },
      { tipo: 'energia', inicio: 0, etapas: [
        { instr: 'Mande um bit 1: clique no interruptor para ligar.', quer: 1, legenda: 'Ligado: a energia passa. Você mandou o bit 1!' },
        { instr: 'Agora mande um bit 0: desligue.', quer: 0, legenda: 'Desligado: sem energia. Você mandou o bit 0!' },
        { instr: 'Ligue de novo: mande mais um 1.', quer: 1, legenda: 'Bit (menor pedaço de informação): só 1 ou 0.' },
      ], fim: 'Você mandou 1, 0, 1!', ok: '1 = tem energia passando. 0 = sem energia.' },
      { tipo: 'escolha', instr: 'A lâmpada está acesa. Qual bit está passando?', figura: 'energia1', ops: [['bit 1', 'bit1'], ['bit 0', 'bit0']], certa: 0,
        ok: 'Isso! Lâmpada acesa = energia passando = bit 1.', erro: 'Acesa quer dizer que a energia está passando. Isso é o...' },
      { tipo: 'escolha', instr: 'Qual desenho mostra o bit 0?', ops: [['Ligado', 'energia1'], ['Desligado', 'energia0']], certa: 1,
        ok: 'Isso! Desligado, sem energia: bit 0.', erro: 'O 0 é quando a energia NÃO passa: a lâmpada fica...' },
      { tipo: 'conceito', titulo: 'De volta ao "oi"', nome: '8 BITS = 1 LETRA', frase: 'Cada letra = <b>8 bits</b>. Seu "oi" viajou como <b>16 bits</b>!', figura: 'letra8' },
      { tipo: 'escolha', instr: 'O que é um bit?', ops: [['8 sinais juntos', 'txt'], ['Uma letra', 'txt'], ['Um sinal só: 1 ou 0', 'txt']], certa: 2,
        ok: 'Isso! Bit = menor pedaço de informação: 1 ou 0.', erro: 'Lembre do zoom: mensagem → letras → números → sinais. O menor de todos é o...' },
    ] },
    { nome: 'O bit no fio', micro: 'O fio laranja leva o 1, o azul leva o 0', ganho: 'Você aprendeu a ler o fio', telas: [
      { tipo: 'conceito', nome: 'NO SIMULADOR', frase: 'Fio <b class="c1">laranja com pontinhos</b> = 1. Fio <b class="c0">azul parado</b> = 0.', figura: 'fios10' },
      { tipo: 'toque', instr: 'Clique na chave e veja o fio mudar.', circ: { nos: [{ id: 'c', tipo: 'chave', x: 150, y: 190, v: 0 }, { id: 'l', tipo: 'luz', x: 750, y: 190 }], fios: [['c', 'l']] }, alvo: e => e.mexeu >= 2,
        ok: 'Isso! A chave manda o bit e a luz copia.', mao: 'c' },
      { tipo: 'escolha', instr: 'O fio está azul e parado. A luz está...', ops: [['Acesa', 'luz1'], ['Apagada', 'luz0']], certa: 1,
        ok: 'Isso! Fio azul = 0 = sem energia: luz apagada.', erro: 'Azul parado quer dizer que não tem energia passando.' },
      { tipo: 'toque', instr: 'Acenda a luz.', circ: { nos: [{ id: 'c', tipo: 'chave', x: 150, y: 190, v: 0 }, { id: 'l', tipo: 'luz', x: 750, y: 190 }], fios: [['c', 'l']] }, alvo: e => e.val.l === 1,
        ok: 'Luz acesa com o bit 1!', mao: null },
    ] },
  ],
};
