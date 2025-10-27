const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const envelopeSchema = new Schema({
    added_by_user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    envelope_image: { type: String, default: '' },
    envelope_color: { type: String, default: '' },
    variant: { type: String, default: 'Free', enum: ['Free', 'Premium'], index: true },
    status: { type: String, default: 'Active', enum: status, index: true },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });


// For pagination
envelopeSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Envelope', envelopeSchema);