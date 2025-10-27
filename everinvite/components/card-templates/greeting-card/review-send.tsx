import {
  useRedeemPromoCode,
  useReviewAndSendGreetingCard,
  useTempaltePice
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import validationText from "@/json/messages/validationText";
import {
  setActiveCardCustomizationStep,
  setActiveCardStep,
  setCardTemplateDetails,
  setCurrentRecipientId,
  setEnvelopeStickerPositions,
  setIsBackdropSavingLoading,
  setIsGreetingCardTemplatedDetailsApiCalled,
  setIsTemplateCardSend,
  setSavedEnvelopeStickerPositions,
  setStickerPositionsPayload,
  setUserGivenGlobalMsg,
  setUserGivenGlobalMsgTextStyle,
  setUserGivenSavedCardTemplateDetails,
  setUserSavedGlobalMsg,
  setUserSavedGlobalMsgTextStyle
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { ReviewSendStyled } from "@/styles/StyledComponents/ReviewSendStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import Datepickersection from "@/ui/Datepicker/Datepickersection";
import EditPenIcon from "@/ui/Icons/EditPenIcon";
import RadioCheckIocn from "@/ui/Icons/RadioCheckIocn";
import RadioUncheckIcon from "@/ui/Icons/RadioUncheckIcon";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Box,
  Button,
  FormControlLabel,
  List,
  ListItem,
  Radio,
  RadioGroup,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import Link from "next/link";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useDispatch } from "react-redux";
import * as yup from "yup";
// import MessaesWrapper from "../MessaesWrapper/MessaesWrapper";
// import CardExpiryDateInputHandler from "./components/card-expiry-date-input-handler";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
// import CustomCardEnvelopeBackground from "./components/custom-card-envelope-background";
import { useRouter } from "next/router";
// import FreezedUploadYourOwnCardDesign from "./components/freezed-upload-your-own-card-design";
// import CardDesignReplayOverview from "./components/card-design-replay-overview";
import MessaesWrapper from "@/components/MessaesWrapper/MessaesWrapper";
import {
  CardElement,
  Elements,
  useElements,
  useStripe
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import PromoCodeApplySection from "../common/components/promo-code-apply-section";
import GreetingTemplateCardOverview from "./greeting-template-card-overview";
import { toast } from "sonner";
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

const ReviewSend = () => {
  const router = useRouter();
  const formRef = useRef<any>(null);

  const theme = useTheme();
  const matchesLg = useMediaQuery(theme.breakpoints.up("lg"));
  const dispatch = useDispatch();
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );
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
  const [isCustomizationDoneLoading, setIsCustomizationDoneLoading] =
    useState(false);

  const validationSchema = yup.object().shape({
    ...(cardTemplateDetails?.variant == "Premium"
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

  const { mutate: redeemPromoCode, isPending: redeemPromoCodeLoader } =
    useRedeemPromoCode();

  const { data, isLoading: priceLoader } = useTempaltePice();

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
    if (userGivenSenderName) {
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
    console.log("Data==================", _data);
    // if (!userGivenExpiryDate && cardTemplateDetails?.variant == "Premium") {
    //   setExpiryDateErrorMsg("Expiry date is required.");
    //   return false;
    // }
    // if (!userGivenSenderName || userGivenSenderName?.length >= 40) {
    //   return false;
    // }
    const [monthStr, yearStr] = userGivenExpiryDate.split("/");
    const { card_number, card_holder_name, cvv } = _data || {};
    const currentDate = new Date();
    const currentYear = `${currentDate.getFullYear()}`;
    const payload = {
      card_envelope_id: cardTemplateDetails?.card_envelope_id,
      sender_name: userGivenSenderName || "",
      card_sending_date:
        sendDate == "now"
          ? currentDate.toISOString()
          : userGivenDateToSendGreetingsCard,
      recipient_ids:
        !!cardTemplateDetails?.recipient &&
        cardTemplateDetails?.recipient?.length > 0
          ? cardTemplateDetails?.recipient?.map(
              (_recipient: any) => _recipient?._id
            )
          : [],
      ...(cardTemplateDetails?.variant == "Premium"
        ? {
            isCouponApplied: !!cardTemplateDetails?.isCouponApplied
          }
        : {}),
      variant: cardTemplateDetails?.variant,
      type: "Normal"
    };
    console.log("payload===================", payload, userGivenExpiryDate);

    if (cardTemplateDetails?.promoCode) {
      redeemPromoCode(
        {
          promo_code: cardTemplateDetails?.promoCode,
          card_envelope_id: cardTemplateDetails?.card_envelope_id || ""
        },
        {
          onSuccess: () => {
            reviewAndSend(payload, {
              onSuccess: () => {
                dispatch(setIsTemplateCardSend(true));

                // Reset
                dispatch(setCardTemplateDetails(resetInitialData));
                dispatch(setActiveCardStep({ name: "customization", step: 0 }));
                dispatch(setActiveCardCustomizationStep("card-design"));
                dispatch(setCurrentRecipientId(""));
                dispatch(setEnvelopeStickerPositions([]));
                dispatch(setSavedEnvelopeStickerPositions([]));
                dispatch(setStickerPositionsPayload([]));
                dispatch(setIsBackdropSavingLoading(false));
                dispatch(setIsGreetingCardTemplatedDetailsApiCalled(false));
                dispatch(
                  setUserGivenSavedCardTemplateDetails(resetInitialData)
                );
                dispatch(setUserGivenGlobalMsg(""));
                dispatch(setUserSavedGlobalMsg(""));
                dispatch(setUserGivenGlobalMsgTextStyle(""));
                dispatch(setUserSavedGlobalMsgTextStyle(""));
                // /dashboard/greeting-cards/
              }
            });
          }
        }
      );
    } else {
      reviewAndSend(payload, {
        onSuccess: () => {
          dispatch(setIsTemplateCardSend(true));

          // Reset
          dispatch(setCardTemplateDetails(resetInitialData));
          dispatch(setActiveCardStep({ name: "customization", step: 0 }));
          dispatch(setActiveCardCustomizationStep("card-design"));
          dispatch(setCurrentRecipientId(""));
          dispatch(setEnvelopeStickerPositions([]));
          dispatch(setSavedEnvelopeStickerPositions([]));
          dispatch(setStickerPositionsPayload([]));
          dispatch(setIsBackdropSavingLoading(false));
          dispatch(setIsGreetingCardTemplatedDetailsApiCalled(false));
          dispatch(setUserGivenSavedCardTemplateDetails(resetInitialData));
          dispatch(setUserGivenGlobalMsg(""));
          dispatch(setUserSavedGlobalMsg(""));
          dispatch(setUserGivenGlobalMsgTextStyle(""));
          dispatch(setUserSavedGlobalMsgTextStyle(""));
          // /dashboard/greeting-cards/
        }
      });
    }
  };
  const handleBack = () =>
    dispatch(
      setActiveCardStep({
        name: "message",
        // step: 3
        step: 2
      })
    );
  const handleNext = () => {
    if (cardTemplateDetails?.variant == "Premium") {
      if (cardTemplateDetails?.promoCode) {
        onReviewAndSendFormSubmit({});
      } else {
        // if (!userGivenExpiryDate) {
        //   setExpiryDateErrorMsg("Expiry date is required.");
        // }
        handleExternalSubmit();
      }
    } else {
      onReviewAndSendFormSubmit({});
    }
    setIsCustomizationDoneLoading(true);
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

  const isCustomizationDoneLoadingHandeler = () =>
    setIsCustomizationDoneLoading(!isCustomizationDoneLoading);

  return (
    <Box
      className="GreeteingsEditWrp"
      sx={{
        ...(cardTemplateDetails?.background?.color
          ? cardTemplateDetails?.background?.color?.includes("#")
            ? { backgroundColor: cardTemplateDetails?.background?.color }
            : {
                background: `url(${`${process.env.NEXT_APP_BASE_URL}/uploads/texture/${cardTemplateDetails?.background?.color}`}) no-repeat 0 0`,
                backgroundSize: "cover"
              }
          : {})
      }}
    >
      <ReviewSendStyled className="cmnOverflowGift">
        <MessaesWrapper
          buttonNormalSize
          buttonName={
            matchesLg
              ? cardTemplateDetails?.variant == "Premium"
                ? "Purchase & Send"
                : "Send"
              : "Next"
          }
          buttonClickNext={handleNext}
          buttonClickPrev={handleBack}
          isArrowCustom={
            cardTemplateDetails?.variant == "Premium"
              ? "Purchase & Send"
              : "Send"
          }
          buttonNameTxt="Sender Details"
          leftImage={<GreetingTemplateCardOverview isAutoAnimationInactive />}
          hidenext
          lastTrue
          isLoading={isCustomizationDoneLoading}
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
                  {cardTemplateDetails?.recipient?.length} Recipient
                </Typography>
              </Box>

              {/* {cardTemplateDetails?.variant == "Premium" && (
                <Box className="sendRcpntRtt">
                  <Typography variant="caption" className="rcpntsAmount">
                    ${cardTemplateDetails?.recipient?.length * 50}
                  </Typography>
                </Box>
              )} */}
            </Box>

            {!priceLoader && (
              <>
                <PromoCodeApplySection _price={data?.premium_price} />
                {cardTemplateDetails?.variant == "Premium" &&
                  !cardTemplateDetails?.promoCode && (
                    <>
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
                            _price={data?.premium_price || 0}
                            isCustomizationDoneLoadingHandeler={isCustomizationDoneLoadingHandeler}
                          />
                        </Elements>
                      </Box>
                      <Box className="senderRecipentBtm">
                        <Box className="totalOrderItem">
                          <Typography variant="h3" className="orderTotls">
                            Total Order
                          </Typography>
                          <Typography variant="caption" className="ordrPrc">
                            ${cardTemplateDetails?.recipient?.length * 50}
                          </Typography>
                        </Box>
                        <Typography variant="body1">
                          By purchasing, you accept the EverInvite General
                          <Link href="#url">Terms of Service</Link> and have
                          confirmed that the details of your order are correct.
                        </Typography>
                      </Box>
                    </>
                  )}
              </>
            )}
            {cardTemplateDetails?.recipient?.length > 0 && (
              <Box className="table_blk table_blkcmn">
                <TableContainer>
                  <Table aria-label="simple table">
                    <TableHead>
                      <TableRow>
                        <TableCell align="left">Name</TableCell>
                        <TableCell align="left">Email</TableCell>
                        <TableCell align="left">Phone</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {cardTemplateDetails?.recipient?.map(
                        (_recipient: any) => (
                          <TableRow
                            key={_recipient?._id}
                            sx={{
                              "&:last-child td, &:last-child th": {
                                border: 0
                              }
                            }}
                          >
                            <TableCell align="left">
                              {_recipient?.name}
                            </TableCell>
                            <TableCell align="left">
                              {_recipient?.email}
                            </TableCell>
                            <TableCell align="left">
                              {_recipient?.number}
                            </TableCell>
                          </TableRow>
                        )
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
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
  handleExternalSubmit,
  _price,
  isCustomizationDoneLoadingHandeler
}: any) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );

  const { mutate: reviewAndSend, isPending } = useReviewAndSendGreetingCard();

  const { mutate: redeemPromoCode, isPending: redeemPromoCodeLoader } =
    useRedeemPromoCode();

  const handleSubmit = async () => {
    if (!stripe || !elements) return;

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      console.error("Card Element not found");
      setLoading(false);
      isCustomizationDoneLoadingHandeler()
      return;
    }

    const { paymentMethod, error } = await stripe.createPaymentMethod({
      type: "card",
      card: cardElement
    });

    if (error) {
      console.error(error);
      toast.error(error.message || "Something went wrong.");
      setLoading(false);
      isCustomizationDoneLoadingHandeler()
      return;
    }

    console.log("✅ Secure Payment Method Created:", paymentMethod);

    const payload = {
      card_envelope_id: cardTemplateDetails?.card_envelope_id,
      sender_name: userGivenSenderName || "",
      card_sending_date:
        sendDate == "now"
          ? new Date().toISOString()
          : userGivenDateToSendGreetingsCard,
      recipient_ids:
        !!cardTemplateDetails?.recipient &&
        cardTemplateDetails?.recipient?.length > 0
          ? cardTemplateDetails?.recipient?.map(
              (_recipient: any) => _recipient?._id
            )
          : [],
      ...(cardTemplateDetails?.variant == "Premium"
        ? {
            payment_method: paymentMethod?.id,
            amount: _price,
            isCouponApplied: !!cardTemplateDetails?.isCouponApplied
          }
        : {}),
      variant: cardTemplateDetails?.variant,
      type: "Normal"
    };
    // console.log("payload===================", payload, userGivenExpiryDate);

    if (cardTemplateDetails?.promoCode) {
      redeemPromoCode(
        {
          promo_code: cardTemplateDetails?.promoCode,
          card_envelope_id: cardTemplateDetails?.card_envelope_id || ""
        },
        {
          onSuccess: () => {
            reviewAndSend(payload, {
              onSuccess: () => {
                handleExternalSubmit();
                dispatch(setIsTemplateCardSend(true));

                // Reset
                dispatch(setCardTemplateDetails(resetInitialData));
                dispatch(setActiveCardStep({ name: "customization", step: 0 }));
                dispatch(setActiveCardCustomizationStep("card-design"));
                dispatch(setCurrentRecipientId(""));
                dispatch(setEnvelopeStickerPositions([]));
                dispatch(setSavedEnvelopeStickerPositions([]));
                dispatch(setStickerPositionsPayload([]));
                dispatch(setIsBackdropSavingLoading(false));
                dispatch(setIsGreetingCardTemplatedDetailsApiCalled(false));
                dispatch(
                  setUserGivenSavedCardTemplateDetails(resetInitialData)
                );
                dispatch(setUserGivenGlobalMsg(""));
                dispatch(setUserSavedGlobalMsg(""));
                dispatch(setUserGivenGlobalMsgTextStyle(""));
                dispatch(setUserSavedGlobalMsgTextStyle(""));
                // /dashboard/greeting-cards/
              }
            });
          }
        }
      );
    } else {
      reviewAndSend(payload, {
        onSuccess: () => {
          handleExternalSubmit();
          dispatch(setIsTemplateCardSend(true));

          // Reset
          dispatch(setCardTemplateDetails(resetInitialData));
          dispatch(setActiveCardStep({ name: "customization", step: 0 }));
          dispatch(setActiveCardCustomizationStep("card-design"));
          dispatch(setCurrentRecipientId(""));
          dispatch(setEnvelopeStickerPositions([]));
          dispatch(setSavedEnvelopeStickerPositions([]));
          dispatch(setStickerPositionsPayload([]));
          dispatch(setIsBackdropSavingLoading(false));
          dispatch(setIsGreetingCardTemplatedDetailsApiCalled(false));
          dispatch(setUserGivenSavedCardTemplateDetails(resetInitialData));
          dispatch(setUserGivenGlobalMsg(""));
          dispatch(setUserSavedGlobalMsg(""));
          dispatch(setUserGivenGlobalMsgTextStyle(""));
          dispatch(setUserSavedGlobalMsgTextStyle(""));
          // /dashboard/greeting-cards/
        }
      });
    }
  };

  useEffect(() => {
    if (isPaymentmethodCreated) {
      handleSubmit();
    }
  }, [isPaymentmethodCreated]);

  return <CardElement options={{ hidePostalCode: true }} />;
};
