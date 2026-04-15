module.exports = (bot) => {
  bot.on("message", async (msg) => {
    let text = msg.text;
    let chatid = msg.from.id;

    switch (true) {
      case text.toLowerCase().includes("nomi"):
        console.log(text);
        await bot.sendMessage(chatid, "Marhamat Anime Nomini kiriting : ");
        break;
      case text.toLowerCase().includes("vip"):
        await bot.sendPhoto(
          chatid,
          "https://images.stockcake.com/public/7/f/6/7f6143e0-7465-432f-bbcb-123546359d34_large/raining-money-joy-stockcake.jpg",
          {
            parse_mode: "HTML",
            caption: `
          💸 Vip Sotb olish uchun kerakli tugmalarni tanlang
          
          
<blockquote>va asosi birinch ornda qollanmani o'qb choiqing 
pastdan tanlashingiz mumkin</blockquote>
          `,
            reply_markup: {
              inline_keyboard: [
                [
                  {
                    text: "1 Oylik Vip 💸",
                    callback_data: "1",
                  },
                  {
                    text: "2 Oylik Vip 💸",
                    callback_data: "2",
                  },
                ],
                [
                  {
                    text: "3 Oylik Vip 💸",
                    callback_data: "3",
                  },
                ],
              ],
            },
          },
        );
    }
  });
};
