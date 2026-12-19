import { Client, GatewayIntentBits } from 'discord.js';
import 'dotenv/config';

const client = new Client({intents: [
	GatewayIntentBits.GuildMessages,
	GatewayIntentBits.Guilds
]});

//console.log(client.options.intents.toArray());

client.on('clientReady', () => {
	console.log("[Console] Bot: I'm ready!");
});

// format: utc+0 in minutes since midnight
const sleepstart = (12 - 2) * 60;
const sleepend = (6 - 2) * 60;
const emoji = 0

client.on('messageCreate', async (message) => {
	console.log("[Console] Bot: A message was sent!");
	const now = new Date(message.createdTimestamp);
	const time = now.getUTCHours() * 60 + now.getUTCMinutes(); // format: minutes since midnight
	if (message.author.bot == false) {
		if (sleepstart > sleepend) {
			if (time >= sleepstart || time <= sleepend) {
				await message.react("💤");
			}
		}
		if (sleepstart < sleepend) {
			if (time >= sleepstart && time <= sleepend) {
				await message.react("💤");
			}
		}
	}
});

//client.on('debug', (info) => {
//	console.log('[DEBUG]', info);
//});

await client.login(process.env.DISCORD_TOKEN);

console.log('[Console] Bot: Connected!');
