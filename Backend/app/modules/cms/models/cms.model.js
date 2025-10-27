const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const CmsSchema = new Schema({
    title: { type: String, default: '' },
    slug: { type: String, default: '' },
    content: { type: String, default: '' },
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
    isDeleted: { type: Boolean, default: false, enum: [true, false] }
}, { timestamps: true, versionKey: false });

// For pagination
CmsSchema.plugin(mongooseAggregatePaginate);

// create the model for Cms and expose it to our app
module.exports = mongoose.model('Cms', CmsSchema);