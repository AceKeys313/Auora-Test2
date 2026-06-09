import {
    EmbedBuilder,
    SlashCommandBuilder,
    version as djsVersion,
} from 'discord.js';
import type { ChatCommand } from '../types/command.js';

const botinfo: ChatCommand = {
    data: new SlashCommandBuilder()
        .setName('botinfo')
        .setDescription('Display information about the bot.')
        .toJSON(),

    metadata: {
        cooldown: 10,
        botPermissions: [],
        userPermissions: [],
        scope: 'global',
        category: 'Info',
        group: 'global',
    },

    async execute(interaction, client) {
        const uptime = process.uptime();
        const days = Math.floor(uptime / 86400);
        const hours = Math.floor((uptime % 86400) / 3600);
        const minutes = Math.floor((uptime % 3600) / 60);
        const seconds = Math.floor(uptime % 60);
        const uptimeString = `${days}d ${hours}h ${minutes}m ${seconds}s`;

        const embed = new EmbedBuilder()
            .setTitle(`${client.user?.username ?? 'Bot'} Info`)
            .setThumbnail(client.user?.displayAvatarURL() ?? null)
            .setColor('Blurple')
            .addFields(
                { name: 'Username', value: client.user?.tag ?? 'Unknown', inline: true },
                { name: 'ID', value: client.user?.id ?? 'Unknown', inline: true },
                { name: 'Uptime', value: uptimeString, inline: true },
                { name: 'Servers', value: `${client.guilds.cache.size}`, inline: true },
                { name: 'discord.js', value: `v${djsVersion}`, inline: true },
                { name: 'Node.js', value: process.version, inline: true },
            )
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};

export default botinfo;
