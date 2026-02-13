import React, { useEffect, useState } from "react";
import ContactUpload from "./components/ContactUpload";
import CampaignForm from "./components/CampaignForm";
import FlowManager from "./components/FlowManager";
import { getContacts } from "./services/api";
import api from "./services/api";

function App() {
  const [contacts, setContacts] = useState([]);

  // Paleta de Cores Premium
  const colors = {
    background: "#1A1A1B", // Grafite escuro
    gold: "#C5A059", // Dourado fosco
    text: "#E0E0E0", // Cinza claro para leitura
    card: "#242426", // Fundo dos containers
  };

  const loadContactsAfterUpload = async () => {
    try {
      const data = await getContacts();
      setContacts(data);
    } catch (error) {
      console.error("Erro ao atualizar lista:", error);
    }
  };

  useEffect(() => {
    const loadContacts = async () => {
      try {
        const data = await getContacts();
        setContacts(data);
      } catch (error) {
        console.error("Backend offline ou erro de conexão", error);
      }
    };
    loadContacts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Deseja realmente remover este contato?")) {
      try {
        await api.delete(`/contacts/${id}`);
        loadContactsAfterUpload();
      } catch (error) {
        console.error("Erro ao remover contato:", error);
        alert("Erro ao remover contato.");
      }
    }
  };

  return (
    <div
      style={{
        backgroundColor: colors.background,
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center", // Centraliza horizontalmente o conteúdo
        margin: 0,
        padding: 0,
        color: colors.text,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Container Principal que segura tudo no centro */}
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          padding: "40px 20px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <header style={{ textAlign: "center", marginBottom: "30px" }}>
          <h1 style={{ color: colors.gold, fontSize: "2.5rem", margin: 0 }}>
            🚀 WPP Flow Engine
          </h1>
          <p style={{ opacity: 0.7 }}>Automação inteligente para WhatsApp</p>
        </header>

        {/* Seções centralizadas com fundo sutil */}
        <section style={sectionStyle(colors)}>
          <ContactUpload onUploadSuccess={loadContactsAfterUpload} />
        </section>

        <section style={sectionStyle(colors)}>
          <CampaignForm />
        </section>

        <section style={sectionStyle(colors)}>
          <FlowManager />
        </section>

        <div style={{ marginTop: "40px" }}>
          <h3
            style={{
              color: colors.gold,
              borderBottom: `1px solid ${colors.gold}`,
              paddingBottom: "10px",
            }}
          >
            👥 Contatos no Banco ({contacts.length})
          </h3>

          <table
            style={{
              width: "100%",
              borderCollapse: "separate",
              borderSpacing: "0 8px",
              marginTop: "10px",
            }}
          >
            <thead>
              <tr style={{ color: colors.gold }}>
                <th style={tableHeaderStyle}>Nome</th>
                <th style={tableHeaderStyle}>Telefone</th>
                <th style={tableHeaderStyle}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact) => (
                <tr key={contact.id} style={{ backgroundColor: colors.card }}>
                  <td style={tableCellStyle}>{contact.name}</td>
                  <td style={tableCellStyle}>{contact.phone}</td>
                  <td style={{ ...tableCellStyle, textAlign: "center" }}>
                    <button
                      onClick={() => handleDelete(contact.id)}
                      style={{
                        backgroundColor: "transparent",
                        color: "#ff5f5f",
                        border: "1px solid #ff5f5f",
                        borderRadius: "4px",
                        cursor: "pointer",
                        padding: "5px 15px",
                        transition: "0.3s",
                      }}
                      onMouseOver={(e) =>
                        (e.target.style.backgroundColor = "#ff5f5f22")
                      }
                      onMouseOut={(e) =>
                        (e.target.style.backgroundColor = "transparent")
                      }
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Estilos auxiliares para manter o código limpo
const sectionStyle = (colors) => ({
  backgroundColor: colors.card,
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  border: "1px solid #333",
});

const tableHeaderStyle = {
  padding: "12px",
  textAlign: "left",
  textTransform: "uppercase",
  fontSize: "0.85rem",
  letterSpacing: "1px",
};

const tableCellStyle = {
  padding: "15px",
  borderTop: "1px solid #333",
  borderBottom: "1px solid #333",
};

export default App;
