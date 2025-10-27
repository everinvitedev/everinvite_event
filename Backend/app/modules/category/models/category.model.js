const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const categorySchema = new Schema({
  title: { type: String, default: '', index: true },
  slug: { type: String, default: '', index: true },
  link: { type: String, default: '', index: true },
  image: { type: String, default: '' },
  seo_page_name: { type: String, default: '', sparse: true },
  seo_page_url: { type: String, default: '', sparse: true },
  seo_meta_title: { type: String, default: '', sparse: true },
  seo_meta_keyword: { type: String, default: '', sparse: true },
  seo_meta_description: { type: String, default: '', sparse: true },
  seo_og_title: { type: String, default: '', sparse: true },
  seo_og_description: { type: String, default: '', sparse: true },
  seo_canonical_url: { type: String, default: '', sparse: true },
  seo_robots_meta_tag: { type: String, default: '', sparse: true },
  seo_og_graph_image: { type: String, default: '', sparse: true },
  seo_schema: { type: String, default: '', sparse: true },
  status: { type: String, default: 'Active', enum: status, index: true },
  isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
categorySchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Category', categorySchema);