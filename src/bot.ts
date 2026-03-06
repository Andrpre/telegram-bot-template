import { Telegraf } from 'telegraf';

import { startHandler } from './handlers/start.js';

const bot = new Telegraf(process.env.BOT_TOKEN!);

bot.use((ctx, next) => {
  console.log('New update:', ctx.update);
  return next();
});

startHandler(bot);

export default bot;
