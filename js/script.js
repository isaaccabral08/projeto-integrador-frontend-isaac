/* script.js - ScoutData

   PLANEJAMENTO
   Tema: estatísticas de jogadores de futebol
   Entrada: lista de jogadores (array de objetos), texto da busca, posição escolhida, formulário de cadastro
   Processamento: calcular pontos, classificar o nível, filtrar a lista e somar totais
   Saída: cards na tela, resumo da lista, indicadores do dashboard e gráfico SVG
*/

/* ---------- 1. DADOS (array de objetos, dados de exemplo) ---------- */
const jogadores = [
  { id: 1, nome: "Rafael Costa",   posicao: "ATA", gols: 18, assistencias: 6,  partidas: 24 },
  { id: 2, nome: "Bruno Lima",     posicao: "ATA", gols: 11, assistencias: 4,  partidas: 26 },
  { id: 3, nome: "Diego Alves",    posicao: "MEI", gols: 7,  assistencias: 12, partidas: 25 },
  { id: 4, nome: "Caio Mendes",    posicao: "MEI", gols: 4,  assistencias: 9,  partidas: 22 },
  { id: 5, nome: "Tiago Rocha",    posicao: "ZAG", gols: 3,  assistencias: 1,  partidas: 28 },
  { id: 6, nome: "Lucas Pires",    posicao: "LAT", gols: 2,  assistencias: 8,  partidas: 27 },
  { id: 7, nome: "Mateus Duarte",  posicao: "GOL", gols: 0,  assistencias: 0,  partidas: 24 },
  { id: 8, nome: "Pedro Nunes",    posicao: "ATA", gols: 14, assistencias: 3,  partidas: 20 }
];

/* ---------- 2. FUNÇÕES DE LÓGICA ---------- */

// Função que PROCESSA: recebe um jogador e devolve os pontos dele.
function calcularPontos(jogador) {
  // ESCOPO LOCAL: "gols" e "assistencias" só existem aqui dentro.
  // Number() converte para número de forma explícita (evita somar texto, tipo "3" + "2" = "32").
  const gols = Number(jogador.gols);
  const assistencias = Number(jogador.assistencias);
  return gols * 3 + assistencias * 2;
}

// Função que CLASSIFICA: transforma a média de pontos por partida em um nível.
function classificarNivel(media) {
  if (media >= 2) {
    return "Craque";
  } else if (media >= 1) {
    return "Destaque";
  } else {
    return "Regular";
  }
}

// switch: escolhe um texto de acordo com a sigla da posição.
function nomePosicao(sigla) {
  switch (sigla) {
    case "ATA": return "Atacante";
    case "MEI": return "Meio-campista";
    case "ZAG": return "Zagueiro";
    case "LAT": return "Lateral";
    case "GOL": return "Goleiro";
    default:    return sigla;
  }
}

// for...of com ACUMULADOR: percorre a lista somando os totais.
function somarTotais(lista) {
  let totalGols = 0;
  let totalAssistencias = 0;
  for (const jogador of lista) {
    totalGols += Number(jogador.gols);
    totalAssistencias += Number(jogador.assistencias);
  }
  return { gols: totalGols, assistencias: totalAssistencias };
}

// while: pega os "n" primeiros jogadores de uma lista já ordenada.
function pegarPrimeiros(lista, n) {
  const primeiros = [];
  let i = 0;
  while (i < n && i < lista.length) {
    primeiros.push(lista[i]);
    i++;
  }
  return primeiros;
}

/* ---------- 3. ARRAYS: map, filter e reduce ---------- */

// map: cria uma NOVA lista, onde cada jogador ganha pontos, média e nível.
function analisarJogadores(lista) {
  return lista.map(function (jogador) {
    const pontos = calcularPontos(jogador);
    const media = pontos / Number(jogador.partidas);
    return { ...jogador, pontos: pontos, media: media, nivel: classificarNivel(media) };
  });
}

// filter: fica só com quem combina com a busca e com a posição escolhida.
function filtrarJogadores(lista) {
  const texto = campoBusca.value.trim().toLowerCase();
  const posicao = filtroPosicao.value;
  return lista.filter(function (jogador) {
    const combinaNome = jogador.nome.toLowerCase().includes(texto);
    const combinaPosicao = posicao === "todas" || jogador.posicao === posicao;
    return combinaNome && combinaPosicao;
  });
}

// reduce: junta a lista inteira em UM valor (aqui, o jogador com mais pontos).
function acharMelhor(lista) {
  return lista.reduce(function (melhor, atual) {
    return atual.pontos > melhor.pontos ? atual : melhor;
  });
}

/* ---------- 4. DOM: criar elementos na página ---------- */
const campoBusca = document.getElementById("busca");
const filtroPosicao = document.getElementById("filtro-posicao");
const listaJogadores = document.getElementById("lista-jogadores");
const resumoLista = document.getElementById("resumo-lista");

// Função ajudante: cria um elemento, coloca texto (textContent é seguro) e classe.
function criarElemento(tag, texto, classe) {
  const elemento = document.createElement(tag);
  elemento.textContent = texto;
  if (classe) {
    elemento.className = classe;
  }
  return elemento;
}

function criarCard(jogador) {
  const card = document.createElement("li");
  card.className = "cartao";

  const botao = criarElemento("button", "Ver detalhes");
  botao.type = "button";
  botao.dataset.acao = "detalhes";            // marca para a delegação de eventos achar o botão
  botao.setAttribute("aria-expanded", "false");

  const detalhe = criarElemento("p", "Média: " + jogador.media.toFixed(2) + " pontos por partida. Total: " + jogador.pontos + " pontos.", "detalhe");
  detalhe.hidden = true;

  card.append(
    criarElemento("h3", jogador.nome),
    criarElemento("span", jogador.nivel, "nivel nivel-" + jogador.nivel.toLowerCase()),  // classe depende do resultado
    criarElemento("p", nomePosicao(jogador.posicao)),
    criarElemento("p", "Gols: " + jogador.gols + " | Assistências: " + jogador.assistencias + " | Partidas: " + jogador.partidas),
    botao,
    detalhe
  );
  return card;
}

// Cria um elemento SVG (SVG precisa do "namespace" próprio).
function criarSvg(tag, atributos) {
  const elemento = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const nome in atributos) {
    elemento.setAttribute(nome, atributos[nome]);
  }
  return elemento;
}

function desenharGrafico(analisados) {
  const svg = document.getElementById("grafico");
  svg.replaceChildren();
  const ordenados = [...analisados].sort(function (a, b) { return b.pontos - a.pontos; });
  const top = pegarPrimeiros(ordenados, 5);
  const maximo = Math.max(1, ...top.map(function (j) { return Math.max(j.gols, j.assistencias); }));

  svg.setAttribute("viewBox", "0 0 600 " + (top.length * 48 + 10));
  top.forEach(function (jogador, i) {
    const y = i * 48 + 10;
    const larguraGols = (jogador.gols / maximo) * 400;
    const larguraAst = (jogador.assistencias / maximo) * 400;
    const nome = criarSvg("text", { x: 0, y: y + 22, class: "graf-texto" });
    nome.textContent = jogador.nome;
    const barraGol = criarSvg("rect", { x: 130, y: y, width: larguraGols, height: 16, class: "barra-gol" });
    const barraAst = criarSvg("rect", { x: 130, y: y + 20, width: larguraAst, height: 16, class: "barra-ast" });
    const valorGol = criarSvg("text", { x: 136 + larguraGols, y: y + 13, class: "graf-texto" });
    valorGol.textContent = jogador.gols;
    const valorAst = criarSvg("text", { x: 136 + larguraAst, y: y + 33, class: "graf-texto" });
    valorAst.textContent = jogador.assistencias;
    svg.append(nome, barraGol, barraAst, valorGol, valorAst);
  });
}

/* ---------- 5. ATUALIZAR A TELA (roda no começo e a cada mudança) ---------- */
function atualizarTela() {
  const todos = analisarJogadores(jogadores);
  const visiveis = filtrarJogadores(todos);

  // cards
  listaJogadores.replaceChildren();
  for (const jogador of visiveis) {
    listaJogadores.append(criarCard(jogador));
  }

  // resumo (aria-live avisa leitores de tela)
  if (visiveis.length === 0) {
    resumoLista.textContent = "Nenhum jogador encontrado. Tente outro nome ou outra posição.";
  } else {
    resumoLista.textContent = "Mostrando " + visiveis.length + " de " + todos.length + " jogadores.";
  }

  // indicadores do dashboard
  const totais = somarTotais(todos);
  document.getElementById("kpi-jogadores").textContent = todos.length;
  document.getElementById("kpi-gols").textContent = totais.gols;
  document.getElementById("kpi-assistencias").textContent = totais.assistencias;
  document.getElementById("kpi-destaque").textContent = acharMelhor(todos).nome;

  desenharGrafico(todos);
}

/* ---------- 6. EVENTOS ---------- */

// (a) Botão hambúrguer: troca aria-expanded e abre/fecha o menu. <button> já funciona com Enter e Espaço.
const menuBotao = document.getElementById("menu-botao");
const menu = document.getElementById("menu");
menuBotao.addEventListener("click", function () {
  const aberto = menuBotao.getAttribute("aria-expanded") === "true";
  menuBotao.setAttribute("aria-expanded", String(!aberto));
  menu.classList.toggle("aberto");
});

// (b) DELEGAÇÃO: UM único "ouvinte" na lista inteira. Quando clicam em qualquer lugar dentro dela,
// descobrimos qual botão foi. Funciona até para cards criados depois (novos jogadores).
function tratarCliqueLista(evento) {
  const botao = evento.target.closest("button[data-acao='detalhes']");
  if (!botao) {
    return;   // clicou em outra coisa: ignora
  }
  const detalhe = botao.nextElementSibling;
  const estavaAberto = botao.getAttribute("aria-expanded") === "true";
  botao.setAttribute("aria-expanded", String(!estavaAberto));
  detalhe.hidden = estavaAberto;
  botao.textContent = estavaAberto ? "Ver detalhes" : "Ocultar detalhes";
}
listaJogadores.addEventListener("click", tratarCliqueLista);

// (c) Busca e filtro: "input" dispara a cada letra; "change" quando troca a opção.
campoBusca.addEventListener("input", atualizarTela);
filtroPosicao.addEventListener("change", atualizarTela);

// Cadastro: lê o formulário, cria o jogador e redesenha tudo.
const formulario = document.getElementById("form-cadastro");
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();   // impede a página de recarregar
  const dados = new FormData(formulario);
  const nome = dados.get("nome").trim();
  jogadores.push({
    id: jogadores.length + 1,
    nome: nome,
    posicao: dados.get("posicao"),
    gols: Number(dados.get("gols")),
    assistencias: Number(dados.get("assistencias")),
    partidas: Number(dados.get("partidas"))
  });
  // (e) textContent, nunca innerHTML: o que a pessoa digitou vira só texto, sem risco.
  document.getElementById("mensagem-cadastro").textContent = nome + " foi adicionado à lista.";
  formulario.reset();
  atualizarTela();
});

// Primeira vez: desenha a tela.
atualizarTela();
