const wppconnect = require("@wppconnect-team/wppconnect");

let wppClient = null;

const initWPP = async () => {
  try {
    wppClient = await wppconnect.create({
      session: "whatsapp-session",
      // ADICIONADO: Força o uso do Chrome instalado no seu Windows para evitar downloads lentos
      executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 
      // AUMENTADO: Dá 2 minutos (120s) para o sistema inicializar antes de desistir
      autoClose: 120000, 
      updatesLog: false, 
      disableWelcome: true, 
      waitForLogin: true,
      catchQR: (base64Qr, asciiQR) => {
        console.log(asciiQR); 
      },
      browserArgs: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
        "--disable-accelerated-2d-canvas",
        "--no-first-run",
        "--no-zygote",
        "--disable-gpu",
      ],
    });
    return wppClient;
  } catch (error) {
    console.error("Erro ao inicializar WhatsApp:", error);
  }
};

const getWPPClient = () => wppClient;

module.exports = { initWPP, getWPPClient };