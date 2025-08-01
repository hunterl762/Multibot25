const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("botinfo")
    .setDescription("Get information about the bot"),

  async execute(interaction) {
    let weeks = Math.floor(interaction.client.uptime / 604800000);
    if (weeks > 0) {
      interaction.client.uptime -= weeks * 604800000; // Subtract weeks from uptime
    }
    // Calculate days, hours, minutes, and seconds from the remaining uptime
    let days = Math.floor(interaction.client.uptime / 86400000);
    let hours = Math.floor(interaction.client.uptime / 3600000) % 24;
    let minutes = Math.floor(interaction.client.uptime / 60000) % 60;
    let seconds = Math.floor(interaction.client.uptime / 1000) % 60;
    const embed = new EmbedBuilder()
      .setTitle("🤖 Bot Information")
      .setDescription(
        `Multibot 2025 is a versatile Discord bot designed to enhance your server experience with a variety of features and commands. It is built to be user-friendly and efficient, providing tools for moderation, fun, and utility. Some Command examples include \`/ping\`,  \`/serverinfo \`,\`/botinfo \`, and many more to come!. \n\nFor more information, visit the GitHub Repository or join the support server. This bot is currently in development and will be updated frequently with new features and improvements. \n\nThank you for using Multibot 2025! \n\n **Note:** This bot is not affiliated with Discord Inc. in any way. It is a community-driven project created by Hunter Development. \n\n**Bot Version:** 0.20.25 \n\n **Created by:** [Hunters Development](https://huntersdevelopment.xyz)\n\n\`\`\`UPTIME:\n${weeks}: Week(s)\n${days}: Day(s)\n${hours}: Hour(s)\n${minutes}: Minute(s)\n${seconds}: Second(s)\`\`\`\n**Partnered with:** [Synergy Development](https://discord.gg/McuDkydNp6)`
      )
      .setColor("#37ff77")
      .addFields(
        {
          name: "📊 Servers",
          value: `${interaction.client.guilds.cache.size}`,
          inline: true,
        },
        {
          name: "👥 Users",
          value: `${interaction.client.users.cache.size}`,
          inline: true,
        },
        {
          name: "⚡ Commands",
          value: `${interaction.client.commands.size}`,
          inline: true,
        },
        {
          name: "🕒 Uptime",
          value: `**${weeks}** \`Week(s)\`,  **${days}** \`Day(s)\`, **${hours}** \`Hour(s)\`, **${minutes}** \`Minute(s)\`, **${seconds}** \`Second(s)\`\n**Since ${new Date(
            interaction.client.readyTimestamp
          ).toLocaleDateString()} at ${new Date(
            interaction.client.readyTimestamp
          ).toLocaleTimeString()}**\nWeeks: ${Math.floor(days / 7)}`,
          inline: false,
        },
        {
          name: "📅 Created On",
          value: `<t:${Math.floor(
            interaction.client.user.createdTimestamp / 1000
          )}:R>`,
          inline: true,
        },
        {
          name: "💻 Memory Usage",
          value: `${(process.memoryUsage().rss / 1024 / 1024).toFixed(2)} MB`,
          inline: true,
        },
        {
          name: "📡 Latency",
          value: `${interaction.client.ws.ping}ms`,
          inline: true,
        },
        {
          name: "🖥️ OS",
          value: `${process.platform} ${process.arch}`,
          inline: true,
        },
        { name: "📅 Version", value: "0.20.25", inline: true },
        {
          name: "💻 Node.js",
          value: process.version,
          inline: true,
        },
        {
          name: "📦 Discord.js",
          value: require("discord.js").version,
          inline: true,
        },
        {
          name: "🌐 Invite Link",
          value:
            "[Invite Me](https://discord.com/oauth2/authorize?client_id=484028883520323604&scope=bot+applications.commands&permissions=8)",
          inline: true,
        },
        {
          name: "📜 Source Code",
          value:
            "[GitHub Repository](https://github.com/hunterl762/Multibot25)",
          inline: true,
        },
        {
          name: "💡 Support Server",
          value: "[Join Us](https://discord.gg/uJVvMU2ebM)",
          inline: true,
        },
        {
          name: "🔗 Website",
          value: "[Visit Website](https://huntersdevelopment.xyz)",
          inline: true,
        },
        {
          name: " 🤝 Partnered With",
          value: "[Synergy Development](https://discord.gg/McuDkydNp6)",
          inline: true,
        }
      )
      .setThumbnail(interaction.client.user.displayAvatarURL())
      .setFooter({
        text: "©️ MultiBot 2025",
        iconURL: interaction.client.user.displayAvatarURL(),
      })
      .setTimestamp();

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
