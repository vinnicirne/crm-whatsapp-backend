const { default: makeWASocket, DisconnectReason, useMultiFileAuthState, fetchLatestBaileysVersion } = require('baileys');
const qrcode = require('qrcode');

let sock;
let qrCodeDataUrl;

async function startWhatsApp() {
    const { state, saveCreds } = await useMultiFileAuthState('session');
    const { version } = await fetchLatestBaileysVersion();

    sock = makeWASocket({
        auth: state,
        version,
        printQRInTerminal: false
    });

    sock.ev.on('connection.update', async (update) => {
        const { connection, qr } = update;

        if (qr) {
            qrCodeDataUrl = await qrcode.toDataURL(qr); // Base64 para frontend
        }

        if (connection === 'close') {
            const shouldReconnect = update.lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
            if (shouldReconnect) startWhatsApp();
        } else if (connection === 'open') {
            console.log('WhatsApp conectado!');
        }
    });

    sock.ev.on('creds.update', saveCreds);

    return sock;
}

async function sendMessage(jid, message) {
    if (!sock) sock = await startWhatsApp();
    await sock.sendMessage(jid, { text: message });
}

function getQrCode() {
    return qrCodeDataUrl;
}

module.exports = { startWhatsApp, getQrCode, sendMessage };