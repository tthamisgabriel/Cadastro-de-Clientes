// URL da API do CrudCrud
const API_URL = "https://crudcrud.com/api/ddf04e4c4a044f118ea959f49646e1b5/clients";

// Elementos do HTML
const form = document.getElementById("clientForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const clientList = document.getElementById("clientList");

// Quando a página abrir, carregar os clientes
document.addEventListener("DOMContentLoaded", loadClients);

// Cadastrar cliente
form.addEventListener("submit", function (event) {
  event.preventDefault(); // impede recarregar a página

  const client = {
    name: nameInput.value,
    email: emailInput.value
  };

  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(client)
  })
  .then(() => {
    form.reset();     // limpa o formulário
    loadClients();    // atualiza a lista
  });
});

// Listar clientes
function loadClients() {
  fetch(API_URL)
    .then(response => response.json())
    .then(data => {
      clientList.innerHTML = "";

      data.forEach(client => {
        const li = document.createElement("li");

        li.innerHTML = `
          <span>${client.name} - ${client.email}</span>
          <button class="delete" onclick="deleteClient('${client._id}')">
            Excluir
          </button>
        `;

        clientList.appendChild(li);
      });
    });
}

// Excluir cliente
function deleteClient(id) {
  fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  })
  .then(() => loadClients());
}
