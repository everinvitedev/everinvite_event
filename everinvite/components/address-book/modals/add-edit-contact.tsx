import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CallingIcon from "@/ui/Icons/CallingIcon";
import EmailIcon from "@/ui/Icons/EmailIcon";
import ManIcon from "@/ui/Icons/ManIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { Box, Grid, Stack, Typography } from "@mui/material";
import { memo, useEffect, useMemo } from "react";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import validationText from "@/json/messages/validationText";
import { emailRegex } from "@/lib/regex";
import { useForm, useWatch } from "react-hook-form";
import { useAddContact } from "@/hooks/react-query/react-hooks/addressBook.hooks";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { GET_CONTACT_LIST } from "@/hooks/react-query/react-key/addressBook.keys";
import BtnLoader from "@/components/BtnLoader/BtnLoader";
import { userGivenNumberValidationFunc } from "@/lib/functions/_helpers.lib";

interface AddEditContactPayload {
  fullName: string;
  email: string;
  phone: string;
}

const addEditContactSchema = yup.object().shape({
  fullName: yup.string().trim().required(validationText.error.fullName),
  email: yup
    .string()
    .trim()
    .email(validationText.error.email_format)
    .required(validationText.error.enter_email)
    .matches(emailRegex, validationText.error.email_format),
  phone: yup.string().trim().required(validationText.error.phone)
});

const AddEditContact = ({
  type = "Add",
  open = false,
  modalHandler,
  selectedContactDetails = {}
}: any) => {
  const queryClient = useQueryClient();
  const { mutate: addContact, isPending } = useAddContact();
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors }
  } = useForm<AddEditContactPayload>({
    resolver: yupResolver(addEditContactSchema)
  });

  const formValues = useWatch({ control });

  const onAddEditFormSubmit = (data: AddEditContactPayload) => {
    console.log("onContactUsFormSubmit", data);
    const payload = selectedContactDetails?._id
      ? { contact_id: selectedContactDetails?._id, ...data }
      : { contacts_arr: [data] };
    addContact(payload, {
      onSuccess: (response) => {
        reset();
        toast.success(response?.data?.message || "");
        queryClient.invalidateQueries({ queryKey: [GET_CONTACT_LIST] });
        modalHandler();
      },
      onError: (error: any) => {
        toast.error(error?.response?.data?.message || "");
      }
    });
  };

  const isSubmitButtonEnable = useMemo(() => {
    if (type == "Add") {
      return false;
    } else {
      if (
        !!formValues &&
        !!selectedContactDetails &&
        Object.keys(formValues || {})?.length > 0 &&
        Object.keys(selectedContactDetails || {})?.length > 0
      ) {
        const { fullName, email, phone } = selectedContactDetails || {};
        const {
          fullName: userGivenFullname,
          email: userGivenEmail,
          phone: userGivenPhone
        } = formValues || {};
        if (
          userGivenFullname == fullName &&
          userGivenEmail == email &&
          userGivenPhone == phone
        ) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    }
  }, [formValues, selectedContactDetails, type]);
  useEffect(() => {
    if (
      !!selectedContactDetails &&
      Object.keys(selectedContactDetails || {}).length > 0
    ) {
      const { fullName, email, phone } = selectedContactDetails || {};
      if (!!fullName) {
        setValue("fullName", fullName);
      }
      if (!!email) {
        setValue("email", email);
      }
      if (!!phone) {
        setValue("phone", phone);
      }
    }
  }, [selectedContactDetails]);

  console.log("selectedContactDetails", selectedContactDetails);

  return (
    <MuiModalWrapper
      open={open}
      onClose={() => {
        reset();
        modalHandler("");
      }}
      className="cmnModalStyled"
    >
      <BtoBModalWrap>
        <Box className="secheadingModal">
          <Typography variant="h2" className="HeadingModalHd">
            {type} Contact
          </Typography>
          <Typography variant="body1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
            commodo at sit mi sed gravida et imperdiet
          </Typography>
        </Box>
        <form onSubmit={handleSubmit(onAddEditFormSubmit)}>
          <Grid container spacing={2.5} className="editProfile">
            <Grid item xs={12} className="editProfileInput">
              <InputFieldCommon
                placeholder="Enter name"
                isHeading
                headingText="Name*"
                className="cmnPadding"
                adorMentIcon={<ManIcon />}
                {...register("fullName")}
              />
              {!!errors && !!errors?.fullName?.message && (
                <span className="errMsg">{errors?.fullName?.message}</span>
              )}
            </Grid>
            <Grid item xs={12} className="editProfileInput">
              <InputFieldCommon
                placeholder="Enter email address"
                isHeading
                headingText="Email Address *"
                className="cmnPadding"
                adorMentIcon={<EmailIcon />}
                {...register("email")}
              />
              {!!errors && !!errors?.email?.message && (
                <span className="errMsg">{errors?.email?.message}</span>
              )}
            </Grid>
            <Grid item xs={12} className="editProfileInput">
              <InputFieldCommon
                placeholder="Enter phone number"
                isHeading
                headingText="Phone Number"
                adorMentIcon={<CallingIcon />}
                className="cmnPadding"
                {...register("phone")}
                onKeyPress={userGivenNumberValidationFunc}
              />
              {!!errors && !!errors?.phone?.message && (
                <span className="errMsg">{errors?.phone?.message}</span>
              )}
            </Grid>
          </Grid>
          <Stack
            direction="column"
            alignItems="center"
            className="Btn_Stack gapmarginTop"
          >
            {!isPending ? (
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                fullWidth
                type="submit"
                disabled={isSubmitButtonEnable}
              >
                {type == "Add" ? type : "Update"} Contact
              </CustomButtonPrimary>
            ) : (
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                fullWidth
              >
                <BtnLoader
                  btnText={`${type == "Add" ? "Adding" : "Updating"} Contact`}
                />
              </CustomButtonPrimary>
            )}
            <CustomButtonPrimary
              variant="text"
              color="primary"
              fullWidth
              onClick={() => {
                reset();
                modalHandler("");
              }}
            >
              Cancel
            </CustomButtonPrimary>
          </Stack>
        </form>
      </BtoBModalWrap>
    </MuiModalWrapper>
  );
};

export default memo(AddEditContact);
