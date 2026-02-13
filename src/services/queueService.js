const { Queue } = require("bullmq");
const IORedis = require("ioredis");

// Configuração da conexão com o Redis (o banco de dados da fila)
const connection = new IORedis({
  host: process.env.REDIS_HOST || "localhost",
  port: process.env.REDIS_PORT || 6379,
  password: process.env.REDIS_PASS || "redispass", // ADICIONE ESTA LINHA
  maxRetriesPerRequest: null,
});

// Criamos a fila chamada 'message-queue'
const messageQueue = new Queue("message-queue", { connection });

module.exports = { messageQueue, connection };
