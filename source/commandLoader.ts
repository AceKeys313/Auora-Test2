import { Collection } from 'discord.js';
import { readdirSync } from 'fs';
import { join } from 'path';
import type { ChatCommand } from './types/command.js';

export async function loadCommands(): Promise<Collection<string, ChatCommand>> {
    const commands = new Collection<string, ChatCommand>();
    const commandsPath = join(process.cwd(), 'dist', 'commands');

    try {
        const commandFiles = readdirSync(commandsPath).filter((file) => file.endsWith('.js'));

        for (const file of commandFiles) {
            const filePath = join(commandsPath, file);
            // Use a file URL so Node ESM can resolve absolute paths on all platforms
            const fileUrl = new URL(`file://${filePath}`).href;
            const module = await import(fileUrl) as { default?: ChatCommand };

            if (module.default && module.default.data?.name) {
                commands.set(module.default.data.name, module.default);
                console.log(`[Commands] Loaded: ${module.default.data.name}`);
            } else {
                console.warn(`[Commands] Skipping ${file} — missing default export with data.name`);
            }
        }
    } catch (error) {
        console.error('[Commands] Error loading commands directory:', error);
    }

    return commands;
}
