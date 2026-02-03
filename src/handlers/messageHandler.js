const handle = async (msg) => {
    const text = msg.body.toLowerCase();

    // سيناريو بسيط للتأكد من عمل البوت
    if (text === 'مرحبا' || text === 'سلام') {
        msg.reply('أهلاً بك في بوت محل الهواتف! 📱\nنحن الآن نقوم بضبط النظام، قريباً سأتمكن من مساعدتك في معرفة الأسعار.');
    }
};

module.exports = { handle };