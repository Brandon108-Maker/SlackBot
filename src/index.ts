import { App } from "@slack/bolt";
import { config } from "dotenv"

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID){
            await say(`Hello <@${event.user}>! Say, do you like playing blackjack?`)
        }
    })

    app.message('I like blackjack', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`I would play with you <@${message.user}> but I lost my deck of cards :C`)
        }
    })
        app.message('17 black', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`17 black? Is that roulette? One of my friends loves roulette, he would let his bet ride till he lost XD`)
        }
    })
    app.command('/furretblackjack', async ({ command, ack, respond}) => {
        await ack();

        await respond(`He looks at you with a sad expression, he shows his empty hands with no playing cards.`)
    })

    await app.start(process.env.PORT || 3000)

    app.logger.info('Slack bot is running!')
})();
