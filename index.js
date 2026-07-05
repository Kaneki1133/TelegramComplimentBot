const {Telegraf, Markup} = require("telegraf");
const complimentsData = require('./compliment.json');
const { TELEGRAF_TOKEN } = require(`./config/serverConfig`);
const bot = new Telegraf(TELEGRAF_TOKEN);

function getRandomCompliments(){
    const compliments = complimentsData.compliments;
    return compliments[Math.floor(Math.random() * compliments.length)];
}

bot.start((ctx) => {
    const name = ctx.from.first_name;
    ctx.reply(`Hey Welcome ${name}`);

    setTimeout(function(){
        ctx.reply("Hey are How you Doing ??")
    },1000)

    setTimeout(()=>{
        ctx.reply(`Hey ${name} Tap below for a Surprise`,
            Markup.keyboard([[`/TellMe`]]).resize()
        );
    },2000);

});
bot.command('whoMadeThis' , (ctx)=> ctx.reply("Shlok Tiwari"));

bot.command('TellMe' , (ctx) =>{
    const compliment = getRandomCompliments();
    //const name = ctx.from.first_name;
    ctx.reply("You " +" " + compliment + '💕'); 
})

bot.on('sticker',(ctx)=> ctx.reply('💕'))

bot.hears(/i\s*like\s*this/i, (ctx) => {
    ctx.reply("You like this 😊");
    setTimeout(() => ctx.reply("Wait... \nWanna Tell You Something Special"), 5000);
});

// setInterval(() => {
//     ctx.reply("Thinking about you ❤️");
// }, 10000);

// const chatId = ctx.chat.id;
// bot.telegram.sendMessage(chatId, "Thinking about you ❤️");


bot.launch();