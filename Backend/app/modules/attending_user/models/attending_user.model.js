const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const attendingUserSchema = new Schema({
    card_envelope_id: { type: Schema.Types.ObjectId, ref: 'Card_envelope', default: null, index: true },
    card_envelope_event_id: { type: Schema.Types.ObjectId, ref: 'Card_envelope_event', default: null, index: true },
    status: { type: String, default: '', enum: ['', 'Attend', 'Not Attend'], index: true },
    user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    user_comment: { type: String, default: '', sparse: true },
    isRemovedFromEvent: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });


// For pagination
attendingUserSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Attending_user', attendingUserSchema);