// Estado compartilhado, API e utilidades.
export const S = { info: {}, snap: null, isa: null, events: [], authed: false, history: [], skippedTotal: 0 };
const subs = {};
export const on = (t, f) => (subs[t] ??= new Set()).add(f) && (() => subs[t].delete(f));
export const emit = (t, d) => subs[t]?.forEach(f => f(d));
export const h = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const hex = (v, n = 1) => v.toString(16).toUpperCase().padStart(n, "0"), bin = (v, n = 4) => v.toString(2).padStart(n, "0");
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export function el(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }
let tt; export function toast(m, bad) { const t = $("#toast"); t.textContent = m; t.className = "show" + (bad ? " bad" : ""); clearTimeout(tt); tt = setTimeout(() => t.className = "", bad ? 6000 : 2600); }
let local = null; export const usarLocal = f => { local = f; };          // troca o servidor por um chip simulado no navegador
export async function api(path, body) {
  if (local) return local(path, body);
  let r; try { r = await fetch("/api/" + path, body === undefined ? {} : { method: "POST", headers: { "Content-Type": "application/json", "X-RetroMCU": "1" }, body: JSON.stringify(body) }); }
  catch { throw Error("O servidor não respondeu. Verifique a rede."); }
  const d = r.headers.get("content-type")?.includes("json") ? await r.json() : await r.text();
  if (r.status === 401 && path !== "login") { await login(); return api(path, body); }
  if (!r.ok) throw Error(typeof d.detail === "string" ? d.detail : "O servidor recusou os dados enviados.");
  return d;
}
let pend; function login() {
  return pend ??= new Promise((ok, no) => {
    const d = $("#dlg"); d.innerHTML = `<form><h2>PIN de controle</h2><p>Quem está na rede pode ver; para controlar a placa é preciso o PIN. No Raspberry: <code>cat ~/retromcu/data/pin</code></p><input name="p" type="password" inputmode="numeric" autocomplete="current-password" aria-label="PIN" required><p class="bad" style="color:var(--bad)" role="alert"></p><div class="row"><button class="go">Liberar controle</button><button type="button" class="quiet" id="no">Cancelar</button></div></form>`;
    let done = false; const end = (f, v) => { done = true; pend = null; d.close(); f(v); };
    $("form", d).onsubmit = async e => { e.preventDefault(); try { await api("login", { pin: e.target.p.value }); S.authed = true; end(ok); } catch (x) { $(".bad", d).textContent = x.message; e.target.p.select(); } };
    $("#no", d).onclick = () => end(no, Error("Controle não liberado.")); d.onclose = () => { if (!done) end(no, Error("Controle não liberado.")); }; d.showModal(); $("input", d).focus();
  });
}
export const act = (f) => async (...a) => { try { return await f(...a); } catch (e) { toast(e.message, true); } };
export const cmd = act(async (c, x = {}) => { await api("cmd", { cmd: c, ...x }); return true; });
// Parte do ultimo pedido, e nao so' da ultima leitura (que pode ser anterior a ele); os envios saem em ordem.
let want = null, wantT = 0, chain = Promise.resolve();
export const config = (x) => { const s = S.snap; if (!s) return; const base = want && Date.now() - wantT < 1500 ? want : { flags: s.flags, virt: s.virt, matrix: S.info.cfg?.matrix ?? 0 };
  const w = want = { ...base, ...x }; wantT = Date.now(); return chain = chain.then(() => cmd("config", w)).then(ok => { if (!ok) want = null; return ok; }); };
export const curFlags = () => want && Date.now() - wantT < 1500 ? want.flags : S.snap.flags;
on("info", () => { if (!S.info.mode) want = null; });
export function receber(d) {
    if (d.type === "info") { const ch = d.mode !== S.info.mode; Object.assign(S.info, d); if (ch) { S.snap = null; S.history = []; S.skippedTotal = 0; } emit("info", d); }
    else { S.prev = S.snap; S.snap = d.snap; S.history.push(...d.events.map(e => ({ ...e, gap: 0 }))); if (d.skipped) { const i = S.history.length - d.events.length; if (S.history[i]) S.history[i].gap = d.skipped; S.skippedTotal += d.skipped; }
      if (S.history.length > 600) S.history.splice(0, S.history.length - 500); S.stamp = Date.now(); emit("state", d); } }
export function socket() {
  const w = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws`);
  w.onmessage = m => receber(JSON.parse(m.data));
  w.onopen = () => { S.online = true; emit("net"); }; w.onclose = () => { S.online = false; emit("net"); setTimeout(socket, 1500); };
}
export const dec = op => S.isa.decode[op], mn = op => dec(op).split(" ")[0];
export const FLAG = { KVIRT: 1, EXT: 2, PLA: 4, LEDO: 8, OE: 16, R12: 32 };
export const ips = div => 27e6 / (div + 1) / 6;
export const fmtHz = f => f >= 1e6 ? (f / 1e6).toLocaleString("pt-BR", { maximumFractionDigits: 2 }) + " MHz" : f >= 1e3 ? (f / 1e3).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " kHz" : f.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " Hz";
export function segsvg(v) { const P = ["M8 4h24l-5 6H13z", "M34 6v24l-6-4V12z", "M34 34v24l-6-6V38z", "M8 60h24l-5-6H13z", "M6 34v24l6-6V38z", "M6 6v24l6-4V12z", "M10 32l4-3h12l4 3-4 3H14z"]; return `<svg class="seg" viewBox="0 0 48 64" role="img" aria-label="Display de sete segmentos">${P.map((p, i) => `<path class="${v >> i & 1 ? "on" : ""}" d="${p}"/>`).join("")}<circle cx="42" cy="58" r="3" fill="${v >> 7 & 1 ? "#ff6b4f" : "#2a2320"}"/></svg>`; }
