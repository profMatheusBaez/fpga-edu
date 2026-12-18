// Números binários: lâmpadas que valem 1, 2, 4, 8... (da direita para a esquerda).

// pesos(4) -> [8, 4, 2, 1]  (a lâmpada da esquerda vale mais)
export const pesos = n => Array.from({ length: n }, (_, i) => 2 ** (n - 1 - i));

export const somar = bits => bits.reduce((s, b, i) => s + (b ? 2 ** (bits.length - 1 - i) : 0), 0);

export const paraBits = (valor, n) => pesos(n).map(p => (Math.floor(valor / p) % 2));

export const textoBinario = bits => bits.map(b => (b ? 1 : 0)).join('');

export const verilogBinario = bits => bits.length + "'b" + textoBinario(bits);

export function dica(bits, alvo) {
  const s = somar(bits);
  if (s === alvo) return null;
  return s < alvo ? 'A soma deu ' + s + '. Faltam ' + (alvo - s) + '.' : 'A soma deu ' + s + '. Passou ' + (s - alvo) + '.';
}
