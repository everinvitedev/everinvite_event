const twilio = require("twilio");
const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);


class TwilioHelper {
    constructor() { }


    async sendSMS(to, message) {
        try {
            const response = await client.messages.create({
                body: message,
                from: process.env.TWILIO_PHONE_NUMBER,
                to: to,
            });
            
            return { 'success': true, 'sid': response.sid };
        } catch (e) {
            return { 'success': false, 'error': e.message };
        }
    }

};

module.exports = new TwilioHelper();