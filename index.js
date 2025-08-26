const TelegramBot = require("node-telegram-bot-api");

// Bot tokeni
const token = "8177710298:AAHwisP3-LCQ94eehYYsOGFLX1i9hsmPl_s";

// Botni yaratamiz
const bot = new TelegramBot(token, { polling: true });

// Foydalanuvchilarni saqlash (xotirada)
let users = {};

// Boshlanish komandasi
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const name = msg.from.first_name;

  // Agar user bazada bo‘lmasa qo‘shamiz
  if (!users[chatId]) {
    users[chatId] = { coins: 0, lang: "uz" };
  }

  bot.sendMessage(
    chatId,
    `👋 Salom ${name}!\n\nBotga xush kelibsiz.\nPastdagi tugma orqali botni oching 👇`,
    {
      reply_markup: {
        inline_keyboard: [
          [{ text: "🚀 Botni ochish", web_app: { url: "https://278uzz.github.io/clickearn/" } }],
        ],
      },
    }
  );
});

// Foydalanuvchi haqida ma’lumot
bot.onText(/\/profile/, (msg) => {
  const chatId = msg.chat.id;
  const user = users[chatId];

  if (!user) {
    bot.sendMessage(chatId, "❌ Siz ro‘yxatdan o‘tmagansiz. /start ni bosing.");
    return;
  }

  bot.sendMessage(
    chatId,
    `🧑 Ism: ${msg.from.first_name}\n🆔 ID: ${chatId}\n💰 Tangalar: ${user.coins}`
  );
});

// Tangalar qo‘shish (test uchun)
bot.onText(/\/coin/, (msg) => {
  const chatId = msg.chat.id;

  if (!users[chatId]) return;

  users[chatId].coins += 10;

  bot.sendMessage(chatId, `✅ Sizga +10 tanga qo‘shildi!\n💰 Jami: ${users[chatId].coins}`);
});
