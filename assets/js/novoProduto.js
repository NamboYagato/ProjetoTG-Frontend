import { setupSessionButton, setupBackButton } from "./header.js";
import { listarMercados, buscarMercado, produtoNovo } from "./services.js";

const backButton = document.getElementById("back-button");
const userState = document.getElementById("user-state");
const nomeField = document.getElementById("nome-produto");
const valorField = document.getElementById("valor-produto");
const mercadoSelect = document.getElementById("mercado-select");
const vistoEmField = document.getElementById("visto-em");
const mensagem = document.getElementById("mensagem");
const formBuscarProduto = document.getElementById("form-busca-produto");
const novoProdutoForm = document.getElementById("form-novo-produto");
const mercadoId = new URLSearchParams(window.location.search).get("mercadoId");

async function load() {
  mensagem.textContent = "";

  try {
    const mercados = await listarMercados();
    mercadosDropList(mercados);
  } catch (e) {}
}

function mercadosDropList(mercados) {
  if (mercados.length === 0) {
    mensagem.textContent = "Nenhum mercado encontrado";
    mensagem.hidden = false;
    return;
  }
  mercados.forEach((mercado) => {
    const option = document.createElement("option");
    option.value = mercado.id;
    option.textContent = mercado.nome;
    mercadoSelect.appendChild(option);
  });

  if (mercadoId !== null) {
    mercadoSelect.value = mercadoId;
  }
}

novoProdutoForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  mensagem.textContent = "";
  mensagem.hidden = true;

  const nome = nomeField.value.trim();
  const valor = valorField.value;
  const vistoEm = vistoEmField.value
    ? new Date(vistoEmField.value).toISOString()
    : null;
  console.log(nome === null);
  console.log(valor);
  if (nome === "" && valor === "" && mercadoSelect.value === "") {
    mensagem.textContent =
      "Informe o nome, o valor e selecione um mercado para o produto.";
    mensagem.hidden = false;
    return;
  }
  if (nome === "" && valor === "") {
    mensagem.textContent = "Informe o nome e o valor do produto.";
    mensagem.hidden = false;
    return;
  }
  if (nome === "") {
    mensagem.textContent = "Informe o nome do produto.";
    mensagem.hidden = false;
    return;
  }
  if (valor === "") {
    mensagem.textContent = "Informe o valor do produto.";
    mensagem.hidden = false;
    return;
  }
  if (mercadoSelect.value === "") {
    mensagem.textContent =
      "Mercado não informado. Selecione um dos mercados para postar o produto.";
    mensagem.hidden = false;
    return;
  }

  try {
    const produto = await produtoNovo(
      nome,
      valor,
      mercadoSelect.value,
      vistoEm,
    );
    console.log("Produto retornado:", produto);
    console.log("ID:", produto?.id);
    console.log("URL:", "/pages/produto.html?id=" + produto?.id);

    location.assign("/pages/produto.html?id=" + produto.id);

    console.log("Cheguei depois do assign");
  } catch (e) {
    mensagem.textContent = e.mensagem;
    mensagem.hidden = false;
  }
});

formBuscarProduto.addEventListener("submit", () => {
  if (!formBuscarProduto.value.trim()) {
    formBuscarProduto.removeAttribute("name");
  }
});

setupBackButton(backButton, "/index.html");
setupSessionButton(userState);
load();
