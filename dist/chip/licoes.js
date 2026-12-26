// Motor das licoes: cada tela age no dispositivo de verdade (FPGA ou simulacao) e so' avanca quando o estado chega.
import { S, on, h, hex, $, $$, api, act, cmd, config, curFlags, dec, FLAG, segsvg, toast } from "./core.js";
import { mount, focusOn, busy, setSpeed } from "./die.js";
import { LICOES, fonte } from "./licoes-dados.js";
import { LIMPA } from "./licoes-dados.js";
const feitas = () => new Set(JSON.parse(localStorage["retromcu-licoes"] || "[]")), sleep = ms => new Promise(r => setTimeout(r, ms));
let ac; const som = k => { if (localStorage.som === "0") return; try { ac ??= new AudioContext(); const N = { toque: [[520, 0, .05]], certo: [[660, 0, .09], [880, .09, .16]], quase: [[300, 0, .14]], fim: [[523, 0, .1], [659, .1, .1], [784, .2, .24]] }[k]; for (const [f, t, d] of N) { const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + t; o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.12, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + d); o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + d); } } catch { } };
let off = [], key = null, vivo = 0; const limpar = () => { off.forEach(f => f()); off = []; key = null; vivo++; };
let antes = null; // configuracao a devolver ao sair
const sair = () => { limpar(); setSpeed(+localStorage.anim || 1); if (antes && S.snap) { const a = antes; antes = null; cmd("pause").then(() => config({ flags: a.flags, virt: 0, matrix: 0 })).then(() => cmd("opla", { name: a.opla })); } };
on("leave", sair);
addEventListener("keydown", e => { if (key && !e.target.closest("input,select,dialog,.CodeMirror,button") && ["ArrowRight", " ", "Enter"].includes(e.key)) { e.preventDefault(); key(); } });

export function licoes(m, t) { const L = LICOES.find(l => l.id === +t); return L ? abrir(m, L) : mapa(m); }
function mapa(m) {
  limpar(); const f = feitas(), prox = LICOES.find(l => !f.has(l.id)) ?? LICOES[0];
  m.innerHTML = `<div class="view"><h1>Como o chip funciona</h1><p>Oito lições curtas com uma calculadora de bolso. Em cada uma, várias partes do chip trabalham juntas, e é você quem faz o chip andar.</p><div class="row"><button class="go" id="cont">${f.size === LICOES.length ? "Rever desde o início" : f.size ? "Continuar: " + h(prox.titulo) : "Começar"}</button><span class="dim">${f.size} de ${LICOES.length} lições feitas</span></div>
  <ol class="trilha">${LICOES.map(l => `<li><button data-l="${l.id}" class="${f.has(l.id) ? "feita" : ""}" style="--cor:${l.cor}"><i>${f.has(l.id) ? "✓" : l.id}</i><span><b>${h(l.titulo)}</b><small>${h(l.resumo)}</small></span></button></li>`).join("")}</ol>
  ${S.edu ? `<p class="dim">O chip simulado aqui é o TMS1099, da família TMS1000 (1974). Ele existe de verdade em uma FPGA: veja o projeto <a href="https://github.com/profMatheusBaez/retromcu" target="_blank" rel="noreferrer">RetroMCU</a>.</p>` : `<p class="note">As lições carregam um programa próprio no chip e usam teclas virtuais. ${S.info.mode === "hw" ? "Você está na FPGA real." : S.info.mode === "sim" ? "Você está na simulação." : "Sem placa conectada, elas começam na simulação."}</p>
  <p class="dim">Para revisar bits, portas lógicas e somadores, use o <a href="https://profmatheusbaez.github.io/fpga-edu/" target="_blank" rel="noreferrer" style="color:var(--gold)">FPGA EDU</a>.</p>`}</div>`;
  $("#cont", m).onclick = () => location.hash = "licoes/" + prox.id; $$("[data-l]", m).forEach(b => b.onclick = () => location.hash = "licoes/" + b.dataset.l);
}

// ---- dispositivo ----
const espera = async (ok, ms = 9000) => { const t = Date.now(); while (!ok()) { if (Date.now() - t > ms) throw Error("O chip não respondeu. Confira a conexão em Placa."); await sleep(40); } };
async function carregar(L) {
  if (!S.info.mode) { await api("connect", { mode: "sim" }); await espera(() => S.info.mode && S.snap); }
  await espera(() => S.snap); antes ??= { flags: S.snap.flags, opla: S.info.cfg?.opla === "seg7" ? "seg7" : "direta" };
  // a RAM sobrevive ao reset, como no chip original: um programa curto zera as 64 gavetas para a licao nao comecar com sobras
  if (S.snap.running) await api("cmd", { cmd: "pause" }); await sleep(120);
  if (S.snap.ram.some(v => v)) { await api("load", { kind: "asm", data: LIMPA.asm, name: LIMPA.nome }); await api("cmd", { cmd: "step", n: 260 }); await espera(() => S.snap.ram.every(v => !v)); }
  await api("load", { kind: "asm", data: fonte(L.prog), name: L.prog.nome }); if (!await config({ flags: curFlags() | FLAG.KVIRT | FLAG.PLA | FLAG.OE, virt: 0, matrix: 0 })) throw Error("Não foi possível preparar o chip."); await api("cmd", { cmd: "opla", name: "seg7" }); await api("cmd", { cmd: "div", div: 89 });
  for (let i = 0; i < 4; i++) if (S.info.cfg?.bps[i]?.[0]) await api("cmd", { cmd: "breakpoint", slot: i, kind: 0 });
}
const noPonto = (c, m) => S.snap && !S.snap.running && S.snap.cycle === c && S.snap.phase === m;
// leva o chip ao ponto da tela; se ja' estiver la', nao faz nada
async function posicionar(T) {
  if (T.c == null) return; if (S.snap.running) { await api("cmd", { cmd: "pause" }); }
  if (T.k != null) await config({ virt: T.k }); const m = T.m ?? 0; if (noPonto(T.c, m)) return;
  await api("cmd", { cmd: "reset" }); await api("cmd", { cmd: "step", n: T.c }); if (m) await api("cmd", { cmd: "microstep", n: m }); await espera(() => noPonto(T.c, m)); await espera(() => !busy(), 20000);
}
async function avancar(T) { const n = T.n ?? 1; if (T.m != null) { const k = T.mn ?? 1, f = T.m + k; for (let i = 0; i < k; i++) { await api("cmd", { cmd: "microstep" }); const w = T.m + i + 1; await espera(() => w === 6 ? noPonto(T.c + 1, 0) : noPonto(T.c, w)); await sleep(650); } return; }
  for (let i = 0; i < n; i++) { await api("cmd", { cmd: "step" }); await espera(() => noPonto(T.c + i + 1, 0)); await sleep(60); await espera(() => !busy(), 12000); } }

// ---- cenas ----
const TK = ["7", "8", "9", "−", "4", "5", "6", "+", "1", "2", "3", "=", "0"];
const calc = (vis, alvo, aberta) => `<svg viewBox="0 0 ${aberta ? 560 : 260} 330" class="cena" role="img" aria-label="Calculadora de bolso mostrando ${vis}"><rect x="10" y="6" width="240" height="318" rx="18" fill="#3a2f3d" stroke="#8d7390" stroke-width="3"/><rect x="28" y="24" width="204" height="62" rx="6" fill="#1c0f0f"/><text x="218" y="74" text-anchor="end" class="led">${vis}</text>${TK.map((k, i) => { const x = 28 + i % 4 * 52, y = 104 + (i >> 2) * 54; return `<g data-k="${k}" class="tk ${k === alvo ? "alvo" : ""}"><rect x="${x}" y="${y}" width="46" height="44" rx="7"/><text x="${x + 23}" y="${y + 29}" text-anchor="middle">${k}</text></g>`; }).join("")}${aberta ? `<path class="fio" d="M232 170H330"/><path class="fio sai" d="M400 118V55H232"/><rect x="330" y="118" width="190" height="104" rx="6" fill="#7a5a78" stroke="#e8bd62" stroke-width="3"/>${[...Array(7)].map((_, i) => `<path d="M${346 + i * 26} 118v-14M${346 + i * 26} 222v14" stroke="#e8bd62" stroke-width="7"/>`).join("")}<text x="425" y="176" text-anchor="middle" class="ct1">chip</text><text x="281" y="160" text-anchor="middle" class="ct2">tecla</text><text x="318" y="46" text-anchor="middle" class="ct2">visor</text>` : ""}</svg>`;
const lamp4 = v => `<div class="l4">${[8, 4, 2, 1].map(b => `<button data-b="${b}" class="${v & b ? "um" : ""}" aria-pressed="${!!(v & b)}"><i></i>${b}</button>`).join("")}<output>${v}</output></div>`;
const CENAS = {
  receita: P => `<ol class="cartao">${P.linhas.slice(0, 5).map(([, t], i) => `<li style="--i:${i}">${h(t)}</li>`).join("")}</ol>`,
  gavetas: () => `<svg viewBox="0 0 480 220" class="cena" role="img" aria-label="Duas gavetas recebem os números 5 e 3">${[0, 1, 2, 3].map(i => `<g><rect x="${20 + i * 112}" y="96" width="100" height="92" rx="6" fill="#1b4a55" stroke="#5cd2cf" stroke-width="2.5"/><rect x="${52 + i * 112}" y="164" width="36" height="8" rx="4" fill="#e8bd62"/><text x="${70 + i * 112}" y="212" text-anchor="middle" class="ct2">gaveta ${i}</text></g>`).join("")}<text x="70" y="146" text-anchor="middle" class="cai">5</text><text x="182" y="146" text-anchor="middle" class="cai b">3</text></svg>`,
  caminho: () => `<svg viewBox="0 0 520 240" class="cena" role="img" aria-label="Um caminho que se divide em sim e não"><path d="M20 120H210" class="via"/><path d="M210 120C280 120 280 50 350 50" class="via s"/><path d="M210 120C280 120 280 190 350 190" class="via n"/><circle cx="210" cy="120" r="42" fill="#24485a" stroke="#5cd2cf" stroke-width="3"/><text x="210" y="127" text-anchor="middle" class="ct1">tecla?</text><rect x="350" y="20" width="156" height="60" rx="8" fill="#4b3d1c" stroke="#e8bd62" stroke-width="2.5"/><text x="428" y="57" text-anchor="middle" class="ct1">sim: acende</text><rect x="350" y="160" width="156" height="60" rx="8" fill="#16303b" stroke="#6db7ff" stroke-width="2.5"/><text x="428" y="197" text-anchor="middle" class="ct1">não: apaga</text></svg>`,
  ritmo: () => `<svg viewBox="0 0 520 190" class="cena" role="img" aria-label="Seis batidas em sequência, de T0 a T5">${["ler", "calcular", "gravar", "guardar", "buscar", "preparar"].map((t, i) => `<g class="bt" style="--i:${i}"><circle cx="${48 + i * 85}" cy="80" r="33"/><text x="${48 + i * 85}" y="87" text-anchor="middle" class="ct1">T${i}</text><text x="${48 + i * 85}" y="146" text-anchor="middle" class="ct2">${t}</text></g>`).join("")}</svg>` };

// ---- licao ----
async function abrir(m, L) {
  limpar(); const eu = vivo, N = L.telas.length; let i = 0, ocupado = false;
  m.innerHTML = `<div id="lic" style="--cor:${L.cor}"><div class="ltop"><button class="quiet" id="lx" aria-label="Sair da lição">Sair</button><progress max="${N}" value="0" aria-label="Progresso"></progress><span id="lp" class="dim"></span><button class="quiet" id="ls" aria-pressed="${localStorage.som !== "0"}"></button></div><h1 id="lf" aria-live="polite">Preparando o chip…</h1><div id="lm"><div id="lc"></div><aside id="lr"></aside></div><div id="lb"></div></div>`;
  const F = $("#lf", m), C = $("#lc", m), R = $("#lr", m), Bt = $("#lb", m), sl = $("#ls", m); const st = () => { sl.textContent = localStorage.som === "0" ? "Som desligado" : "Som ligado"; }; st(); sl.onclick = () => { localStorage.som = localStorage.som === "0" ? "1" : "0"; st(); som("toque"); }; $("#lx", m).onclick = () => location.hash = "licoes";
  const aqui = () => eu === vivo, falha = e => { if (!aqui()) return; F.textContent = "A lição parou aqui."; Bt.innerHTML = `<p class="note bad">${h(e.message)}</p><button class="go">Tentar de novo</button>`; $(".go", Bt).onclick = () => abrir(m, L); };
  const receita = () => { const P = L.prog, s = S.snap, seq = S.isa.seq, at = s?.ir_valid && s.ir_addr >> 6 === 15 ? seq.indexOf(s.ir_addr & 63) : -1; R.innerHTML = `<h2>Receita</h2><ol>${P.linhas.map(([c, t], j) => `<li class="${j === at ? "at" : ""}"><span>${h(t)}</span><code>${h(c)}</code></li>`).join("")}</ol>${L.telas[i]?.visor ? `<div class="vis">${segsvg(s?.opla ?? 0)}</div>` : ""}`; const a = $(".at", R); if (a) R.scrollTop = a.offsetTop - R.clientHeight / 2; };
  off.push(on("state", () => { if (!R.hidden && !busy()) receita(); }));
  const bot = (txt, fn, cls = "go pulsa") => { Bt.innerHTML = `<button class="${cls}">${h(txt)}</button><span class="dim tec">ou use espaço</span>`; const b = $("button", Bt), f = async () => { if (ocupado) return; ocupado = true; b.disabled = true; som("toque"); try { await fn(); } catch (e) { falha(e); } finally { ocupado = false; } }; b.onclick = f; key = f; };
  const seguir = (msg, tom) => { if (!aqui()) return; key = null; Bt.innerHTML = `<div class="fb ${tom ?? "certo"}">${msg ? `<p>${tom === "quase" ? "<b>Quase.</b> " : tom === "certo" ? "<b>Mandou bem!</b> " : ""}${h(msg)}</p>` : ""}<button class="go">Continuar</button></div>`; const f = () => { if (ocupado) return; som("toque"); i++; tela(); }; $("button", Bt).onclick = f; key = f; };
  const chip = T => { R.hidden = false; if (!$("svg.die", C)) { C.innerHTML = ""; mount(C); $("svg", C).classList.add("die"); } focusOn(T.foco); $(".zona", C)?.remove(); if (T.zona) { const z = document.createElement("div"); z.className = "zona"; z.style.setProperty("--z", T.zona[1]); z.textContent = T.zona[0]; C.append(z); } receita(); };
  const cena = html => { R.hidden = true; C.innerHTML = html; };
  const teclas = (v, alvo, mudou) => { Bt.innerHTML = `<div class="teclas" role="group" aria-label="Teclas K">${[1, 2, 4, 8].map((p, j) => `<button data-j="${j}" class="${v >> j & 1 ? "on" : ""} ${alvo === j ? "pulsa" : ""}" aria-pressed="${!!(v >> j & 1)}">K${p}<small>vale ${p}</small></button>`).join("")}</div>`; $$("[data-j]", Bt).forEach(b => b.onclick = () => { som("toque"); mudou(+b.dataset.j); }); };
  const tela = () => mostra().catch(falha);
  async function mostra() {
    if (!aqui()) return; key = null; Bt.innerHTML = ""; $("progress", m).value = i; if (i >= N) return fim(); const T = L.telas[i]; $("#lp", m).textContent = `${i + 1} de ${N}`; m.dataset.tela = `${L.id}.${i}`; m.dataset.pronta = ""; setSpeed(T.vel ?? 1.3); F.textContent = T.f ?? T.q;
    const noChip = !["calc", "abrir", "receita", "gavetas", "bits", "caminho", "ritmo", "ordem"].includes(T.t) && !(T.bits != null); if (noChip) { chip(T); await posicionar(T); if (!aqui()) return; receita(); }
    if (T.t === "calc") { const seq = ["5", "+", "3", "="], v = ["5", "5", "3", "8"]; let n = 0, vis = "0"; const d = () => { cena(calc(vis, seq[n])); $$(".tk", C).forEach(g => g.onclick = () => { if (g.dataset.k !== seq[n]) return som("quase"); som("toque"); vis = v[n++]; d(); if (n === 4) seguir("Quem fez essa conta?", "neutro"); }); }; d(); }
    else if (T.t === "abrir") { cena(calc("8", null, true)); seguir("", "neutro"); }
    else if (CENAS[T.t]) { cena(CENAS[T.t](L.prog)); seguir("", "neutro"); }
    else if (T.t === "bits") { let v = 0; const d = () => { cena(lamp4(v)); $$("[data-b]", C).forEach(b => b.onclick = () => { v ^= +b.dataset.b; som("toque"); d(); if (v === T.alvo) { som("certo"); seguir(T.depois, "certo"); } }); }; d(); }
    else if (T.t === "ver") seguir("", "neutro");
    else if (T.t === "passo" || T.t === "pulso") bot(T.acao ?? (T.t === "pulso" ? (T.mn ? `Dar ${T.mn} batidas` : "Dar uma batida") : T.n > 1 ? `Executar ${T.n} linhas` : "Executar uma linha"), async () => { if (T.t === "pulso") T.m ??= 0; await avancar(T); if (!aqui()) return; receita(); seguir(T.depois, "neutro"); });
    else if (T.t === "escolha" || T.t === "prever") {
      if (T.bits != null) { cena(lamp4(T.bits)); $$("button", C).forEach(b => b.disabled = true); $("output", C).textContent = "?"; }
      Bt.innerHTML = `<div class="ops">${T.op.map((o, j) => `<button data-o="${j}">${h(o)}</button>`).join("")}</div>`;
      $$("[data-o]", Bt).forEach(b => b.onclick = async () => { if (ocupado) return; ocupado = true; $$("[data-o]", Bt).forEach(x => x.disabled = true); b.classList.add("on"); try { let c = T.certa; if (T.t === "prever") { await avancar(T); if (!aqui()) return; const v = T.val(S.snap, dec); c = T.op.indexOf(v); m.dataset.certa = v; receita(); if (c < 0) throw Error(`O chip mostrou "${v}", que não está nas opções. Reinicie a lição.`); } if (T.bits != null) $("output", C).textContent = T.bits; const ok = +b.dataset.o === c; som(ok ? "certo" : "quase"); seguir(ok ? T.ok : T.err, ok ? "certo" : "quase"); } catch (e) { falha(e); } finally { ocupado = false; } }); }
    else if (T.t === "tecla") { const a = T.tecla ?? 0; teclas(0, a, async j => { if (j !== a || ocupado) return som("quase"); ocupado = true; try { await config({ virt: 1 << a }); await espera(() => S.snap.virt === 1 << a); if (aqui()) seguir(T.depois, "neutro"); } catch (e) { falha(e); } finally { ocupado = false; } }); }
    else if (T.t === "rodar") { let v = 0, ok = false; await config({ virt: 0 }); await api("cmd", { cmd: "run" }); const d = () => teclas(v, -1, async j => { v ^= 1 << j; d(); await config({ virt: v }); }); d(); const u = on("state", async () => { if (ok || !aqui() || !S.snap.running || S.snap.virt !== v || !T.alvo(S.snap)) return; ok = true; u(); await cmd("pause"); som("certo"); receita(); seguir(T.depois, "certo"); }); off.push(u); }
    else if (T.t === "ordem") { let n = 0; const emb = [3, 0, 4, 2, 1]; const d = () => { cena(`<ol class="cam">${T.itens.map((t, j) => `<li class="${j < n ? "ok" : ""}">${j < n ? h(t) : "?"}</li>`).join("")}</ol>`); }; d(); Bt.innerHTML = `<div class="ops">${emb.map(j => `<button data-o="${j}">${h(T.itens[j])}</button>`).join("")}</div>`; $$("[data-o]", Bt).forEach(b => b.onclick = () => { if (+b.dataset.o !== n) { som("quase"); toast(n ? `O que recebe o número depois de ${T.itens[n - 1]}?` : "Comece por onde o número entra."); return; } b.disabled = true; n++; som("toque"); d(); if (n === T.itens.length) { $("#toast").className = ""; som("certo"); seguir(T.depois, "certo"); } }); }
    m.dataset.pronta = "1";
  }
  function fim() { const f = feitas(); f.add(L.id); localStorage["retromcu-licoes"] = JSON.stringify([...f]); som("fim"); R.hidden = true; const px = LICOES.find(l => l.id === L.id + 1); m.dataset.tela = L.id + ".fim"; F.textContent = px ? "Lição concluída!" : "Você entendeu o chip inteiro!"; $("#lp", m).textContent = "";
    C.innerHTML = `<ol class="cam mapa">${LICOES.map(l => `<li class="${f.has(l.id) ? "ok" : ""}">${h(l.titulo)}</li>`).join("")}</ol><p class="dim">Para revisar a base: ${S.edu ? `<a href="../">${h(L.edu)}</a>` : `<a href="https://profmatheusbaez.github.io/fpga-edu/" target="_blank" rel="noreferrer" style="color:var(--gold)">FPGA EDU</a>, ${h(L.edu)}`}.</p>`; bot(px ? "Próxima: " + px.titulo : "Voltar às lições", async () => { location.hash = px ? "licoes/" + px.id : "licoes"; }); }
  try { await carregar(L); if (aqui()) await tela(); } catch (e) { falha(e); }
}
