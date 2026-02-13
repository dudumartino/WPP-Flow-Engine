const express = require("express");
const multer = require("multer");
const contactController = require("../controllers/contactController");

const router = express.Router();

const upload = multer({ dest: "uploads/" });

// Importar e listar
router.post("/import", upload.single("file"), contactController.importContacts);
router.get("/", contactController.listContacts);

// Remover contato (Nova!)
router.delete("/:id", contactController.deleteContact);

module.exports = router;
