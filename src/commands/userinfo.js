const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
// const info = require("./info");
// const { name } = require("../events/ready");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("userinfo")
    .setDescription("Gets information about a user"),

  async execute(interaction) {
    const user = interaction.options.getUser("target") || interaction.user;
    const member = await interaction.guild.members
      .fetch(user.id)
      .catch(() => null);
    interaction.options.getMember("target") ||
      interaction.guild.members.fetch(user.id).catch(() => null);
    const info = new EmbedBuilder()
      .setColor("#37ff77")
      .setTitle(`${user.username}'s Information`)
      .setDescription(`We are fetching information for ${user.username}`)
      .setThumbnail(user.displayAvatarURL({ dynamic: true, size: 1024 }));
    // const embed = info(user, member);
    // await interaction.reply({ embeds: [embed] });

    const userInfo = new EmbedBuilder()
      .setColor("#37ff77")
      .setTitle(`${user.username}'s Information`)
      .setDescription(`Here is the information for ${user.username}`)
      .addFields(
        { name: "User ID", value: user.id, inline: true },
        { name: "Username", value: user.username, inline: true },
        { name: "Discriminator", value: user.discriminator, inline: true },
        {
          name: "Created At",
          value: `<t:${Math.floor(user.createdTimestamp / 1000)}:R>`,
          inline: true,
        },
        {
          name: "Joined At",
          value: member
            ? `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`
            : "N/A",
          inline: true,
        },
        { name: "Bot", value: user.bot ? "Yes" : "No", inline: true },
        {
          name: "Status",
          value: user.presence?.status || "offline",
          inline: true,
        },
        {
          name: "status",
          value: user.presence?.activities[0]?.name || "None",
          inline: true,
        },
        {
          name: "Activity Type",
          value: user.presence?.activities[0]?.type || "None",
          inline: true,
        },
        {
          name: "Roles",
          value: member
            ? member.roles.cache
                .map((role) => (role.name !== "@everyone" ? role.name : ""))
                .join(", ") || "None"
            : "N/A",
          inline: false,
        },
        {
          name: "Avatar URL",
          value: `[Click Here](${user.displayAvatarURL({
            dynamic: true,
            size: 1024,
          })})`,
          inline: true,
        },
        {
          name: "Banner URL",
          value: user.bannerURL({ dynamic: true, size: 1024 })
            ? `[Click Here](${user.bannerURL({ dynamic: true, size: 1024 })})`
            : "No Banner",
          inline: true,
        },
        {
          name: "Account Created",
          value: `<t:${Math.floor(user.createdTimestamp / 1000)}:R>`,
          inline: true,
        }
      )
      .setThumbnail(user.displayAvatarURL())
      .setFooter({ text: "User Information" })
      .setTimestamp();

    interaction.reply({
      embeds: [info],
      ephemeral: true,
    });
    setTimeout(() => {
      interaction.editReply({
        content: `Here is the information for ${user.username}`,
      });
    }, 4000);
    setTimeout(() => {
      interaction.editReply({ embeds: [userInfo] });
    }, 8000);
  },
};
