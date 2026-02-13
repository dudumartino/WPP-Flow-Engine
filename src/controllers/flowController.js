const { PrismaClient } = require("@prisma/client");
const { messageQueue } = require("../services/queueService");
const prisma = new PrismaClient();

const startTestFlow = async (req, res) => {
  try {
    // 1. Cria um Fluxo de Teste se não existir
    let fluxo = await prisma.fluxo.findFirst({
      where: { nome: "Fluxo Boas-Vindas" },
    });

    if (!fluxo) {
      fluxo = await prisma.fluxo.create({
        data: {
          nome: "Fluxo Boas-Vindas",
          etapas: {
            create: [
              {
                ordem: 1,
                mensagem: "Olá! Você entrou no fluxo. (M1 - Imediata)",
                delayMinutos: 0,
              },
              {
                ordem: 2,
                mensagem: "Tudo bem? Passaram 2 minutos. (M2)",
                delayMinutos: 2,
              },
              {
                ordem: 3,
                mensagem: "Finalizando! 5 minutos se passaram. (M3)",
                delayMinutos: 5,
              },
            ],
          },
        },
      });
    }

    const contacts = await prisma.contact.findMany();

    // 2. Coloca cada contato na primeira etapa do fluxo
    for (const contact of contacts) {
      await messageQueue.add("send-flow-message", {
        contactId: contact.id,
        phone: contact.phone,
        message: "Olá! Você entrou no fluxo. (M1 - Imediata)",
        fluxoId: fluxo.id,
        etapaOrdem: 1,
      });
    }

    res.json({ message: "Contatos inseridos no fluxo sequencial!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao iniciar fluxo." });
  }
};

module.exports = { startTestFlow };
