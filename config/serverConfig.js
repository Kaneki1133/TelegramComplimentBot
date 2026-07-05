const dotenv = require(`dotenv`);

dotenv.config();

module.exports = {
    TELEGRAF_TOKEN: process.env.TELEGRAF_TOKEN,
}