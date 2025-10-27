const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const cardDesignSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    template_id: { type: Schema.Types.ObjectId, ref: 'template_management', default: null, index: true },
    // stickers: [{ type: Schema.Types.ObjectId, ref: 'Sticker', default: null }],
    // signature: { type: String, default: '' },
    // image: { type: String, default: '' },
    message: { type: String, default: '' },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
cardDesignSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Card_design', cardDesignSchema);