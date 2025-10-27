const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const eventQuestionResponseSchema = new Schema({
    card_envelope_event_id: { type: Schema.Types.ObjectId, ref: 'Card_envelope_event', default: null, index: true },
    user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    question_id: { type: Schema.Types.ObjectId, ref: 'Card_envelope_question', default: null, index: true },
    answer: { type: String, default: '', index: true, sparse: true },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });


// For pagination
eventQuestionResponseSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Event_question_response', eventQuestionResponseSchema);