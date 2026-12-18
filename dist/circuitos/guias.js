// Balões guiados: apontam para o elemento real da tela e avançam quando o aluno faz a ação.
// alvo: seletor CSS (também vale para peças e pinos do tabuleiro, que têm data-tipo, data-lado, data-id).
// ate: o que faz o balão avançar.
//   'colocou' (tirou peça da gaveta), 'selecionou' (clicou num pino), 'fio' (ligou um fio),
//   'chave' (mexeu numa chave), 'ok' (apertou OK), 'pulso' (deu pulso de clock), 'lampada' (clicou numa lâmpada binária)
//   ou uma função (circuito) => true quando a condição for cumprida. Sem "ate", aparece o botão "Entendi".

const pino = (tipo, lado, id) => `circle.term[data-tipo="${tipo}"][data-lado="${lado}"]${id ? `[data-peca="${id}"]` : ''}`;
const fiosPara = id => c => c.fios.filter(f => f.para === id).length;

export const GUIAS = {
  'm0-bit-1': [
    { alvo: '.zona[data-z="entrada"]', texto: 'Esta é a zona de <b>ENTRADA</b>. Aqui ficam as peças que mandam energia para o circuito.' },
    { alvo: '.zona[data-z="saida"]', texto: 'E esta é a zona de <b>SAÍDA</b>. A luz mostra o resultado.' },
    { alvo: '#gaveta .t-um', texto: 'Esta é a <b>gaveta</b>. Clique no <b>bit 1</b> para colocá-lo na ENTRADA.', ate: 'colocou' },
    { alvo: pino('um', 'envia'), texto: 'Clique no <b>pino que envia</b> do 1: a bolinha da direita.', ate: 'selecionou' },
    { alvo: pino('luz', 'recebe'), texto: 'Agora clique no <b>pino que recebe</b> da luz.', ate: 'fio' },
    { alvo: '#ok', texto: 'Veja a energia correndo no fio! Aperte <b>OK</b> para testar.', ate: 'ok' },
  ],
  'm0-bit-2': [
    { alvo: pino('chave', 'envia'), texto: 'Clique no <b>pino que envia</b> da chave.', ate: 'selecionou' },
    { alvo: pino('luz', 'recebe'), texto: 'Agora no <b>pino que recebe</b> da luz.', ate: 'fio' },
    { alvo: 'g.peca[data-tipo="chave"]', texto: 'Clique na <b>chave</b> e veja: a energia passa (1) ou para (0).', ate: 'chave' },
    { alvo: '#ok', texto: 'O OK vai testar a chave desligada e ligada. Aperte!', ate: 'ok' },
  ],
  'm0-not': [
    { alvo: 'g.peca[data-tipo="not"]', texto: 'A porta <b>NOT</b> fica na zona da <b>REGRA</b>. Ela recebe um bit e devolve o contrário.' },
    { alvo: pino('chave', 'envia'), texto: 'Ligue a chave na porta: clique no pino que envia da chave...', ate: 'selecionou' },
    { alvo: pino('not', 'recebe'), texto: '...e no pino que recebe da porta NOT.', ate: 'fio' },
    { alvo: pino('not', 'envia'), texto: 'Agora o pino que envia da NOT...', ate: 'selecionou' },
    { alvo: pino('luz', 'recebe'), texto: '...até o pino que recebe da luz.', ate: 'fio' },
    { alvo: 'g.peca[data-tipo="chave"]', texto: 'Mexa na chave: quando ela manda 0, a NOT manda 1 para a luz.', ate: 'chave' },
    { alvo: '#ok', texto: 'Aperte <b>OK</b> para testar.', ate: 'ok' },
  ],
  'm0-and-1': [
    { alvo: 'g.peca[data-tipo="and"]', texto: 'A porta <b>AND</b> recebe dois bits pelos dois pinos da esquerda.' },
    { alvo: '#gaveta .t-um', texto: 'Pegue um <b>bit 1</b> da gaveta.', ate: 'colocou' },
    { alvo: pino('and', 'recebe'), texto: 'Ligue o 1 nos <b>dois</b> pinos que recebem da AND. Um pino que envia pode ter vários fios.', ate: c => fiosPara('G')(c) >= 2 },
    { alvo: '#ok', texto: 'A luz acendeu? Aperte <b>OK</b>.', ate: 'ok' },
  ],
  'm0-memoria': [
    { alvo: 'g.peca[data-tipo="ff"]', texto: 'A <b>memória</b> guarda 1 bit. O número no meio é o que ela guarda agora.' },
    { alvo: '#gaveta .t-um', texto: 'Pegue um <b>bit 1</b>.', ate: 'colocou' },
    { alvo: pino('ff', 'recebe'), texto: 'Ligue o 1 no pino que recebe da memória.', ate: c => fiosPara('M')(c) >= 1 },
    { alvo: pino('luz', 'recebe'), texto: 'Ligue o pino que envia da memória no pino que recebe da luz.', ate: c => fiosPara('L')(c) >= 1 },
    { alvo: '#pulso', texto: 'A luz ainda está apagada. Agora dê um <b>pulso de clock</b>!', ate: 'pulso' },
    { alvo: '#ok', texto: 'A memória copiou o 1 no pulso. Aperte <b>OK</b>.', ate: 'ok' },
  ],
  'm0-bin-1': [
    { alvo: '.binalvo', texto: 'Este é o número que você precisa escrever em binário.' },
    { alvo: '.binlamp', texto: 'Clique numa <b>lâmpada</b> para acender (1) ou apagar (0).', ate: 'lampada' },
    { alvo: '.binsoma', texto: 'A <b>soma</b> mostra quanto valem as lâmpadas acesas.' },
    { alvo: '.bintab', texto: 'A <b>tabela</b> mostra cada número em binário. A linha amarela é a sua soma agora.' },
    { alvo: '#ok', texto: 'Quando a soma for igual ao número pedido, aperte <b>OK</b>.', ate: 'ok' },
  ],
};

// Guia curto para as outras missões, montado a partir das peças da fase.
export function guiaPadrao(fase) {
  const g = [];
  if (fase.tipo === 'binario') return [{ alvo: '.binalvo', texto: 'Escreva este número acendendo as lâmpadas.' }, { alvo: '#ok', texto: 'Depois aperte <b>OK</b>.', ate: 'ok' }];
  if (fase.gaveta.length) g.push({ alvo: '#gaveta', texto: 'As peças que você vai usar estão na <b>gaveta</b>. Portas vão para a zona da REGRA.', ate: 'colocou' });
  g.push({ alvo: '#objetivo', texto: 'Este é o <b>objetivo</b> da missão. Monte o circuito para cumpri-lo.' });
  if (fase.pecas.some(p => p.tipo === 'ff')) g.push({ alvo: '#pulso', texto: 'Use o <b>pulso de clock</b> para ver as memórias mudarem.' });
  g.push({ alvo: '#ok', texto: 'Quando terminar, aperte <b>OK</b> para testar.', ate: 'ok' });
  return g;
}
