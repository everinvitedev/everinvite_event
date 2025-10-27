const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const cardEditorSchema = new Schema({
    multiple_card_envelope_id: { type: Schema.Types.ObjectId, ref: 'Multiple_card_envelope', default: null, index: true },
    editor_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    message: { type: String, default: '' },
    image: { type: String, default: '' },
    sticker_img: { type: String, default: '' },
    signature: { type: String, default: '' },
    message_style: { type: String, default: '' },
    text_color: { type: String, default: '' },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });


// For pagination
cardEditorSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Card_editor', cardEditorSchema);