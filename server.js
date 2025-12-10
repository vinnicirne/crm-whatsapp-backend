const express = require('express');
const cors = require('cors');
const { startWhatsApp, getQrCode, sendMessage } = require('./whatsapp/baileys');

require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

let sock;

// Rota teste
app.get('/', (req, res) => res.send('Backend rodando!'));

// Rota para QR code
app.get('/connect', async (req, res) => {
    if (!sock) sock = await startWhatsApp();
    res.json({ qrCode: getQrCode() || null });
});

// Rota para enviar mensagem
// Body: { "jid": "5511999999999@s.whatsapp.net", "message": "Olá" }
app.post('/send', async (req, res) => {
    const { jid, message } = req.body;
    if (!jid || !message) return res.status(400).json({ error: 'jid e message são obrigatórios' });

    try {
        await sendMessage(jid, message);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));