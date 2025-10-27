const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const txnTypes = ['Card Booking', 'Refund', 'Other'];

const PaymentSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: 'User', index: true, sparse: true },
    card_booking_id: { type: Schema.Types.ObjectId, ref: 'Card_booking', index: true, sparse: true },
    amount: { type: Number, default: 0, index: true },
    stripe_charge_id: { type: String, default: '', index: true },
    transaction_type: { type: String, default: 'Other', enum: txnTypes, index: true },
    date: { type: Date, default: new Date(), index: true },
    status: { type: String, enum: ['Pending', 'Successful', 'Failed', 'Cancelled'], default: 'Pending', index: true },
    isDeleted: { type: Boolean, default: false, enum: [true, false], index: true }

}, { timestamps: true, versionKey: false });


PaymentSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Payment', PaymentSchema);
