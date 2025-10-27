const mongoose = require('mongoose');
require('@mongoosejs/double');
const Schema = mongoose.Schema;
const bcrypt = require('bcryptjs');
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');
const registerType = ['normal', 'google', 'apple'];

const UserSchema = new Schema({
  role: { type: Schema.Types.ObjectId, ref: 'Role', index: true },
  parent_id: { type: Schema.Types.ObjectId, default: null, ref: 'Users', index: true },

  /* User Personal Information */
  first_name: { type: String, default: '', index: true },
  last_name: { type: String, default: '', index: true },
  slug: { type: String, default: '', index: true },
  fullName: { type: String, default: '', index: true },
  bio: { type: String, default: '' },
  profile_image: { type: String, default: '' },

  /* User Contact Information */
  phone: { type: String, default: '', index: true },
  countryCode: { type: String, default: '', index: true },
  countryShortName: { type: String, default: 'US', index: true },
  /* User Login Information */
  email: { type: String, default: '', index: true },
  password: { type: String, default: '' },

  /* User Business Details */
  business_name: { type: String, default: '' },
  business_location: { type: String, default: '' },
  state_city: { type: String, default: '' },
  location: { type: { type: String, default: 'Point' }, coordinates: { type: [Number], default: [0, 0] } },

  /* User PrivacyPolicy & TermsAndConditions Consent */
  agreedToTerms: { type: Boolean, default: false, index: true },
  agreedToPrivaryPolicy: { type: Boolean, default: false, index: true },

  /* Registration Type And Social Login Information */
  registerType: { type: String, default: 'normal', enum: registerType },
  socialId: { type: String, default: '' },
  platform: { type: String, default: 'google', enum: ["google", 'apple'] },

  /* User Stripe Id */
  stripeCustomerId: { type: String, default: '' },
  /** AutoFillup Otp */
  /** OTP */
  reset_password_otp: { type: String, default: '', sparse: true },
  reset_password_otp_expire_on: { type: Date, default: null, sparse: true },
  isOnline: { type: Boolean, default: false, index: true },
  isOtpVerified: { type: Boolean, default: false, index: true },
  isEmailVerified: { type: Boolean, default: false, index: true },
  isAccountVerified: { type: Boolean, default: false },
  isDeleted: { type: Boolean, default: false, index: true },
  status: { type: String, default: 'Active', enum: ['Active', 'Inactive', 'Banned'], index: true }
}, { timestamps: true, versionKey: false });


// generating a hash
UserSchema.methods.generateHash = function (password) {
  return bcrypt.hashSync(password.toString(), bcrypt.genSaltSync(parseInt(config.auth.saltRounds)), null);
};


// checking if password is valid
UserSchema.methods.validPassword = function (password, checkPassword) {
  return bcrypt.compareSync(password, checkPassword);
};

UserSchema.virtual('userdevices', {
  ref: 'user_devices',
  localField: '_id',
  foreignField: 'userId'
});

// For pagination
UserSchema.plugin(mongooseAggregatePaginate);

// create the model for User and expose it to our app
module.exports = mongoose.model('User', UserSchema);