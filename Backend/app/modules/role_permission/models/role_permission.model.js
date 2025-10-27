const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const status = ['Active', 'Inactive'];

const permissionTypes = [
  'dashboard',
  'user_management',
  'admin_user_management',
  'business_partners_management',
  'business_requests_management',
  'role_permission_management',
  'category_management',
  'sub_category_management',
  'color_management',
  'brand_management',
  'theme_management',
  'show_only_management',
  'card_template_plan_management',
  'card_template_management',
  'cms_management',
  'about_us_management',
  'faq_management',
  'faq_cms_management',
  'home_seo_management',
  'contact_cms_management',
  'payment_management',
  'contact_us_management',
  'settings_management',
  'seal_management',
  'stamp_management',
  'liner_management',
  'sticker_management',
  'texture_management',
  'background_management',
  'gift_card_management',
  'envelope_management', 
  'user_logout'
];

const rolepermissionSchema = new Schema({
  role: { type: Schema.Types.ObjectId, ref: "role", default: null, index: true },
  permissionall: { type: [String], enum: permissionTypes, index: true },
  status: { type: String, default: 'Active', enum: status, index: true },
  isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, versionKey: false });

// For pagination
rolepermissionSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('role_permission', rolepermissionSchema);