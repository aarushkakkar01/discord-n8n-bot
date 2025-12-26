const { Client, GatewayIntentBits } = require("discord.js");
const axios = require("axios");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.content.startsWith("!ask")) return;

  const prompt = message.content.replace("!ask", "").trim();
  if (!prompt) return;

  try {
    const res = await axios.post(process.env.N8N_WEBHOOK_URL, {
      username: message.author.username,
      content: prompt,
      channelId: message.channel.id,
    });

    if (res.data?.reply) {
      await message.channel.send(res.data.reply);
    }
  } catch (err) {
    console.error("Error sending to n8n:", err.message);
    await message.channel.send("⚠️ Bot error. Try again later.");
  }
});

client.login(process.env.DISCORD_BOT_TOKEN);
