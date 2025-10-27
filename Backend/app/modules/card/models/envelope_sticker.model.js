const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const envelopeStickerSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    template_id: { type: Schema.Types.ObjectId, ref: 'template_management', default: null, index: true },
    envelope_id: { type: Schema.Types.ObjectId, ref: 'template_envelope', default: null, index: true },
    card_envelope_id: { type: Schema.Types.ObjectId, ref: 'Card_envelope', default: null, index: true },
    sticker_id: { type: Schema.Types.ObjectId, ref: 'Sticker', default: null, index: true },
    sticker_position: { type: String, default: '' },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
envelopeStickerSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Envelope_sticker', envelopeStickerSchema);