const TelegramBot = require("node-telegram-bot-api");
require("dotenv").config();
let TOKEN = process.env.token;
let bot = new TelegramBot(TOKEN, { polling: true });
require("./hendler/inline")(bot);
require("./hendler/reply")(bot)

bot.on("message", async (msg) => {
  let text = msg.text;
  let chatid = msg.chat.id;
  let admin = 8194599016;
  let keybord = {
    keyboard: [
      [
        {
          text: "Anime qidirsh 🔎",
        },
      ],
      [
        {
          text: "Ongong Animelar ⌛",
        },
        {
          text: "Ulashish 🔗",
        },
      ],
      [
        {
          text: "Sevimlilarm ❤️",
        },
      ],
    ],
    resize_keyboard: true,
  };

  let startText = `Hush kelibsiz 🥰 ${msg.from?.first_name} 

bushbu bot nma qila olishni o'qib chiqing ↓

• 🎬 ajoyb Animelar ko'rishingiz,
• ⛓️‍💥 Do'stlaringiz bilan ulashishingiz,
• ⌛ Hozrda Chiqayotkan animelarni Tomosha qilishingiz,
• 🔎 O'zingiz izlagan barcha animelarni topshingiz mumkin,

marhamat pastdag tugmalardan bror bitini tanlab ozingiz hohlagan animeni tomosha qilishingiz mumkin ↓

        `;
  if (text == "/start") {
    await bot.sendPhoto(
      chatid,
      "https://img3.wallspic.com/crops/5/1/1/3/7/173115/173115-anime-cute_anime_girl-gamer_girl-girly_girl-kawaii-1920x1080.jpg",
      {
        caption: startText,
        reply_markup: keybord,
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: "E'lonlar 🎟️",
                callback_data: "elon",
              },
              {
                text: "Qo'llanma 📑",
                callback_data: "qollanma",
              },
            ],
            [
              {
                text: "Qo'llab Quvatlash 👮",
                callback_data: "qollash",
              },
              {
                text: "Tafsiya Berish ✅",
                callback_data: "tafsya",
              },
            ],
            [
              {
                text: "Asosi Menu 🏠",
                callback_data: "home",
              },
            ],
          ],
        },
      },
    );
  }

  if (text == "/panel") {
    if (msg.from.id == admin) {
      await bot.sendMessage(chatid, "Admin panelga hush kelibsiz", {
        reply_markup: {
          keyboard: [[{
            text:"S"
          }]],
        },
      });
    } else {
      await bot.sendMessage(chatid, "Iltmos Noqonuni harakat qlmang !! ");
    }
  }
});
