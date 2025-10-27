const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const multipleEnvelopeStickerSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    template_id: { type: Schema.Types.ObjectId, ref: 'template_management', default: null, index: true },
    envelope_id: { type: Schema.Types.ObjectId, ref: 'template_envelope', default: null, index: true },
    multiple_card_envelope_id: { type: Schema.Types.ObjectId, ref: 'Multiple_card_envelope', default: null, index: true },
    sticker_id: { type: Schema.Types.ObjectId, ref: 'Sticker', default: null, index: true },
    sticker_position: { type: String, default: '' },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });


// For pagination
multipleEnvelopeStickerSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Multiple_envelope_sticker', multipleEnvelopeStickerSchema);