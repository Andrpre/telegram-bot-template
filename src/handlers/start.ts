import { Telegraf } from 'telegraf';

export const startHandler = (bot: Telegraf) => {
  bot.start((ctx) => {
    ctx.reply(
      'Добро пожаловать в Бот!',
    );
  });
};
