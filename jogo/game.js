/* =========================================================
   Bruna e o Jardim Mágico: exploração em mundo procedural
   As classes Personagen, Inimigo, Item e Mapa são traduções
   das classes Java da pasta, com os mesmos nomes de métodos.
   ========================================================= */

// =========================================================
// 1. Sprites em pixel art (cenário e itens sem figura)
// =========================================================
function pixelSprite(linhas, paleta, tamanho = 16) {
  let rects = "";
  linhas.forEach((linha, y) => {
    [...linha].forEach((c, x) => {
      if (paleta[c]) rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${paleta[c]}"/>`;
    });
  });
  return svgUri(rects, tamanho);
}
function svgUri(conteudo, tamanho = 16) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${tamanho} ${tamanho}" shape-rendering="crispEdges">${conteudo}</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
// Textura de chão: cor base + pontinhos fixos (sempre iguais)
function textura(base, pontos, extra = "") {
  let r = `<rect width="16" height="16" fill="${base}"/>`;
  pontos.forEach(([x, y, cor]) => { r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${cor}"/>`; });
  return svgUri(r + extra);
}

const P = { // paleta tirada das figuras (Shedlesky, MAPA, Moeda...)
  o: "#1d2a14", G: "#3f9b3a", g: "#64c24a", d: "#2b6b2a",
  T: "#6b4423", t: "#8a5a2e", L: "#9aa3ad", W: "#d6dde3", S: "#646d78",
  R: "#e8272b", Y: "#ffd61f", P: "#f06ab0", B: "#2a8fe0", w: "#ffffff",
};

const SPR = {
  arvore: pixelSprite([
    "................",
    ".....oooooo.....",
    "...ooGGGGgGoo...",
    "..oGGgGGGGGGGo..",
    ".oGGGGGGgGGGGGo.",
    ".oGgGGGGGGGgGGo.",
    "oGGGGGgGGGGGGGGo",
    "oGGGGGGGGGGgGGdo",
    "oGgGGGGGGGGGGddo",
    ".oGGGGgGGGGGddo.",
    ".oddGGGGGGGdddo.",
    "..oodddddddoo...",
    "....ooTTToo.....",
    "......TtT.......",
    "......TtT.......",
    ".....oTTTo......",
  ], P),
  pinheiro: pixelSprite([
    ".......oo.......",
    "......oGGo......",
    ".....oGGGdo.....",
    "....oGGGGddo....",
    "......oGGo......",
    ".....oGGGdo.....",
    "....oGGGGddo....",
    "...oGGGGGGddo...",
    ".....oGGGdo.....",
    "....oGGGGddo....",
    "...oGGGGGGddo...",
    "..oGGGGGGGGddo..",
    "..oooooooooooo..",
    ".......TT.......",
    ".......TT.......",
    "......oTTo......",
  ], { ...P, G: "#2f7d3b", d: "#1f5a2c" }),
  pedra: pixelSprite([
    "", "", "", "", "",
    "......oooo......",
    "....ooLLLLoo....",
    "...oLLWLLLLLo...",
    "..oLLWLLLLLLSo..",
    "..oLLLLLLLLLSo..",
    ".oLLLLLLLLLSSSo.",
    ".oLLLLLLLLSSSSo.",
    ".oSLLLLLLSSSSSo.",
    "..oSSSSSSSSSSo..",
    "...oooooooooo...",
  ], P),
  arbusto: pixelSprite([
    "", "", "", "", "", "",
    ".....oooooo.....",
    "...ooGGgGGGoo...",
    "..oGGGGGGgGGGo..",
    ".oGGgGGGGGGGGdo.",
    ".oGGGGGRGGGgGdo.",
    "oGGGRGGGGGGGGddo",
    "oGGGGGGGGgGRdddo",
    ".oGgGGGGGGGdddo.",
    "..ooddddddddoo..",
    "....oooooooo....",
  ], P),
  flores: pixelSprite([
    "", "",
    "...w............",
    "..wYw.......P...",
    "...w.......PYP..",
    "...g........P...",
    "...g........g...",
    "",
    "......B.........",
    ".....BYB........",
    "......B.........",
    "......g......w..",
    "............wYw.",
    ".............g..",
  ], P),
  cogumelo: pixelSprite([
    "", "", "", "", "", "",
    "......oooo......",
    "....ooRRwRoo....",
    "...oRwRRRRRRo...",
    "...oRRRRwRRRo...",
    "...oooooooooo...",
    "......owwo......",
    "......owwo......",
    ".....oooooo.....",
  ], P),
  lirio: pixelSprite([
    "", "", "", "", "", "", "",
    ".....ooooo......",
    "...ooGGGGGoo....",
    "..oGGGPPGGGGo...",
    "..oGGPwPGGGGo...",
    "..oGGGPPGGG.o...",
    "...ooGGGGGoo....",
    ".....ooooo......",
  ], P),
  // itens do dicionário elementos sem figura própria
  comida: pixelSprite([
    "", "", "", "",
    "......oooo......",
    "....oowWwWoo....",
    "...owWwWwWwWo...",
    "...owwwwwwwwo...",
    "..owwwwwwwwwwo..",
    "..owwwwwwwwwso..",
    "..oswwwwwwwsso..",
    "...osssssssso...",
    "....oooooooo....",
  ], { o: "#5b3a1e", w: "#f4e2b8", W: "#fff6dc", s: "#d9b77e" }),
  espada: pixelSprite([
    "..............LL",
    ".............LWL",
    "............LWL.",
    "...........LWL..",
    "..........LWL...",
    ".........LWL....",
    "........LWL.....",
    "...G...LWL......",
    "....G.LWL.......",
    ".....GWL........",
    ".....BG.........",
    "....BB.G........",
    "...BB...........",
    "..BB............",
    ".YB.............",
    "YY..............",
  ], { L: "#8d9bb0", W: "#eef4ff", G: "#ffd61f", B: "#6b3f1f", Y: "#ffd61f" }),
};

const TEX = {
  areia: textura("#e9cf8c", [[2,3,"#d4b46e"],[9,1,"#d4b46e"],[13,6,"#f6e2ad"],[5,9,"#d4b46e"],[11,12,"#d4b46e"],[1,14,"#f6e2ad"],[7,13,"#d4b46e"],[14,15,"#f6e2ad"]]),
  terra: textura("#b98a52", [[1,2,"#9c7140"],[6,4,"#9c7140"],[12,2,"#cfa169"],[3,10,"#cfa169"],[9,8,"#9c7140"],[14,11,"#9c7140"],[6,14,"#9c7140"],[11,15,"#cfa169"]]),
  agua: textura("#2f7fd0", [], [
    [2,3],[10,9],[5,13],[12,2]
  ].map(([x,y]) => `<rect x="${x}" y="${y}" width="1" height="1" fill="#7cc2f5"/><rect x="${x+1}" y="${y+1}" width="2" height="1" fill="#7cc2f5"/><rect x="${x+3}" y="${y}" width="1" height="1" fill="#7cc2f5"/>`).join("")),
  ponte: textura("#8a5a2e", [], [0,4,8,12].map((y) =>
    `<rect y="${y}" width="16" height="1" fill="#5b3a1e"/><rect x="3" y="${y+2}" width="1" height="1" fill="#5b3a1e"/><rect x="12" y="${y+2}" width="1" height="1" fill="#5b3a1e"/>`).join("") +
    `<rect width="1" height="16" fill="#3e2714"/><rect x="15" width="1" height="16" fill="#3e2714"/>`),
};
Object.entries(TEX).forEach(([k, v]) => document.documentElement.style.setProperty(`--tx-${k}`, `url("${v}")`));

// =========================================================
// 2. Constantes vindas do Main.java
// =========================================================
const VAZIO = "🀆";

// Map.of("Saúde","🫀","Comida","🥟","Dindin","💎","Arma","⚔️","Especiais","🔮")
const elementos = {
  "Saúde":     { emoji: "🫀", sprite: "img/medkit.png",      nome: "Medkit",             efeito: "+25 vida" },
  "Comida":    { emoji: "🥟", sprite: SPR.comida,            nome: "Pastel",             efeito: "+5 vida" },
  "Dindin":    { emoji: "💎", sprite: "img/moeda.png",       nome: "Moeda",              efeito: "+15 moedas" },
  "Arma":      { emoji: "⚔️", sprite: SPR.espada,            nome: "Espada",             efeito: "defende 1 ataque" },
  "Especiais": { emoji: "🔮", sprite: "img/coracao_azul.png", nome: "Coração de Nicolau", efeito: "revela o mapa, +10 XP" },
};

// new Inimigo(nome, dano)
const INIMIGOS = {
  "Gaspar": { dano: 25, sprite: "img/gaspar.gif" },
  "Gato":   { dano: 15, sprite: "img/gato.png" },
};

const FALAS_GABI = [
  "Gabi: Pastel cura pouco, mas ajuda!",
  "Gabi: Com uma espada, o Gaspar não te machuca.",
  "Gabi: O coração azul mostra o caminho.",
  "Gabi: Os gatos pretos vivem perto das árvores.",
  "Gabi: Trilhas de terra cruzam o lago por pontes.",
];

const BLOQUEIA = new Set(["arvore", "pinheiro", "pedra", "arbusto", "lirio"]);
const CHUNK = 8;            // cada pedaço do mundo é um Mapa 8x8
const COLS = 15, LINS = 11; // tamanho da tela em casas
const VISAO = 4.5;          // raio de visão do jogador

// =========================================================
// 3. Random (java.util.Random com semente)
// =========================================================
class Random {
  constructor(semente) { this.s = semente >>> 0; }
  nextInt(n) {
    let t = (this.s = (this.s + 0x6d2b79f5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * n);
  }
}

function hash(x, y, s) {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 982451653)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return h >>> 0;
}
const hash01 = (x, y, s) => hash(x, y, s) / 4294967296;

function ruido(x, y, s) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash01(xi, yi, s), b = hash01(xi + 1, yi, s);
  const c = hash01(xi, yi + 1, s), d = hash01(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y, s) {
  let total = 0, amp = 1, freq = 1, soma = 0;
  for (let i = 0; i < 4; i++) {
    total += ruido(x * freq, y * freq, s + i * 101) * amp;
    soma += amp; amp *= 0.5; freq *= 2;
  }
  return total / soma;
}

// =========================================================
// 4. Classes traduzidas do Java
// =========================================================

// ---------- Personagen.java ----------
class Personagen {
  #vida = 100;
  #xp = 0;
  #moedas = 0;

  constructor(nome) {
    this.nome = nome;
    this.temArma = false;
    this.estavivo = true;
    this.Pos_X = 0;
    this.Pos_Y = 0;
  }
  getVida() { return this.#vida; }
  setVida(vida) {
    this.#vida = Math.max(0, Math.min(100, vida));
    if (this.#vida === 0) this.estavivo = false;
  }
  getXp() { return this.#xp; }
  setXp(xp) { this.#xp = xp; }
  getMoedas() { return this.#moedas; }
  setMoedas(moedas) { this.#moedas = moedas; }

  // Com arma: defende e ganha XP (dano * 0.5). Sem arma: perde vida.
  defender(dano) {
    if (this.temArma) {
      this.setXp(this.getXp() + dano * 0.5);
      this.temArma = false; // a espada quebra ao defender
      return "Defendeu!";
    }
    this.setVida(this.getVida() - dano);
    return "Perdeu vida";
  }

  posicionarPlayer(x, y) {
    this.Pos_X = x;
    this.Pos_Y = y;
  }
}

// ---------- Inimigo.java ----------
class Inimigo {
  constructor(nome, dano) {
    this.nome = nome;
    this.dano = dano;
  }
  atacar(personagen) {
    return personagen.defender(this.dano);
  }
}

// ---------- item.java ----------
class Item {
  static itens = ["Arma", "Comida", "Dindin", "Saúde", "Especiais"];

  constructor(tipo) {
    this.tipo = Item.itens.includes(tipo) ? tipo : null;
  }
  pegouArma(p)   { p.temArma = true; }
  PegouComida(p) { p.setVida(p.getVida() + 5); }
  Saude(p)       { p.setVida(p.getVida() + 25); }
  Dinheiro(p)    { p.setMoedas(p.getMoedas() + 15); }
  Especiais(p)   { p.setXp(p.getXp() + 10); }

  usar(p) {
    switch (this.tipo) {
      case "Arma":      this.pegouArma(p); break;
      case "Comida":    this.PegouComida(p); break;
      case "Saúde":     this.Saude(p); break;
      case "Dindin":    this.Dinheiro(p); break;
      case "Especiais": this.Especiais(p); break;
    }
  }
}

// ---------- Mapa.java ----------
class Mapa {
  criartabuleiro(linha, coluna) {
    return Array.from({ length: linha }, () => Array(coluna).fill(VAZIO));
  }
  // Igual ao Java: vai de 0 até quantidade (inclusive) e pode sobrescrever.
  posicionarElementos(tipoElemento, quantidade, random, tabuleiro) {
    const linhas = tabuleiro.length, colunas = tabuleiro[0].length;
    for (let i = 0; i <= quantidade; i++) {
      const x = random.nextInt(linhas);
      const y = random.nextInt(colunas);
      tabuleiro[x][y] = tipoElemento;
    }
  }
}

// =========================================================
// 5. Mundo procedural
// =========================================================
class Mundo {
  constructor(semente) {
    this.semente = semente;
    this.mapa = new Mapa();
    this.chunks = new Map();   // "cx,cy" -> tabuleiro 8x8 de itens
    this.criaturas = [];       // inimigos e Gabi andando pelo mundo
    this.explorado = new Set();
    this.cacheTerreno = new Map();
  }

  // Terreno: lago, areia, grama, floresta, pedras, trilhas e pontes
  terreno(x, y) {
    const k = x + "," + y;
    let t = this.cacheTerreno.get(k);
    if (t) return t;
    const s = this.semente;
    const altura = fbm(x / 16, y / 16, s);
    const mato = fbm(x / 10 + 300, y / 10 + 300, s + 7);
    const trilha = Math.abs(ruido(x / 20, y / 20, s + 13) - 0.5) < 0.022;
    const r = hash01(x, y, s + 99);
    const perto = x * x + y * y <= 8; // área inicial livre

    let chao = "grama", decor = null;
    if (altura < 0.35 && !perto) {
      chao = trilha ? "ponte" : "agua";
      if (!trilha && r < 0.05) decor = "lirio";
    } else if (altura < 0.39 && !perto) {
      chao = "areia";
      if (r < 0.04) decor = "pedra";
    } else if (trilha) {
      chao = "terra";
    } else {
      if (mato > 0.6) chao = "floresta";
      if (perto) {
        if (r < 0.15) decor = "flores";
      } else if (mato > 0.6) {
        decor = r < 0.38 ? (hash01(x, y, s + 5) < 0.5 ? "pinheiro" : "arvore") : r < 0.46 ? "arbusto" : r < 0.53 ? "cogumelo" : null;
      } else if (altura > 0.66) {
        decor = r < 0.3 ? "pedra" : r < 0.36 ? "flores" : null;
      } else {
        decor = r < 0.04 ? "arvore" : r < 0.07 ? "arbusto" : r < 0.14 ? "flores" : r < 0.16 ? "cogumelo" : r < 0.17 ? "pedra" : null;
      }
    }
    t = { chao, decor };
    this.cacheTerreno.set(k, t);
    return t;
  }

  bloqueado(x, y) {
    const t = this.terreno(x, y);
    return t.chao === "agua" || BLOQUEIA.has(t.decor);
  }

  // Cada chunk 8x8 é montado como no Main.java:
  // criartabuleiro + posicionarElementos para cada tipo do dicionário.
  chunk(cx, cy) {
    const k = cx + "," + cy;
    if (this.chunks.has(k)) return this.chunks.get(k);

    const random = new Random(hash(cx, cy, this.semente));
    const tabuleiro = this.mapa.criartabuleiro(CHUNK, CHUNK);
    // moedas e curas mais raras: 1 moeda garantida e uma 2ª só às vezes
    this.mapa.posicionarElementos("Dindin", 0, random, tabuleiro);
    if (random.nextInt(100) < 35) this.mapa.posicionarElementos("Dindin", 0, random, tabuleiro);
    if (random.nextInt(100) < 55) this.mapa.posicionarElementos("Comida", 0, random, tabuleiro);
    if (random.nextInt(100) < 18) this.mapa.posicionarElementos("Saúde", 0, random, tabuleiro);
    if (random.nextInt(100) < 30) this.mapa.posicionarElementos("Arma", 0, random, tabuleiro);
    if (random.nextInt(100) < 12) this.mapa.posicionarElementos("Especiais", 0, random, tabuleiro);

    // itens que caíram em água, árvore ou pedra somem
    for (let ly = 0; ly < CHUNK; ly++)
      for (let lx = 0; lx < CHUNK; lx++)
        if (tabuleiro[ly][lx] !== VAZIO && this.bloqueado(cx * CHUNK + lx, cy * CHUNK + ly)) tabuleiro[ly][lx] = VAZIO;

    const inicio = cx === 0 && cy === 0;
    if (inicio) tabuleiro[0][0] = VAZIO;
    const nascer = (tipo) => {
      for (let tentativa = 0; tentativa < 6; tentativa++) {
        const x = cx * CHUNK + random.nextInt(CHUNK), y = cy * CHUNK + random.nextInt(CHUNK);
        if (!this.bloqueado(x, y) && !this.criaturaEm(x, y)) {
          this.criaturas.push({ tipo, x, y });
          return;
        }
      }
    };
    if (!inicio) {
      // mais inimigos espalhados pelo mapa
      if (random.nextInt(100) < 60) nascer("Gato");
      if (random.nextInt(100) < 25) nascer("Gato");
      if (random.nextInt(100) < 35) nascer("Gaspar");
      if (random.nextInt(100) < 8) nascer("Gabi");
    }
    this.chunks.set(k, tabuleiro);
    return tabuleiro;
  }

  item(x, y) {
    const cx = Math.floor(x / CHUNK), cy = Math.floor(y / CHUNK);
    return this.chunk(cx, cy)[y - cy * CHUNK][x - cx * CHUNK];
  }
  removerItem(x, y) {
    const cx = Math.floor(x / CHUNK), cy = Math.floor(y / CHUNK);
    this.chunk(cx, cy)[y - cy * CHUNK][x - cx * CHUNK] = VAZIO;
  }
  criaturaEm(x, y) {
    return this.criaturas.find((c) => c.x === x && c.y === y);
  }
  garantirChunks(x, y, raio) {
    const c0x = Math.floor((x - raio) / CHUNK), c1x = Math.floor((x + raio) / CHUNK);
    const c0y = Math.floor((y - raio) / CHUNK), c1y = Math.floor((y + raio) / CHUNK);
    for (let cy = c0y; cy <= c1y; cy++)
      for (let cx = c0x; cx <= c1x; cx++) this.chunk(cx, cy);
  }
  revelar(x, y, raio) {
    const r = Math.ceil(raio);
    for (let dy = -r; dy <= r; dy++)
      for (let dx = -r; dx <= r; dx++)
        if (dx * dx + dy * dy <= raio * raio) this.explorado.add(`${x + dx},${y + dy}`);
  }
}

// =========================================================
// 6. Jogo (o laço do Main.java, agora por eventos)
// =========================================================
const $ = (id) => document.getElementById(id);
const el = {
  viewport: $("viewport"), mundo: $("mundo"), jogador: $("jogador"), flutuantes: $("flutuantes"),
  posX: $("posX"), posY: $("posY"), barraVida: $("barraVida"), vida: $("vida"),
  moedas: $("moedas"), xp: $("xp"), arma: $("arma"), iconeArma: $("iconeArma"),
  explorados: $("explorados"), minimapa: $("minimapa"), legenda: $("legenda"), log: $("log"),
  telaInicio: $("telaInicio"), telaFim: $("telaFim"),
};

let player, mundo, rodando = false, ultimoPasso = 0, ultimaMsg = "", celulas = [];

const NOMES_CENARIO = {
  arvore: "Uma árvore", pinheiro: "Um pinheiro", pedra: "Uma pedra",
  arbusto: "Um arbusto", lirio: "Uma vitória-régia", agua: "O lago",
};

// Confere se dá para sair do ponto inicial: anda pelo mundo a partir
// de (0,0) e precisa alcançar uma casa longe dali.
function mundoAberto(m) {
  const vistos = new Set(["0,0"]), fila = [[0, 0]];
  while (fila.length && vistos.size < 4000) {
    const [x, y] = fila.shift();
    if (Math.abs(x) + Math.abs(y) >= 40) return true;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const k = `${x + dx},${y + dy}`;
      if (!vistos.has(k) && !m.bloqueado(x + dx, y + dy)) { vistos.add(k); fila.push([x + dx, y + dy]); }
    }
  }
  return false;
}

function novoJogo() {
  fecharLoja();
  resetarPose();
  player = new Personagen("Shedlesky");
  do { mundo = new Mundo((Math.random() * 1e9) | 0); } while (!mundoAberto(mundo));
  player.posicionarPlayer(0, 0);
  mundo.garantirChunks(0, 0, 12);
  mundo.revelar(0, 0, VISAO);
  el.log.innerHTML = "";
  ultimaMsg = "";
  escrever(`${player.nome} entrou no jardim mágico.`);
  escrever("Explore e junte o que achar pelo caminho.", "info");
  montarMundo();
  desenhar(0, 0);
  rodando = true;
}

// grade fixa de casas (com 1 de margem para a animação de deslizar)
function montarMundo() {
  el.mundo.innerHTML = "";
  celulas = [];
  for (let j = 0; j < LINS + 2; j++)
    for (let i = 0; i < COLS + 2; i++) {
      const casa = document.createElement("div");
      casa.className = "casa";
      casa.dataset.i = i - 1;
      casa.dataset.j = j - 1;
      el.mundo.appendChild(casa);
      celulas.push(casa);
    }
}

function spriteHtml(src, classe = "") {
  return `<img class="sprite ${classe}" src="${src}" alt="" draggable="false">`;
}

function desenhar(dx, dy) {
  const px = player.Pos_X, py = player.Pos_Y;
  const ox = px - Math.floor(COLS / 2), oy = py - Math.floor(LINS / 2);
  mundo.garantirChunks(px, py, 12);

  celulas.forEach((casa) => {
    const x = ox + +casa.dataset.i, y = oy + +casa.dataset.j;
    const k = `${x},${y}`;
    const dist2 = (x - px) ** 2 + (y - py) ** 2;
    const visivel = dist2 <= VISAO * VISAO;
    const lembrado = mundo.explorado.has(k);

    if (!lembrado) {
      casa.className = "casa nevoa";
      casa.innerHTML = "";
      return;
    }
    const t = mundo.terreno(x, y);
    let html = "";
    if (t.decor) html += spriteHtml(SPR[t.decor], "decor " + t.decor);
    const it = mundo.item(x, y);
    if (it !== VAZIO) html += spriteHtml(elementos[it].sprite, "item");
    if (visivel) {
      const c = mundo.criaturaEm(x, y);
      if (c) html += spriteHtml(INIMIGOS[c.tipo]?.sprite || "img/gabi.png", c.tipo === "Gabi" ? "npc" : "inimigo");
    }
    casa.className = `casa chao-${t.chao}${visivel ? "" : " lembrado"}`;
    casa.innerHTML = html;
  });

  // desliza o mundo do lugar antigo para o novo
  el.mundo.style.transition = "none";
  el.mundo.style.setProperty("--dx", dx);
  el.mundo.style.setProperty("--dy", dy);
  void el.mundo.offsetWidth;
  el.mundo.style.transition = "";
  el.mundo.style.setProperty("--dx", 0);
  el.mundo.style.setProperty("--dy", 0);

  atualizarHud();
  desenharMinimapa();
}

function atualizarHud() {
  el.posX.textContent = player.Pos_X;
  el.posY.textContent = -player.Pos_Y;
  const vida = player.getVida();
  el.vida.textContent = vida;
  el.barraVida.setAttribute("aria-valuenow", vida);
  el.barraVida.innerHTML = Array.from({ length: 10 }, (_, i) =>
    `<i class="${i < Math.ceil(vida / 10) ? (vida <= 30 ? "cheio baixo" : "cheio") : ""}"></i>`).join("");
  el.moedas.textContent = player.getMoedas();
  el.xp.textContent = player.getXp();
  el.arma.textContent = player.temArma ? "Sim" : "Não";
  el.arma.classList.toggle("ativo", player.temArma);
  el.iconeArma.classList.toggle("apagado", !player.temArma);
  el.explorados.textContent = mundo.explorado.size;
}

const CORES_MINI = {
  grama: "#3f9b3a", floresta: "#2b6b2a", areia: "#e9cf8c", terra: "#b98a52",
  agua: "#2f7fd0", ponte: "#8a5a2e",
};
function desenharMinimapa() {
  const ctx = el.minimapa.getContext("2d");
  const N = 50, T = 3;
  ctx.fillStyle = "#0b0f0c";
  ctx.fillRect(0, 0, 150, 150);
  const ox = player.Pos_X - N / 2, oy = player.Pos_Y - N / 2;
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const x = ox + i, y = oy + j;
      if (!mundo.explorado.has(`${x},${y}`)) continue;
      const t = mundo.terreno(x, y);
      ctx.fillStyle = BLOQUEIA.has(t.decor) && t.chao !== "agua" ? (t.decor === "pedra" ? "#9aa3ad" : "#1f5a2c") : CORES_MINI[t.chao];
      ctx.fillRect(i * T, j * T, T, T);
      const it = mundo.item(x, y);
      if (it === "Dindin") { ctx.fillStyle = "#ffd61f"; ctx.fillRect(i * T, j * T, T, T); }
      else if (it !== VAZIO) { ctx.fillStyle = "#ffffff"; ctx.fillRect(i * T + 1, j * T + 1, 1, 1); }
    }
  ctx.fillStyle = "#e8272b";
  ctx.fillRect((N / 2) * T - 1, (N / 2) * T - 1, T + 2, T + 2);
}

function escrever(texto, tipo = "") {
  const li = document.createElement("li");
  li.textContent = texto;
  if (tipo) li.className = tipo;
  el.log.prepend(li);
  while (el.log.children.length > 8) el.log.lastChild.remove();
}
function avisar(texto) { // evita repetir a mesma mensagem ao bater na parede
  if (texto !== ultimaMsg) escrever(texto, "info");
  ultimaMsg = texto;
}

function flutuar(texto, tipo) {
  const f = document.createElement("span");
  f.className = `flutuante ${tipo}`;
  f.textContent = texto;
  el.flutuantes.appendChild(f);
  f.addEventListener("animationend", () => f.remove());
}

function tremer() {
  el.viewport.classList.remove("treme");
  void el.viewport.offsetWidth;
  el.viewport.classList.add("treme");
}

// Encontro com inimigo: Inimigo.atacar -> Personagen.defender
function encontro(criatura) {
  const inimigo = new Inimigo(criatura.tipo, INIMIGOS[criatura.tipo].dano);
  const resultado = inimigo.atacar(player);
  if (resultado === "Defendeu!") {
    escrever(`${inimigo.nome} atacou. Defendeu! +${inimigo.dano * 0.5} XP. A espada quebrou.`, "bom");
    flutuar(`+${inimigo.dano * 0.5} XP`, "xp");
    comemorar(COR_FESTA.defesa);
    mundo.criaturas.splice(mundo.criaturas.indexOf(criatura), 1);
  } else {
    escrever(`${inimigo.nome} atacou. Perdeu ${inimigo.dano} de vida.`, "ruim");
    flutuar(`-${inimigo.dano}`, "dano");
    tremer();
    // o inimigo foge para longe depois de atacar
    criatura.fugindo = 10;
  }
  ultimaMsg = "";
}

// =========================================================
// Animações do Shedlesky (figuras novas da pasta figurasCatarina)
// =========================================================
const POSES = {
  frente: "img/shed_frente.png",
  lado:   { dir: "img/shed_lado_dir.png", esq: "img/shed_lado_esq.png" },
  anda:   { dir: "img/shed_anda_dir.png", esq: "img/shed_anda_esq.png" },
  moeda:  "img/shed_moeda.png",
};
// carrega tudo antes para a troca de quadro não piscar
[POSES.frente, POSES.moeda, ...Object.values(POSES.lado), ...Object.values(POSES.anda)]
  .forEach((src) => { new Image().src = src; });

const pose = { lado: null, passo: false, comemorando: false, tAssenta: 0, tParado: 0, tFesta: 0 };
const jogadorImg = () => el.jogador.querySelector("img");

function mostrarPose(src) {
  const img = jogadorImg();
  if (!img.src.endsWith(src)) img.src = src;
}
function poseParada() {
  return pose.lado ? POSES.lado[pose.lado] : POSES.frente;
}

// vira para a direção do movimento: direita/esquerda de lado, para cima ou para baixo de frente
function virar(dx, dy) {
  if (dx) pose.lado = dx > 0 ? "dir" : "esq";
  else if (dy) pose.lado = null;
  if (!pose.comemorando) mostrarPose(poseParada());
}

// cada passo alterna "andando" e "parado de lado", formando o ciclo de caminhada
function animarPasso() {
  clearTimeout(pose.tAssenta);
  clearTimeout(pose.tParado);
  if (!pose.comemorando) {
    pose.passo = !pose.passo;
    if (pose.lado && pose.passo) {
      mostrarPose(POSES.anda[pose.lado]);
      pose.tAssenta = setTimeout(() => { if (!pose.comemorando) mostrarPose(poseParada()); }, 170);
    } else {
      mostrarPose(poseParada());
    }
  }
  // parado por um tempo, volta a olhar para a frente
  pose.tParado = setTimeout(() => {
    pose.lado = null;
    if (!pose.comemorando) mostrarPose(POSES.frente);
  }, 2500);
}

// cor do brilho de cada coisa boa
const COR_FESTA = {
  Dindin: "#ffd61f", Comida: "#c8ff8a", "Saúde": "#ff9ecf",
  Arma: "#dfe9ff", Especiais: "#2a8fe0", defesa: "#b48cff",
};

// coisa boa: carinha feliz com coraçõezinhos, pulinho e brilho colorido
function comemorar(cor = COR_FESTA.Dindin) {
  clearTimeout(pose.tFesta);
  clearTimeout(pose.tAssenta);
  pose.comemorando = true;
  el.jogador.style.setProperty("--brilho", cor);
  mostrarPose(POSES.moeda);
  el.jogador.classList.remove("festa"); void el.jogador.offsetWidth; el.jogador.classList.add("festa");
  pose.tFesta = setTimeout(() => {
    pose.comemorando = false;
    mostrarPose(poseParada());
  }, 1200);
}

function resetarPose() {
  clearTimeout(pose.tAssenta); clearTimeout(pose.tParado); clearTimeout(pose.tFesta);
  Object.assign(pose, { lado: null, passo: false, comemorando: false });
  mostrarPose(POSES.frente);
}

function pegarItem(x, y) {
  const tipo = mundo.item(x, y);
  if (tipo === VAZIO) return;
  const item = new Item(tipo);
  item.usar(player);
  const info = elementos[tipo];
  escrever(`${info.emoji} Pegou ${info.nome}: ${info.efeito}.`, tipo === "Arma" ? "info" : "bom");
  flutuar(info.efeito.split(",")[0], tipo === "Dindin" ? "moeda" : tipo === "Especiais" ? "xp" : "cura");
  if (tipo === "Especiais") {
    mundo.garantirChunks(x, y, 14);
    mundo.revelar(x, y, 11);
    escrever("O coração azul brilhou e revelou o caminho.", "info");
  }
  comemorar(COR_FESTA[tipo]);
  mundo.removerItem(x, y);
  ultimaMsg = "";
}

function moverCriaturas() {
  const px = player.Pos_X, py = player.Pos_Y;
  for (const c of [...mundo.criaturas]) {
    if (c.tipo === "Gabi") continue;
    const dist = Math.abs(c.x - px) + Math.abs(c.y - py);
    if (dist > 14) continue;
    const r = Math.random();
    let mx = 0, my = 0;
    if (c.fugindo > 0) {
      c.fugindo--;
      if (Math.abs(c.x - px) >= Math.abs(c.y - py)) mx = Math.sign(c.x - px) || 1; else my = Math.sign(c.y - py) || 1;
    } else if (dist <= 4 && r < 0.45) {
      if (Math.abs(px - c.x) > Math.abs(py - c.y)) mx = Math.sign(px - c.x); else my = Math.sign(py - c.y);
    } else if (r < 0.3) {
      [mx, my] = [[1, 0], [-1, 0], [0, 1], [0, -1]][Math.floor(Math.random() * 4)];
    }
    if (!mx && !my) continue;
    const nx = c.x + mx, ny = c.y + my;
    if (nx === px && ny === py) { if (!c.fugindo) encontro(c); continue; }
    if (mundo.bloqueado(nx, ny) || mundo.criaturaEm(nx, ny)) continue;
    c.x = nx; c.y = ny;
  }
}

function mover(dx, dy) {
  if (!rodando || lojaAberta) return;
  virar(dx, dy);
  const x = player.Pos_X + dx, y = player.Pos_Y + dy;

  const t = mundo.terreno(x, y);
  if (mundo.bloqueado(x, y)) {
    avisar(`${NOMES_CENARIO[t.decor] || NOMES_CENARIO[t.chao]} bloqueia o caminho.`);
    el.jogador.classList.remove("bate"); void el.jogador.offsetWidth; el.jogador.classList.add("bate");
    return;
  }
  const c = mundo.criaturaEm(x, y);
  if (c?.tipo === "Gabi") {
    abrirLoja();
    return;
  }
  if (c) encontro(c);

  player.posicionarPlayer(x, y);
  animarPasso();
  mundo.revelar(x, y, VISAO);
  pegarItem(x, y);
  if (player.estavivo) moverCriaturas();
  desenhar(dx, dy);
  if (!player.estavivo) terminar();
}

// =========================================================
// Loja da Gabi: troca moedas por itens do dicionário elementos.
// O efeito vem dos métodos da classe Item (item.java).
// =========================================================
const LOJA = [
  { tipo: "Arma",   preco: 60 },
  { tipo: "Comida", preco: 15 },
  { tipo: "Saúde",  preco: 45 },
];
let lojaAberta = false;

function motivoBloqueio(produto) {
  if (produto.tipo === "Arma" && player.temArma) return "Já tem espada";
  if (produto.tipo !== "Arma" && player.getVida() >= 100) return "Vida cheia";
  if (player.getMoedas() < produto.preco) return "Faltam moedas";
  return "";
}

function desenharLoja() {
  $("lojaMoedas").textContent = player.getMoedas();
  $("produtos").innerHTML = LOJA.map((p, i) => {
    const info = elementos[p.tipo];
    const bloqueio = motivoBloqueio(p);
    return `<li class="produto">
      <img src="${info.sprite}" alt="">
      <div><span class="produto-nome">${info.nome}</span><em>${info.efeito}</em></div>
      <button class="comprar" type="button" data-i="${i}" ${bloqueio ? "disabled" : ""}>
        <span><img src="img/moeda.png" alt="">${p.preco}</span>
        <small>${bloqueio || `Comprar [${i + 1}]`}</small>
      </button>
    </li>`;
  }).join("");
}

function abrirLoja() {
  lojaAberta = true;
  $("lojaFala").textContent = FALAS_GABI[Math.floor(Math.random() * FALAS_GABI.length)].replace("Gabi: ", "");
  desenharLoja();
  $("telaLoja").classList.remove("escondido");
  $("btnSairLoja").focus();
  escrever("Gabi abriu a loja.", "fala");
  ultimaMsg = "";
}

let compraFeita = null; // o que foi comprado nesta visita à loja
function fecharLoja() {
  lojaAberta = false;
  $("telaLoja").classList.add("escondido");
  // sai da loja feliz com a compra
  if (compraFeita && player.estavivo) comemorar(COR_FESTA[compraFeita]);
  compraFeita = null;
}

function comprar(i) {
  const produto = LOJA[i];
  if (!produto || motivoBloqueio(produto)) return;
  player.setMoedas(player.getMoedas() - produto.preco);
  new Item(produto.tipo).usar(player);
  const info = elementos[produto.tipo];
  escrever(`Comprou ${info.nome} por ${produto.preco} moedas: ${info.efeito}.`, "bom");
  flutuar(info.efeito, "cura");
  $("lojaFala").textContent = `Boa escolha! ${info.nome} é seu.`;
  compraFeita = produto.tipo;
  atualizarHud();
  desenharLoja();
}

$("produtos").addEventListener("click", (e) => {
  const b = e.target.closest(".comprar");
  if (b) comprar(+b.dataset.i);
});
$("btnSairLoja").addEventListener("click", fecharLoja);

function terminar() {
  rodando = false;
  const recordeAntigo = +localStorage.getItem("jardim-recorde") || 0;
  const pontos = player.getMoedas() + player.getXp() + mundo.explorado.size;
  if (pontos > recordeAntigo) localStorage.setItem("jardim-recorde", pontos);
  $("fimTexto").textContent = `${player.nome} ficou sem vida no jardim.`;
  $("fimResumo").innerHTML = `
    <div><img src="img/moeda.png" alt=""><span>${player.getMoedas()}</span><small>moedas</small></div>
    <div><span class="icone-xp">XP</span><span>${player.getXp()}</span><small>XP</small></div>
    <div><img src="img/mapa.png" alt=""><span>${mundo.explorado.size}</span><small>casas vistas</small></div>`;
  $("recorde").textContent = pontos > recordeAntigo
    ? `Novo recorde: ${pontos} pontos!`
    : `Pontos: ${pontos} · Recorde: ${recordeAntigo}`;
  setTimeout(() => { el.telaFim.classList.remove("escondido"); $("btnDeNovo").focus(); }, 800);
}

// =========================================================
// 7. Controles
// =========================================================
const DIRECOES = {
  ArrowUp: [0, -1], KeyW: [0, -1], cima: [0, -1],
  ArrowDown: [0, 1], KeyS: [0, 1], baixo: [0, 1],
  ArrowLeft: [-1, 0], KeyA: [-1, 0], esquerda: [-1, 0],
  ArrowRight: [1, 0], KeyD: [1, 0], direita: [1, 0],
};

function passo(dir) {
  const agora = performance.now();
  if (agora - ultimoPasso < 110) return;
  ultimoPasso = agora;
  mover(dir[0], dir[1]);
}

document.addEventListener("keydown", (e) => {
  if (lojaAberta) {
    if (e.code === "Escape") fecharLoja();
    const n = { Digit1: 0, Digit2: 1, Digit3: 2, Numpad1: 0, Numpad2: 1, Numpad3: 2 }[e.code];
    if (n !== undefined) comprar(n);
    return;
  }
  const d = DIRECOES[e.code];
  if (d && rodando) { e.preventDefault(); passo(d); }
  if (e.code === "Enter" && !el.telaInicio.classList.contains("escondido")) $("btnComecar").click();
});

document.querySelectorAll(".dpad button").forEach((b) => {
  let repetir;
  const parar = () => clearInterval(repetir);
  b.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    passo(DIRECOES[b.dataset.dir]);
    repetir = setInterval(() => passo(DIRECOES[b.dataset.dir]), 140);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => b.addEventListener(ev, parar));
});

// clique no mapa: dá um passo na direção do clique
el.viewport.addEventListener("click", (e) => {
  if (!rodando || lojaAberta) return;
  const r = el.viewport.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
  const meio = r.width / COLS / 2;
  if (Math.abs(dx) < meio && Math.abs(dy) < meio) return;
  passo(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]);
});

$("btnComecar").addEventListener("click", () => {
  el.telaInicio.classList.add("escondido");
  novoJogo();
});
$("btnDeNovo").addEventListener("click", () => {
  el.telaFim.classList.add("escondido");
  novoJogo();
});

// legenda fixa
el.legenda.innerHTML =
  Object.entries(elementos).map(([chave, e]) =>
    `<li><img src="${e.sprite}" alt=""><span>${chave} <b>${e.emoji}</b></span><em>${e.efeito}</em></li>`).join("") +
  Object.entries(INIMIGOS).map(([nome, i]) =>
    `<li class="perigo"><img src="${i.sprite}" alt=""><span>${nome}</span><em>-${i.dano} vida</em></li>`).join("") +
  `<li class="amiga"><img src="img/gabi.png" alt=""><span>Gabi</span><em>loja de itens</em></li>`;
el.iconeArma.src = SPR.espada;
