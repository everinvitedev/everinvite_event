const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const subCategorySchema = new Schema({
  category_id: { type: mongoose.Types.ObjectId, ref: 'Category', default: null, index: true },
  title: { type: String, default: '', index: true },
  amazonurl: { type: String, default: '' },
  walmarturl: { type: String, default: '' },
  slug: { type: String, default: '', index: true },
  image: { type: String, default: '' },
  status: { type: String, default: 'Active', enum: status, index: true },
  isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
subCategorySchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('sub_category', subCategorySchema);