module.exports = (bot) => {
  bot.on("callback_query", async (msg) => {
    let date = msg.data;
    let chatid = msg.message.chat.id;
    let messageid = msg.message.message_id;
    let startText = `Hush kelibsiz 🥰 ${msg.from?.first_name} 

bushbu bot nma qila olishni o'qib chiqing ↓

• 🎬 ajoyb Animelar ko'rishingiz,
• ⛓️‍💥 Do'stlaringiz bilan ulashishingiz,
• ⌛ Hozrda Chiqayotkan animelarni Tomosha qilishingiz,
• 🔎 O'zingiz izlagan barcha animelarni topshingiz mumkin,

marhamat pastdag tugmalardan bror bitini tanlab ozingiz hohlagan animeni tomosha qilishingiz mumkin ↓

        `;

    switch (true) {
      case date == "elon":
        await bot.editMessageCaption(`s`, {
          chat_id: chatid,
          message_id: messageid,
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "«",
                  callback_data: "back",
                },
              ],
            ],
          },
        });
        break;
      case date == "qollash":
        await bot.editMessageCaption("Qo'llash uchun biror Bir turni Tnlang", {
          chat_id: chatid,
          message_id: messageid,
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "Botda HATO bor 🛠️",
                  callback_data: "hato",
                },
                {
                  text: "Kanalar Haqida 📢",
                  callback_data: "channel",
                },
              ],
              [
                {
                  text: "Kanal Ulash Haqida 🖇️",
                  callback_data: "ulashish",
                },
              ],
              [
                {
                  text: "Bot Zakas Qilish 🤖",
                  callback_data: "mony",
                },
                {
                  text: "Vip Sotb olishda muomo 💸",
                  callback_data: "monyno",
                },
              ],
              [
                {
                  text: "«",
                  callback_data: "back",
                },
              ],
            ],
          },
        });
        break;
      case date == "qollanma":
        await bot.editMessageCaption(
          `📑 Anime Bot Qo‘llanma

👋 Xush kelibsiz!
Bu bot orqali siz anime ko‘rishingiz va qidirishingiz mumkin.

🔎 Anime qidirish — kerakli anime nomini topish
⌛ Ongong animelar — yangi chiqayotgan animelar
🔗 Ulashish — botni do‘stlarga yuborish
❤️ Sevimlilar — yoqtirgan animelarni saqlash

📢 Qo‘llab-quvvatlash
Xatolik yoki savol bo‘lsa shu bo‘limdan foydalaning.

🤖 Bot zakas — o‘zingizga bot yasatish
💸 VIP — to‘lov yoki muammolar

🚀 /start ni qayta bosing`,
          {
            chat_id: chatid,
            message_id: messageid,
            reply_markup: {
              inline_keyboard: [
                [
                  {
                    text: "«",
                    callback_data: "back",
                  },
                ],
              ],
            },
          },
        );
        break;
      case date == "tafsya":
        await bot.editMessageCaption(
          "Ushbu Bo'limda Qurush Ishlari ketoqda iltmos Agar biror Bir Tafsyangiz Bo'lsa ushbu Insonga Yozing @DEV_BR0 ",
          {
            message_id: messageid,
            chat_id: chatid,
            reply_markup: {
              inline_keyboard: [
                [
                  {
                    text: "«",
                    callback_data: "back",
                  },
                ],
              ],
            },
          },
        );
        break;
      case date == "back":
        await bot.editMessageCaption(startText, {
          message_id: messageid,
          chat_id: chatid,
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
        });
        break;
      case date == "home":
        await bot.deleteMessage(chatid, messageid);
        await bot.sendMessage(chatid, "Mahramat tanlashingiz mumkin: ↓", {
          reply_markup: {
            keyboard: [
              [{ text: "Nomi orqali 📑" }, { text: "Random 🔄️" }],
              [{ text: "Vip Sotb Olish 💸" }, { text: "Anime Menu 📚" }],
              [{ text: "Profilm 👤" }],
            ],
            resize_keyboard: true,
          },
        });
    }
  });
};
