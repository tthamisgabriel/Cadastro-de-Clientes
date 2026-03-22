const API_URL = "https://crudcrud.com/api/49e83a418b2147e282deba8d005927a5/clients";

// buscar clientes
export const fetchClients = async () => {
  const response = await fetch(API_URL);
  return response.json();
};

// criar cliente
export const createClient = async (client) => {
  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(client)
  });
};

// deletar cliente
export const removeClient = async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
};

// validação simples
export const isValidClient = (name, email) => {
  return name.trim() !== "" && email.includes("@");
};