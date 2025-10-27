import FlowCommonButton from "@/components/RecipientComponent/FlowCommonButton";
import SwitchWithHead from "@/components/SwitchWithHead/SwitchWithHead";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { AddRecipientsProps } from "@/reduxtoolkit/interfaces/interfaces";
import {
  CardPaper,
  GridColBox,
  RecipientSidebarBox
} from "@/styles/StyledComponents/AddRecipientsStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import BackArrowIocn from "@/ui/Icons/BackArrowIocn";
import CallIcon from "@/ui/Icons/CallIcon";
import FileUploadIcon from "@/ui/Icons/FileUploadIcon";
import GoogleIcon from "@/ui/Icons/GoogleIcon";
import MailIcon from "@/ui/Icons/MailIcon";
import PasteIcon from "@/ui/Icons/PasteIcon";
import PostMessageIcon from "@/ui/Icons/PostMessageIcon";
import UserBookIcon from "@/ui/Icons/UserBookIcon";
import UserIcon from "@/ui/Icons/UserIcon";
import {
  Box,
  Button,
  Grid,
  IconButton,
  InputLabel,
  Paper,
  Stack,
  Typography
} from "@mui/material";
import React, { memo, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useDispatch } from "react-redux";
import { ButtonSize } from "typescript/enums";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import validationText from "@/json/messages/validationText";
import { toast } from "sonner";
import { handleKeyPress, handlePhonePaste } from "@/lib/functions/_helpers.lib";
import { setInvitationCardDetails } from "@/reduxtoolkit/slices/invitationCardSlice";
import { SwitchWithHeadStyled } from "@/styles/StyledComponents/SwitchWithHeadStyled";
import CustomSwitch from "@/ui/CustomSwitch/CustomSwitch";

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
      (value) => !value || value.length <= 12 // Passes if no value or length <= 12
    )
});

const AddGuestLeftSidebar = ({
  recipientListShow,
  className,
  crossModalClose = () => {},
  NextClickCard,
  prevClickCard,
  handelAddContactModal,
  ...props
}: any) => {
  const dispatch = useDispatch();
  const { invitationCardDetails }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );

  const userSavedRecipientList = useMemo(() => {
    if (
      !!invitationCardDetails &&
      !!invitationCardDetails?.recipient &&
      invitationCardDetails?.recipient.length > 0
    ) {
      return invitationCardDetails?.recipient;
    } else {
      return [];
    }
  }, [invitationCardDetails]);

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
  const formValues = useWatch({ control });

  const onAddingContact = (data: Inputs) => {
    console.log("onAddingContact", data);
    const { full_name, email, phone } = data || {};
    let isUserGivenDataAlreayExist = false;
    userSavedRecipientList?.map((_contacts: any) => {
      if (
        JSON.stringify(_contacts) ==
        JSON.stringify({
          name: full_name,
          type: "Global",
          email: email,
          number: phone
        })
      ) {
        toast.error("This contact already exist");

        isUserGivenDataAlreayExist = true;
      } else {
        if (_contacts?.email == email) {
          toast.error(`${email} is already exist in a contact`);
          isUserGivenDataAlreayExist = true;
        } else {
          // isUserGivenDataAlreayExist = false;
        }
      }
    });
    console.log(
      "isUserGivenDataAlreayExist==========",
      isUserGivenDataAlreayExist
    );

    if (!isUserGivenDataAlreayExist) {
      const updatedPayload = {
        ...invitationCardDetails,
        recipient: [
          {
            name: full_name,
            type: "Global",
            email: email,
            number: phone
          },
          ...invitationCardDetails?.recipient
        ]
      };
      console.log("updatedPayload", updatedPayload);
      dispatch(setInvitationCardDetails(updatedPayload));
      reset();
    }
  };

  const updateGuestVisibilityList = (_checked: any) =>
    dispatch(
      setInvitationCardDetails({
        ...invitationCardDetails,
        isGuestListVisible: _checked
      })
    );

  console.log(
    "invitationCardDetails?.isGuestListVisible",
    invitationCardDetails?.isGuestListVisible
  );

  return (
    <RecipientSidebarBox
      className={`shadow-primary lftpanel lftRecipent cmnrecipentLft invitation giftoverflowcmn ${className}`}
      {...props}
    >
      <Typography variant="h2">Add New Guest</Typography>
      <CardPaper elevation={0} className="shadow-primary">
        <form onSubmit={handleSubmit(onAddingContact)}>
          <Box className="cmn-control">
            <InputLabel>Name*</InputLabel>
            <InputFieldCommon
              placeholder="Enter name"
              adorMentIcon={<UserIcon />}
              {...register("full_name")}
            />
            {!!errors && !!errors?.full_name?.message && (
              <span className="errMsg">{errors?.full_name?.message}</span>
            )}
          </Box>
          <Box className="cmn-control">
            <InputLabel>Email Address*</InputLabel>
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
          <Box className="cmn-control">
            <InputLabel>Phone Number</InputLabel>
            <InputFieldCommon
              placeholder="Enter phone number"
              //   type="email"
              adorMentIcon={<CallIcon />}
              {...register("phone")}
              onKeyPress={handleKeyPress}
              onPaste={handlePhonePaste}
            />
            {!!errors && !!errors?.phone?.message && (
              <span className="errMsg">{errors?.phone?.message}</span>
            )}
          </Box>
          <CustomButtonPrimary
            variant="contained"
            color="primary"
            fullWidth
            className="primaryadd-btn"
            onClick={recipientListShow}
            type="submit"
          >
            Add Guest
          </CustomButtonPrimary>
        </form>
      </CardPaper>
      <Paper
        component={Button}
        elevation={0}
        startIcon={<PasteIcon />}
        className="shadow-primary paste-list"
        fullWidth
        onClick={() => handelAddContactModal("paste-json")}
      >
        Paste a List
      </Paper>
      <GridColBox>
        <Grid container spacing={1.5}>
          {/* <Grid item xs={6}>
            <Button className="square-paper sqrBtnStyld shadow-primary">
              <Box className="sqrPaperInner">
                <i>
                  <PostMessageIcon />
                </i>
                <Typography variant="body1">
                  Use Past
                  <br /> Guest Lists
                </Typography>
              </Box>
            </Button>
          </Grid> */}
          <Grid item xs={6}>
            <Button
              className="square-paper sqrBtnStyld shadow-primary"
              onClick={() => handelAddContactModal("address-book")}
            >
              <Box className="sqrPaperInner">
                <i>
                  <UserBookIcon />
                </i>
                <Typography variant="body1">
                  Search From Address Book
                </Typography>
              </Box>
            </Button>
          </Grid>
          {/* <Grid item xs={6}>
            <Button className="square-paper sqrBtnStyld shadow-primary">
              <Box className="sqrPaperInner">
                <i>
                  <GoogleIcon />
                </i>
                <Typography variant="body1">
                  Import From
                  <br /> Google
                </Typography>
              </Box>
            </Button>
          </Grid> */}
          <Grid item xs={6}>
            <Stack
              alignItems="center"
              justifyContent="center"
              className="square-paper shadow-primary"
              component={Paper}
              elevation={0}
            >
              <Box
                className="sqrPaperInner"
                onClick={() => handelAddContactModal("upload-csv")}
              >
                {/* <input type="file" hidden id="customUpload" /> */}
                <label htmlFor="customUpload" className="upload-label">
                  <i>
                    <FileUploadIcon />
                  </i>
                  <Typography variant="body1">Upload CSV/XLS File</Typography>
                </label>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </GridColBox>

      {/* <SwitchWithHead customClass="backShowPublic">
        <Typography variant="body1">
          Do you want to show guest to the public?
        </Typography>
      </SwitchWithHead> */}
      <SwitchWithHeadStyled className="backShowPublic">
        <Box className="enableSwitchGift">
          <Box className="enableSwitchGiftLf">
            <Typography variant="body1">
              Do you want to show guest to the public?
            </Typography>
          </Box>
          <Box className="enableSwitchGiftRt">
            <CustomSwitch
              checked={!!invitationCardDetails?.isGuestListVisible}
              onChange={(e) => updateGuestVisibilityList(e.target.checked)}
            />
          </Box>
        </Box>
      </SwitchWithHeadStyled>
      <Box
        className="mblOpenBtn mblOpenBtnGlbl"
        sx={{ marginTop: "18px", display: { xs: "block", lg: "none" } }}
      >
        <IconButton className="backbtnCmnDesign" onClick={prevClickCard}>
          <BackArrowIocn />
        </IconButton>
        <FlowCommonButton
          btnText="Next"
          ButtonSize={ButtonSize.LARGE}
          buttonClickNext={NextClickCard}
          normalText="Review & Send"
        />
      </Box>
    </RecipientSidebarBox>
  );
};

export default memo(AddGuestLeftSidebar);
