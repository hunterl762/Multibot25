const { EmbedBuilder } = require("discord.js");
module.exports = {
  name: "guildMemberAdd",
  async execute(member) {
    const  client  = member;
    console.log(`member left: ${member.user.tag} (${member.id})`);
    // Fetch the welcome channel
    const leaveChannel = member.guild.channels.cache.find(
      (channel) => channel.name === "leave"
    );
    if (!leaveChannel) {
      console.log("⚠️ Leave channel not found");
      return;
    }
    const leaveEmbed = new EmbedBuilder()
      .setColor("#ff0000")
      .setTitle("Member Left")
      .setDescription(`Goodbye, ${member.user.username}!`)
      .addFields(
        { name: "User ID", value: member.user.id, inline: true },
        { name: "Username", value: member.user.username, inline: true },
        {
          name: "Discriminator",
          value: member.user.discriminator,
          inline: true,
        },
        {
          name: "Joined At",
          value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`,
          inline: true,
        },
        { name: "Bot", value: member.user.bot ? "Yes" : "No", inline: true },
        {
          name: "Member count",
          value: `Member Count is now ${member.guild.memberCount}`,
          inline: true,
        }
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 1024 }))
      .setTimestamp();
    // Send a leave message
    await leaveChannel.send(
      `Goodbye, ${member.user.username}! See you around!`,
      { embeds: [leaveEmbed] }
    );
    // You can also check if the member had any specific roles and log them
    const roles = member.roles.cache.map((role) => role.name).join(", ");
    console.log(`Member had the following roles: ${roles}`);
  },
};
