import FlowCommonButton from "@/components/RecipientComponent/FlowCommonButton";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import validationText from "@/json/messages/validationText";
import { handleKeyPress, handlePhonePaste } from "@/lib/functions/_helpers.lib";
import { setCardTemplateDetails } from "@/reduxtoolkit/slices/cardTemplateSlice";
import {
  CardPaper,
  GridColBox,
  RecipientSidebarBox
} from "@/styles/StyledComponents/AddRecipientsStyled";
import { SwitchWithHeadStyled } from "@/styles/StyledComponents/SwitchWithHeadStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CustomSwitch from "@/ui/CustomSwitch/CustomSwitch";
import BackArrowIocn from "@/ui/Icons/BackArrowIocn";
import CallIcon from "@/ui/Icons/CallIcon";
import CloseIconModal from "@/ui/Icons/CloseIconModal";
import FileUploadIcon from "@/ui/Icons/FileUploadIcon";
import MailIcon from "@/ui/Icons/MailIcon";
import PasteIcon from "@/ui/Icons/PasteIcon";
import UserBookIcon from "@/ui/Icons/UserBookIcon";
import UserIcon from "@/ui/Icons/UserIcon";
import { yupResolver } from "@hookform/resolvers/yup";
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
import { memo, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { ButtonSize } from "typescript/enums";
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

const AddGuestLeftSection = ({
  recipientListShow,
  className,
  crossModalClose = () => {},
  NextClickCard,
  prevClickCard,
  handelAddContactModal,
  _callBackAction = () => {},
  ...props
}: any) => {
  const dispatch = useDispatch();
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );
  const { userData }: any = useAppSelector((s) => s.userSlice);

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
    if (userData?.email) {
      if (userData?.email == email) {
        toast.error(
          `You cannot add the host email (${userData?.email}) as a guest for this event. Please use a different email address.`
        );
        return false;
      }
    }
    let isUserGivenDataAlreayExist = false;
    userSavedRecipientList?.map((_contacts: any) => {
      if (
        JSON.stringify(_contacts) ==
        JSON.stringify({
          name: full_name,
          type: "Global",
          email,
          number: phone
        })
      ) {
        toast.error("This contact already exist");

        isUserGivenDataAlreayExist = true;
      } else if (_contacts?.email == email) {
        toast.error(`${email} is already exist in a contact`);
        isUserGivenDataAlreayExist = true;
      } else {
        // isUserGivenDataAlreayExist = false;
      }
    });
    console.log(
      "isUserGivenDataAlreayExist==========",
      isUserGivenDataAlreayExist
    );

    if (!isUserGivenDataAlreayExist) {
      const updatedPayload = {
        ...cardTemplateDetails,
        recipient: [
          {
            name: full_name,
            type: "Global",
            email,
            number: phone
          },
          ...cardTemplateDetails?.recipient
        ]
      };
      console.log("updatedPayload", updatedPayload);
      dispatch(setCardTemplateDetails(updatedPayload));
      reset();
      _callBackAction();
    }
  };

  const updateGuestVisibilityList = (_checked: any, callback?: () => void) => {
    dispatch(
      setCardTemplateDetails({
        ...cardTemplateDetails,
        isGuestListVisible: _checked
      })
    );
    // If a callback is provided, call it after state update
    if (typeof callback === "function") {
      setTimeout(() => {
        callback();
      }, 100); // slight delay to ensure state update
    }
  };

  return (
    <RecipientSidebarBox
      className={`shadow-primary lftpanel lftRecipent cmnrecipentLft invitation giftoverflowcmn ${className}`}
      {...props}
    >
      <Button
        className="crossIconGlb"
        sx={{ display: { xs: "", lg: "none" } }}
        onClick={crossModalClose}
      >
        <CloseIconModal />
      </Button>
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
              // onKeyPress={userGivenNumberValidationFunc}
              onKeyPress={handleKeyPress}
              onPaste={handlePhonePaste}
              // maxLength={10}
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
        // onClick={() => handelAddContactModal("paste-json")}
        onClick={() => handelAddContactModal("paste-string")}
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
              checked={!!cardTemplateDetails?.isGuestListVisible}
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
          buttonClickNext={() => {
            // If guest list visibility was just toggled, ensure state is updated before navigating
            if (userSavedRecipientList?.length > 0) {
              updateGuestVisibilityList(
                !!cardTemplateDetails?.isGuestListVisible,
                NextClickCard
              );
            } else {
              _callBackAction();
            }
          }}
          normalText={
            userSavedRecipientList?.length > 0
              ? "Review & Send"
              : "Show Reciepents"
          }
        />
      </Box>
    </RecipientSidebarBox>
  );
};

export default memo(AddGuestLeftSection);
