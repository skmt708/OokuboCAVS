import { Client, GatewayIntentBits } from 'discord.js';
import fetch from 'node-fetch';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const LINE_TOKEN = process.env.LINE_TOKEN;

client.on('messageCreate', async message => {
  if (message.author.bot) return;
  if (!message.content) return;

  await fetch('https://api.line.me/v2/bot/message/broadcast', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${LINE_TOKEN}`
    },
    body: JSON.stringify({
      messages: [{
        type: 'text',
        text: message.content
      }]
    })
  });
});

client.login(process.env.DISCORD_TOKEN);
