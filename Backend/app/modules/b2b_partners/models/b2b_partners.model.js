const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const businespartnerSchema = new Schema({
  name: { type: String, default: '', index: true },
  slug: { type: String, default: '', index: true },
  email: { type: String, default: '', index: true },
  phone: { type: String, default: '', index: true },
  address: { type: String, default: '', index: true },
  uniqueLink: { type: String, default: '', index: true },
  promo_code: { type: String, default: '', index: true },
  validity_start_date: { type: Date, default: null, index: true },
  validity_end_date: { type: Date, default: null, index: true },
  status: { type: String, default: 'Active', enum: status, index: true },
  isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
businespartnerSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('BusinesPartner', businespartnerSchema);