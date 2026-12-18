# FPGA EDU

Plataforma educacional em português para ensinar FPGA a alunos do Ensino Fundamental II, com a placa **Sipeed Tang Primer 20K + Dock** (GW2A-LV18PG256C8/I7).

O site é estático (HTML, CSS e JavaScript, sem build) e fica em `dist/`.

| Parte | Onde |
|---|---|
| Oficina de circuitos (Módulo 0: bit, portas, números binários, memória, clock, pisca-pisca, contador) | `dist/oficina.html`, `dist/circuitos/` |
| Motor de simulação (sem DOM, testável no Node) | `dist/circuitos/motor.js` |
| Fases da Oficina (só dados) | `dist/circuitos/fases.js` |
| Exportação para GOWIN (pinos H11 e L14, clock lento, ZIP) | `dist/circuitos/gowin.js` |
| Curso original com 8 módulos e 40 missões | `dist/index.html`, `dist/app.js`, `dist/course.js`, `dist/visual.js` |
| Projeto GOWIN do blink testado na placa | `gowin-blink/` |

## Rodar localmente

```bash
npx http-server dist   # ou qualquer servidor estático; os módulos ES não abrem via file://
npm test               # testes do motor, das fases e das 40 lições
```

## Publicação

O workflow `.github/workflows/pages.yml` roda os testes e publica `dist/` no GitHub Pages a cada push na `main`. Em **Settings → Pages**, escolha **Source: GitHub Actions**.

## Criar uma fase nova da Oficina

Acrescente um objeto em `dist/circuitos/fases.js` (peças no tabuleiro, peças na gaveta, fios iniciais e objetivo) e uma solução de referência em `tests/motor.test.mjs`. O teste garante que toda fase tem solução com as peças oferecidas.

## Limites atuais

- A Oficina simula portas e memórias no navegador e gera o Verilog do circuito. Nas fases com `exportar: true` (pisca-pisca) ela baixa um projeto GOWIN pronto. Ainda não compila nem grava sozinha.
- O Verilog exportado foi sintetizado com Yosys (`synth_gowin`) sem erros, mas ainda não foi compilado no GOWIN IDE nem testado na placa.
- Só usamos os pinos confirmados (clock H11, LED L14). Circuitos com chaves ainda não exportam, porque os pinos das chaves da Dock não foram conferidos.
- Compilar e gravar na Tang Primer 20K continua pelo GOWIN instalado no Windows (veja `gowin-blink/README.md`).
- A mecânica de ligar fios foi inspirada na atividade "Eletricidade digital" do GCompris (GPL-3); o código e os desenhos daqui são próprios.
