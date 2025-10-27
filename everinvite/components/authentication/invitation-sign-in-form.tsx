/* eslint-disable unused-imports/no-unused-vars */
/* eslint-disable no-unused-vars */
import { useUserLogin } from "@/hooks/react-query/react-hooks/authPage.hook";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import validationText from "@/json/messages/validationText";
import { setCookieClient } from "@/lib/functions/storage.lib";
import { emailRegex } from "@/lib/regex";
import { initializeSocket } from "@/lib/socketService";
import { setGuestLoginToVievCard } from "@/reduxtoolkit/slices/invitationCardSlice";
import { setLoginData } from "@/reduxtoolkit/slices/userSlice";
import { InvitationAuthhWrap } from "@/styles/StyledComponents/InvitationAuthStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import MailIcon from "@/ui/Icons/MailIcon";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Grid, Stack, Typography } from "@mui/material";
import { useRouter } from "next/router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import * as yup from "yup";
import BtnLoader from "../BtnLoader/BtnLoader";
import EmailVerifyModal from "../ForgotPassword/EmailVerifyModal";
import Link from "next/link";

interface Submitpayload {
  email?: string;
  password: string;
}

const loginSchema = yup.object().shape({
  // email: yup
  //   .string()
  //   .trim()
  //   .email(validationText.error.email_format)
  //   .required(validationText.error.enter_email)
  //   .matches(emailRegex, validationText.error.email_format),
  password: yup.string().trim().required(validationText.error.enter_password)
});

const InvitationSignInForm = ({
  userAuthenticationProcessTypeHandler,
  email,
  userCheckingHandler
}: any) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { guestLoginToVievCard }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );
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
    mutate(
      { ...data, email },
      {
        onSuccess(response) {
          const { page, url } = guestLoginToVievCard || {};
          const { data, token } = response ?? {};
          setCookieClient("everInvite_token", token);
          dispatch(setLoginData(data));
          // router.push(url || `/dashboard/account-settings`);
          dispatch(
            setGuestLoginToVievCard({
              page: "",
              url: ""
            })
          );
          initializeSocket();
          userCheckingHandler()
        },
        onError: (error: any) => {
          console.log(error);
        }
      }
    );
  };

  const handelOpen = () => {
    setOpen(true);
  };

  const handelClose = () => {
    setOpen(false);
  };

  return (
    <InvitationAuthhWrap>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box className="form">
          <Box className="Info_holder">
            <Grid container spacing={2.5}>
              <Grid item xs={12}>
                <InputFieldCommon
                  value={email}
                  placeholder="Enter email address or phone number "
                  isHeading
                  headingText="Email Address/Phone"
                  adorMentIcon={<MailIcon />}
                  disabled
                  // {...register("email")}
                  // error={!!errors.email}
                  // helperText={errors.email?.message}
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
              className="forgot_pass new-frgtpass"
            >
              <CustomButtonPrimary
                variant="text"
                color="primary"
                onClick={handelOpen}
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
            >
              {!isPending ? " Sign In" : <BtnLoader btnText="Signing in..." />}
            </CustomButtonPrimary>
          </Box>
          <Box className="singUp">
            <Typography variant="body1">
              Don’t Have an Account?
              <span
                onClick={() =>
                  userAuthenticationProcessTypeHandler("registration")
                }
              >
                Sign Up
              </span>
            </Typography>
          </Box>
        </Box>
      </form>
      <EmailVerifyModal
        open={open}
        onClose={handelClose}
        handelClose={handelClose}
      />
    </InvitationAuthhWrap>
  );
};

export default InvitationSignInForm;
