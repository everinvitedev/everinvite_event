import { useReviewAndSendGreetingCard } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import validationText from "@/json/messages/validationText";
import {
  setActiveCardCustomizationStep,
  setActiveCardStep,
  setCurrentRecipientId,
  setEnvelopeStickerPositions,
  setGreetingCardsDetails,
  setIsBackdropSavingLoading,
  setIsGreetingCardTemplatedDetailsApiCalled,
  setIsGreetingSend,
  setSavedEnvelopeStickerPositions,
  setStickerPositionsPayload,
  setUserGivenGlobalMsg,
  setUserGivenGlobalMsgTextStyle,
  setUserGivenSavedGreetingCardTemplateDetails,
  setUserSavedGlobalMsg,
  setUserSavedGlobalMsgTextStyle
} from "@/reduxtoolkit/slices/groupGreetingCardSlice";
import { ReviewSendStyled } from "@/styles/StyledComponents/ReviewSendStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import Datepickersection from "@/ui/Datepicker/Datepickersection";
import CardIcon from "@/ui/Icons/CardIcon";
import EditPenIcon from "@/ui/Icons/EditPenIcon";
import ProfileIcon from "@/ui/Icons/ProfileIcon";
import RadioCheckIocn from "@/ui/Icons/RadioCheckIocn";
import RadioUncheckIcon from "@/ui/Icons/RadioUncheckIcon";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Box,
  Button,
  FormControlLabel,
  Grid,
  List,
  ListItem,
  Radio,
  RadioGroup,
  Stack,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import Link from "next/link";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useDispatch } from "react-redux";
import * as yup from "yup";
import MessaesWrapper from "../MessaesWrapper/MessaesWrapper";
import CardExpiryDateInputHandler from "./components/card-expiry-date-input-handler";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";
import CustomCardEnvelopeBackground from "./components/custom-card-envelope-background";
import { useRouter } from "next/router";
import {
  decryptID,
  encryptID,
  handleKeyPress
} from "@/lib/functions/_helpers.lib";
import FreezedUploadYourOwnCardDesign from "./components/freezed-upload-your-own-card-design";
import CardDesignReplayOverview from "./components/card-design-replay-overview";
import {
  CardElement,
  Elements,
  useElements,
  useStripe
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
// import CustomCardEnvelopeBackground from "./components/custom-card-envelope-background";

interface ReviewSendInterface {
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

const resetInitialData = {
  variant: "Free",
  templateCardfile: "",
  templateCardfileType: "",
  card_envelope_id: "",
  isEnvelopePreselectedByAdmin: false,
  card_background_id: "",
  cardImage: "",
  isGuestListVisible: false,
  background: { _id: "", color: "" },
  envelope: {
    _id: "",
    color: "",
    image: "",
    liner: {
      _id: "",
      image: ""
    },
    seal: {
      _id: "",
      image: ""
    },
    stamp: { _id: "", image: "" },
    sticker: { _id: "", image: "" }
  },
  recipient: []
};

type Inputs = {
  card_number?: string;
  card_holder_name?: string;
  cvv?: string;
};

// <------------------ CREATOR PROFILE DETAILS UPDATE FORM VALIDATION SCHEMA ------------------>
const validationSchema = yup.object().shape({
  card_number: yup
    .string()
    .trim()
    .required(validationText.error.card_number)
    .max(35, validationText.error.max_card_number),
  card_holder_name: yup
    .string()
    .trim()
    .required(validationText.error.card_holder_name)
    .max(35, validationText.error.max_card_holder_name),
  cvv: yup
    .string()
    .trim()
    .required(validationText.error.cvv)
    .max(35, validationText.error.max_cvv)
});

const ReviewSend = ({ buttonClickNext, buttonClickPrev }: any) => {
  const router = useRouter();
  const formRef = useRef<any>(null);

  const theme = useTheme();
  const matchesLg = useMediaQuery(theme.breakpoints.up("lg"));
  const dispatch = useDispatch();
  const { greetingCard }: any = useAppSelector((s) => s.groupGreetingCardSlice);
  const { userData }: any = useAppSelector((s) => s.userSlice);
  const [sendDate, setSendDate] = useState("now");
  const [
    userGivenDateToSendGreetingsCard,
    setUserGivenDateToSendGreetingsCard
  ] = useState("");
  const [userGivenExpiryDate, setUserGivenExpiryDate] = useState("");
  const [expiryDateErrorMsg, setExpiryDateErrorMsg] = useState("");
  const [senderNameErrMsg, setSenderNameErrMsg] = useState("");
  const [greetingsSent, setGreetingsSent] = useState(false);
  const [isUserEditSenderName, setIsUserEditSenderName] = useState(false);
  const [userGivenSenderName, setUserGivenSenderName] = useState(
    userData?.fullName || ""
  );
  const [isPaymentmethodCreated, setIsPaymentmethodCreated] = useState(false);

  const validationSchema = yup.object().shape({
    ...(greetingCard?.variant == "Premium"
      ? {
          card_number: yup
            .string()
            .trim()
            .required(validationText.error.card_number)
            .max(35, validationText.error.max_card_number),
          card_holder_name: yup
            .string()
            .trim()
            .required(validationText.error.card_holder_name)
            .max(35, validationText.error.max_card_holder_name),
          cvv: yup
            .string()
            .trim()
            .required(validationText.error.cvv)
            .max(35, validationText.error.max_cvv)
        }
      : {})
  });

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

  const { mutate: reviewAndSend, isPending } = useReviewAndSendGreetingCard();

  const userGivenSenderNameHander = (_name: any) => {
    setUserGivenSenderName(_name);
    const errMsg = !_name
      ? "Sender name is required"
      : _name?.length >= 40
      ? "max charecter exceeds for sender name"
      : "";
    setSenderNameErrMsg(errMsg);
  };
  const senderNameEditHandler = (type = "cancel") => {
    if (!!userGivenSenderName) {
      if (type == "cancel") {
        setUserGivenSenderName(userData?.fullName || "");
        setSenderNameErrMsg("");
      }

      setIsUserEditSenderName(!isUserEditSenderName);
    }
  };

  const getUserSelectedDateHandler = (_date: any) => {
    setUserGivenDateToSendGreetingsCard(_date);
  };

  const getUserGivenExpiryDateHandler = (_date: any) => {
    setUserGivenExpiryDate(_date);
  };

  const handelgreetingsSentHandler = () => {
    router.push("/dashboard/greeting-cards");
    // if (!!greetingsSent) {
    //   // dispatch(setGreetingCardsDetails(resetInitialData));
    // dispatch(setActiveCardCustomizationStep("card-design"));
    // dispatch(setActiveCardStep({ name: "customization", step: 0 }));
    //   // dispatch(setCurrentRecipientId(""));
    //   // dispatch(setEnvelopeStickerPositions([]));
    //   // dispatch(setSavedEnvelopeStickerPositions([]));
    //   // dispatch(setStickerPositionsPayload([]));
    //   // dispatch(setIsBackdropSavingLoading(false));
    //   // dispatch(setIsGreetingCardTemplatedDetailsApiCalled(false));
    //   // dispatch(setUserGivenSavedGreetingCardTemplateDetails(resetInitialData));
    //   // dispatch(setUserGivenGlobalMsg(""));
    //   // dispatch(setUserSavedGlobalMsg(""));
    //   // dispatch(setUserGivenGlobalMsgTextStyle(""));
    //   // dispatch(setUserSavedGlobalMsgTextStyle(""));
    //   router.push("/dashboard/greeting-cards");
    // }
    // setGreetingsSent(!greetingsSent);
  };
  const handleExternalSubmit = () => {
    // if (formRef.current) {
    //   formRef.current.requestSubmit(); // Submits the form programmatically
    // }
    setIsPaymentmethodCreated(!isPaymentmethodCreated);
  };

  const onReviewAndSendFormSubmit = (_data: Inputs) => {
    const { query }: any = router;
    let templateId = "";
    if (
      !!query &&
      !!query?.params &&
      query?.params?.length == 2 &&
      !!query?.params[1]
    ) {
      const template_id = decryptID(query?.params[1] || "");
      if (template_id) {
        templateId = template_id;
      } else {
        // router.push("/404");
      }
    }

    const encriptedLink = encryptID(
      `${templateId}/${greetingCard?.card_envelope_id}/${userData?._id}`
    );

    if (!userGivenExpiryDate && greetingCard?.variant == "Premium") {
      setExpiryDateErrorMsg("Expiry date is required.");
      return false;
    }
    if (!userGivenSenderName || userGivenSenderName?.length >= 40) {
      return false;
    }
    const [monthStr, yearStr] = userGivenExpiryDate.split("/");
    const { card_number, card_holder_name, cvv } = _data || {};
    const currentDate = new Date();
    const currentYear = `${currentDate.getFullYear()}`;
    const payload = {
      multiple_card_envelope_id: greetingCard?.card_envelope_id,
      sender_name: userGivenSenderName || "",
      card_sending_date:
        sendDate == "now"
          ? currentDate.toISOString()
          : userGivenDateToSendGreetingsCard,
      recipient_ids:
        !!greetingCard?.recipient && greetingCard?.recipient?.length > 0
          ? greetingCard?.recipient?.map((_recipient: any) => _recipient?._id)
          : [],
      ...(greetingCard?.variant == "Premium"
        ? {
            card_number: card_number || "",
            card_holder_name: card_holder_name || "",
            card_expiry_month: monthStr || "",
            card_expiry_year: `${currentYear.slice(0, -2)}${yearStr}` || "",
            cvv: cvv || "",
            amount: "399"
          }
        : {}),
      variant: greetingCard?.variant,
      type: "Group",
      multiple_details_link:
        window.location.origin + `/card/group-greeting-details/` + encriptedLink
    };
    console.log("payload===================", payload, userGivenExpiryDate);
    reviewAndSend(payload, {
      onSuccess: () => {
        dispatch(setIsGreetingSend(true));

        // Reset
        dispatch(
          setGreetingCardsDetails({
            date: userGivenDateToSendGreetingsCard,
            card_envelope_id: greetingCard?.card_envelope_id
          })
        );
        dispatch(setActiveCardStep({ name: "customization", step: 0 }));
        dispatch(setActiveCardCustomizationStep("card-design"));
        dispatch(setCurrentRecipientId(""));
        dispatch(setEnvelopeStickerPositions([]));
        dispatch(setSavedEnvelopeStickerPositions([]));
        dispatch(setStickerPositionsPayload([]));
        dispatch(setIsBackdropSavingLoading(false));
        dispatch(setIsGreetingCardTemplatedDetailsApiCalled(false));
        // dispatch(
        //   setUserGivenSavedGreetingCardTemplateDetails(resetInitialData)
        // );
        dispatch(setUserGivenGlobalMsg(""));
        dispatch(setUserSavedGlobalMsg(""));
        dispatch(setUserGivenGlobalMsgTextStyle(""));
        dispatch(setUserSavedGlobalMsgTextStyle(""));
        // /dashboard/greeting-cards/
      }
    });
  };
  const handleBack = () =>
    dispatch(setActiveCardStep({ name: "message", step: 3 }));
  const handleNext = () => {
    if (greetingCard?.variant == "Premium") {
      if (!userGivenExpiryDate) {
        setExpiryDateErrorMsg("Expiry date is required.");
      }
      handleExternalSubmit();
    } else {
      onReviewAndSendFormSubmit({});
    }
  };
  const handleSendDate = (event: any) => setSendDate(event.target.value);
  const expiryDateErrorMsgHandler = useCallback(
    (_msg: string) => {
      console.log("_msg=============", _msg);

      setExpiryDateErrorMsg(_msg);
    },
    [expiryDateErrorMsg]
  );
  console.log("errors==============", errors);

  return (
    <Box className="GreeteingsEditWrp greyBack">
      <ReviewSendStyled className="cmnOverflowGift">
        <MessaesWrapper
          buttonNormalSize
          buttonName={
            matchesLg
              ? greetingCard?.variant == "Premium"
                ? "Purchase & Send"
                : "Send"
              : "Next"
          }
          buttonClickNext={handleNext}
          buttonClickPrev={handleBack}
          isArrowCustom={
            greetingCard?.variant == "Premium" ? "Purchase & Send" : "Send"
          }
          buttonNameTxt="Sender Details"
          // leftImage={
          //   // <></>
          //   // <CardDefault
          //   //   frontCard={assest?.thankYouCard}
          //   //   backCard={assest?.thankYouCardBack}
          //   //   customClass="greetingsEditors"
          //   // />
          //   <CustomCardEnvelopeBackground
          //     frontCard={assest?.thankYouCard}
          //     backCard={assest?.thankYouCardBack}
          //     customClass="greetingsEditors"
          //   />
          // }
          leftImage={
            greetingCard?.categoryName == "upload_your_own" ? (
              <FreezedUploadYourOwnCardDesign />
            ) : (
              <CardDesignReplayOverview />
            )
            // <CardDesignReplayOverview/>
          }
          hidenext
          lastTrue
          isLoading={isPending}
        >
          <Box className="cmnBackBox">
            <Box className="senderNamereviw">
              <Box className="sndNameRowLft">
                <Typography variant="h4" className="sendNameHead">
                  Sender Name
                </Typography>
                {!isUserEditSenderName && (
                  <Typography variant="body1">{userGivenSenderName}</Typography>
                )}
              </Box>

              {!isUserEditSenderName && (
                <Box className="sndNameRowRtt">
                  <Button
                    className="editBtnSectn"
                    onClick={() => senderNameEditHandler("")}
                  >
                    <EditPenIcon />
                  </Button>
                </Box>
              )}
            </Box>

            {!!isUserEditSenderName && (
              <Box className="customInputStyld" sx={{ marginTop: "10px" }}>
                <Stack spacing={1} direction="row" alignItems="center">
                  <InputFieldCommon
                    placeholder="Enter sender name"
                    value={userGivenSenderName}
                    onChange={(e: any) =>
                      userGivenSenderNameHander(e.target.value)
                    }
                  />

                  <Box className="inputsecCustomise">
                    <List>
                      <ListItem>
                        <Button
                          className="tick btnInputInr"
                          onClick={() => senderNameEditHandler("done")}
                        >
                          <DoneIcon />
                        </Button>
                      </ListItem>
                      <ListItem>
                        <Button
                          className="cross btnInputInr"
                          onClick={() => senderNameEditHandler("cancel")}
                        >
                          <CloseIcon />
                        </Button>
                      </ListItem>
                    </List>
                  </Box>
                </Stack>
              </Box>
            )}
            {!!senderNameErrMsg && (
              <span className="errMsg">{senderNameErrMsg}</span>
            )}
          </Box>

          <Box className="senderDatereviw cmnBackBox">
            <Typography variant="h4" className="sendNameHead extrGap">
              Send Date
            </Typography>

            <Box className="RadionListBox">
              <RadioGroup value={sendDate} onChange={handleSendDate} row>
                <FormControlLabel
                  value="now"
                  control={
                    <Radio
                      icon={<RadioUncheckIcon />}
                      checkedIcon={<RadioCheckIocn />}
                      disableRipple
                    />
                  }
                  label="Send Greetings Now"
                />
                <FormControlLabel
                  value="later"
                  control={
                    <Radio
                      icon={<RadioUncheckIcon />}
                      checkedIcon={<RadioCheckIocn />}
                      disableRipple
                    />
                  }
                  label="Send Greetings Later"
                />
              </RadioGroup>
            </Box>

            {sendDate == "later" && (
              <Box className="sendDatePicker">
                <Datepickersection
                  getSelecteDate={getUserSelectedDateHandler}
                />
              </Box>
            )}
          </Box>

          <Box className="senderRecipent cmnBackBox">
            <Box className="senderRecipentTop">
              <Box className="sendRcpntLft">
                <Typography variant="h4" className="sendNameHead">
                  Sending To
                </Typography>
                <Typography variant="body1">
                  {greetingCard?.recipient?.length} Recipient
                </Typography>
              </Box>

              {greetingCard?.variant == "Premium" && (
                <Box className="sendRcpntRtt">
                  <Typography variant="caption" className="rcpntsAmount">
                    ${greetingCard?.recipient?.length * 50}
                  </Typography>
                </Box>
              )}
            </Box>
            {greetingCard?.variant == "Premium" && (
              <>
                {/* <form
                  ref={formRef}
                  onSubmit={handleSubmit(onReviewAndSendFormSubmit)}
                >
                  <Box className="senderRecipentMdl">
                    <Grid container rowSpacing={1} columnSpacing={{ xs: 1 }}>
                      <Grid item lg={12} xs={12}>
                        <Box className="customInputStyld">
                          <InputFieldCommon
                            placeholder="Full name"
                            adorMentIcon={<ProfileIcon />}
                            {...register("card_holder_name")}
                          />
                        </Box>

                        {!!errors && !!errors?.card_holder_name?.message && (
                          <span className="errMsg">
                            {errors?.card_holder_name?.message}
                          </span>
                        )}
                      </Grid>
                      <Grid item lg={12} xs={12}>
                        <Box className="customInputStyld">
                          <InputFieldCommon
                            placeholder="1425 8569 7894 5632"
                            adorMentIcon={<CardIcon />}
                            maxLength={16}
                            {...register("card_number")}
                          />
                        </Box>
                        {!!errors && !!errors?.card_number?.message && (
                          <span className="errMsg">
                            {errors?.card_number?.message}
                          </span>
                        )}
                      </Grid>
                      <Grid item lg={6} xs={12}>
                        <Box className="customInputStyld customInputStyldNormal">
                          <CardExpiryDateInputHandler
                            customClass=""
                            getErrorMsg={expiryDateErrorMsgHandler}
                            getExpiryDate={(date: any) => {
                              console.log("show expiry date", date);
                              getUserGivenExpiryDateHandler(date);
                            }}
                          />
                        </Box>
                        {!!expiryDateErrorMsg && (
                          <span className="errMsg">{expiryDateErrorMsg}</span>
                        )}
                      </Grid>
                      <Grid item lg={6} xs={12}>
                        <Box className="customInputStyld">
                          <InputFieldCommon
                            endIconDisable
                            placeholder="CVV"
                            {...register("cvv")}
                            onKeyPress={handleKeyPress}
                            maxLength={3}
                          />
                        </Box>
                        {!!errors && !!errors?.cvv?.message && (
                          <span className="errMsg">{errors?.cvv?.message}</span>
                        )}
                      </Grid>
                    </Grid>
                  </Box>
                </form> */}
                <Box className="stripePaymentBox">
                  <Elements stripe={stripePromise}>
                    <CheckoutForm
                      isPaymentmethodCreated={isPaymentmethodCreated}
                      userGivenSenderName={userGivenSenderName}
                      userGivenDateToSendGreetingsCard={
                        userGivenDateToSendGreetingsCard
                      }
                      sendDate={sendDate}
                      handleExternalSubmit={handleExternalSubmit}
                    />
                  </Elements>
                </Box>
                <Box className="senderRecipentBtm">
                  <Box className="totalOrderItem">
                    <Typography variant="h3" className="orderTotls">
                      Total Order
                    </Typography>
                    <Typography variant="caption" className="ordrPrc">
                      ${greetingCard?.recipient?.length * 50}
                    </Typography>
                  </Box>
                  <Typography variant="body1">
                    By purchasing, you accept the EverInvite General
                    <Link href="#url">Terms of Service</Link> and have confirmed
                    that the details of your order are correct.
                  </Typography>
                </Box>
              </>
            )}
          </Box>
        </MessaesWrapper>
      </ReviewSendStyled>
    </Box>
  );
};

export default memo(ReviewSend);

// ✅ Load your Stripe Publishable Key
const stripePromise = loadStripe(process.env.NEXT_STRIPE_KEY || "");

const CheckoutForm = ({
  isPaymentmethodCreated,
  userGivenSenderName,
  userGivenDateToSendGreetingsCard,
  sendDate,
  handleExternalSubmit
}: any) => {
  const router = useRouter();
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { greetingCard }: any = useAppSelector((s) => s.groupGreetingCardSlice);
  const { userData }: any = useAppSelector((s) => s.userSlice);

  const { mutate: reviewAndSend, isPending } = useReviewAndSendGreetingCard();

  const handleSubmit = async () => {
    if (!stripe || !elements) return;

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      console.error("Card Element not found");
      setLoading(false);
      return;
    }

    const { paymentMethod, error } = await stripe.createPaymentMethod({
      type: "card",
      card: cardElement
    });

    if (error) {
      console.error(error);
      setLoading(false);
      return;
    }

    console.log("✅ Secure Payment Method Created:", paymentMethod);

    const { query }: any = router;
    let templateId = "";
    if (
      !!query &&
      !!query?.params &&
      query?.params?.length == 2 &&
      !!query?.params[1]
    ) {
      const template_id = decryptID(query?.params[1] || "");
      if (template_id) {
        templateId = template_id;
      } else {
        // router.push("/404");
      }
    }

    const encriptedLink = encryptID(
      `${templateId}/${greetingCard?.card_envelope_id}/${userData?._id}`
    );

    const payload = {
      multiple_card_envelope_id: greetingCard?.card_envelope_id,
      sender_name: userGivenSenderName || "",
      card_sending_date:
        sendDate == "now"
          ? new Date().toISOString()
          : userGivenDateToSendGreetingsCard,
      recipient_ids:
        !!greetingCard?.recipient && greetingCard?.recipient?.length > 0
          ? greetingCard?.recipient?.map((_recipient: any) => _recipient?._id)
          : [],
      ...(greetingCard?.variant == "Premium"
        ? {
            // card_number: card_number || "",
            // card_holder_name: card_holder_name || "",
            payment_method: paymentMethod?.id,
            // card_expiry_month: monthStr || "",
            // card_expiry_year: `${currentYear.slice(0, -2)}${yearStr}` || "",
            // cvv: cvv || "",
            amount: "399"
          }
        : {}),
      type: "Group",
      variant: greetingCard?.variant,
      multiple_details_link:
        window.location.origin + `/card/group-greeting-details/` + encriptedLink
    };
    // console.log("payload===================", payload, userGivenExpiryDate);
    reviewAndSend(payload, {
      onSuccess: () => {
        handleExternalSubmit();
        dispatch(setIsGreetingSend(true));

        // Reset
        dispatch(setGreetingCardsDetails(resetInitialData));
        dispatch(setActiveCardStep({ name: "customization", step: 0 }));
        dispatch(setActiveCardCustomizationStep("card-design"));
        dispatch(setCurrentRecipientId(""));
        dispatch(setEnvelopeStickerPositions([]));
        dispatch(setSavedEnvelopeStickerPositions([]));
        dispatch(setStickerPositionsPayload([]));
        dispatch(setIsBackdropSavingLoading(false));
        dispatch(setIsGreetingCardTemplatedDetailsApiCalled(false));
        dispatch(
          setUserGivenSavedGreetingCardTemplateDetails(resetInitialData)
        );
        dispatch(setUserGivenGlobalMsg(""));
        dispatch(setUserSavedGlobalMsg(""));
        dispatch(setUserGivenGlobalMsgTextStyle(""));
        dispatch(setUserSavedGlobalMsgTextStyle(""));
        // /dashboard/greeting-cards/
      }
    });
  };

  useEffect(() => {
    if (isPaymentmethodCreated) {
      handleSubmit();
    }
  }, [isPaymentmethodCreated]);

  return <CardElement options={{ hidePostalCode: true }} />;
};
