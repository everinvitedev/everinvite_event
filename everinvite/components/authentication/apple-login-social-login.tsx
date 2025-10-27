import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import AppleButtonIcon from "@/ui/Icons/AppleButtonIcon";
import React, { useEffect } from "react";

declare global {
  interface Window {
    AppleID: any;
  }
}

const AppleLoginSocialLogin = () => {
  const appleLoginInitiator = () => {
    window.AppleID.auth.signIn();
  };
  return (
    <CustomButtonPrimary
      variant="outlined"
      color="primary"
      className="social_btn"
      startIcon={<AppleButtonIcon />}
      fullWidth
      onClick={appleLoginInitiator}
    >
      Continue with Apple
    </CustomButtonPrimary>

    // <div
    //   id="appleid-signin"
    //   className="signin-button"
    //   data-color="black"
    //   data-border="true"
    //   data-type="sign-in"
    // ></div>
  );
};

export default AppleLoginSocialLogin;
