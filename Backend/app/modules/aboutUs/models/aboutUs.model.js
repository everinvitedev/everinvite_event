const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const AboutUsSchema = new Schema({
    header_title: { type: String, default: '', index: true },
    header_image_1: { type: String, default: '', index: true },
    header_image_2: { type: String, default: '', index: true },
    header_description: { type: String, default: '' },
    section_1_title: { type: String, default: '', index: true },
    section_1_description: { type: String, default: '', index: true },
    section_1_image: { type: String, default: '', index: true },
    section_2_title: { type: String, default: '', index: true },
    section_2_description: { type: String, default: '', index: true },
    section_3_title: { type: String, default: '', index: true },
    section_3_description: { type: String, default: '', index: true },
    section_3_image: { type: String, default: '', index: true },
    section_4_title: { type: String, default: '', index: true },
    section_4_description: { type: String, default: '', index: true },
    section_4_image: { type: String, default: '', index: true },
    section_5_title: { type: String, default: '', index: true },
    section_5_description: { type: String, default: '', index: true },
    section_5_image: { type: String, default: '', index: true },
    section_6_title: { type: String, default: '', index: true },
    section_6_description: { type: String, default: '', index: true },
    section_6_image: { type: String, default: '', index: true },
    slug: { type: String, default: '', index: true },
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
    status: { type: String, default: '', index: true },
    isDeleted: { type: Boolean, default: false, enum: [true, false] }
}, { timestamps: true, versionKey: false });

// For pagination
AboutUsSchema.plugin(mongooseAggregatePaginate);

// create the model for Cms and expose it to our app
module.exports = mongoose.model('AboutUs', AboutUsSchema);