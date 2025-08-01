const { Client, GatewayIntentBits } = require("discord.js");
const { loadCommands } = require("./src/handlers/commandHandler");
const { loadEvents } = require("./src/handlers/eventHandler");
require("dotenv").config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});
loadCommands(client);
// loadCommands(client);
loadEvents(client);

client.login(process.env.DISCORD_TOKEN);

