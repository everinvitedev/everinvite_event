const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const status = ['Pending', 'Paid', "Failed", "Cancelled"];


const cardBookingSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    card_envelope_id: { type: Schema.Types.ObjectId, ref: 'Card_envelope', default: null, index: true },
    multiple_card_envelope_id: { type: Schema.Types.ObjectId, ref: 'Multiple_card_envelope', default: null, index: true },
    sender_name: { type: String, default: '', index: true },
    card_sending_date: { type: Date, default: null, index: true },
    recipient_ids: [{ type: Schema.Types.ObjectId, ref: 'Recipient', default: null, index: true }],
    payment_method: { type: String, default: '', sparse: true },
    payment_intent: { type: String, default: '', sparse: true },
    sending_type: { type: String, default: ''},
    multiple_details_link: { type: String, default: ''},
    status: { type: String, default: 'Pending', enum: status, index: true },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });


// For pagination
cardBookingSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Card_booking', cardBookingSchema);