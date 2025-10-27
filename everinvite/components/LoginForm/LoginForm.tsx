import AuthMain from "@/components/AuthWrap/AuthWrap";
import { useUserLogin } from "@/hooks/react-query/react-hooks/authPage.hook";
import validationText from "@/json/messages/validationText";
import { setCookieClient } from "@/lib/functions/storage.lib";
import { emailRegex } from "@/lib/regex";
import { setLoginData } from "@/reduxtoolkit/slices/userSlice";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import AppleButtonIcon from "@/ui/Icons/AppleButtonIcon";
import GoogleButton from "@/ui/Icons/GoogleButton";
import MailIcon from "@/ui/Icons/MailIcon";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
// import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import * as yup from "yup";
import BtnLoader from "../BtnLoader/BtnLoader";
import EmailVerifyModal from "../ForgotPassword/EmailVerifyModal";

interface Submitpayload {
  email: string;
  password: string;
}

// interface LoginFormProps {
//   handlePasswordModalOpen: () => void;
// }

const loginSchema = yup.object().shape({
  email: yup
    .string()
    .trim()
    .email(validationText.error.email_format)
    .required(validationText.error.enter_email)
    .matches(emailRegex, validationText.error.email_format),
  password: yup.string().trim().required(validationText.error.enter_password)
});

const LoginForm = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  // const queryClient = useQueryClient();
  // const [isLoading, setIsLoading] = useState<boolean>(false);
  const [open, setOpen] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<Submitpayload>({
    resolver: yupResolver(loginSchema)
  });
  const { mutate, isPending } = useUserLogin();

  const onSubmit = (data: Submitpayload) => {
    mutate(data, {
      onSuccess(response) {
        const { data, token } = response ?? {};
        setCookieClient("everInvite_token", token);
        dispatch(setLoginData(data));
        router.push(`/dashboard/account-settings`);
      },
      onError: (error: any) => {
        console.log(error);
      }
    });
  };

  const handelOpen = () => {
    setOpen(true);
  };

  const handelClose = () => {
    setOpen(false);
  };
  return (
    <AuthMain isLeftBook>
      <Container fixed>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box className="form">
            <Typography variant="h2">Welcome Back!</Typography>
            <Typography variant="body1" className="light_font">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
              commodo at sit mi sed gravida et imperdiet
            </Typography>
            <Box className="Info_holder">
              <Grid container spacing={2.5}>
                <Grid item xs={12}>
                  <InputFieldCommon
                    placeholder="Enter email address or phone number "
                    isHeading
                    headingText="Email Address/Phone"
                    adorMentIcon={<MailIcon />}
                    {...register("email")}
                    error={!!errors.email}
                    helperText={errors.email?.message}
                  />
                </Grid>
                <Grid item xs={12}>
                  <InputFieldCommon
                    placeholder="Enter password "
                    isHeading
                    isPassword
                    headingText="password"
                    {...register("password")}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                  />
                </Grid>
              </Grid>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="right"
                className="forgot_pass"
              >
                <CustomButtonPrimary
                  variant="text"
                  color="primary"
                  onClick={handelOpen}
                  //   onClick={handlePasswordModalOpen}
                >
                  Forgot Password?
                </CustomButtonPrimary>
              </Stack>
              <CustomButtonPrimary
                color="primary"
                variant="contained"
                className="sing_in_butt"
                fullWidth
                type="submit"
                // disabled={isPending || resendOTPPending}
              >
                {!isPending ? (
                  " Sign In"
                ) : (
                  <BtnLoader btnText="Signing in..." />
                )}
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
                Don’t Have an Account?
                <Link href="/auth/register/">Sign Up</Link>
              </Typography>
            </Box>
          </Box>
        </form>
      </Container>
      <EmailVerifyModal
        open={open}
        onClose={handelClose}
        handelClose={handelClose}
      />
      {/* <MuiModalWrapper
        open={open}
        onClose={handelClose}
        className="cmnModalStyled forgtModal"
      >
        <Box className="secheadingModal">
          <Typography variant="h2" className="HeadingModalHd">
            Forgot Password?
          </Typography>
          <Typography variant="body1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
            commodo at sit mi sed gravida et imperdiet
          </Typography>
        </Box>
        <InputFieldCommon
          isHeading
          headingText="Email Address"
          placeholder="Enter email address"
          adorMentIcon={<EmailIcon />}
        />
        <BtoBModalWrap>
          <Stack
            direction="column"
            alignItems="center"
            className="Btn_Stack fgBtn_Stack"
          >
            <CustomButtonPrimary
              variant="contained"
              color="primary"
              fullWidth
              className="sendBtn"
            >
              Send
            </CustomButtonPrimary>
            <CustomButtonPrimary
              variant="text"
              color="primary"
              fullWidth
              onClick={handelClose}
              className="fgBtn"
            >
              Cancel
            </CustomButtonPrimary>
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper> */}
    </AuthMain>
  );
};

export default LoginForm;
