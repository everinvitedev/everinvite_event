const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const backgroundSchema = new Schema({
    added_by_user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    title: { type: String, default: '' },
    color_code: { type: String, default: '' },
    variant: { type: String, default: 'Free', enum: ['Free', 'Premium'], index: true },
    status: { type: String, default: 'Active', enum: status },
    isDeleted: { type: Boolean, default: false, enum: [true, false] },
}, { timestamps: true, versionKey: false });


// For pagination
backgroundSchema.plugin(mongooseAggregatePaginate);


// create the model for users and expose it to our app
module.exports = mongoose.model('Background', backgroundSchema);