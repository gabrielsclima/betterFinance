// Seleciona os botões das abas
const abaCadastrar = document.getElementById("abaCadastrar");
const abaHistorico = document.getElementById("abaHistorico");

// Seleciona as telas
const telaCadastrar = document.getElementById("telaCadastrar");
const telaHistorico = document.getElementById("telaHistorico");

// Abre a tela de cadastro
function abrirTelaCadastro() {
  telaCadastrar.classList.remove("tela-oculta");
  telaHistorico.classList.add("tela-oculta");

  abaCadastrar.classList.add("opcao-aba-ativa");
  abaHistorico.classList.remove("opcao-aba-ativa");
}

// Abre a tela de histórico
function abrirTelaHistorico() {
  telaHistorico.classList.remove("tela-oculta");
  telaCadastrar.classList.add("tela-oculta");

  abaHistorico.classList.add("opcao-aba-ativa");
  abaCadastrar.classList.remove("opcao-aba-ativa");
}

// Eventos de clique
abaCadastrar.addEventListener("click", abrirTelaCadastro);
abaHistorico.addEventListener("click", abrirTelaHistorico);
