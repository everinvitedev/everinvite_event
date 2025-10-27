import { useAddGuestLater } from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import { GET_BOOKING_INVITATION_CARD_ATTENDEES_LIST } from "@/hooks/react-query/react-key/invitationalCard.keys";
import validationText from "@/json/messages/validationText";
import { handleKeyPress, handlePhonePaste } from "@/lib/functions/_helpers.lib";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CallIcon from "@/ui/Icons/CallIcon";
import MailIcon from "@/ui/Icons/MailIcon";
import UserIcon from "@/ui/Icons/UserIcon";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Grid, InputLabel, Typography } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { memo } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as yup from "yup";

type Inputs = {
  email: string;
  full_name: string;
  phone?: string;
};

// <------------------ CREATOR PROFILE DETAILS UPDATE FORM VALIDATION SCHEMA ------------------>
const validationSchema = yup.object().shape({
  email: yup
    .string()
    .email(validationText.error.email_format)
    .required(validationText.error.enter_email),
  full_name: yup
    .string()
    .trim()
    .required(validationText.error.fullName)
    .max(35, validationText.error.full_name_char_validation),
  phone: yup
    .string()
    .nullable() // Allows null or undefined values
    .notRequired() // Makes the field optional
    .test(
      "phone-length",
      validationText.error.phone_min_length, // Error message for min length
      (value) => !value || value.length >= 10 // Passes if no value or length >= 8
    )
    .test(
      "phone-length-max",
      validationText.error.phone_max_length, // Error message for max length
      (value) => !value || value.length <= 15 // Passes if no value or length <= 12
    )
});

const ManualAddGuestLater = ({
  modalHandler,
  card_envelope_id,
  hostEmail
}: any) => {
  const queryClient = useQueryClient();
  const { mutate: addGuestLater, isPending } = useAddGuestLater();
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    formState: { errors }
  } = useForm<Inputs>({
    resolver: yupResolver(validationSchema)
  });

  const onAddingContact = (data: Inputs) => {
    console.log("onAddingContact", data);
    const { full_name, email, phone } = data || {};
    if (hostEmail && hostEmail == email) {
      toast.error(
        `You cannot add the host email (${hostEmail}) as a guest for this event. Please use a different email address.`
      );
      return false;
    }

    addGuestLater(
      {
        card_envelope_id,
        recipients_arr: [
          {
            name: full_name,
            email: email,
            number: phone
          }
        ]
      },
      {
        onSuccess: (response) => {
          toast.success(response?.data?.message || "");
          queryClient.invalidateQueries({
            queryKey: [GET_BOOKING_INVITATION_CARD_ATTENDEES_LIST]
          });
          modalHandler();
        },
        onError: (error: any) => {
          toast.error(error?.response?.data?.message || "");
        }
      }
    );
  };
  return (
    <form onSubmit={handleSubmit(onAddingContact)}>
      <Grid
        container
        spacing={{ xs: 2 }}
        justifyContent="center"
        alignItems="center"
      >
        <Grid item xs={12}>
          <Box className="cmn-control customInputStyld">
            <InputLabel className="Input_heading">Name*</InputLabel>
            <InputFieldCommon
              placeholder="Enter name"
              adorMentIcon={<UserIcon />}
              {...register("full_name")}
            />
            {!!errors && !!errors?.full_name?.message && (
              <span className="errMsg">{errors?.full_name?.message}</span>
            )}
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Box className="cmn-control customInputStyld">
            <InputLabel className="Input_heading">Email Address*</InputLabel>
            <InputFieldCommon
              placeholder="Enter email address"
              type="email"
              adorMentIcon={<MailIcon />}
              {...register("email")}
            />
            {!!errors && !!errors?.email?.message && (
              <span className="errMsg">{errors?.email?.message}</span>
            )}
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Box className="cmn-control customInputStyld">
            <InputLabel className="Input_heading">Phone Number</InputLabel>
            <InputFieldCommon
              placeholder="Enter phone number"
              //   type="email"
              adorMentIcon={<CallIcon />}
              {...register("phone")}
              // onKeyPress={userGivenNumberValidationFunc}
              onKeyPress={handleKeyPress}
              onPaste={handlePhonePaste}
              // maxLength={10}
            />
            {!!errors && !!errors?.phone?.message && (
              <span className="errMsg">{errors?.phone?.message}</span>
            )}
          </Box>
        </Grid>

        <Grid item xs={12}>
          <CustomButtonPrimary
            variant="contained"
            color="primary"
            fullWidth
            className="primaryadd-btn"
            disabled={isPending}
            // onClick={recipientListShow}
            type="submit"
          >
            Add Guest
          </CustomButtonPrimary>
        </Grid>
      </Grid>
    </form>
  );
};

export default memo(ManualAddGuestLater);
