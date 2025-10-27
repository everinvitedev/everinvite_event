const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const multipleCardBackgroundSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    template_id: { type: Schema.Types.ObjectId, ref: 'template_management', default: null, index: true },
    envelope_id: { type: Schema.Types.ObjectId, ref: 'template_envelope', default: null, index: true },
    multiple_card_envelope_id: { type: Schema.Types.ObjectId, ref: 'Multiple_card_envelope', default: null, index: true },
    color: { type: String, default: '' },
    texture_id: { type: Schema.Types.ObjectId, ref: 'Texture', default: null, index: true },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });


// For pagination
multipleCardBackgroundSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Multiple_card_background', multipleCardBackgroundSchema);