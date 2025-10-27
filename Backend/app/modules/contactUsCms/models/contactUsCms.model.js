const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const contactUsCmsSchema = new Schema({
    header_title: { type: String, default: "", index: true },
    header_description: { type: String, default: "", index: true },
    section_1_title: { type: String, default: "",index:true },
    section_1_description: { type: String, default: "",index:true },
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
    isDeleted: { type: Boolean, default: false, enum: [true, false] },
    status: { type: String, default: 'Active', enum: ['Active', 'Inactive'] }
}, {
    timestamps: true,
    versionKey: false
});

contactUsCmsSchema.plugin(mongooseAggregatePaginate);

module.exports = new mongoose.model('contact-us-cms', contactUsCmsSchema);
