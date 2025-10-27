const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const groupSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', default: '', index: true },
  name: { type: String, default: '', index: true },
  status: { type: String, default: 'Active', enum: status, index: true },
  isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
groupSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Group', groupSchema);