import React, { useState } from "react";
import { uploadContacts } from "../services/api";

const ContactUpload = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Selecione um arquivo CSV primeiro.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const result = await uploadContacts(file);
      setMessage(`Sucesso! ${result.message}`);
      if (onUploadSuccess) onUploadSuccess(); // Avisa a tela principal para atualizar
    } catch (error) {
      console.error(error);
      setMessage("Falha ao enviar arquivo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        marginBottom: "20px",
        borderRadius: "8px",
      }}
    >
      <h3>📂 1. Importar Contatos (CSV)</h3>
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <input type="file" accept=".csv" onChange={handleFileChange} />
        <button
          onClick={handleUpload}
          disabled={loading}
          style={{ cursor: "pointer", padding: "5px 10px" }}
        >
          {loading ? "Enviando..." : "Fazer Upload"}
        </button>
      </div>
      {message && (
        <p
          style={{
            marginTop: "10px",
            color: message.includes("Sucesso") ? "green" : "red",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default ContactUpload;
