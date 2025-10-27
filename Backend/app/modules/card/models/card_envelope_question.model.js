const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const cardEnvelopeQuestionSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    card_envelope_id: { type: Schema.Types.ObjectId, ref: 'Card_envelope', default: null, index: true },
    question: { type: String, default: '', sparse: true },
    options: [{ type: String, default: '', sparse: true }],
    isEnabled: { type: Boolean, default: false, index: true },
    added_by: { type: String, default: '', enum: ['User', 'Admin'], index: true },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });


// For pagination
cardEnvelopeQuestionSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Card_envelope_question', cardEnvelopeQuestionSchema);