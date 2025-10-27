const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const favouritecardSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
  template_id: { type: Schema.Types.ObjectId, ref: 'template_management', default: null, index: true },
  isFavourite: { type: Boolean, default: false, index: true },
  status: { type: String, default: 'Active', enum: status, index: true },
  isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
favouritecardSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('favourite_card', favouritecardSchema);