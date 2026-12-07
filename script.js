// Lista de tarefas com salvamento no localStorage
const form = document.getElementById("form-tarefa");
const input = document.getElementById("nova-tarefa");
const lista = document.getElementById("tarefas");
const contador = document.getElementById("contador");

let tarefas = JSON.parse(localStorage.getItem("tarefas") || "[]");

function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function renderizar() {
  lista.innerHTML = "";

  tarefas.forEach((tarefa, indice) => {
    const li = document.createElement("li");
    if (tarefa.concluida) li.classList.add("concluida");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarefa.concluida;
    checkbox.addEventListener("change", () => {
      tarefas[indice].concluida = checkbox.checked;
      salvar();
      renderizar();
    });

    const texto = document.createElement("span");
    texto.textContent = tarefa.texto;

    const excluir = document.createElement("button");
    excluir.textContent = "Excluir";
    excluir.addEventListener("click", () => {
      tarefas.splice(indice, 1);
      salvar();
      renderizar();
    });

    li.append(checkbox, texto, excluir);
    lista.appendChild(li);
  });

  const pendentes = tarefas.filter((t) => !t.concluida).length;
  contador.textContent =
    tarefas.length === 0
      ? "Nenhuma tarefa ainda."
      : `${pendentes} pendente(s) de ${tarefas.length} tarefa(s).`;
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const texto = input.value.trim();
  if (!texto) return;

  tarefas.push({ texto, concluida: false });
  input.value = "";
  salvar();
  renderizar();
});

document.getElementById("limpar-concluidas").addEventListener("click", () => {
  tarefas = tarefas.filter((t) => !t.concluida);
  salvar();
  renderizar();
});

renderizar();
