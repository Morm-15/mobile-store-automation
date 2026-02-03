const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const messageHandler = require('./src/handlers/messageHandler');

// إعداد البوت مع حفظ الجلسة في مجلد .wwebjs_auth
const client = new Client({
    authStrategy: new LocalAuth()
});

// توليد QR Code في التيرمينال
client.on('qr', qr => {
    console.log('يرجى مسح الرمز التالي بالواتساب:');
    qrcode.generate(qr, {small: true});
});

// رسالة نجاح الاتصال
client.on('ready', () => {
    console.log('✅ البوت متصل وجاهز للعمل!');
});

// توجيه كل الرسائل القادمة إلى "مدير الرسائل"
client.on('message', async msg => {
    await messageHandler.handle(msg);
});

client.initialize();