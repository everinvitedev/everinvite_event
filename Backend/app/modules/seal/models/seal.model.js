const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const sealSchema = new Schema({
  image: { type: String, default: '' },
  variant: { type: String, default: 'Free', enum: ['Free', 'Premium'], index: true },
  status: { type: String, default: 'Active', enum: status, index: true },
  isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
sealSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Seal', sealSchema);