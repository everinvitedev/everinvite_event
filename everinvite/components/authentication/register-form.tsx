import { useUserSignUp } from "@/hooks/react-query/react-hooks/authPage.hook";
import { SignupPayload } from "@/interface/signUp.interfaces";
import validationText from "@/json/messages/validationText";
import { emailRegex } from "@/lib/regex";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import AppleButtonIcon from "@/ui/Icons/AppleButtonIcon";
import CheckedIcon from "@/ui/Icons/CheckedIcon";
import GoogleButton from "@/ui/Icons/GoogleButton";
import MailIcon from "@/ui/Icons/MailIcon";
import PhoneIcon from "@/ui/Icons/PhoneIcon";
import ProfileIcon from "@/ui/Icons/ProfileIcon";
import UncheckedIcon from "@/ui/Icons/UncheckedIcon";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Checkbox, Container, Grid, Typography } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import BtnLoader from "../BtnLoader/BtnLoader";
import { userGivenNumberValidationFunc } from "@/lib/functions/_helpers.lib";

interface SignupPayloadData {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  password: string;
  confirm_password: string;
}

const signupSchema = yup.object().shape({
  email: yup
    .string()
    .trim()
    .email(validationText.error.email_format)
    .required(validationText.error.enter_email)
    .matches(emailRegex, validationText.error.email_format),
  first_name: yup
    .string()
    .trim()
    .matches(/^[A-Za-z]+$/, "First name must contain only alphabets")
    .required(validationText.error.first_name),
  last_name: yup
    .string()
    .trim()
    .matches(/^[A-Za-z]+$/, "Last name must contain only alphabets")
    .required(validationText.error.last_name),
  password: yup.string().trim().required(validationText.error.password),
  confirm_password: yup
    .string()
    .trim()
    .required(validationText.error.enter_password_confirm)
    .oneOf([yup.ref("password"), null], validationText.error.passwordMatch)
  // phone: yup
  //   .string()
  //   .required(validationText.error.phone_required) // Phone number is required
  //   .matches(/^[0-9]*$/, validationText.error.phone_invalid) // Only digits allowed
  //   .min(10, "Phone number must be at least 10 digits") // Minimum length
  //   .max(15, "Phone number must be at most 15 digits")
});

const RegisterForm = () => {
  const router = useRouter();
  const [agreed, setAgreed] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
    getValues,
    trigger
  } = useForm<SignupPayloadData>({
    resolver: yupResolver(signupSchema)
  });

  const { mutate, isPending } = useUserSignUp();

  const handleAgreementChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setAgreed(event.target.checked);
  };

  const onSubmit = (data: SignupPayloadData) => {
    const payload: SignupPayload = {
      email: data.email,
      password: data.password,
      first_name: data.first_name,
      last_name: data?.last_name,
      phone: data?.phone
    };
    mutate(payload, {
      onSuccess(response) {
        // const { data } = response ?? {};
        router.push("/auth/login");
        //   setCookieClient("isTimerOn", "true");
        //   setCookieClient("isEmailVerified", `${data?.isEmailVerified}`);
        //   setCookieClient("_OTP_send", `true`);
        //   setCookieClient("userEmail", `${data?.email}`);
        reset();
        console.log(response);
      },
      onError() {}
    });
  };

  useEffect(() => {
    const { email } = router?.query || {};
    email && setValue("email", `${email}`);
  }, [router]);

  // const handleNavigate = () => {
  //   router.push("/");
  // };
  return (
    <Container fixed>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box className="form">
          <Typography variant="h2">Register Now</Typography>
          <Typography variant="body1" className="light_font">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
            commodo at sit mi sed gravida et imperdiet
          </Typography>
          <Box className="Info_holder">
            <Grid container spacing={2.5}>
              <Grid item xs={12} md={6}>
                <InputFieldCommon
                  placeholder="Enter first name "
                  isHeading
                  adorMentIcon={<ProfileIcon />}
                  headingText="First Name"
                  {...register("first_name", {
                    onChange() {
                      if (getValues("first_name")) {
                        trigger("first_name");
                      }
                    }
                  })}
                  error={!!errors.first_name}
                  helperText={errors.first_name?.message as string}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <InputFieldCommon
                  placeholder="Enter last name "
                  isHeading
                  adorMentIcon={<ProfileIcon />}
                  headingText="Last Name"
                  {...register("last_name", {
                    onChange() {
                      if (getValues("last_name")) {
                        trigger("last_name");
                      }
                    }
                  })}
                  error={!!errors.last_name}
                  helperText={errors.last_name?.message as string}
                />
              </Grid>
              <Grid item xs={12}>
                <InputFieldCommon
                  placeholder="Enter email address "
                  isHeading
                  adorMentIcon={<MailIcon />}
                  headingText="Email Address"
                  {...register("email")}
                  error={!!errors.email}
                  helperText={errors.email?.message as string}
                />
              </Grid>
              <Grid item xs={12}>
                <InputFieldCommon
                  placeholder="Enter mobile number"
                  isHeading
                  adorMentIcon={<PhoneIcon />}
                  headingText="Mobile number"
                  {...register("phone")}
                  error={!!errors.phone}
                  helperText={errors.phone?.message as string}
                  onKeyPress={userGivenNumberValidationFunc}
                  // maxLength={10}
                />
              </Grid>
              <Grid item xs={12}>
                <InputFieldCommon
                  placeholder="Enter password "
                  isHeading
                  isPassword
                  headingText="password"
                  {...register("password", {
                    onChange: () => {
                      if (getValues("confirm_password")) {
                        trigger("confirm_password");
                      }
                    }
                  })}
                  error={!!errors.password}
                  helperText={errors.password?.message as string}
                />
              </Grid>
              <Grid item xs={12}>
                <InputFieldCommon
                  placeholder="Re-confirm password "
                  isHeading
                  isPassword
                  headingText="Confirm Password"
                  {...register("confirm_password", {
                    onChange: () => {
                      trigger("confirm_password");
                    }
                  })}
                  error={Boolean(errors?.confirm_password)}
                  helperText={errors.confirm_password?.message as string}
                />
              </Grid>
            </Grid>
            <Box className="select_Box">
              <Checkbox
                icon={<UncheckedIcon />}
                checkedIcon={<CheckedIcon />}
                disableRipple
                onChange={handleAgreementChange}
              />
              <Typography variant="body1">
                By checking this box, I agree to receive text messages from
                Everinvite along with
                <Link href="/terms-and-conditions">Terms</Link> and{" "}
                <Link href="/privacy-policy">Policy</Link>
              </Typography>
            </Box>
            <CustomButtonPrimary
              color="primary"
              variant="contained"
              className="save_butt"
              fullWidth
              type="submit"
              disabled={!agreed || isPending}
            >
              {!isPending ? "Sign Up" : <BtnLoader btnText="Signing up..." />}
            </CustomButtonPrimary>
          </Box>

          <Box className="or">
            <Typography variant="caption">Or</Typography>
          </Box>
          <Box className="lower_btn_grp">
            <CustomButtonPrimary
              variant="outlined"
              color="primary"
              className="social_btn"
              startIcon={<GoogleButton />}
              fullWidth
            >
              Continue with Google
            </CustomButtonPrimary>
            <CustomButtonPrimary
              variant="outlined"
              color="primary"
              className="social_btn"
              startIcon={<AppleButtonIcon />}
              fullWidth
            >
              Continue with Apple
            </CustomButtonPrimary>
          </Box>
          <Box className="singUp">
            <Typography variant="body1">
              Have an Account?
              <Link href="/auth/login/">Sign In</Link>
            </Typography>
          </Box>
        </Box>
      </form>
    </Container>
  );
};

export default RegisterForm;
