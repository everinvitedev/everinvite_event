const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const groupcontactSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', default: '', index: true },
  group_id: { type: Schema.Types.ObjectId, ref: 'Group', default: '', index: true },
  contact: { type: Schema.Types.ObjectId, ref: 'User_Contact', default: '', index: true },
  status: { type: String, default: 'Active', enum: status, index: true },
  isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
groupcontactSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Group_Contact', groupcontactSchema);