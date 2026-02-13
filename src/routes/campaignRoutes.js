const express = require("express");
const router = express.Router();
const campaignController = require("../controllers/campaignController");

// Rota que o frontend está tentando chamar
router.post("/start", campaignController.startCampaign);

module.exports = router;
