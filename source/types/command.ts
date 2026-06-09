import type {
    ChatInputCommandInteraction,
    CacheType,
    Client,
    RESTPostAPIChatInputApplicationCommandsJSONBody,
} from 'discord.js';

export interface CommandMetadata {
    cooldown: number;
    botPermissions: bigint[];
    userPermissions: bigint[];
    scope: 'global' | 'guild';
    category: string;
    group: string;
}

export interface ChatCommand {
    data: RESTPostAPIChatInputApplicationCommandsJSONBody;
    metadata: CommandMetadata;
    execute: (
        interaction: ChatInputCommandInteraction<CacheType>,
        client: Client & { commands: Map<string, ChatCommand> }
    ) => Promise<unknown>;
}
