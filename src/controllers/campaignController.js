const { PrismaClient } = require("@prisma/client");
const { messageQueue } = require("../services/queueService");

const prisma = new PrismaClient();

const startCampaign = async (req, res) => {
  const { name, message, minDelay, maxDelay } = req.body;

  try {
    const campaign = await prisma.campaign.create({
      data: { name, message, minDelay, maxDelay, status: "PROCESSING" },
    });

    const contacts = await prisma.contact.findMany();

    let accumulatedDelay = 0;

    for (const contact of contacts) {
      const randomDelay = Math.floor(
        Math.random() * (maxDelay - minDelay + 1) + minDelay,
      );
      accumulatedDelay += randomDelay;

      await messageQueue.add(
        "send-message",
        {
          contactId: contact.id,
          phone: contact.phone,
          message: message,
          campaignId: campaign.id,
        },
        {
          delay: accumulatedDelay * 1000,
        },
      );
    }

    res.json({
      message: `Campanha '${name}' iniciada para ${contacts.length} contatos.`,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao iniciar campanha." });
  }
};

module.exports = { startCampaign };
