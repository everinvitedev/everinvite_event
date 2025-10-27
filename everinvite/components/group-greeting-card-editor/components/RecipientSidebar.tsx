import FlowCommonButton from "@/components/RecipientComponent/FlowCommonButton";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import validationText from "@/json/messages/validationText";
import { userGivenNumberValidationFunc } from "@/lib/functions/_helpers.lib";
import { setGreetingCardsDetails } from "@/reduxtoolkit/slices/groupGreetingCardSlice";
import { ViewDataModal } from "@/styles/layout/ModalWrapper";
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
import MailIcon from "@/ui/Icons/MailIcon";
import PasteIcon from "@/ui/Icons/PasteIcon";
import UserBookIcon from "@/ui/Icons/UserBookIcon";
import UserIcon from "@/ui/Icons/UserIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Box,
  Button,
  Grid,
  IconButton,
  InputLabel,
  List,
  ListItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import { useMemo, useState } from "react";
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
      (value) => !value || value.length <= 12 // Passes if no value or length <= 12
    )
});

const RecipientSidebar = ({
  className,
  crossModalClose = () => {},
  NextClickCard,
  prevClickCard,
  isButtonMobile,
  ...props
}: any) => {
  const dispatch = useDispatch();
  const { greetingCard }: any = useAppSelector((s) => s.groupGreetingCardSlice);
  const [searchModalList, setSearchModalList] = useState(false);
  const [inputSearchValue, setInputSearchValue] = useState<any>(null);
  const [selectedInput, setSelectedInput] = useState(false);

  const handelSearchToggleModal = () => {
    setSearchModalList(!searchModalList);
  };
  const handelSelectedValue = () => {
    setSelectedInput(!selectedInput);
    setInputSearchValue(false);
  };
  const handelInputSrch = (e: any) => {
    setInputSearchValue(e.target.value);
    setSelectedInput(false);
  };

  const userSavedRecipientList = useMemo(() => {
    if (
      !!greetingCard &&
      !!greetingCard?.recipient &&
      greetingCard?.recipient.length > 0
    ) {
      return greetingCard?.recipient;
    } else {
      return [];
    }
  }, [greetingCard]);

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
          email,
          number: phone
          // message: greetingCard?.cardDetails?.globalMsg,
          // hostName: "",
          // image: greetingCard?.cardDetails?.initial?.coverImg,
          // stricter: greetingCard?.cardDetails?.initial?.stickers,
          // signature: greetingCard?.cardDetails?.initial?.envelope_signature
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
        ...greetingCard,
        recipient: [
          {
            name: full_name,
            type: "Global",
            email,
            number: phone
            // message: greetingCard?.cardDetails?.globalMsg,
            // hostName: "",
            // image: greetingCard?.cardDetails?.initial?.coverImg,
            // stricter: greetingCard?.cardDetails?.initial?.stickers,
            // signature: greetingCard?.cardDetails?.initial?.envelope_signature
          },
          ...greetingCard?.recipient
        ]
      };
      console.log("updatedPayload", updatedPayload);
      dispatch(setGreetingCardsDetails(updatedPayload));
      reset();
    }
  };
  // console.log("greetingCarderrors",greetingCard);

  return (
    <RecipientSidebarBox
      className={`shadow-primary lftRecipent cmnrecipentLft giftoverflowcmn invitation ${className}`}
      {...props}
    >
      <Typography variant="h2">Add New Recipient</Typography>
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
              adorMentIcon={<CallIcon />}
              {...register("phone")}
              onKeyPress={userGivenNumberValidationFunc}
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
            // onClick={recipientListShow}
            type="submit"
          >
            Add Recipient
          </CustomButtonPrimary>
        </form>
      </CardPaper>
      <Paper
        component={Button}
        elevation={0}
        startIcon={<PasteIcon />}
        className="shadow-primary paste-list"
        fullWidth
        onClick={() => props?.handelAddContactModal("paste-json")}
      >
        Paste a List
      </Paper>
      <GridColBox>
        <Grid container spacing={1.5}>
          {/* <Grid item xs={6}>
            <Button className="square-paper sqrBtnStyld shadow-primary">
              <i>
                <PostMessageIcon />
              </i>
              <Typography variant="body1">
                Use Past
                <br /> Guest Lists
              </Typography>
            </Button>
          </Grid>
          <Grid item xs={6}>
            <Button
              className="square-paper sqrBtnStyld shadow-primary"
            >
              <i>
                <UserBookIcon />
              </i>
              <Typography variant="body1">Search From Address Book</Typography>
            </Button>
          </Grid>
          <Grid item xs={6}>
            <Button
              className="square-paper sqrBtnStyld shadow-primary"
              onClick={props?.handelAddContactModal}
            >
              <i>
                <GoogleIcon />
              </i>
              <Typography variant="body1">
                Import From
                <br /> Google
              </Typography>
            </Button>
          </Grid> */}

          <Grid item xs={6}>
            <Stack
              alignItems="center"
              justifyContent="center"
              className="square-paper shadow-primary"
              component={Paper}
              elevation={0}
              onClick={() => props?.handelAddContactModal("upload-csv")}
            >
              {/* <input type="file" hidden id="customUpload" /> */}
              <label htmlFor="customUpload" className="upload-label">
                <i>
                  <FileUploadIcon />
                </i>
                <Typography variant="body1">Upload CSV/XLS File</Typography>
              </label>
            </Stack>
          </Grid>
          <Grid item xs={6}>
            <Button
              className="square-paper sqrBtnStyld shadow-primary"
              // onClick={props?.handelSearchContactAddModal}
              onClick={() => props?.handelAddContactModal("address-book")}
            >
              <i>
                <UserBookIcon />
              </i>
              <Typography variant="body1">Search From Address Book</Typography>
            </Button>
          </Grid>
        </Grid>
      </GridColBox>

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
          normalText={isButtonMobile && isButtonMobile}
        />
      </Box>
    </RecipientSidebarBox>
  );
};

export default RecipientSidebar;
