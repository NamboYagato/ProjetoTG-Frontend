import { detalheProduto, votar } from "./services.js";
import { setupSessionButton, setupBackButton } from "./header.js";
import { isLoggedIn } from "./auth.js";

const userState = document.getElementById("user-state");
const backButton = document.getElementById("back-button");
const nome = document.getElementById("produto");
const valor = document.getElementById("valor");
const dono = document.getElementById("dono");
const mercado = document.getElementById("mercado");
const mensagem = document.getElementById("mensagem");
const idProduto = new URLSearchParams(window.location.search).get("id");
const trueButton = document.getElementById("true-button");
const falseButton = document.getElementById("false-button");
const totalCorreto = document.getElementById("total-correto");
const totalIncorreto = document.getElementById("total-incorreto");

async function load() {
  mensagem.textContent = "";
  if (!idProduto) {
    mensagem.textContent = "Produto não encontrado";
    return;
  }
  try {
    const produto = await detalheProduto(idProduto);
    nome.textContent = produto.nome;
    if (produto.valor != null) {
      valor.textContent = produto.valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
    } else {
      valor.textContent = "Valor indisponível!";
    }
    mercado.textContent = produto.mercado.nome;
    dono.textContent = produto.usuario.nome;
    totalCorreto.textContent = produto.totalCorreto;
    totalIncorreto.textContent = produto.totalIncorreto;
  } catch (e) {
    mensagem.textContent = e.message;
  }
}

async function votarNoProduto(valor) {
  mensagem.textContent = "";
  if (!isLoggedIn()) {
    mensagem.textContent = "É preciso estar logado para votar";
    return;
  }
  try {
    const resp = await votar(valor, idProduto);
    totalCorreto.textContent = resp.totalCorreto;
    totalIncorreto.textContent = resp.totalIncorreto;
    if (resp.votos === null) {
      mensagem.textContent = "Voto removido";
    } else {
      const escolhido =
        resp.votos === "CERTO"
          ? trueButton.firstChild.textContent
          : falseButton.firstChild.textContent;
      mensagem.textContent = `Voto registrado: ${escolhido}`;
    }
  } catch (e) {
    mensagem.textContent = e.message;
  }
}

trueButton.addEventListener("click", () => votarNoProduto(trueButton.value));
falseButton.addEventListener("click", () => votarNoProduto(falseButton.value));
setupBackButton(backButton, "/index.html");
setupSessionButton(userState);
load();
