import assest from "@/json/assest";
import { ReviewSendStyled } from "@/styles/StyledComponents/ReviewSendStyled";
import { InvitaionEventStyled } from "@/styles/StyledComponents/InvitaionEventStyled";
// import { ReviewSendStyled } from "@/styles/StyledComponents/ReviewSendStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CardIcon from "@/ui/Icons/CardIcon";
import ProfileIcon from "@/ui/Icons/ProfileIcon";
import {
  Box,
  Button,
  Grid,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import Link from "next/link";
import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import CardDefault from "../CardDefault/CardDefault";
import MessaesWrapperInvitation from "../MessaesWrapper/MessaesWrapperInvitation";
import TemplatePreviewWithCard from "./components/template-preview-with-card";
import { useDispatch } from "react-redux";
import {
  setActiveCustomizationStep,
  setActiveInvitaionCardModule,
  setInvitationCardDetails,
  setIsInvitationCardSend,
  setEnvelopeStickerPositions,
  setStickerPositionsPayload,
  setSavedEnvelopeStickerPositions,
  setIsLoginModalOpen,
  setUserGivenSavedInvitationCardTemplateDetails,
  setIsBackdropSavingLoading
} from "@/reduxtoolkit/slices/invitationCardSlice";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import validationText from "@/json/messages/validationText";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import CardExpiryDateInputHandler from "../greeting-card-editor/components/card-expiry-date-input-handler";
import { useReviewAndSendGreetingCard } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { handleKeyPress } from "@/lib/functions/_helpers.lib";
import FreezedUploadYourOwnInvitationCard from "./components/freezed-upload-your-own-invitation-card";
import {
  CardElement,
  Elements,
  useElements,
  useStripe
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

type Inputs = {
  card_number?: string;
  card_holder_name?: string;
  cvv?: string;
};

const resetInitialData = {
  variant: "Free",
  card_text: "",
  templateCardfile: "",
  templateCardfileType: "",
  card_envelope_id: "",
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
  recipient: [],
  card_question_data: []
};

const ReviewAndSend = () => {
  // const router = useRouter();

  // const [questionAdd, questionAddUpdate] = useState(false);

  const theme = useTheme();
  const matchesLg = useMediaQuery(theme.breakpoints.up("lg"));

  const formRef = useRef<any>(null);

  const dispatch = useDispatch();
  const {
    invitationCardDetails,
    userGivenSavedInvitationCardTemplateDetails
  }: any = useAppSelector((s) => s.invitationCardSlice);

  // <------------------ VALIDATION SCHEMA ------------------>
  const validationSchema = yup.object().shape({
    ...(invitationCardDetails?.variant == "Premium"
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

  const [expiryDateErrorMsg, setExpiryDateErrorMsg] = useState("");
  const [userGivenExpiryDate, setUserGivenExpiryDate] = useState("");
  const [isPaymentmethodCreated, setIsPaymentmethodCreated] = useState(false);

  const { mutate: reviewAndSend, isPending } = useReviewAndSendGreetingCard();

  const handleExternalSubmit = () => {
    // if (formRef.current) {
    //   formRef.current.requestSubmit(); // Submits the form programmatically
    // }
    setIsPaymentmethodCreated(!isPaymentmethodCreated);
  };

  const navigateToNextModule = useCallback(() => {
    if (invitationCardDetails?.variant == "Premium") {
      handleExternalSubmit();
    } else {
      onReviewAndSendFormSubmit({});
    }
    console.log("navigateToNextModule", invitationCardDetails?.recipient);
    // dispatch(
    //   setActiveInvitaionCardModule({
    //     step: "settings",
    //     value: 3
    //   })
    // );
  }, [invitationCardDetails]);
  const navigateToPrevModule = useCallback(() => {
    // handleExternalSubmit();
    dispatch(
      setActiveInvitaionCardModule({
        step: "add_guest",
        value: 4
      })
    );
  }, []);

  const onReviewAndSendFormSubmit = (_data: Inputs) => {
    console.log("Data==================", _data);
    if (!userGivenExpiryDate && invitationCardDetails?.variant == "Premium") {
      setExpiryDateErrorMsg("Expiry date is required.");
      return false;
    }
    // if (!userGivenSenderName || userGivenSenderName?.length >= 40) {
    //   return false;
    // }
    const [monthStr, yearStr] = userGivenExpiryDate.split("/");
    const { card_number, card_holder_name, cvv } = _data || {};
    const currentDate = new Date();
    const currentYear = `${currentDate.getFullYear()}`;
    const payload = {
      card_envelope_id: invitationCardDetails?.card_envelope_id,
      sender_name:
        invitationCardDetails?.card_envelope_event_data?.host_name || "",
      card_sending_date:
        invitationCardDetails?.card_envelope_event_data?.event_date,
      recipient_ids:
        !!invitationCardDetails?.recipient &&
        invitationCardDetails?.recipient?.length > 0
          ? invitationCardDetails?.recipient?.map(
              (_recipient: any) => _recipient?._id
            )
          : [],
      ...(invitationCardDetails?.variant == "Premium"
        ? {
            card_number: card_number || "",
            card_holder_name: card_holder_name || "",
            card_expiry_month: monthStr || "",
            card_expiry_year: `${currentYear.slice(0, -2)}${yearStr}` || "",
            cvv: cvv || "",
            amount: "399"
          }
        : {}),
      variant: invitationCardDetails?.variant,
      type: "Normal"
    };

    reviewAndSend(payload, {
      onSuccess: () => {
        dispatch(setIsInvitationCardSend(true));

        // setActiveInvitaionCardModule,
        // setActiveCustomizationStep,
        // setInvitationCardDetails,
        // setEnvelopeStickerPositions,
        // setStickerPositionsPayload,
        // setSavedEnvelopeStickerPositions,
        // setIsLoginModalOpen,
        // setUserGivenSavedInvitationCardTemplateDetails,
        // setIsBackdropSavingLoading,

        // Reset
        dispatch(setActiveInvitaionCardModule({ step: "customize", value: 0 }));
        dispatch(setActiveCustomizationStep("card-design"));
        dispatch(setInvitationCardDetails(resetInitialData));
        dispatch(setEnvelopeStickerPositions([]));
        dispatch(setStickerPositionsPayload([]));
        dispatch(setSavedEnvelopeStickerPositions([]));
        dispatch(setIsLoginModalOpen(false));
        dispatch(
          setUserGivenSavedInvitationCardTemplateDetails(resetInitialData)
        );
        dispatch(setIsBackdropSavingLoading(false));
        // // Reset
        // dispatch(setInvitationCardDetails(resetInitialData));
        // dispatch(setActiveCardStep({ name: "customization", step: 0 }));
        // dispatch(setActiveCardCustomizationStep("card-design"));
        // dispatch(setCurrentRecipientId(""));
        // dispatch(setEnvelopeStickerPositions([]));
        // dispatch(setSavedEnvelopeStickerPositions([]));
        // dispatch(setStickerPositionsPayload([]));
        // dispatch(setIsBackdropSavingLoading(false));
        // dispatch(setIsGreetingCardTemplatedDetailsApiCalled(false));
        // dispatch(
        //   setUserGivenSavedGreetingCardTemplateDetails(resetInitialData)
        // );
        // dispatch(setUserGivenGlobalMsg(""));
        // dispatch(setUserSavedGlobalMsg(""));
        // dispatch(setUserGivenGlobalMsgTextStyle(""));
        // dispatch(setUserSavedGlobalMsgTextStyle(""));
        // /dashboard/greeting-cards/
      }
    });
  };

  const expiryDateErrorMsgHandler = useCallback(
    (_msg: string) => {
      console.log("_msg=============", _msg);

      setExpiryDateErrorMsg(_msg);
    },
    [expiryDateErrorMsg]
  );

  const getUserGivenExpiryDateHandler = (_date: any) => {
    setUserGivenExpiryDate(_date);
  };

  return (
    <Box
      className="GreeteingsEditWrp"
      sx={{
        ...(!!invitationCardDetails?.background?.color
          ? invitationCardDetails?.background?.color?.includes("#")
            ? { backgroundColor: invitationCardDetails?.background?.color }
            : {
                background: `url(${
                  process.env.NEXT_APP_BASE_URL +
                  "/uploads/texture/" +
                  invitationCardDetails?.background?.color
                }) no-repeat 0 0`,
                backgroundSize: "cover"
              }
          : {})
      }}
    >
      <InvitaionEventStyled className="cmnOverflowGift">
        <MessaesWrapperInvitation
          // leftImage={<TemplatePreviewWithCard customClass="greetingsEditors" />}
          leftImage={
            invitationCardDetails?.categoryName == "upload_your_own" ? (
              <FreezedUploadYourOwnInvitationCard />
            ) : (
              <TemplatePreviewWithCard customClass="greetingsEditors" />
            )
          }
          buttonClickNext={navigateToNextModule}
          buttonClickPrev={navigateToPrevModule}
          isArrowCustom={
            invitationCardDetails?.variant == "Premium"
              ? "Purchase & Send"
              : "Send"
          }
          extraClass="invitationwrapEdit"
          buttonName={
            matchesLg
              ? invitationCardDetails?.variant == "Premium"
                ? "Purchase & Send"
                : "Send"
              : "Next"
          }
          buttonNameTxt="Review Details"
          hidenext
          lastTrue
          isLoading={isPending}
        >
          <Box className="eventDetailsWrppr">
            <Box className="eventDetailsInnr">
              {!!invitationCardDetails &&
                !!invitationCardDetails?.recipient &&
                invitationCardDetails?.recipient?.length > 0 && (
                  <Box className="cmnBackBox sendingGuest">
                    <Box className="sendingGuestLf">
                      <Typography variant="body1">
                        Sending To: {invitationCardDetails?.recipient?.length}{" "}
                        Guest
                      </Typography>
                    </Box>

                    <Box className="sendingGuestRt">
                      <Button
                        className="editSecSnd"
                        onClick={navigateToPrevModule}
                      >
                        Edit
                      </Button>
                    </Box>
                  </Box>
                )}

              <ReviewSendStyled>
                {invitationCardDetails?.variant == "Premium" && (
                  <Box className="senderRecipent cmnBackBox">
                    <Box className="senderRecipentMdl">
                      {/* <form
                        ref={formRef}
                        onSubmit={handleSubmit(onReviewAndSendFormSubmit)}
                      >
                        <Grid
                          container
                          rowSpacing={2.2}
                          columnSpacing={{ xs: 2.2 }}
                        >
                          <Grid item lg={12} xs={12}>
                            <Box className="customInputStyld">
                              <InputFieldCommon
                                placeholder="Enter full name on card"
                                isHeading
                                headingText="Full Name"
                                adorMentIcon={<ProfileIcon />}
                                {...register("card_holder_name")}
                              />
                              {!!errors &&
                                !!errors?.card_holder_name?.message && (
                                  <span className="errMsg">
                                    {errors?.card_holder_name?.message}
                                  </span>
                                )}
                            </Box>
                          </Grid>
                          <Grid item lg={12} xs={12}>
                            <Box className="customInputStyld">
                              <InputFieldCommon
                                placeholder="1425 8569 7894 5632"
                                isHeading
                                headingText="Card Number"
                                adorMentIcon={<CardIcon />}
                                {...register("card_number")}
                              />
                              {!!errors && !!errors?.card_number?.message && (
                                <span className="errMsg">
                                  {errors?.card_number?.message}
                                </span>
                              )}
                            </Box>
                          </Grid>
                          <Grid item lg={6} xs={12}>
                            <Box className="customInputStyld">
                              <Box className="Input_heading">
                                <Typography variant="body1">Expire</Typography>
                              </Box>
                              <CardExpiryDateInputHandler
                                customClass=""
                                getErrorMsg={expiryDateErrorMsgHandler}
                                getExpiryDate={(date: any) => {
                                  console.log("show expiry date", date);
                                  getUserGivenExpiryDateHandler(date);
                                }}
                              />
                              {!!expiryDateErrorMsg && (
                                <span className="errMsg">
                                  {expiryDateErrorMsg}
                                </span>
                              )}
                            </Box>
                          </Grid>
                          <Grid item lg={6} xs={12}>
                            <Box className="customInputStyld">
                              <InputFieldCommon
                                endIconDisable
                                placeholder="CVV"
                                isHeading
                                headingText="CVV"
                                {...register("cvv")}
                                onKeyPress={handleKeyPress}
                                maxLength={3}
                              />
                              {!!errors && !!errors?.cvv?.message && (
                                <span className="errMsg">
                                  {errors?.cvv?.message}
                                </span>
                              )}
                            </Box>
                          </Grid>
                        </Grid>
                      </form> */}
                      <Elements stripe={stripePromise}>
                        <CheckoutForm
                          isPaymentmethodCreated={isPaymentmethodCreated}
                          // userGivenSenderName={userGivenSenderName}
                          // userGivenDateToSendGreetingsCard={
                          //   userGivenDateToSendGreetingsCard
                          // }
                          // sendDate={sendDate}
                          handleExternalSubmit={handleExternalSubmit}
                        />
                      </Elements>
                    </Box>

                    <Box className="senderRecipentBtm">
                      <Typography variant="body1">
                        By purchasing, you accept the EverInvite General
                        <Link href="#url">Terms of Service</Link> and have
                        confirmed that the details of your order are correct.
                      </Typography>
                    </Box>
                  </Box>
                )}
              </ReviewSendStyled>
            </Box>
          </Box>
        </MessaesWrapperInvitation>
      </InvitaionEventStyled>
    </Box>
  );
};

export default memo(ReviewAndSend);

// ✅ Load your Stripe Publishable Key
const stripePromise = loadStripe(process.env.NEXT_STRIPE_KEY || "");

const CheckoutForm = ({
  isPaymentmethodCreated,
  // userGivenSenderName,
  // userGivenDateToSendGreetingsCard,
  // sendDate,
  handleExternalSubmit
}: any) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {
    invitationCardDetails,
    userGivenSavedInvitationCardTemplateDetails
  }: any = useAppSelector((s) => s.invitationCardSlice);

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

    const payload = {
      card_envelope_id: invitationCardDetails?.card_envelope_id,
      sender_name:
        invitationCardDetails?.card_envelope_event_data?.host_name || "",
      card_sending_date:
        invitationCardDetails?.card_envelope_event_data?.event_date,
      recipient_ids:
        !!invitationCardDetails?.recipient &&
        invitationCardDetails?.recipient?.length > 0
          ? invitationCardDetails?.recipient?.map(
              (_recipient: any) => _recipient?._id
            )
          : [],
      ...(invitationCardDetails?.variant == "Premium"
        ? {
            // card_number: card_number || "",
            // card_holder_name: card_holder_name || "",
            // card_expiry_month: monthStr || "",
            // card_expiry_year: `${currentYear.slice(0, -2)}${yearStr}` || "",
            // cvv: cvv || "",
            amount: "399",
            payment_method: paymentMethod?.id
          }
        : {}),
      variant: invitationCardDetails?.variant,
      type: "Normal"
    };

    reviewAndSend(payload, {
      onSuccess: () => {
        dispatch(setIsInvitationCardSend(true));

        // setActiveInvitaionCardModule,
        // setActiveCustomizationStep,
        // setInvitationCardDetails,
        // setEnvelopeStickerPositions,
        // setStickerPositionsPayload,
        // setSavedEnvelopeStickerPositions,
        // setIsLoginModalOpen,
        // setUserGivenSavedInvitationCardTemplateDetails,
        // setIsBackdropSavingLoading,

        // Reset
        dispatch(setActiveInvitaionCardModule({ step: "customize", value: 0 }));
        dispatch(setActiveCustomizationStep("card-design"));
        dispatch(setInvitationCardDetails(resetInitialData));
        dispatch(setEnvelopeStickerPositions([]));
        dispatch(setStickerPositionsPayload([]));
        dispatch(setSavedEnvelopeStickerPositions([]));
        dispatch(setIsLoginModalOpen(false));
        dispatch(
          setUserGivenSavedInvitationCardTemplateDetails(resetInitialData)
        );
        dispatch(setIsBackdropSavingLoading(false));
        // // Reset
        // dispatch(setInvitationCardDetails(resetInitialData));
        // dispatch(setActiveCardStep({ name: "customization", step: 0 }));
        // dispatch(setActiveCardCustomizationStep("card-design"));
        // dispatch(setCurrentRecipientId(""));
        // dispatch(setEnvelopeStickerPositions([]));
        // dispatch(setSavedEnvelopeStickerPositions([]));
        // dispatch(setStickerPositionsPayload([]));
        // dispatch(setIsBackdropSavingLoading(false));
        // dispatch(setIsGreetingCardTemplatedDetailsApiCalled(false));
        // dispatch(
        //   setUserGivenSavedGreetingCardTemplateDetails(resetInitialData)
        // );
        // dispatch(setUserGivenGlobalMsg(""));
        // dispatch(setUserSavedGlobalMsg(""));
        // dispatch(setUserGivenGlobalMsgTextStyle(""));
        // dispatch(setUserSavedGlobalMsgTextStyle(""));
        // /dashboard/greeting-cards/
        handleExternalSubmit();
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
