// Unidade "O que é um bit": a explicação mora dentro da cena e o aluno descobre clicando.
export const MODULO_BIT = {
  id: 'bit', titulo: 'O bit', historia: 'Do "oi" ao menor pedaço de informação', capa: 'portas',
  fases: [
    { nome: 'Do "oi" ao bit', micro: 'O bit é o menor pedaço de informação', ganho: 'Você descobriu o bit', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Um computador manda "oi" para o outro.', cena: 'pcs', foco: [190, 130], legenda: 'Os dois computadores estão ligados por um cabo de rede (o fio azul).' },
        { titulo: 'Zoom: a tela do computador 1', cena: 'telaOi', foco: [370, 190], legenda: 'A mensagem "oi" é feita de letras: o + i.' },
        { titulo: 'Zoom: a letra o', cena: 'telaO', foco: [620, 180], legenda: 'O computador não entende letras, só números. A letra o vira o número 111.' },
        { titulo: 'O 111 sai pelo cabo', cena: 'pcCabo', foco: [450, 330], legenda: 'Para chegar no computador 2, o 111 viaja pelo cabo azul. Vamos olhar dentro dele!' },
        { titulo: 'Zoom: dentro do cabo', cena: 'caboSinais', foco: [185, 190], legenda: 'Dentro do cabo, o 111 vira uma fila de sinais: tem energia (1) ou não tem (0).' },
        { titulo: 'Zoom: um sinal só', cena: 'caboBit', legenda: 'Não dá para dividir mais: esse é o BIT (menor pedaço de informação)!' },
      ] },
      { tipo: 'conceito', nome: 'BIT (menor pedaço de informação)', frase: 'O <b>bit</b> é o <b>menor pedaço de informação</b> que o computador consegue ler. Ele só tem dois jeitos: <b class="c1">1</b> ou <b class="c0">0</b>.', figura: 'bit10' },
      { tipo: 'energia', inicio: 0, etapas: [
        { instr: 'Mande um bit 1: feche o caminho da energia.', quer: 1, legenda: 'Caminho fechado: a energia passa. Você mandou o bit 1!' },
        { instr: 'Agora mande um bit 0: abra o caminho.', quer: 0, legenda: 'Caminho aberto: sem energia. Você mandou o bit 0!' },
        { instr: 'Mande o bit 1 de novo.', quer: 1, legenda: 'Bit (menor pedaço de informação): só 1 ou 0.' },
      ], ok: '1 = tem energia passando. 0 = sem energia.' },
      { tipo: 'escolha', instr: 'A lâmpada está acesa. Qual bit está passando?', figura: 'energia1', ops: [['1', 'bit1'], ['0', 'bit0']], certa: 0,
        ok: 'Isso! Lâmpada acesa = energia passando = bit 1.', erro: 'Acesa quer dizer que a energia está passando. Isso é o...' },
      { tipo: 'escolha', instr: 'Qual desenho mostra o bit 0?', ops: [['Caminho aberto', 'energia0'], ['Caminho fechado', 'energia1']], certa: 0,
        ok: 'Isso! Caminho aberto, sem energia: 0.', erro: 'O 0 é quando a energia NÃO passa. O caminho está...' },
      { tipo: 'conceito', nome: 'DE VOLTA AO "OI"', frase: '<b>8 bits</b> juntos formam <b>uma letra</b>. O "oi" que você mandou tinha 16 bits!', figura: 'letra8' },
      { tipo: 'escolha', instr: 'O que é um bit?', ops: [['O menor pedaço de informação', 'txt'], ['Uma mensagem inteira', 'txt'], ['Uma letra', 'txt']], certa: 0,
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
