-- CreateTable
CREATE TABLE "Fluxo" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "Fluxo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FluxoEtapa" (
    "id" TEXT NOT NULL,
    "ordem" INTEGER NOT NULL,
    "mensagem" TEXT NOT NULL,
    "delayMinutos" INTEGER NOT NULL,
    "fluxoId" TEXT NOT NULL,

    CONSTRAINT "FluxoEtapa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExecucaoFluxo" (
    "id" TEXT NOT NULL,
    "contatoId" TEXT NOT NULL,
    "fluxoId" TEXT NOT NULL,
    "etapaAtual" INTEGER NOT NULL DEFAULT 1,
    "status" TEXT NOT NULL DEFAULT 'ATIVO',

    CONSTRAINT "ExecucaoFluxo_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "FluxoEtapa" ADD CONSTRAINT "FluxoEtapa_fluxoId_fkey" FOREIGN KEY ("fluxoId") REFERENCES "Fluxo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExecucaoFluxo" ADD CONSTRAINT "ExecucaoFluxo_fluxoId_fkey" FOREIGN KEY ("fluxoId") REFERENCES "Fluxo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
