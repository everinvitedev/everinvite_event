const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const templatemangementSchema = new Schema({
  plan_name: { type: String, default: '', index: true },
  price: { type: Number, deafult: '', index: true },
  guest_limit: { type: Number, deafult: '', index: true },
  price_per_guest: { type: Number, deafult: 0, index: true },
  free_thank_you_cards: { type: Boolean, default: true },
  status: { type: String, default: 'Active', enum: status, index: true },
  isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
templatemangementSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('template_management_plan', templatemangementSchema);