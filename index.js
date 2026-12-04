const { Client } = require('discord.js-selfbot-v13');

const TOKEN = process.env.DISCORD_TOKEN;
const TARGET_DM_ID = process.env.TARGET_DM_ID;

const DELETE_DELAY_MS = 600;
const DRY_RUN = true;

if (!TOKEN || !TARGET_DM_ID) {
  console.error('[-] Не заданы переменные окружения.');
  process.exit(1);
}

const client = new Client();

client.on('ready', async () => {
  console.log(`[+] Вход выполнен как ${client.user.tag}`);
  console.log(`[+] Целевой канал: ${TARGET_DM_ID}`);
  console.log(`[+] Режим: ${DRY_RUN ? 'ПРОСМОТР' : 'УДАЛЕНИЕ'}`);

  try {
    const channel = await client.channels.fetch(TARGET_DM_ID).catch(() => null);

    if (!channel) {
      console.error('[-] Канал не найден.');
      return;
    }

    if (channel.type !== 'DM' && channel.type !== 'GROUP_DM') {
      console.error('[-] Указанный канал не является DM.');
      return;
    }

    let lastId = null;
    let scanned = 0;
    let deleted = 0;
    let skipped = 0;

    while (true) {
      const messages = await channel.messages.fetch({
        limit: 100,
        ...(lastId ? { before: lastId } : {})
      }).catch((e) => {
        console.error('[-] Ошибка получения истории:', e.message);
        return null;
      });

      if (!messages || messages.size === 0) break;

      scanned += messages.size;

      const myMessages = messages
        .filter(m => m.author.id === client.user.id)
        .sort((a, b) => a.createdTimestamp - b.createdTimestamp);

      for (const msg of myMessages.values()) {
        if (DRY_RUN) {
          console.log(`[dry] ${new Date(msg.createdTimestamp).toLocaleString()}`);
          continue;
        }

        try {
          await msg.delete();
          deleted++;

          console.log(`[+] Удалено: ${deleted}`);
        } catch (e) {
          skipped++;
          console.warn(`[!] Пропущено: ${msg.id} | ${e.message}`);
        }

        await new Promise(resolve =>
          setTimeout(resolve, DELETE_DELAY_MS)
        );
      }

      lastId = messages.last().id;

      if (messages.size < 100) break;
    }

    console.log('=====================================');
    console.log(`Просмотрено: ${scanned}`);
    console.log(`Удалено: ${deleted}`);
    console.log(`Пропущено: ${skipped}`);
    console.log('[+] Готово.');

  } catch (e) {
    console.error('[-] Критическая ошибка:', e.message);
  } finally {
    client.destroy();
  }
});

client.on('error', e => {
  console.error('[-] Ошибка клиента:', e.message);
});

client.login(TOKEN).catch(e => {
  console.error('[-] Ошибка авторизации:', e.message);
});
