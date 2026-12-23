import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});


(async () => {

    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`<@${event.user}> has joined! One more bromeliad for the family ig`)
        }
    })
        
app.command('/pineappletime', async ({ command, ack, respond }) => {
    //acknowledge command request immediately, within 3 seconds
    await ack();
        await respond({
            text: `:pineapple::pineapple::pineapple:I love pineapples, <@${command.user_id}> loves pineapples, everyone should join the pina party!`,
            response_type: 'in_channel',
        });
    });


// match any message that contains 'poem'
app.message(/^poem\b/i, async ({ message, say}) => {
    //handle only newly posted messages here
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(`Roses are red\nI can not write an illiad\nI can entertain you well though\nfor I am but a humble bromeliad.`);
    }
});
    
await app.start(process.env.PORT || 3000);

app.logger.info('your slack bot is running!');
})();
