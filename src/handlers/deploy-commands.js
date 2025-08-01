import { REST, Routes } from 'discord.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';
import config from '../config.js';

module.exports = {
  deployCommands: async () => {
    // Get the current directory and construct the commands path
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const commandsPath = join(__dirname, 'src', 'commands');

// Read command files
const commandFiles = fs.readdirSync(commandsPath)
    .filter(file => file.endsWith('.js') && !file.startsWith('_'));

console.log(`Found command files in ${commandsPath}: ${commandFiles.join(', ')}`);

// Prepare commands
const commands = [];

for (const file of commandFiles) {
    const filePath = `file://${join(commandsPath, file)}`;
    try {
        const commandModule = await import(filePath);
    const command = commandModule.default || commandModule;
    
    if (command.data && typeof command.data.toJSON === 'function') {
        commands.push(command.data.toJSON());
    } else if (command.data) {
        commands.push(command.data);
    } else {
        console.warn(`[WARNING] The command at ${file} is missing a required "data" property.`);
    }
    } catch (error) {
        console.error(`[ERROR] Failed to load command ${file}:`, error.message);
    }
}

// Construct and prepare an instance of the REST module
const rest = new REST({ version: '10' }).setToken(config.bot.token);

// and deploy your commands!
(async () => {
    try {
        console.log(`Started refreshing ${commands.length} application (/) commands.`);

        // The put method is used to fully refresh all commands in the guild with the current set
        const data = await rest.put(
            Routes.applicationCommands(config.bot.clientId),
            { body: commands },
        );

        console.log(`Successfully reloaded ${data.length} application (/) commands.`);
    } catch (error) {
        // And of course, make sure you catch and log any errors!
        console.error(error);
    }
})();
  