// Definições curtas, em linguagem simples, de tudo que aparece no simulador e nas explicações.
// Usadas no painel "O que é isso?" do tabuleiro e nas palavras destacadas dos conceitos.

export const GLOSSARIO = {
  'zona-entrada': { nome: 'Zona de ENTRADA', def: 'Onde ficam as peças que MANDAM bits para o circuito: chaves e bits 0 e 1. Todo circuito começa aqui.' },
  'zona-regra': { nome: 'Zona da REGRA (lógica)', def: 'Onde ficam as portas lógicas e as memórias. Elas recebem os bits da entrada, seguem uma regra e decidem o resultado.' },
  'zona-saida': { nome: 'Zona de SAÍDA', def: 'Onde fica o resultado: as luzes mostram o bit que a regra decidiu. Entrada, regra e saída: é assim em todo circuito e em todo computador.' },
  bit: { nome: 'Bit', def: 'A menor informação que existe no computador. Só pode valer 0 (desligado) ou 1 (ligado).' },
  um: { nome: 'Bit 1', def: 'Uma peça que manda o valor 1 (ligado) o tempo todo pelo fio. Pense numa pilha que está sempre ligada.' },
  zero: { nome: 'Bit 0', def: 'Uma peça que manda o valor 0 (desligado) o tempo todo pelo fio.' },
  gaveta: { nome: 'Gaveta', def: 'O estoque de peças da missão. Clique numa peça da gaveta para colocá-la no tabuleiro. O número (×1, ×2) diz quantas ainda restam.' },
  tabuleiro: { nome: 'Tabuleiro', def: 'A mesa onde você monta o circuito. Arraste as peças para organizar.' },
  saida: { nome: 'Saída', def: 'A bolinha do lado DIREITO de uma peça. É por ela que o bit sai. Uma saída pode ter vários fios.' },
  entrada: { nome: 'Entrada', def: 'A bolinha do lado ESQUERDO de uma peça. É por ela que o bit chega. Cada entrada recebe só um fio.' },
  terminal: { nome: 'Terminal', def: 'Nome técnico das bolinhas onde os fios se ligam. Terminal de saída fica à direita; de entrada, à esquerda.' },
  solta: { nome: 'Entrada solta', def: 'Uma entrada sem fio, marcada com borda vermelha. A peça não sabe o que fazer: ligue um fio nela.' },
  fio: { nome: 'Fio', def: 'Leva o bit de uma saída até uma entrada. Laranja = está levando 1. Azul = está levando 0. Clique no fio para apagá-lo.' },
  etiqueta: { nome: 'Etiqueta do fio', def: 'O quadradinho no meio do fio mostra o valor que ele está levando agora: 1 ou 0.' },
  devolver: { nome: 'Botão ✕', def: 'Devolve a peça para a gaveta. Os fios ligados nela também somem.' },
  luz: { nome: 'Luz (LED)', def: 'Mostra o bit que chega na entrada dela: acesa = 1, apagada = 0. Na placa de verdade é um LED.' },
  chave: { nome: 'Chave', def: 'Uma peça que você liga e desliga com um clique. Bolinha à esquerda = 0, à direita = 1. É como o botão de um controle.' },
  porta: { nome: 'Porta lógica', def: 'Uma pecinha que recebe bits pelas entradas, segue uma regra e devolve um bit pela saída.' },
  not: { nome: 'Porta NOT (NÃO)', def: 'Faz o contrário: entra 1, sai 0; entra 0, sai 1. Símbolo: triângulo com bolinha na ponta.' },
  and: { nome: 'Porta AND (E)', def: 'Só devolve 1 quando as DUAS entradas valem 1. Símbolo: parece a letra D.' },
  or: { nome: 'Porta OR (OU)', def: 'Devolve 1 quando PELO MENOS UMA entrada vale 1. Símbolo: um escudo deitado.' },
  xor: { nome: 'Porta XOR (OU exclusivo)', def: 'Devolve 1 quando as entradas são DIFERENTES. Símbolo: igual ao OR com uma curva extra atrás.' },
  nand: { nome: 'Porta NAND', def: 'O contrário da AND: só devolve 0 quando as duas entradas valem 1.' },
  nor: { nome: 'Porta NOR', def: 'O contrário da OR: só devolve 1 quando as duas entradas valem 0.' },
  ff: { nome: 'Memória (flip-flop)', def: 'Guarda 1 bit. Só copia o valor da entrada quando chega um pulso de clock. O número no meio é o que ela guarda agora.' },
  clock: { nome: 'Clock', def: 'Um sinal que liga e desliga sem parar, sempre no mesmo ritmo. Ele marca o passo do circuito, como um tambor.' },
  pulso: { nome: 'Pulso de clock', def: 'Uma batida do clock. Em cada pulso, todas as memórias copiam a entrada ao mesmo tempo.' },
  tabela: { nome: 'Tabela-verdade', def: 'Uma lista com todas as posições possíveis das chaves e o que a luz deve fazer em cada uma. O OK testa todas.' },
  ok: { nome: 'Botão OK', def: 'Testa o seu circuito. Ele experimenta todas as posições das chaves e diz se a luz fez o pedido em cada uma.' },
  binario: { nome: 'Sistema binário', def: 'Jeito de escrever números usando só 0 e 1. Cada posição vale o dobro da vizinha da direita: 1, 2, 4, 8...' },
  peso: { nome: 'Peso', def: 'Quanto vale uma lâmpada acesa no número binário: 1, 2, 4, 8, 16... Some os pesos das acesas para achar o número.' },
  byte: { nome: 'Byte', def: 'Um grupo de 8 bits. Com ele dá para escrever os números de 0 a 255.' },
  fpga: { nome: 'FPGA', def: 'Um chip cheio de pecinhas lógicas que você liga do jeito que quiser, como um LEGO eletrônico.' },
  verilog: { nome: 'Verilog', def: 'A linguagem escrita que descreve circuitos para a FPGA. O seu circuito desenhado vira código Verilog.' },
  realimentacao: { nome: 'Realimentação', def: 'Quando a saída de um circuito volta para a entrada dele mesmo. Com uma memória no caminho, isso faz o circuito mudar a cada pulso.' },
};

// Palavras dos textos que viram termos com definição (a primeira ocorrência em cada tela).
export const PALAVRAS = [
  ['tabela-verdade', 'tabela'], ['flip-flop', 'ff'], ['porta lógica', 'porta'], ['pulso de clock', 'pulso'],
  ['realimentação', 'realimentacao'], ['sistema binário', 'binario'], ['byte', 'byte'], ['FPGA', 'fpga'], ['Verilog', 'verilog'],
  ['clock', 'clock'], ['bits', 'bit'], ['bit', 'bit'], ['saída', 'saida'], ['entrada', 'entrada'], ['fio', 'fio'], ['memória', 'ff'], ['chave', 'chave'],
];
