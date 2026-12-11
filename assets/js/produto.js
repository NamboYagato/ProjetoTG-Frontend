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
const vistoEm = document.getElementById("visto-em");
const criadoEm = document.getElementById("criado-em");
const editadoEm = document.getElementById("editado-em");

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
    vistoEm.textContent = `Visto em: ${formatarData(produto.vistoEm)}`;
    criadoEm.textContent = `Cadastrado em: ${formatarData(produto.criadoEm)}`;
    editadoEm.textContent = `Editado em: ${formatarData(produto.editadoEm)}`;
    editadoEm.hidden = !produto.editadoEm;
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

function formatarData(data) {
  if (!data) return "Não informado";

  const dataFormatada = new Date(data);

  if (isNaN(dataFormatada.getTime())) return "Data inválida";

  return dataFormatada.toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

trueButton.addEventListener("click", () => votarNoProduto(trueButton.value));
falseButton.addEventListener("click", () => votarNoProduto(falseButton.value));
setupBackButton(backButton, "/index.html");
setupSessionButton(userState);
load();
