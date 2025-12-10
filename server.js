require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sock, getQrCode } = require('./whatsapp/baileys');

const app = express();
app.use(cors());
app.use(express.json());

// rota para obter QR code
app.get('/connect', (req, res) => {
    const qr = getQrCode();
    if (qr) {
        res.json({ qrCode: qr });
    } else {
        res.json({ message: "WhatsApp já conectado!" });
    }
});

// rota para enviar mensagem
app.post('/send', async (req, res) => {
    const { jid, message } = req.body;
    try {
        await sock.sendMessage(jid, { text: message });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
