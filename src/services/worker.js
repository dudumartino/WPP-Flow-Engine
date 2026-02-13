const { Worker } = require("bullmq");
const IORedis = require("ioredis");
const { PrismaClient } = require("@prisma/client");
const { getWPPClient } = require("./wppService");

const prisma = new PrismaClient();

// Conexão com o Redis
const connection = new IORedis({
  host: process.env.REDIS_HOST || "localhost",
  port: process.env.REDIS_PORT || 6379,
  password: process.env.REDIS_PASS || "redispass",
  maxRetriesPerRequest: null,
});

const worker = new Worker(
  "message-queue",
  async (job) => {
    const { phone, message, fluxoId, etapaOrdem, contactId } = job.data;
    const client = getWPPClient();

    if (!client) {
      throw new Error("❌ WhatsApp não inicializado ou desconectado.");
    }

    console.log(`-----------------------------------------`);
    console.log(
      `🚀 PROCESSANDO ENVIO: ${fluxoId ? `Etapa ${etapaOrdem} do Fluxo` : "Campanha Simples"}`,
    );
    console.log(`📱 Para: ${phone}`);
    console.log(`-----------------------------------------`);

    try {
      // 1. Limpeza total do número
      let cleanPhone = phone.replace(/\D/g, "");

      // 2. Tenta o envio inicial
      try {
        console.log(` Attempting send to: ${cleanPhone}@c.us`);
        await client.sendText(`${cleanPhone}@c.us`, message);
      } catch (firstError) {
        // 3. Fallback inteligente para erro de LID
        if (firstError.message.includes("LID")) {
          let alternativePhone;

          if (cleanPhone.length === 13) {
            // Se tem 13 dígitos (com o 9), tenta remover o 9 (posição 4 do índice)
            alternativePhone = cleanPhone.slice(0, 4) + cleanPhone.slice(5);
          } else if (cleanPhone.length === 12) {
            // Se tem 12 dígitos (sem o 9), tenta adicionar o 9
            alternativePhone =
              cleanPhone.slice(0, 4) + "9" + cleanPhone.slice(4);
          }

          if (alternativePhone) {
            console.log(
              `🔄 LID Error detectado. Tentando formato alternativo: ${alternativePhone}`,
            );
            await client.sendText(`${alternativePhone}@c.us`, message);
          } else {
            throw firstError;
          }
        } else {
          throw firstError;
        }
      }

      console.log(`✅ Mensagem enviada com sucesso para ${phone}`);
    } catch (error) {
      console.error(`❌ Falha final no envio para ${phone}:`, error.message);
      throw error;
    }

    // LÓGICA DO FLUXO AUTOMÁTICO
    if (fluxoId) {
      const { messageQueue } = require("./queueService");

      const proximaEtapa = await prisma.fluxoEtapa.findFirst({
        where: {
          fluxoId: fluxoId,
          ordem: etapaOrdem + 1,
        },
      });

      if (proximaEtapa) {
        await messageQueue.add(
          "send-flow-message",
          {
            contactId,
            phone,
            message: proximaEtapa.mensagem,
            fluxoId,
            etapaOrdem: proximaEtapa.ordem,
          },
          {
            delay: proximaEtapa.delayMinutos * 60 * 1000,
          },
        );

        console.log(
          `⏰ Agendada próxima etapa (${proximaEtapa.ordem}) para daqui a ${proximaEtapa.delayMinutos} min.`,
        );
      } else {
        console.log(`🏁 Fluxo finalizado para o contato ${phone}.`);
      }
    }

    return { success: true };
  },
  { connection },
);

worker.on("completed", (job) => {
  console.log(`✅ Job ${job.id} finalizado.`);
});

worker.on("failed", (job, err) => {
  console.error(`❌ Erro no processamento ${job.id}: ${err.message}`);
});

console.log("🤖 Worker inteligente ativo com correção de LID...");
