import validationText from "@/json/messages/validationText";
import { emailRegex } from "@/lib/regex";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Container, Grid, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import * as yup from "yup";

const newPaswordSchema = yup.object().shape({
  email: yup
    .string()
    .trim()
    .email(validationText.error.email_format)
    .required(validationText.error.enter_email)
    .matches(emailRegex, validationText.error.email_format),
  new_password: yup
    .string()
    .trim()
    .required(validationText.error.enter_password),
  confirm_password: yup
    .string()
    .trim()
    .required(validationText.error.enter_password)
});
const NewPasswordForm = () => {
  //   const { mutate, isPending } = useUserLogin();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(newPaswordSchema)
  });

  const onSubmit = (data: any) => {
    // mutate(data, {
    //   onSuccess(response) {
    //     const { data, token } = response ?? {};
    //     setCookieClient("everInvite_token", token);
    //     dispatch(setLoginData(data));
    //     router.push(`/dashboard/account-settings`);
    //   },
    //   onError: (error: any) => {}
    // });
    console.log(data);
  };

  return (
    <Container fixed>
      <Box className="form">
        <Typography variant="h2">New Password</Typography>
        <Typography variant="body1" className="light_font">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus commodo
          at sit mi sed gravida et imperdiet
        </Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box className="Info_holder">
            <Grid container spacing={2.5}>
              <Grid item xs={12}>
                <InputFieldCommon
                  placeholder="Enter password "
                  isHeading
                  isPassword
                  headingText="password"
                  {...register("new_password")}
                  error={!!errors.new_password}
                  helperText={errors.new_password?.message as string}
                />
              </Grid>
              <Grid item xs={12}>
                <InputFieldCommon
                  placeholder="Re-confirm password "
                  isHeading
                  isPassword
                  headingText="Confirm Password"
                  {...register("confirm_password")}
                  error={!!errors.confirm_password}
                  helperText={errors.confirm_password?.message as string}
                />
              </Grid>
            </Grid>
            <CustomButtonPrimary
              color="primary"
              variant="contained"
              className="save_butt"
              fullWidth
              type="submit"
            >
              {/* {!isPending ? " Save" : <BtnLoader btnText="Loading..." />} */}
              Save
            </CustomButtonPrimary>
          </Box>
        </form>
      </Box>
    </Container>
  );
};

export default NewPasswordForm;
