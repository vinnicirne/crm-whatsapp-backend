const { default: makeWASocket, useSingleFileAuthState } = require('baileys');
const { state, saveState } = useSingleFileAuthState(process.env.SESSION_FILE_PATH);
const QRCode = require('qrcode');

let qrCodeData = null;

const sock = makeWASocket({
    auth: state,
    printQRInTerminal: false
});

sock.ev.on('creds.update', saveState);

sock.ev.on('connection.update', async (update) => {
    if (update.qr) {
        qrCodeData = await QRCode.toDataURL(update.qr);
        console.log("QR Code atualizado!");
    }
    if (update.connection === 'open') {
        console.log("WhatsApp conectado!");
        qrCodeData = null;
    }
});

module.exports = {
    sock,
    getQrCode: () => qrCodeData
};
