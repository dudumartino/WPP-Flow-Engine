import React, { useState } from "react";
import api from "../services/api";

const FlowManager = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleStartFlow = async () => {
    setLoading(true);
    setStatus("Agendando sequências...");
    try {
      // Aqui vamos disparar a rota que coloca todos os contatos no fluxo
      await api.post("/flows/start-test-flow");
      setStatus("✅ Fluxo iniciado! Verifique o terminal do Backend.");
    } catch (error) {
      console.error(error);
      setStatus(
        "❌ Erro ao iniciar fluxo. Verifique se as rotas foram criadas.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #7b2cbf",
        padding: "20px",
        borderRadius: "8px",
        backgroundColor: "#121212",
        color: "white",
        marginTop: "20px",
      }}
    >
      <h3>🤖 3. Fluxo de Automação Sequencial</h3>
      <p style={{ fontSize: "14px", color: "#bbb" }}>
        Isso enviará uma sequência de 3 mensagens (Imediata, +2 min, +5 min)
        para cada contato.
      </p>
      <button
        onClick={handleStartFlow}
        disabled={loading}
        style={{
          cursor: "pointer",
          padding: "12px",
          backgroundColor: "#7b2cbf",
          color: "white",
          border: "none",
          borderRadius: "4px",
          fontWeight: "bold",
          width: "100%",
        }}
      >
        {loading ? "Processando..." : "🔗 Adicionar Lista ao Fluxo Automático"}
      </button>
      {status && (
        <p style={{ marginTop: "10px", textAlign: "center" }}>{status}</p>
      )}
    </div>
  );
};

export default FlowManager;
