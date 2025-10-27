const mongoose = require('mongoose');
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');
// define the schema for our user model

const faqSchema = new mongoose.Schema({
    header_image: { type: String, default: '', index: true },
    header_title: { type: String, default: '', index: true },
    header_description: { type: String, default: '' },
    title: { type: String, default: '', index: true },
    description: { type: String, default: '', index: true },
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
    isDeleted: { type: Boolean, default: false, enum: [true,false], index: true },
    status: { type: String, default: 'Active', enum: ['Active', 'Inactive'], index: true }
}, {
    timestamps: true,
    versionKey: false
})

faqSchema.plugin(mongooseAggregatePaginate);



module.exports = mongoose.model('Faq', faqSchema);