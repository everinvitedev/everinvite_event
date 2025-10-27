const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const colorSchema = new Schema({
  category_id: [{ type: Schema.Types.ObjectId, default: null, index: true }],
  hexcode: { type: String, default: '', index: true },
  slug: { type: String, default: '', index: true },
  image: { type: String, default: '' },
  status: { type: String, default: 'Active', enum: status, index: true },
  isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
colorSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Color', colorSchema);