// Pegar telas
const login = document.getElementById("login");
const cadastro = document.getElementById("cadastro");
const menu = document.getElementById("menu");

// Botões
const btnEntrar = document.getElementById("btnEntrar");
const btnConfirmarCadastro = document.getElementById("btnConfirmarCadastro");
const voltarLinks = document.querySelectorAll(".voltar");
const opcoes = document.querySelectorAll(".opcao");

// Função de troca de tela
function mostrarTela(id) {
  [login, cadastro, menu].forEach(t => t.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");
}

// Login → vai direto para MENU
btnEntrar.addEventListener("click", () => {
  mostrarTela("menu");
});

// Cadastro → redireciona para materias.html
btnConfirmarCadastro.addEventListener("click", () => {
  window.location.href = "materia.html";
});

// Links "voltar" (login <-> cadastro)
voltarLinks.forEach(link => {
  link.addEventListener("click", () => mostrarTela(link.dataset.target));
});

// Menu → opções (por enquanto só alerta)
opcoes.forEach(opcao => {
  opcao.addEventListener("click", () => {
    alert("Você clicou em " + opcao.dataset.nome + "!");
  });
});
