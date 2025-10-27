const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const multipleCardEnvelopeSchema = new Schema({
    host_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    template_id: { type: Schema.Types.ObjectId, ref: 'template_management', default: null, index: true },
    upload_your_own_id: { type: Schema.Types.ObjectId, ref: 'Upload_your_own', default: null, index: true },
    envelope_id: { type: Schema.Types.ObjectId, ref: 'template_envelope', default: null, index: true },
    seal_id: { type: Schema.Types.ObjectId, ref: 'Seal', default: null, index: true },
    envelope_liner_id: { type: Schema.Types.ObjectId, ref: 'Envelope_Liner', default: null, index: true },
    stamp_id: { type: Schema.Types.ObjectId, ref: 'Stamp', default: null, index: true },
    card_text: { type: String, default: '' },
    card_url: { type: String, default: '' },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });


// For pagination
multipleCardEnvelopeSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Multiple_card_envelope', multipleCardEnvelopeSchema);