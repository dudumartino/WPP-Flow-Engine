const express = require("express");
const router = express.Router();
const flowController = require("../controllers/flowController");

// Rota para iniciar o fluxo de teste M1, M2, M3
router.post("/start-test-flow", flowController.startTestFlow);

module.exports = router;
