import { S, on, emit, $, usarLocal, receber } from "./core.js";
import { Dispositivo, servidor } from "./chip.js";
import { licoes } from "./licoes.js";
import { ISA, ROMS } from "./gerado.js";
S.isa = ISA; S.edu = true; S.online = true; S.info = { mode: "sim", cfg: { opla: "direta", matrix: 0, bps: [[0, 0], [0, 0], [0, 0], [0, 0]] } };
usarLocal(servidor(new Dispositivo(ISA.decode), ROMS, receber, S.info));
const ir = () => { const [, t] = location.hash.slice(1).split("/"); emit("leave"); document.body.classList.toggle("jogando", !!t); $("#main").scrollTop = 0; licoes($("#main"), t); };
addEventListener("hashchange", ir); ir();
