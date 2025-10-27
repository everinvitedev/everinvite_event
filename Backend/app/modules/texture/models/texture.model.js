const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const textureSchema = new Schema({
    added_by_user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    texture_image: { type: String, default: '' },
    variant: { type: String, default: 'Free', enum: ['Free', 'Premium'], index: true },
    status: { type: String, default: 'Active', enum: status, index: true },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
textureSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Texture', textureSchema);