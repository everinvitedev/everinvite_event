const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const CustomQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ['text', 'radio', 'checkbox', 'dropdown'],
      required: true,
    },
    options: {
      type: [String],
      default: [], // empty for text type
    },
  },
  { _id: false } // prevents sub-document from creating its own _id
);

const eventRegistrationSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    event_title: { type: String, default: '', sparse: true },
    event_summary:{ type: String, default: '', sparse: true },
    event_date: { type: Date, default: null, sparse: true },
    event_startTime: { type: String, default: 0, sparse: true },
    event_endTime: { type: String, default: 0, sparse: true },
    event_location: { type: String, default: '', index: true, sparse: true },
    customQuestions: { type: [CustomQuestionSchema],default: []},
    ticketType: { type: String, default: '', sparse: true },
    ticketName: { type: String, default: '', sparse: true },
    ticketAvailable: { type: Number, default: 0, sparse: true },
    ticketPrice: { type: Number, default: 0, sparse: true },
    salesStartDate: { type: Date, default: null, sparse: true },
    salesStartTime: { type: String, default: 0, sparse: true },
    salesEndDate: { type: Date, default: null, sparse: true },
    salesEndTime: { type: String, default: 0, sparse: true },
    showSalesDates: { type: Boolean, default: false, sparse: true },
    ticketDescription: { type: String, default: '', sparse: true },
    organizerName: { type: String, default: '', sparse: true },
    organizerEmail: { type: String, default: '', sparse: true },
    absorbFees: { type: Boolean, default: false, sparse: true },
    event_imageUrl: { type: String, default: '', sparse: true },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });


// For pagination
eventRegistrationSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Event_Registration', eventRegistrationSchema);