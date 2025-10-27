import BtnLoader from "@/components/BtnLoader/BtnLoader";
import { useEditRecipient } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { GET_GREETING_CARD_DETAILS } from "@/hooks/react-query/react-key/greetingCard.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import validationText from "@/json/messages/validationText";
import { userGivenNumberValidationFunc } from "@/lib/functions/_helpers.lib";
import { emailRegex } from "@/lib/regex";
import {
  setCardTemplateDetails,
  setUserGivenSavedCardTemplateDetails
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CallingIcon from "@/ui/Icons/CallingIcon";
import EmailIcon from "@/ui/Icons/EmailIcon";
import ManIcon from "@/ui/Icons/ManIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Grid, Stack, Typography } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { memo, useEffect, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import * as yup from "yup";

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

const EditRecipientsModal = ({
  open = false,
  modalHandler,
  selectedRecipientDetails = {}
}: any) => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const {
    cardTemplateDetails,
    userGivenSavedGreetingCardTemplateDetails
  }: any = useAppSelector((s) => s.cardTemplateSlice);

  const { mutate: editRecipient, isPending } = useEditRecipient();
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

  const userSavedRecipientList = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient.length > 0
    ) {
      return cardTemplateDetails?.recipient;
    } else {
      return [];
    }
  }, [cardTemplateDetails]);

  const onEditFormSubmit = (data: AddEditContactPayload) => {
    console.log("onContactUsFormSubmit", selectedRecipientDetails);
    const { fullName, email: userGivenEmail, phone } = data;
    const {
      fullName: _user_selected_fullname,
      email: _user_selected_email,
      phone: _user_selected_phone
    } = selectedRecipientDetails;
    let isUserGivenDataAlreayExist = false;
    if (_user_selected_email != userGivenEmail) {
      userSavedRecipientList?.map((_contacts: any) => {
        const { name, email, number } = _contacts || {};

        if (
          JSON.stringify({ name, email, number }) ==
          JSON.stringify({
            name: fullName,
            email: userGivenEmail,
            number: phone
          })
        ) {
          toast.error("This contact already exist");

          isUserGivenDataAlreayExist = true;
        } else {
          if (_contacts?.email == userGivenEmail) {
            toast.error(`${userGivenEmail} is already exist in a contact`);
            isUserGivenDataAlreayExist = true;
          } else {
            // isUserGivenDataAlreayExist = false;
          }
        }
      });
    }

    if (!isUserGivenDataAlreayExist) {
      const { _id } = selectedRecipientDetails || {};
      if (!!_id) {
        const modifiedRecipientContactDetailsPayload = {
          recipient_id: _id,
          name: fullName,
          number: phone,
          email: userGivenEmail
        };
        editRecipient(modifiedRecipientContactDetailsPayload, {
          onSuccess: (response) => {
            const { recipient: userSavedRecipientData } =
              userGivenSavedGreetingCardTemplateDetails || {};
            const { recipient: userUpdatedRecipientData } =
              cardTemplateDetails || {};
            const modifiedUserSavedRecipientData =
              !!userSavedRecipientData && userSavedRecipientData?.length > 0
                ? userSavedRecipientData?.map((_recipient: any) => ({
                    ...(!!_recipient?._id ? { _id: _recipient?._id } : {}),
                    name: _recipient?.name,
                    email: _recipient?.email,
                    number: _recipient?.number
                  }))
                : [];
            const modifiedUserUpdatedRecipientData =
              !!userUpdatedRecipientData && userUpdatedRecipientData?.length > 0
                ? userUpdatedRecipientData?.map((_recipient: any) => ({
                    ...(!!_recipient?._id ? { _id: _recipient?._id } : {}),
                    name: _recipient?.name,
                    email: _recipient?.email,
                    number: _recipient?.number
                  }))
                : [];
            if (
              JSON.stringify(modifiedUserSavedRecipientData) !=
              JSON.stringify(modifiedUserUpdatedRecipientData)
            ) {
              console.log("response========>", response?.data?.data);
              const {
                _id: responseId,
                name: updatedName,
                email: updatedEmail,
                number: updatedNumber
              } = response?.data?.data || {};

              const updatedRecipientPayload =
                !!cardTemplateDetails &&
                !!cardTemplateDetails?.recipient &&
                cardTemplateDetails?.recipient?.length > 0
                  ? cardTemplateDetails?.recipient?.map((_recipient: any) => {
                      const { _id } = _recipient || {};
                      if (_id == responseId) {
                        return {
                          ..._recipient,
                          name: updatedName,
                          email: updatedEmail,
                          number: updatedNumber
                        };
                      } else {
                        return { ..._recipient };
                      }
                    })
                  : [];

              const updatedPayload = {
                ...cardTemplateDetails,
                recipient: updatedRecipientPayload
              };
              console.log("updatedPayload", updatedPayload);
              dispatch(setCardTemplateDetails(updatedPayload));
              dispatch(setUserGivenSavedCardTemplateDetails(updatedPayload));
            } else {
              queryClient.invalidateQueries({
                queryKey: [GET_GREETING_CARD_DETAILS]
              });
            }
            // queryClient.invalidateQueries({
            //   queryKey: [GET_GREETING_CARD_DETAILS]
            // });
            modalHandler();
            reset();
          }
        });
      } else {
        const updatedRecipientPayload =
          !!cardTemplateDetails &&
          !!cardTemplateDetails?.recipient &&
          cardTemplateDetails?.recipient?.length > 0
            ? cardTemplateDetails?.recipient?.map((_recipient: any) => {
                const { _id, email } = _recipient || {};
                // if (_id == selectedRecipientDetails?._id) {
                //   return {
                //     ..._recipient,
                //     name: fullName,
                //     email: userGivenEmail,
                //     number: phone
                //   };
                // } else
                if (!!_id) {
                  if (_id == selectedRecipientDetails?._id) {
                    return {
                      ..._recipient,
                      name: fullName,
                      email: userGivenEmail,
                      number: phone
                    };
                  } else {
                    return { ..._recipient };
                  }
                } else {
                  if (email == selectedRecipientDetails?.email) {
                    return {
                      ..._recipient,
                      name: fullName,
                      email: userGivenEmail,
                      number: phone
                    };
                  } else {
                    return { ..._recipient };
                  }
                }
              })
            : [];

        const updatedPayload = {
          ...cardTemplateDetails,
          recipient: updatedRecipientPayload
        };
        console.log("updatedPayload", updatedPayload);
        dispatch(setCardTemplateDetails(updatedPayload));
        modalHandler();
        reset();
      }
    }
  };

  const isSubmitButtonEnable = useMemo(() => {
    if (
      !!formValues &&
      !!selectedRecipientDetails &&
      Object.keys(formValues || {})?.length > 0 &&
      Object.keys(selectedRecipientDetails || {})?.length > 0
    ) {
      const { fullName, email, phone } = selectedRecipientDetails || {};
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
  }, [formValues, selectedRecipientDetails]);
  useEffect(() => {
    if (
      !!selectedRecipientDetails &&
      Object.keys(selectedRecipientDetails || {}).length > 0
    ) {
      const { fullName, email, phone } = selectedRecipientDetails || {};
      // if (!!fullName) {
      setValue("fullName", fullName);
      // }
      // if (!!email) {
      setValue("email", email);
      // }
      // if (!!phone) {
      setValue("phone", phone);
      // }
    }
  }, [selectedRecipientDetails]);

  console.log(
    "selectedRecipientDetails out------------------------------------------->",
    selectedRecipientDetails
  );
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
            Update Contact
          </Typography>
          <Typography variant="body1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
            commodo at sit mi sed gravida et imperdiet
          </Typography>
        </Box>
        <form onSubmit={handleSubmit(onEditFormSubmit)}>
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
                // maxLength={10}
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
                Update Contact
              </CustomButtonPrimary>
            ) : (
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                fullWidth
                disabled={isSubmitButtonEnable}
              >
                <BtnLoader btnText="Updating..." />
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

export default memo(EditRecipientsModal);
