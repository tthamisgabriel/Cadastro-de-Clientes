import { Client } from "./classes.js";
import { fetchClients, createClient, removeClient, isValidClient } from "./utils.js";

// elementos do HTML
const form = document.getElementById("clientForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const clientList = document.getElementById("clientList");

// carregar ao abrir
document.addEventListener("DOMContentLoaded", loadClients);

// cadastrar cliente
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = nameInput.value;
  const email = emailInput.value;

  if (!isValidClient(name, email)) {
    alert("Preencha os dados corretamente");
    return;
  }

  const client = new Client(name, email);

  await createClient(client);

  form.reset();
  loadClients();
});

// listar clientes
async function loadClients() {
  const data = await fetchClients();

  clientList.innerHTML = "";

  data.map(client => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = `${client.name} - ${client.email}`;

    const button = document.createElement("button");
    button.textContent = "Excluir";
    button.classList.add("delete");

    button.addEventListener("click", async () => {
      await removeClient(client._id);
      loadClients();
    });

    li.appendChild(span);
    li.appendChild(button);

    clientList.appendChild(li);
  });
}