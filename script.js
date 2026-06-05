// ============================================================
//  CineLog — script.js
//  Lógica CRUD para lista de filmes assistidos
// ============================================================

// ---------- Estado ----------
var filmes = [
  "2001: Uma Odisseia no Espaço (1968)",
  "Clube da Luta (1999)",
  "Parasita (2019)"
];

var USUARIO_CORRETO = "aluno";
var SENHA_CORRETA   = "fiap2025";

// ---------- LOGIN ----------

function fazerLogin() {
  var usuario = document.getElementById("input-user").value;
  var senha    = document.getElementById("input-pass").value;

  var erroUser = document.getElementById("error-user");
  var erroPass = document.getElementById("error-pass");
  var erroGeral = document.getElementById("login-error");

  // Oculta erros anteriores
  erroUser.classList.add("hidden");
  erroPass.classList.add("hidden");
  erroGeral.classList.add("hidden");

  // Validação de campos vazios
  var temErro = false;

  if (usuario.trim() === "") {
    erroUser.classList.remove("hidden");
    temErro = true;
  }

  if (senha.trim() === "") {
    erroPass.classList.remove("hidden");
    temErro = true;
  }

  if (temErro) {
    return;
  }

  // Validação de credenciais
  if (usuario === USUARIO_CORRETO && senha === SENHA_CORRETA) {
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("main-screen").classList.remove("hidden");
    renderizarLista();
  } else {
    erroGeral.classList.remove("hidden");
  }
}

function fazerLogout() {
  document.getElementById("main-screen").classList.add("hidden");
  document.getElementById("login-screen").classList.remove("hidden");
  document.getElementById("input-user").value = "";
  document.getElementById("input-pass").value = "";
  document.getElementById("login-error").classList.add("hidden");
}

// Permite login ao pressionar Enter nos campos de login
document.getElementById("input-user").addEventListener("keydown", function (e) {
  if (e.key === "Enter") { fazerLogin(); }
});
document.getElementById("input-pass").addEventListener("keydown", function (e) {
  if (e.key === "Enter") { fazerLogin(); }
});

// ---------- CRUD ----------

function obterInputFilme() {
  return document.getElementById("input-filme").value.trim();
}

function limparInputFilme() {
  document.getElementById("input-filme").value = "";
}

function mostrarErroAdd() {
  document.getElementById("add-error").classList.remove("hidden");
}

function ocultarErroAdd() {
  document.getElementById("add-error").classList.add("hidden");
}

function adicionarNoFim() {
  var nome = obterInputFilme();
  ocultarErroAdd();

  if (nome === "") {
    mostrarErroAdd();
    return;
  }

  filmes.push(nome);
  limparInputFilme();
  renderizarLista();
}

function adicionarNoInicio() {
  var nome = obterInputFilme();
  ocultarErroAdd();

  if (nome === "") {
    mostrarErroAdd();
    return;
  }

  filmes.unshift(nome);
  limparInputFilme();
  renderizarLista();
}

function removerFilme(indice) {
  // Remoção por índice (posição), não por valor
  filmes.splice(indice, 1);
  renderizarLista();
}

function editarFilme(indice) {
  var novoNome = prompt("Editar filme:", filmes[indice]);

  // Cancela se o usuário pressionou Cancelar (null) ou deixou vazio
  if (novoNome === null || novoNome.trim() === "") {
    return; // Item original permanece inalterado
  }

  filmes[indice] = novoNome.trim();
  renderizarLista();
}

// ---------- RENDERIZAÇÃO ----------

function renderizarLista() {
  var ul = document.getElementById("lista-filmes");
  var badge = document.getElementById("count-badge");

  ul.innerHTML = "";
  badge.textContent = filmes.length;

  for (var i = 0; i < filmes.length; i++) {
    var li = criarItemLista(i);
    ul.appendChild(li);
  }
}

function criarItemLista(indice) {
  var li = document.createElement("li");
  li.className = "filme-item";

  // Número de posição
  var num = document.createElement("span");
  num.className = "item-num";
  num.textContent = indice + 1;

  // Texto do filme
  var texto = document.createElement("span");
  texto.className = "item-texto";
  texto.textContent = filmes[indice];

  // Ações
  var acoes = document.createElement("div");
  acoes.className = "item-acoes";

  var btnEditar = document.createElement("button");
  btnEditar.className = "btn-editar";
  btnEditar.textContent = "✏ Editar";
  btnEditar.setAttribute("data-indice", indice);
  btnEditar.onclick = function () {
    editarFilme(parseInt(this.getAttribute("data-indice")));
  };

  var btnRemover = document.createElement("button");
  btnRemover.className = "btn-remover";
  btnRemover.textContent = "✕ Remover";
  btnRemover.setAttribute("data-indice", indice);
  btnRemover.onclick = function () {
    removerFilme(parseInt(this.getAttribute("data-indice")));
  };

  acoes.appendChild(btnEditar);
  acoes.appendChild(btnRemover);

  li.appendChild(num);
  li.appendChild(texto);
  li.appendChild(acoes);

  return li;
}

// ---------- INICIALIZAÇÃO ----------
renderizarLista();
