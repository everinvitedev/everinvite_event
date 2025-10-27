const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const cardEnvelopeEventSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    card_envelope_id: { type: Schema.Types.ObjectId, ref: 'Card_envelope', default: null, index: true },
    event_name: { type: String, default: '', sparse: true },
    event_date: { type: Date, default: null, sparse: true },
    event_time: { type: Number, default: 0, sparse: true },
    event_timezone: { type: String, default: '', sparse: true },
    event_location: { type: String, default: '', index: true, sparse: true },
    location: {
        type: { type: String, enum: ['Point'], },
        coordinates: { type: [Number], default: 0.0 }
    },
    host_name: { type: String, default: '', sparse: true },
    host_phone: { type: String, default: '', sparse: true },
    notes: { type: String, default: '', sparse: true },
    // co_hosts: { type: String, default: '', sparse: true },
    isCancelled: { type: Boolean, default: false, index: true },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });


// For pagination
cardEnvelopeEventSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Card_envelope_event', cardEnvelopeEventSchema);