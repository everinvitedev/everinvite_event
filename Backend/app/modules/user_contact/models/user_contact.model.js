const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const usercontactSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', default: '', index: true },
  fullName: { type: String, default: '', index: true },
  phone: { type: String, default: '', index: true },
  email: { type: String, default: '', index: true },
  status: { type: String, default: 'Active', enum: status, index: true },
  isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
usercontactSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('User_Contact', usercontactSchema);