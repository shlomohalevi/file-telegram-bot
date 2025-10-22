require('dotenv').config();
const fs = require('fs');
const path = require('path');
const TelegramBot = require('node-telegram-bot-api');

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  console.error('TELEGRAM_BOT_TOKEN missing in .env');
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

// Ensure folders exist
const uploadsDir = path.join(__dirname, '../uploads');
const metaPath = path.join(__dirname, '../uploadsMetaData/files.json');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
if (!fs.existsSync(metaPath)) fs.writeFileSync(metaPath, '[]', 'utf8');

function appendMetadata(entry) {
  const data = JSON.parse(fs.readFileSync(metaPath, 'utf8') || '[]');
  data.push(entry);
  fs.writeFileSync(metaPath, JSON.stringify(data, null, 2));
}

bot.on('message', async (msg) => {
  const chatId = msg.chat.id;

  // quick hello flow (optional)
  if (msg.text && msg.text.toLowerCase().trim() === 'hey') {
    bot.sendMessage(chatId, 'Hey! Send me an image or a PDF.');
    console.log('hi')
    return;
  }

  // 1) Photos (Telegram sends multiple sizes—take the largest)
  if (msg.photo && msg.photo.length) {
    try {
      const fileId = msg.photo[msg.photo.length - 1].file_id;
      // EASIEST WAY: this downloads and saves for you
      const downloadedPath = await bot.downloadFile(fileId, uploadsDir);
      const filename = path.basename(downloadedPath);

      appendMetadata({
        filename,
        type: 'image',
        sender: msg.from?.first_name || 'Unknown',
        uploadedAt: new Date().toISOString(),
        path: `/uploads/${filename}`,
      });

      bot.sendMessage(chatId, '✅ Image saved.');
    } catch (e) {
      console.error(e);
      bot.sendMessage(chatId, '❌ Failed to save image.');
    }
    return;
  }

  // 2) Documents (catch PDFs)
  if (msg.document) {
    const isPdf =
      msg.document.mime_type === 'application/pdf' ||
      (msg.document.file_name || '').toLowerCase().endsWith('.pdf');

    if (!isPdf) {
      bot.sendMessage(chatId, 'Only PDF documents are supported as documents. Images should be sent as photos.');
      return;
    }

    try {
      const fileId = msg.document.file_id;
      const downloadedPath = await bot.downloadFile(fileId, uploadsDir);
      const filename = path.basename(downloadedPath);

      appendMetadata({
        filename,
        type: 'pdf',
        sender: msg.from?.first_name || 'Unknown',
        uploadedAt: new Date().toISOString(),
        path: `/uploads/${filename}`,
      });

      bot.sendMessage(chatId, '✅ PDF saved.');
    } catch (e) {
      console.error(e);
      bot.sendMessage(chatId, '❌ Failed to save PDF.');
    }
    return;
  }
});
