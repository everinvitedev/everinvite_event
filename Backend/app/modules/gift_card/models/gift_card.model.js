const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const giftCardSchema = new Schema({
    image: { type: String, default: '', sparse: true },
    url: { type: String, default: '', index: true, sparse: true },
    status: { type: String, default: 'Active', enum: status, index: true },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });


// For pagination
giftCardSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Gift_card', giftCardSchema);