const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const homeSchema = new Schema({
    title: { type: String, default: '', index: true },
    description: { type: String, default: '', index: true },
    image: { type: String, default: '', index: true },
    slug: { type: String, default: '', index: true },
    status: { type: String, default: '', index: true },
    isDeleted: { type: Boolean, default: false, enum: [true, false] }
}, { timestamps: true, versionKey: false });

// For pagination
homeSchema.plugin(mongooseAggregatePaginate);

// create the model for Cms and expose it to our app
module.exports = mongoose.model('Home_Content', homeSchema);