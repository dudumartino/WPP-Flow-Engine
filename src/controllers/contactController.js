const { PrismaClient } = require("@prisma/client");
const fs = require("fs");
const csv = require("csv-parser");

const prisma = new PrismaClient();

const importContacts = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "Por favor, envie um arquivo CSV." });
  }

  const results = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => {
      if (data.nome && data.telefone) {
        results.push({
          name: data.nome.trim(),
          phone: data.telefone.trim().replace(/\D/g, ""),
        });
      }
    })
    .on("end", async () => {
      try {
        const savedContacts = await prisma.contact.createMany({
          data: results,
          skipDuplicates: true,
        });

        fs.unlinkSync(req.file.path);

        res.json({
          message: "Importação concluída com sucesso!",
          totalImported: savedContacts.count,
        });
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao salvar no banco de dados." });
      }
    });
};

const listContacts = async (req, res) => {
  const contacts = await prisma.contact.findMany({
    orderBy: { createdAt: "desc" },
  });
  res.json(contacts);
};

// Nova função para deletar
const deleteContact = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.contact.delete({
      where: { id: id },
    });
    res.json({ message: "Contato removido com sucesso!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao remover contato." });
  }
};

module.exports = { importContacts, listContacts, deleteContact };
