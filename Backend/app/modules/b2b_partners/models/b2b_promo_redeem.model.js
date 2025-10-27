const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Redeemed', 'Pending'];

const b2bPromoRedeemSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: 'user', default: null, index: true },
    b2b_partner_id: { type: Schema.Types.ObjectId, ref: 'BusinesPartner', default: null, index: true },
    promo_code: { type: String, default: '', index: true },
    status: { type: String, default: 'Redeemed', enum: status, index: true },
    isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
b2bPromoRedeemSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('B2b_promo_redeem', b2bPromoRedeemSchema);