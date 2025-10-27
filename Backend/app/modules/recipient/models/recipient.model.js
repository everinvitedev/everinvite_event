const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const types = ['', 'Global', 'Customize'];


const recipientSchema = new Schema({
    added_by_user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    card_envelope_id: { type: Schema.Types.ObjectId, ref: 'Card_envelope', default: null, index: true },
    multiple_card_envelope_id: { type: Schema.Types.ObjectId, ref: 'Multiple_card_envelope', default: null, index: true },
    name: { type: String, default: '' },
    number: { type: String, default: '' },
    email: { type: String, default: '' },
    text: { type: String, default: '' },
    text_color: { type: String, default: '' },
    type: { type: String, default: '', enum: types, index: true },
    message: { type: String, default: '' },
    isCoHost: { type: Boolean, default: false },
    isRemovedFromEvent: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
recipientSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Recipient', recipientSchema);