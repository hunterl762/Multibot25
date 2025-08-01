module.exports = {
    name: 'ready',
    once: true,
    execute(client) {
        console.log(`✅ Bot is online! Logged in as ${client.user.tag}`);
        console.log(`📊 Serving ${client.guilds.cache.size} servers`);
        console.log(`👥 Serving ${client.users.cache.size} users`);
        console.log(`⚡ Uptime: ${Math.floor(client.uptime / 1000 / 60)} minutes`);
        console.log(`💻 Node.js version: ${process.version}`);
        // Set bot status
       client.user.setActivity({
            name: 'with code', 
            type: 'PLAYING',
       }); 
        // Log bot's creation date
        const creationDate = new Date(client.user.createdTimestamp);
        console.log(`📅 Bot created on: ${creationDate.toLocaleDateString()} at ${creationDate.toLocaleTimeString()}`)
        // Log bot's uptime
        const uptime = client.uptime; 
        const seconds = Math.floor((uptime / 1000) % 60);
        const minutes = Math.floor((uptime / (1000 * 60)) % 60);
        const hours = Math.floor((uptime / (1000 * 60 * 60)) % 24);
        const days = Math.floor(uptime / (1000 * 60 * 60 * 24));
        const weeks = Math.floor(days / 7);
        console.log(`🕒 Uptime: ${weeks} week(s), ${days % 7} day(s), ${hours} hour(s), ${minutes} minute(s), ${seconds} second(s)`);
    }
};
