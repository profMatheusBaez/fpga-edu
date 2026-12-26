// Frases curtas que contam o que o chip esta' fazendo. Todos os numeros saem do evento do chip (e); so' o nome da gaveta/luz vem da receita.
const N = v => String(v);
// op = mnemonico; e = evento; s0 = Status antes da linha; [codigo, texto] = linha da receita. Devolve { geral, 0..5 }: uma frase para a linha e uma por batida.
export function narra(op, e, s0, [codigo, texto] = ["", ""]) {
  const g = e.mar & 15, soma = e.p + e.n + e.cin, para = texto.match(/linha \d+/)?.[0] ?? "outra linha";
  const F = () => { switch (op) {
    case "LDX": return { geral: `O X escolhe o armário ${e.x}.` };
    case "TCY": return { geral: `O Y aponta para a ${texto.match(/(gaveta|luz) \w+/)?.[0] ?? "gaveta " + e.y}.` };
    case "TCMIY": return { geral: `O ${e.mwr} entra na gaveta ${g}.`, 0: `Esta linha traz o número ${e.mwr}.`, 1: `Conta para achar a próxima gaveta: ${g} + 1.`, 2: `O ${e.mwr} entra na gaveta ${g}.`, 3: `O Y já aponta para a gaveta ${e.y}.` };
    case "TMA": return { geral: `A mão recebe uma cópia do ${N(e.mrd)}.`, 0: `Uma cópia do ${N(e.mrd)} sai da gaveta ${g}.`, 1: `O ${N(e.mrd)} passa pela ULA sem mudar.`, 3: `O ${N(e.mrd)} chega à mão (acumulador).` };
    case "AMAAC": case "A8AAC": { const cabe = soma < 16, fica = N(soma & 15); return { geral: `${e.n} + ${e.p} = ${soma}. ` + (cabe ? `A mão fica com ${fica}.` : `Passou de 15: fica ${fica}.`), 0: op === "AMAAC" ? `Saem o ${e.p} da gaveta e o ${e.n} da mão.` : `A linha traz o ${e.p}, e a mão tem ${e.n}.`, 1: `A ULA soma: ${e.n} + ${e.p} = ${soma}.`, 2: "Nesta linha, nada é gravado na RAM.", 3: cabe ? `O ${fica} vai para a mão (acumulador).` : `Só cabe até 15: fica ${fica}, e o aviso acende.` }; }
    case "YNEA": return { geral: e.sl ? "O visor foi ligado." : "O visor ficou desligado." };
    case "TDO": return { geral: e.o >> 4 ? `O ${N(e.o & 15)} vai da mão para o visor.` : "O visor está desligado: nada aparece." };
    case "TKA": return { geral: e.k ? `O número ${N(e.k)} da tecla vai para a mão.` : "Nenhuma tecla: a mão fica com 0.", 1: `O ${N(e.k)} passa pela ULA sem mudar.`, 3: `O ${N(e.k)} chega à mão (acumulador).` };
    case "KNEZ": return { geral: e.k ? "Tem tecla pressionada: Status 1." : "Nenhuma tecla pressionada: Status 0." };
    case "SETR": return { geral: `A luz R${g} acende.` }; case "RSTR": return { geral: `A luz R${g} apaga.` };
    case "BR": return { geral: texto.startsWith("Fique") ? "Acabou: o chip fica nesta linha." : /\?|^Se /.test(texto) ? (s0 ? `Status 1, resposta sim: pula para a ${para}.` : "Status 0, resposta não: segue para a linha de baixo.") : `O chip vai para a ${para}.` }; }
    return { geral: texto + "." }; };
  return { ...F(), 4: "O chip busca a próxima linha.", 5: "A próxima linha já está na caixa Instrução." };
}
// Explicacao de cada linha da receita, para quem toca nela. A segunda parte (o codigo) so' aparece para quem ligar "Mostrar os codigos".
const EXPLICA = {
  LDX: ["O chip tem 4 armários de gavetas. Esta linha escolhe um.", "LD = carregue; X = armário"], TCY: ["O chip olha para essa gaveta. Ainda não pega nem guarda nada.", "T = leve; C = o número da linha; Y = para o Y, que marca a gaveta"], TCMIY: ["Põe o número na gaveta marcada. Depois marca a gaveta seguinte.", "T = leve; C = o número da linha; M = para a gaveta; IY = some 1 ao Y"],
  TMA: ["Copia o número da gaveta marcada para a mão do chip.", "T = leve; M = da gaveta; A = para a mão (acumulador)"], AMAAC: ["Soma o número da mão com o da gaveta marcada. O resultado fica na mão.", "A = some; M = a gaveta; A = à mão; AC = e guarde na mão"], A8AAC: ["Soma 8 ao número que está na mão.", "A8 = some 8; A = à mão; AC = e guarde na mão"],
  YNEA: ["Deixa o visor pronto para receber o número.", "Y NE A = o Y é diferente da mão? Aqui, a resposta sim liga o visor"], TDO: ["Manda o número da mão para o visor.", "T = leve; D = o número; O = para a saída"], TKA: ["Olha quais teclas estão pressionadas e põe o número delas na mão.", "T = leve; K = das teclas; A = para a mão"],
  KNEZ: ["Pergunta se alguma tecla está pressionada.", "K NE Z = as teclas são diferentes de zero?"], SETR: ["Acende a luz marcada.", "SET = ligue; R = a luz"], RSTR: ["Apaga a luz marcada.", "RST = desligue; R = a luz"], BR: ["", "BR = desvie para outra linha"] };
export function explica([codigo, texto], codigos) {
  const p = codigo.split(" "), op = p.find(x => EXPLICA[x]), [f, c] = EXPLICA[op] ?? ["", ""], frase = op !== "BR" ? f : texto.startsWith("Fique") ? "A receita acabou. O chip repete esta linha para sempre." : /\?|^Se /.test(texto) ? "O chip olha o aviso (Status). Se for 1, pula para a linha indicada. Se for 0, segue." : "O chip vai para a linha indicada.";
  return frase + (codigos ? ` ${codigo}: ${c}.` : "");
}
// "O que e' isso?": uma frase por peca do diagrama
export const PECAS = {
  clk: "Clock: o relógio que marca as batidas.", rom: "Memória de programa: onde a receita fica guardada.", pc: "PC: o dedo que marca a próxima linha da receita.", ir: "Instrução: a linha que o chip vai fazer.", kp: "Teclas: por aqui o chip sente o que você pressiona.", r: "Saídas R: luzes que o chip liga uma a uma.",
  ram: "RAM: as gavetas onde os números ficam.", x: "X: escolhe o armário de gavetas.", y: "Y: escolhe a gaveta.", alu: "ULA: a peça que faz as contas.", a: "Acumulador: a mão do chip, segura um número.",
  s: "Status: o aviso, 1 é sim e 0 é não.", o: "Aqui o número espera antes de ir ao visor.", opad: "Cada saída acende um traço do visor." };
