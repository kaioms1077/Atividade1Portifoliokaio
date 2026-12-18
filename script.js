// Aluno: Kaio Moraes Silva
// Projeto 1 - CRUD com JavaScript Puro

const inputItem = document.getElementById("inputItem");
const btnSalvar = document.getElementById("btnSalvar");
const listaItens = document.getElementById("listaItens");

let itens = [];
let indiceEdicao = null;

function renderizar() {
  listaItens.innerHTML = "";

  itens.forEach((item, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = item;

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Atualizar";
    btnEditar.className = "btn-editar";
    btnEditar.onclick = () => editarItem(index);

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";
    btnRemover.className = "btn-remover";
    btnRemover.onclick = () => removerItem(index);

    acoes.appendChild(btnEditar);
    acoes.appendChild(btnRemover);

    li.appendChild(span);
    li.appendChild(acoes);
    listaItens.appendChild(li);
  });
}

function salvarItem() {
  const texto = inputItem.value.trim();
  if (texto === "") return;

  if (indiceEdicao === null) {
    itens.push(texto);
  } else {
    itens[indiceEdicao] = texto;
    indiceEdicao = null;
    btnSalvar.textContent = "Adicionar";
  }

  inputItem.value = "";
  renderizar();
}

function editarItem(index) {
  inputItem.value = itens[index];
  indiceEdicao = index;
  btnSalvar.textContent = "Salvar";
  inputItem.focus();
}

function removerItem(index) {
  itens.splice(index, 1);
  if (indiceEdicao === index) {
    indiceEdicao = null;
    inputItem.value = "";
    btnSalvar.textContent = "Adicionar";
  }
  renderizar();
}

btnSalvar.addEventListener("click", salvarItem);

inputItem.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    salvarItem();
  }
});
