export type CommonButtonType = {
  children: JSX.Element;
  variant?: "text" | "outlined" | "contained";
  disabled: boolean;
  onClick?: () => {};
  color?:
    | "inherit"
    | "primary"
    | "secondary"
    | "success"
    | "error"
    | "info"
    | "warning";
  size?: "small" | "medium" | "large";
  fullWidth?: boolean;
  type?: "button" | "submit" | "reset";
  endIcon?: JSX.Element;
  startIcon?: JSX.Element;
  loading?: boolean;
};

export type userData = {
  _id: string;
  role: {
    _id: string;
    role: string;
    roleDisplayName: string;
  };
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
  location: { type: string; coordinates: number[] };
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
};

export {};
