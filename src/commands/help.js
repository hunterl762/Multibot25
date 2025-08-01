const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder()
    .setName("help")
    .setDescription("Lists all available commands"),

  async execute(interaction) {
    const commands = interaction.client.commands.map((cmd) => {
      return {
        name: cmd.data.name,
        description: cmd.data.description,
      };
    });

    const commandList = commands
      .map((cmd) => `**${cmd.name}**: ${cmd.description}`)
      .join("\n");

    const embed = new EmbedBuilder()
      .setColor("#37ff77")
      .setTitle("Available Commands")
      .setDescription("Here is a list of all available commands:")
      .addFields({
        name: "Commands",
        value: commandList || "No commands available.",
      });

    await interaction.reply({
      embeds: [embed],
      ephemeral: true,
    });
  },
};
