// TMS1099 em JavaScript: porte de simulator/tms1000.py e simulator/device.py, com a mesma interface do servidor do RetroMCU.
export const seq = (() => { const o = []; let a = 0; do { o.push(a); a = prox(a); } while (a); return o; })();
export function prox(pc) { const b5 = pc >> 5 & 1, b4 = pc >> 4 & 1, nb = pc === 31 ? 1 : pc === 63 ? 0 : 1 ^ b5 ^ b4; return (pc << 1 | nb) & 63; }
export class Chip {
  constructor(decode) { this.dec = decode; this.rom = new Uint8Array(1024); this.ram = Array(64).fill(0); this.a = this.x = this.y = this.sr = this.sl = this.count = 0; this.reset(); }
  reset() { this.pc = 0; this.pa = this.pb = 15; this.cl = 0; this.s = 1; this.o = 0; this.r = 0; this.valid = false; this.ir = 0; this.iaddr = 0x3C0; this.k = this.p = this.n = this.cin = this.mrd = this.mwr = this.we = 0; }
  copia() { const c = Object.assign(Object.create(Chip.prototype), this); c.ram = this.ram.slice(); return c; }
  step(k = 0) { this.we = 0; if (this.valid) this.exec(this.ir, k & 15); else { this.s = 1; this.k = k & 15; this.p = this.n = this.cin = 0; this.mrd = this.ram[this.x << 4 | this.y]; } this.iaddr = this.pa << 6 | this.pc; this.ir = this.rom[this.iaddr]; this.pc = prox(this.pc); this.valid = true; this.count = this.count + 1 >>> 0; }
  exec(op, k) {
    const s = this, [mn, arg] = s.dec[op].split(" "), v = +arg, m = s.x << 4 | s.y, M = s.ram[m], A = s.a, Y = s.y; s.k = k; s.mrd = M; s.p = s.n = s.cin = 0; let st = 1, c;
    const add = (p, n, i = 0) => { s.p = p; s.n = n; s.cin = i; const t = p + n + i; c = t >> 4; return t & 15; }, wr = d => { s.ram[m] = d; s.mwr = d; s.we = 1; };
    switch (mn) {
      case "BR": if (s.s) { s.pc = v; if (!s.cl) s.pa = s.pb; } break;
      case "CALL": if (s.s) { if (s.cl) s.pb = s.pa; else { s.sr = s.pc;[s.pa, s.pb] = [s.pb, s.pa]; s.cl = 1; } s.pc = v; } break;
      case "RETN": s.pa = s.pb; if (s.cl) { s.pc = s.sr; s.cl = 0; } break;
      case "LDP": s.pb = v; break; case "LDX": s.x = v; break; case "COMX": s.x ^= 3; break; case "TDO": s.o = s.sl << 4 | A; break; case "CLO": s.o = 0; break;
      case "SETR": if (Y <= 12) s.r |= 1 << Y; break; case "RSTR": if (Y <= 12) s.r &= ~(1 << Y); break; case "SBIT": wr(M | 1 << v); break; case "RBIT": wr(M & ~(1 << v) & 15); break;
      case "TBIT1": { const q = 15 ^ 1 << v; add(q | M, q); st = M >> v & 1; break; }
      case "TCY": s.y = add(v, 0); break; case "YNEC": add(Y, v); st = +(Y !== v); break; case "TCMIY": wr(v); s.y = add(Y, 0, 1); break; case "ALEC": add(v, 15 - A, 1); st = c; break; case "ALEM": add(M, 15 - A, 1); st = c; break;
      case "A8AAC": s.a = add(8, A); st = c; break; case "A10AAC": s.a = add(10, A); st = c; break; case "A6AAC": s.a = add(6, A); st = c; break; case "DAN": s.a = add(14, A, 1); st = c; break; case "IA": s.a = add(0, A, 1); break;
      case "YNEA": add(Y, A); st = s.sl = +(Y !== A); break; case "TAM": wr(A); break; case "TAMZA": wr(A); s.a = 0; break; case "TAMIY": wr(A); s.y = add(Y, 0, 1); break; case "TKA": s.a = add(k, 0); break; case "KNEZ": add(k, 0); st = +(k !== 0); break;
      case "TMA": s.a = add(M, 0); break; case "TMY": s.y = add(M, 0); break; case "TYA": s.a = add(Y, 0); break; case "TAY": s.y = add(0, A); break; case "AMAAC": s.a = add(M, A); st = c; break; case "SAMAN": s.a = add(M, 15 - A, 1); st = c; break;
      case "MNEZ": add(M, 0); st = +(M !== 0); break; case "IMAC": s.a = add(M, 0, 1); st = c; break; case "DMAN": s.a = add(M, 15); st = c; break; case "IYC": s.y = add(Y, 0, 1); st = c; break; case "DYN": s.y = add(Y, 15); st = c; break;
      case "CPAIZ": s.a = add(0, 15 - A, 1); st = c; break; case "XMA": s.a = add(M, 0); wr(A); break; case "CLA": s.a = 0; break; default: throw Error("instrucao " + mn);
    } s.s = st;
  }
}
const SEG = [0x3F, 0x06, 0x5B, 0x4F, 0x66, 0x6D, 0x7D, 0x07, 0x7F, 0x6F, 0x77, 0x7C, 0x39, 0x5E, 0x79, 0x71], OPLA = { direta: [...Array(32).keys()], seg7: [...Array(16).keys(), ...SEG] };
export class Dispositivo {
  constructor(decode) { this.dec = decode; this.c = new Chip(decode); this.phase = 0; this.running = false; this.reason = "reset"; this.div = 89; this.flags = 0x31; this.virt = 0; this.opla = OPLA.direta; this.trace = []; this.total = 0; this.osc = 0; this.debt = 0; this.t = 0; }
  begin() { this.prev = this.c.copia(); this.nxt = this.c.copia(); this.nxt.step(this.virt & 15); }
  evento(p, n) { if (!p.valid) return; this.trace.push({ cycle: p.count, ir: p.ir, ir_addr: p.iaddr, pc: n.iaddr & 63, pa: n.pa, pb: n.pb, cl: n.cl, s: n.s, sr: n.sr, a: n.a, y: n.y, sl: n.sl, cin: n.cin, mar: p.x << 4 | p.y, p: n.p, n: n.n, k: n.k, mrd: n.mrd, mwr: n.mwr, we: n.we, x: n.x, o: n.o, r: n.r, opla: this.opla[n.o], k_phys: 0 }); if (this.trace.length > 1024) this.trace.shift(); this.total++; }
  instr() { this.begin(); this.c = this.nxt; this.evento(this.prev, this.c); this.osc += 6; }
  finish() { if (!this.phase) return; if (this.phase < 5) this.evento(this.prev, this.nxt); this.osc += 6 - this.phase; this.c = this.nxt; this.phase = 0; }
  avanca() { if (!this.running) return; const now = performance.now(); this.debt += (now - this.t) / 1000 * 27e6 / (this.div + 1) / 6; this.t = now; const n = Math.min(this.debt | 0, 6000); this.debt = this.debt - n > 6000 ? 0 : this.debt - n; for (let i = 0; i < n; i++) this.instr(); }
  step(n = 1) { this.reason = "passo"; if (this.phase) { this.finish(); n--; } for (; n > 0; n--) this.instr(); }
  microstep(n = 1) { this.reason = "passo"; for (; n > 0; n--) { if (!this.phase) this.begin(); this.phase++; this.osc++; if (this.phase === 5) this.evento(this.prev, this.nxt); if (this.phase === 6) { this.c = this.nxt; this.phase = 0; } } }
  parcial() { const p = this.prev, n = this.nxt, f = this.phase, v = p.copia(), op = p.valid ? p.ir : 0x100, flow = op >= 0x80 && op < 0x100 || op === 0x0F, cp = q => q.split(" ").forEach(k => v[k] = n[k]);
    if (f >= 1) { cp("k p n cin mrd pa sr cl"); v.we = 0; v.pc = n.iaddr & 63; if (flow) v.pb = n.pb; if (op === 0x0C) v.r = n.r; } if (f >= 3) { v.ram = n.ram.slice(); cp("we mwr"); } if (f >= 4) cp("a x y s sl pb o r"); if (f >= 5) cp("ir iaddr valid pc"); return v; }
  reset() { if (this.phase) { this.c = this.parcial(); this.phase = 0; } this.c.reset(); this.c.count = 0; this.running = false; this.reason = "reset"; this.osc = 0; }
  snapshot() { const c = this.phase ? this.parcial() : this.c, mar = this.phase > 0 && this.phase < 5 ? this.prev.x << 4 | this.prev.y : c.x << 4 | c.y;
    return { cycle: c.count, ir: c.ir, ir_addr: c.iaddr, pc: c.pc, pa: c.pa, pb: c.pb, cl: c.cl, s: c.s, sr: c.sr, a: c.a, y: c.y, sl: c.sl, cin: c.cin, mar, p: c.p, n: c.n, k: c.k, mrd: c.mrd, mwr: c.mwr, we: c.we, x: c.x, o: c.o, r: c.r, opla: this.opla[c.o], k_phys: 0, running: this.running, reason: this.reason, ir_valid: c.valid, phase: this.phase, flags: this.flags, virt: this.virt, init_phys: 0, ext_clk: 0, in_reset: false, rom_bus: c.rom[c.pa << 6 | c.pc], div: this.div, trace_total: this.total, osc: this.osc, link_errors: 0, bp_slot: 0, ram: c.ram.slice() }; }
}
// Mesmos comandos do servidor. `roms`: programas ja' montados pelo montador do RetroMCU.
export function servidor(d, roms, receber, info) {
  let visto = 0, ult = ""; const manda = () => { d.avanca(); const snap = d.snapshot(), novo = d.total >= visto ? d.total - visto : d.total, ev = novo ? d.trace.slice(novo <= 12 ? -novo : -1) : [], ch = JSON.stringify(snap); visto = d.total; if (ch === ult && !ev.length) return; ult = ch; receber({ type: "state", snap, events: ev, skipped: novo - ev.length }); };
  setInterval(manda, 50); manda();
  return async (rota, b) => {
    if (rota === "load") { const r = roms[b.name]; if (!r) throw Error("Programa desconhecido."); const hex = r.match(/../g).map(x => parseInt(x, 16)); d.running = false; d.finish(); d.c.rom.fill(0); d.c.rom.set(hex, 0x3C0); d.reset(); d.trace = []; d.total = visto = 0; }
    else if (rota === "cmd") { d.avanca(); const parado = () => { if (d.running) throw Error("Pause o chip primeiro."); };
      ({ run() { d.finish(); d.running = true; d.t = performance.now(); d.debt = 0; }, pause() { d.running = false; d.reason = "pausa"; }, reset() { d.reset(); }, step() { parado(); d.step(b.n ?? 1); }, microstep() { parado(); d.microstep(b.n ?? 1); }, div() { d.div = b.div; }, config() { d.flags = b.flags | 1; d.virt = b.virt; }, opla() { d.opla = OPLA[b.name]; info.cfg.opla = b.name; }, breakpoint() { } })[b.cmd]();
    } else if (rota !== "connect") throw Error("Indisponível aqui."); manda(); return { ok: true };
  };
}
