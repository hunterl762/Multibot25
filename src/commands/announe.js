const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("annnounce")
    .setDescription("Announces a message in the server")
    .addStringOption((option) =>
      option
        .setName("message")
        .setDescription("The message to announce")
        .setRequired(true)
    ),
  async execute(interaction) {
    if (!interaction.member.permissions.has("Administrator")) {
      return interaction.reply({
        content: "You do not have permission to use this command.",
        ephemeral: true,
      });
    }
    await interaction.deferReply({ ephemeral: true });
    if (!interaction.guild) {
      return interaction.reply({
        content: "This command can only be used in a server.",
        ephemeral: true,
      });
    }
    if (!interaction.guild.members.me.permissions.has("SendMessages")) {
      return interaction.reply({
        content: "I do not have permission to send messages in this channel.",
        ephemeral: true,
      });
    }
    if (!interaction.guild.members.me.permissions.has("EmbedLinks")) {
      return interaction.reply({
        content: "I do not have permission to embed links in this channel.",
        ephemeral: true,
      });
    }
    if (!interaction.guild.members.me.permissions.has("ViewChannel")) {
      return interaction.reply({
        content: "I do not have permission to view this channel.",
        ephemeral: true,
      });
    }
    if (!interaction.guild.members.me.permissions.has("ReadMessageHistory")) {
      return interaction.reply({
        content: "I do not have permission to read message history in this channel.",
        ephemeral: true,
      });
    }
    if (!interaction.guild.members.me.permissions.has("AddReactions")) {
      return interaction.reply({
        content: "I do not have permission to add reactions in this channel.",
        ephemeral: true,
      });
    }
    if (!interaction.guild.members.me.permissions.has("ManageMessages")) {
      return interaction.reply({
        content: "I do not have permission to manage messages in this channel.",
        ephemeral: true,
      });
    }
    if (!interaction.guild.members.me.permissions.has("MentionEveryone")) {
      return interaction.reply({
        content: "I do not have permission to mention everyone in this channel.",
        ephemeral: true,
      });
    }
    if (!interaction.guild.members.me.permissions.has("UseExternalEmojis")) {
      return interaction.reply({
        content: "I do not have permission to use external emojis in this channel.",
        ephemeral: true,
      });
    }
    
    const message = interaction.options.getString("message");
    const embed = new EmbedBuilder()
      .setTitle("Announcement")
      .setDescription(message)
      .setColor("#37ff77")
      .setFooter({ text: "Announced by " + interaction.user.username });
    interaction.reply({ embeds: [embed] });
  } };