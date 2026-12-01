import { buscarMercado } from "./services.js";
import { nomeCidade } from "./enumFormatter.js";
import { isLoggedIn } from "./auth.js";
import { setupSessionButton, setupBackButton } from "./header.js";

const nome = document.getElementById("nome");
const endereco = document.getElementById("endereco");
const listaProdutos = document.getElementById("produtos");
const novoProduto = document.getElementById("novo-produto");
const mensagem = document.getElementById("mensagem");
const id = new URLSearchParams(location.search).get("id");
const userState = document.getElementById("user-state");
const formBuscarProduto = document.getElementById("form-busca-produto");
const buscarProdutos = formBuscarProduto.querySelector("input[name='name']");
const backButton = document.getElementById("back-button");

async function load() {
  mensagem.textContent = "";
  if (!id) {
    mensagem.textContent = "Mercado não informado";
    return;
  }

  try {
    const mercado = await buscarMercado(id);
    nome.textContent = mercado.nome;
    endereco.textContent = `${mercado.rua} ${mercado.numero}, ${mercado.bairro}, ${nomeCidade(mercado.cidade)}, ${mercado.cep}`;
    render(mercado.produtos);
    if (isLoggedIn()) {
      novoProduto.href = "/pages/novo-produto.html?mercadoId=" + id;
      novoProduto.textContent = "Adicionar produto";
      novoProduto.hidden = false;
    }
  } catch (e) {
    mensagem.textContent = e.message;
  }
}

function render(produtos) {
  listaProdutos.replaceChildren();
  if (produtos.length === 0) {
    mensagem.textContent = "Nenhum produto cadastrado";
    return;
  }
  produtos.forEach((produto) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "/pages/produto.html?id=" + produto.id;
    a.textContent = `${produto.nome}, ${produto.valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`;
    li.append(a);
    listaProdutos.append(li);
  });
}

formBuscarProduto.addEventListener("submit", () => {
  if (!buscarProdutos.value.trim()) {
    buscarProdutos.removeAttribute("name");
  }
});

setupBackButton(backButton, "/index.html");
setupSessionButton(userState);
load();
