export interface LoginResponseRoot {
  status: number;
  type: string;
  message: string;
  data: Data;
  token: string;
}

export interface Data {
  _id: string;
  role: Role;
  parent_id: any;
  first_name: string;
  last_name: string;
  slug: string;
  fullName: string;
  bio: string;
  profile_image: string;
  phone: string;
  countryCode: string;
  countryShortName: string;
  email: string;
  business_name: string;
  business_location: string;
  state_city: string;
  location: Location;
  agreedToTerms: boolean;
  agreedToPrivaryPolicy: boolean;
  registerType: string;
  stripeCustomerId: string;
  otp: string;
  otpExpireTime: any;
  isOnline: boolean;
  isOtpVerified: boolean;
  isEmailVerified: boolean;
  isAccountVerified: boolean;
  socialAccount: any[];
  businessOwnerDetails: any;
  userType: string;
}

export interface Role {
  _id: string;
  role: string;
  roleDisplayName: string;
}

export interface Location {
  type: string;
  coordinates: number[];
}
