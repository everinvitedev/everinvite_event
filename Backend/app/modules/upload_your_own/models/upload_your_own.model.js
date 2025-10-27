const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const uploadYourOwnSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    template_id: { type: Schema.Types.ObjectId, ref: 'template_management', default: null, index: true },
    card_envelope_id: { type: Schema.Types.ObjectId, ref: 'Card_envelope', default: null, index: true },
    multiple_card_envelope_id: { type: Schema.Types.ObjectId, ref: 'Multiple_card_envelope', default: null, index: true },
    upload_type: { type: String, default: '', index: true, sparse: true },
    file: { type: String, default: '', sparse: true },
    file_style: { type: String, default: '', sparse: true },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });


// For pagination
uploadYourOwnSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Upload_your_own', uploadYourOwnSchema);