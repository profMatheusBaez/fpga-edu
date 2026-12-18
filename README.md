# FPGA EDU

Plataforma educacional em português para ensinar FPGA a alunos do Ensino Fundamental II, com a placa **Sipeed Tang Primer 20K + Dock** (GW2A-LV18PG256C8/I7).

O site é estático (HTML, CSS e JavaScript, sem build) e fica em `dist/`.

| Parte | Onde |
|---|---|
| Oficina de circuitos (Módulo 0: bit, NOT, AND, OR, XOR) | `dist/oficina.html`, `dist/circuitos/` |
| Motor de simulação (sem DOM, testável no Node) | `dist/circuitos/motor.js` |
| Fases da Oficina (só dados) | `dist/circuitos/fases.js` |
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

- A Oficina simula portas lógicas no navegador. Ela gera o Verilog do circuito, mas ainda não compila nem grava na placa.
- Compilar e gravar na Tang Primer 20K continua pelo GOWIN instalado no Windows (veja `gowin-blink/README.md`).
- A mecânica de ligar fios foi inspirada na atividade "Eletricidade digital" do GCompris (GPL-3); o código e os desenhos daqui são próprios.
