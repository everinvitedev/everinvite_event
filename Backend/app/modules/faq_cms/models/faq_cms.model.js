const mongoose = require('mongoose');
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');
// define the schema for our user model

const faqCmsSchema = new mongoose.Schema({
    question: { type: String, required: true, default: '', index: true },
    answer: { type: String, required: true, default: '', index: true },
    slug: {
        type: String, default: '', index: true
    },
    isDeleted: {
        type: Boolean, default: false, enum: [true, false]
    },
    status: {
        type: String, default: 'Active', enum: ['Active', 'Inactive']
    }
},
    {
        timestamps: true,
        versionKey: false
    })

faqCmsSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('FaqCms', faqCmsSchema);