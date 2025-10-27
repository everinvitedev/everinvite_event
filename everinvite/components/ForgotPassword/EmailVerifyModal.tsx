import validationText from "@/json/messages/validationText";
import { emailRegex } from "@/lib/regex";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import EmailIcon from "@/ui/Icons/EmailIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { Box, Stack, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForgetPasswordGenarateOtp } from "@/hooks/react-query/react-hooks/authPage.hook";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { setUserGivenAuthEmail } from "@/reduxtoolkit/slices/userSlice";

interface EmailVerifyProps {
  open: boolean;
  onClose: () => void;
  handelClose: () => void;
}

interface Submitpayload {
  email: string;
}

const forgetPasswordSchema = yup.object().shape({
  email: yup
    .string()
    .trim()
    .email(validationText.error.email_format)
    .required(validationText.error.enter_email)
    .matches(emailRegex, validationText.error.email_format)
});

const EmailVerifyModal = ({ open, onClose, handelClose }: EmailVerifyProps) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<Submitpayload>({
    resolver: yupResolver(forgetPasswordSchema)
  });
  const { mutate, isPending } = useForgetPasswordGenarateOtp();

  const onSubmit = (data: Submitpayload) => {
    const givenEmail = data?.email || "";
    mutate(data, {
      onSuccess(response: any) {
        const { data, token } = response ?? {};
        dispatch(setUserGivenAuthEmail(givenEmail || ""));
        router.push(`/auth/verify-otp`);

        // setCookieClient("everInvite_token", token);
        // router.push(`/dashboard/account-settings`);
      },
      onError: (error: any) => {
        console.log(error);
      }
    });
  };

  return (
    <MuiModalWrapper
      open={open}
      onClose={onClose}
      className="cmnModalStyled forgtModal"
    >
      <Box className="secheadingModal">
        <Typography variant="h2" className="HeadingModalHd">
          Forgot Password?
        </Typography>
        <Typography variant="body1">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus commodo
          at sit mi sed gravida et imperdiet
        </Typography>
      </Box>
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputFieldCommon
          placeholder="Enter email address"
          isHeading
          headingText="Email Address/Phone"
          adorMentIcon={<EmailIcon />}
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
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
              type="submit"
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
      </form>
    </MuiModalWrapper>
  );
};

export default EmailVerifyModal;
