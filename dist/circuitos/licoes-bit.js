// Unidade "O que é um bit": a explicação mora dentro da cena e o aluno descobre clicando.
export const MODULO_BIT = {
  id: 'bit', titulo: 'O bit', historia: 'A energia que acende a casa', capa: 'portas',
  fases: [
    { nome: 'Energia no fio', micro: '1 = tem energia, 0 = sem energia', ganho: 'Você descobriu o bit', telas: [
      { tipo: 'historia', cena: 'casaApagada', texto: 'Sua casa está toda apagada...', destaque: 'Vamos descobrir como a luz acende?' },
      { tipo: 'energia', inicio: 0, etapas: [
        { instr: 'Clique no interruptor para fechar o caminho.', quer: 1, legenda: 'Caminho fechado: a energia passa e a lâmpada acende.' },
        { instr: 'Olhe o número que apareceu. Agora clique de novo.', quer: 0, legenda: 'Caminho aberto: a energia para e a lâmpada apaga.' },
        { instr: 'Ligue mais uma vez.', quer: 1, legenda: 'Isso é um BIT: só tem dois jeitos, 1 ou 0.' },
      ], ok: '1 = tem energia passando. 0 = sem energia.' },
      { tipo: 'escolha', instr: 'A lâmpada está acesa. Qual é o bit?', figura: 'energia1', ops: [['1', 'bit1'], ['0', 'bit0']], certa: 0,
        ok: 'Isso! Lâmpada acesa = energia passando = 1.', erro: 'Acesa quer dizer que a energia está passando. Isso é o...' },
      { tipo: 'escolha', instr: 'Qual desenho mostra o bit 0?', ops: [['Caminho aberto', 'energia0'], ['Caminho fechado', 'energia1']], certa: 0,
        ok: 'Isso! Caminho aberto, sem energia: 0.', erro: 'O 0 é quando a energia NÃO passa. O caminho está...' },
      { tipo: 'energia', inicio: 0, etapas: [{ instr: 'Sua vez: deixe o bit em 1.', quer: 1, legenda: 'Bit 1: energia passando!' }], semMao: true, ok: 'Perfeito! Você já sabe o que é um bit.' },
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
