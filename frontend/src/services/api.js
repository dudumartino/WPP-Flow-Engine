import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // Endereço do nosso Backend
});

export const uploadContacts = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await api.post("/contacts/import", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Erro no upload:", error);
    throw error;
  }
};

export const getContacts = async () => {
  try {
    const response = await api.get("/contacts");
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar contatos:", error);
    throw error;
  }
};

export default api;
