const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const templatemangementSchema = new Schema({
  category_id: { type: Schema.Types.ObjectId, ref: 'Category', default: null, index: true },
  subcategory_id: { type: Schema.Types.ObjectId, ref: 'sub_category', default: null, index: true },
  envelope_id: { type: Schema.Types.ObjectId, ref: 'Envelope', default: null, index: true },
  type: { type: String, default: '', enum: ['Invitation', 'Greeting'], index: true },
  title: { type: String, default: '', index: true },
  description: { type: String, default: '', index: true },
  file: { type: String, default: '' },
  upload_type: { type: String, default: '' },
  slug: { type: String, default: '', index: true },
  isfeature: { type: Boolean, default: false, index: true },
  variant: { type: String, default: 'Free', enum: ['Free', 'Premium'], index: true },
  price: { type: Number, default: 0, index: true },
  brand_id: { type: Schema.Types.ObjectId, ref: 'Brand', default: null, index: true },
  theme_id: { type: Schema.Types.ObjectId, ref: 'Theme', default: null, index: true },
  show_only_id: { type: Schema.Types.ObjectId, ref: 'ShowOnly', default: null, index: true },
  texture_id: { type: Schema.Types.ObjectId, ref: 'Texture', default: null, index: true },
  background_color: { type: String, default: '', index: true },
  thumbnail_upload_type: { type: String, default: '' },
  thumbnail_image: { type: String, default: '' },
  card_text: { type: String, default: '' },
  question_1: { type: String, default: '' },
  question_2: { type: String, default: '' },
  options_2: [{ type: String, default: '' }],
  status: { type: String, default: 'Active', enum: status, index: true },
  isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
templatemangementSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('template_management', templatemangementSchema);