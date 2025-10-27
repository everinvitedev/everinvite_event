import {
  useForgetPasswordGenarateOtp,
  useResetPassword,
  useVerifyOtp
} from "@/hooks/react-query/react-hooks/authPage.hook";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import validationText from "@/json/messages/validationText";
import { userGivenNumberValidationFunc } from "@/lib/functions/_helpers.lib";
import { emailRegex } from "@/lib/regex";
import { setUserGivenAuthEmail } from "@/reduxtoolkit/slices/userSlice";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import EmailIcon from "@/ui/Icons/EmailIcon";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  ChangeEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import * as yup from "yup";
import AuthMain from "../AuthWrap/AuthWrap";
import BtnLoader from "../BtnLoader/BtnLoader";

const exceptThisSymbols = ["e", "E", "+", "-", "."];

interface resetPasswordPayloadData {
  password: string;
  confirm_password: string;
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

const resetPasswordSchema = yup.object().shape({
  password: yup.string().trim().required(validationText.error.password),
  confirm_password: yup
    .string()
    .trim()
    .required(validationText.error.enter_password_confirm)
    .oneOf([yup.ref("password"), null], validationText.error.passwordMatch)
});

export default function OtpForm() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { email }: any = useAppSelector((s) => s.userSlice);
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null)
  ];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    getValues,
    trigger
  } = useForm<resetPasswordPayloadData>({
    resolver: yupResolver(resetPasswordSchema)
  });

  const {
    register: resetRegister,
    handleSubmit: resetHandleSubmit,
    formState: { errors: resetErrors }
  } = useForm<Submitpayload>({
    resolver: yupResolver(forgetPasswordSchema)
  });

  const [otp, setOtp] = useState(["", "", "", ""]);

  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [isValidMail, setIsValidMail] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(179);
  const [tiggerTimer, setTriggerTimer] = useState(true);

  const isOtpVerifiedHandler = () => {
    setIsOtpVerified(!isOtpVerified);
  };

  const { mutate: optVerify, isPending: otpVerifyLoader } = useVerifyOtp();
  const { mutate: resetPassword, isPending: resetPasswordLoading } =
    useResetPassword();

  const { mutate, isPending: forgetPasswordLoader } =
    useForgetPasswordGenarateOtp();

  const getUserGivenOtp = useCallback(
    (index: number, value: string) => {
      // Check if value is provided
      if (!value) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
        // setIsOtpErr(true);
        // setOtpErrMsg("Please enter OTP");
        return;
      }

      // Validate OTP length
      const otpLength = value.length;
      if (otpLength > 4) {
        // setIsOtpErr(true);
        // setOtpErrMsg("Please enter valid OTP.");
        return;
      }

      // Update OTP and handle error states
      const newOtp = [...otp];
      if (otpLength === 4) {
        // Fill all OTP fields
        for (let i = 0; i < 4; i++) {
          newOtp[i] = value[i];
        }
      } else if (otpLength === 1) {
        // Update only the specific index
        newOtp[index] = value;
        if (index < 3) {
          inputRefs[index + 1].current?.focus();
        }
      } else {
        // Invalid OTP length
        if (index != 3) {
          // setIsOtpErr(true);
          // setOtpErrMsg("Please enter valid OTP.");
        }
        return;
      }

      // Set the new OTP state
      setOtp(newOtp);
      // setIsOtpErr(false);
      // setOtpErrMsg("");
    },
    [otp]
  );

  const otpVerifyHandler = () => {
    optVerify(
      { email, code: `${otp}`.replaceAll(",", "") },
      {
        onSuccess: () => {
          isOtpVerifiedHandler();
        },
        onError: (_error) => {
          const { status }: any = _error || {};
          console.log("_error==============", status);
          if (status == 403) {
            setIsValidMail(false);
          }
        }
      }
    );
  };

  const onResetPasswordSubmit = (data: resetPasswordPayloadData) => {
    resetPassword(
      { email, new_password: data?.password || "" },
      {
        onSuccess: () => {
          dispatch(setUserGivenAuthEmail(""));
          router.push(`/auth/login`);
          setIsValidMail(true);
          setIsOtpVerified(false);
          setTriggerTimer(!tiggerTimer);
          setSecondsElapsed(179);
        }
      }
    );
  };

  const onSubmit = (data: Submitpayload) => {
    const givenEmail = data?.email || email;
    mutate(data?.email ? data : { email }, {
      onSuccess(response: any) {
        const { data, token } = response ?? {};
        dispatch(setUserGivenAuthEmail(givenEmail || ""));
        setIsValidMail(true);
        setIsOtpVerified(false);
        setOtp(["", "", "", ""]);
        setTriggerTimer(!tiggerTimer);
        setSecondsElapsed(179);
      },
      onError: (error: any) => {
        console.log(error);
      }
    });
  };

  const formatedTime = useMemo(() => {
    const minutes = Math.floor(secondsElapsed / 60);
    const remainingSeconds = secondsElapsed % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  }, [secondsElapsed]);

  useEffect(() => {
    // Start the timer
    const timer = setInterval(() => {
      setSecondsElapsed((prevSeconds) => {
        if (prevSeconds == 0) {
          clearInterval(timer);
          return prevSeconds;
        }
        return prevSeconds - 1;
      });
    }, 1000);

    // Cleanup the timer when the component unmounts
    return () => clearInterval(timer);
  }, [tiggerTimer]);

  console.log("otp=====================", router?.query, email);

  return (
    <AuthMain isLeftBook>
      <Container fixed>
        {isOtpVerified ? (
          <Box className="form">
            <Typography variant="h2">Create Password</Typography>
            <Typography variant="body1" className="light_font">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
              commodo at sit mi sed gravida et imperdiet
            </Typography>
            <form onSubmit={handleSubmit(onResetPasswordSubmit)}>
              <Box className="Info_holder">
                <Grid container spacing={2.5}>
                  <Grid item xs={12}>
                    <InputFieldCommon
                      isPassword
                      placeholder="Enter password"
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
                      placeholder="Enter confirm password"
                      isPassword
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
              </Box>
              <CustomButtonPrimary
                color="primary"
                variant="contained"
                className="sing_in_butt"
                fullWidth
                type="submit"
              >
                Submit
              </CustomButtonPrimary>
            </form>
          </Box>
        ) : isValidMail ? (
          <Box className="form">
            <Typography variant="h2">Enter Your OTP</Typography>
            <Typography variant="body1" className="light_font">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
              commodo at sit mi sed gravida et imperdiet
            </Typography>
            {secondsElapsed ? (
              <Typography variant="body1" className="timerStyles">
                {formatedTime}
              </Typography>
            ) : !forgetPasswordLoader ? (
              <Link
                href="javascript:void(0)"
                onClick={() => onSubmit({ email })}
              >
                Resend code
              </Link>
            ) : (
              <Link href="javascript:void(0)" className="loaging_reset_code">
                Resending code...
              </Link>
            )}

            <Box className="wrapperOtp_wrapper">
              {[1, 2, 3, 4].map((_otp, index) => (
                <InputFieldCommon
                  placeholder="-"
                  type="number"
                  value={otp[index]}
                  ref={inputRefs[index]}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    getUserGivenOtp(index, e.target.value)
                  }
                  onKeyPress={userGivenNumberValidationFunc}
                  onKeyDown={(e) => {
                    exceptThisSymbols.includes(e.key) && e.preventDefault();
                    if (
                      e.key === "Backspace" &&
                      otp[index] === "" &&
                      index > 0
                    ) {
                      inputRefs[index - 1].current?.focus();
                    }
                  }}
                />
              ))}
            </Box>
            <CustomButtonPrimary
              color="primary"
              variant="contained"
              className="sing_in_butt"
              fullWidth
              type="submit"
              onClick={otpVerifyHandler}
              disabled={otpVerifyLoader}
            >
              {!otpVerifyLoader ? (
                "Submit"
              ) : (
                <BtnLoader btnText="Submitting..." />
              )}
            </CustomButtonPrimary>
          </Box>
        ) : (
          <Box className="form">
            <Box className="secheadingModal">
              <Typography variant="h2" className="HeadingModalHd">
                Forgot Password?
              </Typography>
              <Typography variant="body1" sx={{ textAlign: "center" }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
                commodo at sit mi sed gravida et imperdiet
              </Typography>
            </Box>
            <form onSubmit={resetHandleSubmit(onSubmit)}>
              <InputFieldCommon
                placeholder="Enter email address"
                isHeading
                // headingText="Email Address/Phone"
                adorMentIcon={<EmailIcon />}
                {...resetRegister("email")}
                error={!!resetErrors.email}
                helperText={resetErrors.email?.message}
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
                    disabled={forgetPasswordLoader}
                  >
                    {!forgetPasswordLoader ? (
                      "Send"
                    ) : (
                      <BtnLoader btnText="Sending..." />
                    )}
                  </CustomButtonPrimary>
                </Stack>
              </BtoBModalWrap>
            </form>
          </Box>
        )}
      </Container>
    </AuthMain>
  );
}
