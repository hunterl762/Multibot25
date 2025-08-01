const { EmbedBuilder } = require("discord.js");

module.exports = {
  name: "guildMemberAdd",
  /*************  ✨ Windsurf Command ⭐  *************/
  /**
   * Called when a member joins the server.
   * @param {import("discord.js").GuildMember} member The member that joined.
   */
  /*******  d688f1c8-1eab-4e0c-bda8-021adcb0f20c  *******/
  async execute(member) {
    const { client } = member;
    console.log(`👋 New member joined: ${member.user.tag} (${member.id})`);

    // Fetch the welcome channel
    const welcomeChannel = member.guild.channels.cache.find(
      (channel) => channel.name === "welcome"
    );

    if (!welcomeChannel) {
      console.log("⚠️ Welcome channel not found");
      return;
    }

    // Send a welcome message
    const welcome = new EmbedBuilder()
      .setColor("#37ff77")
      .setTitle("Welcome to the Server!")
      .setDescription(
        `Hello ${member.user.username}, welcome to our server! 🎉 member count is now ${member.guild.memberCount}`
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 1024 }))
      .setTimestamp();

    await welcomeChannel.send({
      content: `<@${member.user.id}>`,
      embeds: [welcome],
    });
  },
};
