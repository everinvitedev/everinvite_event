const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const SettingsSchema = new Schema({
    contactNumber: { type: String, default: '' },
    email: { type: String, default: '' },
    address: { type: String, default: '' },
    playstoreURL: { type: String, default: '' },
    applestoreURL: { type: String, default: '' },
    socialLinks: {
        fb: { type: String, default: '' },
        twtr: { type: String, default: '' },
        insta: { type: String, default: '' },
        lnkdn: { type: String, default: '' }
    },
    premium_price: { type: String, default: '' },
    time_zone: { type: String, default: '' },
    email_greeting_image: { type: String, default: '' },
    email_invitation_image: { type: String, default: '' },
    isDeleted: { type: Boolean, default: false, enum: [true, false] },
}, { timestamps: true, versionKey: false });


// create the model for settings and expose it to our app
module.exports = mongoose.model('settings', SettingsSchema);