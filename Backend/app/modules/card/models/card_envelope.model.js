const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const cardEnvelopeSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    template_id: { type: Schema.Types.ObjectId, ref: 'template_management', default: null, index: true },
    upload_your_own_id: { type: Schema.Types.ObjectId, ref: 'Upload_your_own', default: null, index: true },
    envelope_id: { type: Schema.Types.ObjectId, ref: 'template_envelope', default: null, index: true },
    seal_id: { type: Schema.Types.ObjectId, ref: 'Seal', default: null, index: true },
    envelope_liner_id: { type: Schema.Types.ObjectId, ref: 'Envelope_Liner', default: null, index: true },
    stamp_id: { type: Schema.Types.ObjectId, ref: 'Stamp', default: null, index: true },
    global_message: { type: String, default: '' },
    global_text: { type: String, default: '' },
    card_text: { type: String, default: '' },
    text_color: { type: String, default: '' },
    isGuestListVisible: { type: Boolean, default: false, index: true },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
cardEnvelopeSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Card_envelope', cardEnvelopeSchema);