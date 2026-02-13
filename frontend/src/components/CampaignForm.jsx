import React, { useState } from "react";
import api from "../services/api";

const CampaignForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    message: "",
    minDelay: 5,
    maxDelay: 15,
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("Iniciando campanha...");

    try {
      // Envia os dados para a rota de campanhas que criamos no backend
      const response = await api.post("/campaigns/start", formData);
      setStatus(`✅ ${response.data.message}`);
    } catch (error) {
      console.error("Erro ao iniciar campanha:", error);
      setStatus("❌ Erro ao iniciar campanha. Verifique o console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        borderRadius: "8px",
        backgroundColor: "#1e1e1e",
        color: "white",
        marginBottom: "20px",
      }}
    >
      <h3>📣 2. Configurar Campanha de Disparo</h3>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "10px" }}
      >
        <input
          type="text"
          placeholder="Nome da Campanha (ex: Promoção)"
          required
          style={{ padding: "8px" }}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <textarea
          placeholder="Escreva sua mensagem aqui..."
          required
          style={{ padding: "8px", minHeight: "80px" }}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
        />
        <div style={{ display: "flex", gap: "20px" }}>
          <label>
            Delay Mín (seg):
            <input
              type="number"
              value={formData.minDelay}
              style={{ width: "60px", marginLeft: "5px" }}
              onChange={(e) =>
                setFormData({ ...formData, minDelay: Number(e.target.value) })
              }
            />
          </label>
          <label>
            Delay Máx (seg):
            <input
              type="number"
              value={formData.maxDelay}
              style={{ width: "60px", marginLeft: "5px" }}
              onChange={(e) =>
                setFormData({ ...formData, maxDelay: parseInt(e.target.value) })
              }
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            cursor: "pointer",
            padding: "10px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "4px",
            fontWeight: "bold",
          }}
        >
          {loading ? "Agendando..." : "🚀 Iniciar Disparos na Fila"}
        </button>
      </form>
      {status && (
        <p
          style={{
            marginTop: "10px",
            color: status.includes("✅") ? "#8eff8e" : "#ff8e8e",
          }}
        >
          {status}
        </p>
      )}
    </div>
  );
};

export default CampaignForm;
