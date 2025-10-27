import { InvitaionEventStyled } from "@/styles/StyledComponents/InvitaionEventStyled";
import { ReviewSendStyled } from "@/styles/StyledComponents/ReviewSendStyled";
// import { ReviewSendStyled } from "@/styles/StyledComponents/ReviewSendStyled";
import {
  Box,
  Button,
  Chip,
  Stack,
  InputAdornment,
  List,
  ListItem,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
  ListItemButton,
  ListItemText,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer
} from "@mui/material";
import Link from "next/link";
import { memo, useCallback, useEffect, useRef, useState } from "react";
// import CardDefault from "../CardDefault/CardDefault";
// import MessaesWrapperInvitation from "../MessaesWrapper/MessaesWrapperInvitation";
// import TemplatePreviewWithCard from "./components/template-preview-with-card";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import {
  setActiveCardCustomizationStep,
  setActiveCardStep,
  setCardTemplateDetails,
  setEnvelopeStickerPositions,
  setIsBackdropSavingLoading,
  setIsLoginModalOpen,
  setIsTemplateCardSend,
  setSavedEnvelopeStickerPositions,
  setStickerPositionsPayload,
  setUserGivenSavedCardTemplateDetails
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { useDispatch } from "react-redux";
// import CardExpiryDateInputHandler from "../greeting-card-editor/components/card-expiry-date-input-handler";
import {
  useRedeemPromoCode,
  useReviewAndSendGreetingCard,
  useTempaltePice
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
// import FreezedUploadYourOwnInvitationCard from "./components/freezed-upload-your-own-invitation-card";
import MessaesWrapperInvitation from "@/components/MessaesWrapper/MessaesWrapperInvitation";
import {
  CardElement,
  Elements,
  useElements,
  useStripe
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import InvitationTemplateCardPreview from "./invitation-template-card-preview";
import PreviewHostGivenInvitationData from "./preview-host-given-invitation-data";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import { SearchFieldCmnStyled } from "@/styles/StyledComponents/SearchFieldCmnStyled";
import SearchIcon from "@/ui/Icons/SearchIcon";
import PromoCodeApplySection from "../common/components/promo-code-apply-section";
import { toast } from "sonner";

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
    cardTemplateDetails,
    userGivenSavedInvitationCardTemplateDetails
  }: any = useAppSelector((s) => s.cardTemplateSlice);

  const [expiryDateErrorMsg, setExpiryDateErrorMsg] = useState("");
  const [userGivenExpiryDate, setUserGivenExpiryDate] = useState("");
  const [isPaymentmethodCreated, setIsPaymentmethodCreated] = useState(false);
  const [isCustomizationDoneLoading, setIsCustomizationDoneLoading] =
    useState(false);

  const { mutate: reviewAndSend, isPending } = useReviewAndSendGreetingCard();

  const { mutate: redeemPromoCode, isPending: redeemPromoCodeLoader } =
    useRedeemPromoCode();

  const { data, isLoading: priceLoader } = useTempaltePice();

  const handleExternalSubmit = () => {
    setIsPaymentmethodCreated(!isPaymentmethodCreated);
  };

  const isCustomizationDoneLoadingHandeler = () =>
    setIsCustomizationDoneLoading(!isCustomizationDoneLoading);

  const navigateToNextModule = useCallback(() => {
    if (cardTemplateDetails?.variant == "Premium") {
      // handleExternalSubmit();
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
  }, [cardTemplateDetails]);
  const navigateToPrevModule = useCallback(() => {
    // handleExternalSubmit();
    dispatch(
      setActiveCardStep({
        name: "add_guest",
        step: 4
      })
    );
  }, []);

  const onReviewAndSendFormSubmit = (_data: Inputs) => {
    console.log("Data==================", _data);
    // if (!userGivenExpiryDate && cardTemplateDetails?.variant == "Premium") {
    //   setExpiryDateErrorMsg("Expiry date is required.");
    //   return false;
    // }
    const [monthStr, yearStr] = userGivenExpiryDate.split("/");
    const { card_number, card_holder_name, cvv } = _data || {};
    const currentDate = new Date();
    const currentYear = `${currentDate.getFullYear()}`;

    const totalRecipeint = [
      ...(!!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient?.length > 0
        ? cardTemplateDetails?.recipient?.map(
            (_recipient: any) => _recipient?._id
          )
        : []),
      ...(!!cardTemplateDetails?.co_host_data &&
      cardTemplateDetails?.co_host_data?.length > 0
        ? cardTemplateDetails?.co_host_data?.map((_cohost: any) => _cohost?._id)
        : [])
    ];
console.log(cardTemplateDetails,"sub category list");

    const payload = {
      card_envelope_id: cardTemplateDetails?.card_envelope_id,
      subcategory_id: cardTemplateDetails?.subcategory_id,
      sender_name:
        cardTemplateDetails?.card_envelope_event_data?.host_name || "",
      card_sending_date: new Date().toISOString(),
      card_event_name:
        cardTemplateDetails?.card_envelope_event_data?.event_name,
      recipient_ids: totalRecipeint,
      // !!cardTemplateDetails?.recipient &&
      // cardTemplateDetails?.recipient?.length > 0
      //   ? cardTemplateDetails?.recipient?.map(
      //       (_recipient: any) => _recipient?._id
      //     )
      //   : [],
      ...(cardTemplateDetails?.variant == "Premium"
        ? {
            // card_number: card_number || "",
            // card_holder_name: card_holder_name || "",
            // card_expiry_month: monthStr || "",
            // card_expiry_year: `${currentYear.slice(0, -2)}${yearStr}` || "",
            // cvv: cvv || "",
            // amount: "399"
            isCouponApplied: !!cardTemplateDetails?.isCouponApplied
          }
        : {}),
      variant: cardTemplateDetails?.variant,
      type: "Normal"
    };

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
                dispatch(setActiveCardStep({ name: "customize", step: 0 }));
                dispatch(setActiveCardCustomizationStep("card-design"));
                dispatch(setCardTemplateDetails(resetInitialData));
                dispatch(setEnvelopeStickerPositions([]));
                dispatch(setStickerPositionsPayload([]));
                dispatch(setSavedEnvelopeStickerPositions([]));
                dispatch(setIsLoginModalOpen(false));
                dispatch(
                  setUserGivenSavedCardTemplateDetails(resetInitialData)
                );
                dispatch(setIsBackdropSavingLoading(false));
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
          dispatch(setActiveCardStep({ name: "customize", step: 0 }));
          dispatch(setActiveCardCustomizationStep("card-design"));
          dispatch(setCardTemplateDetails(resetInitialData));
          dispatch(setEnvelopeStickerPositions([]));
          dispatch(setStickerPositionsPayload([]));
          dispatch(setSavedEnvelopeStickerPositions([]));
          dispatch(setIsLoginModalOpen(false));
          dispatch(setUserGivenSavedCardTemplateDetails(resetInitialData));
          dispatch(setIsBackdropSavingLoading(false));
        }
      });
    }
  };

  console.log(
    "cardTemplateDetails?.recipient--------------------------------------------------",
    cardTemplateDetails?.recipient
  );

  return (
    <Box
      className="GreeteingsEditWrp"
      sx={{
        ...(!!cardTemplateDetails?.background?.color
          ? cardTemplateDetails?.background?.color?.includes("#")
            ? { backgroundColor: cardTemplateDetails?.background?.color }
            : {
                background: `url(${
                  process.env.NEXT_APP_BASE_URL +
                  "/uploads/texture/" +
                  cardTemplateDetails?.background?.color
                }) no-repeat 0 0`,
                backgroundSize: "cover"
              }
          : {})
      }}
    >
      <InvitaionEventStyled className="cmnOverflowGift">
        <MessaesWrapperInvitation
          leftImage={
            <>
              <InvitationTemplateCardPreview isAutoAnimationInactive={true} />
              <Box
                sx={{
                  backgroundColor: "#E5F2F2",
                  border: 0,
                  borderRadius: "20px"
                }}
              >
                <PreviewHostGivenInvitationData />
              </Box>
            </>
          }
          buttonClickNext={navigateToNextModule}
          buttonClickPrev={navigateToPrevModule}
          isArrowCustom={
            cardTemplateDetails?.variant == "Premium"
              ? "Purchase & Send"
              : "Send"
          }
          extraClass="invitationwrapEdit"
          buttonName={
            matchesLg
              ? cardTemplateDetails?.variant == "Premium"
                ? "Purchase & Send"
                : "Send"
              : "Next"
          }
          buttonNameTxt="Review Details"
          hidenext
          lastTrue
          isLoading={isCustomizationDoneLoading}
        >
          <Box className="eventDetailsWrppr">
            <Box className="eventDetailsInnr">
              {!!cardTemplateDetails &&
                !!cardTemplateDetails?.recipient &&
                cardTemplateDetails?.recipient?.length > 0 && (
                  <Box className="cmnBackBox sendingGuest">
                    <Box className="sendingGuestLf">
                      <Typography variant="body1">
                        Sending To: {cardTemplateDetails?.recipient?.length}{" "}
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
              {/* {cardTemplateDetails?.recipient?.length > 0 &&
                cardTemplateDetails?.variant != "Premium" && (
                  <Box className="table_blk table_blkcmn">
                    <TableContainer>
                      <Table sx={{ minWidth: 650 }} aria-label="simple table">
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
                )} */}
              {/* <Button className="editSecSnd" onClick={redeemPromoCodeHandler}>
                redeem code
              </Button> */}

              <ReviewSendStyled>
                {!priceLoader && (
                  <>
                    <PromoCodeApplySection _price={data?.premium_price} />
                    {cardTemplateDetails?.variant == "Premium" &&
                      !cardTemplateDetails?.promoCode && (
                        <Box className="senderRecipent cmnBackBox">
                          <Box className="senderRecipentMdl">
                            <Box className="stripePaymentBox">
                              <Elements stripe={stripePromise}>
                                <CheckoutForm
                                  isPaymentmethodCreated={
                                    isPaymentmethodCreated
                                  }
                                  handleExternalSubmit={handleExternalSubmit}
                                  _price={data?.premium_price || 0}
                                  isCustomizationDoneLoadingHandeler={
                                    isCustomizationDoneLoadingHandeler
                                  }
                                />
                              </Elements>
                            </Box>
                          </Box>

                          <Box className="senderRecipentBtm">
                            <Typography variant="body1">
                              By purchasing, you accept the EverInvite General
                              <Link href="#url">Terms of Service</Link> and have
                              confirmed that the details of your order are
                              correct.
                            </Typography>
                          </Box>
                        </Box>
                      )}
                  </>
                )}
              </ReviewSendStyled>

              {cardTemplateDetails?.recipient?.length > 0 && (
                <Box className="table_blk table_blkcmn">
                  <TableContainer>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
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
      isCustomizationDoneLoadingHandeler();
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
      isCustomizationDoneLoadingHandeler();
      return;
    }

    console.log("✅ Secure Payment Method Created:", paymentMethod);

    const totalRecipeint = [
      ...(!!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient?.length > 0
        ? cardTemplateDetails?.recipient?.map(
            (_recipient: any) => _recipient?._id
          )
        : []),
      ...(!!cardTemplateDetails?.co_host_data &&
      cardTemplateDetails?.co_host_data?.length > 0
        ? cardTemplateDetails?.co_host_data?.map((_cohost: any) => _cohost?._id)
        : [])
    ];

    const payload = {
      card_envelope_id: cardTemplateDetails?.card_envelope_id,
      subcategory_id: cardTemplateDetails?.subcategory_id,
      sender_name:
        cardTemplateDetails?.card_envelope_event_data?.host_name || "",
      card_sending_date: new Date().toISOString(),
      // card_sending_date:
      //   cardTemplateDetails?.card_envelope_event_data?.event_date,
      recipient_ids: totalRecipeint,
      // !!cardTemplateDetails?.recipient &&
      // cardTemplateDetails?.recipient?.length > 0
      //   ? cardTemplateDetails?.recipient?.map(
      //       (_recipient: any) => _recipient?._id
      //     )
      //   : [],
      ...(cardTemplateDetails?.variant == "Premium"
        ? {
            amount: _price,
            payment_method: paymentMethod?.id,
            isCouponApplied: !!cardTemplateDetails?.isCouponApplied
          }
        : {}),
      variant: cardTemplateDetails?.variant,
      type: "Normal"
    };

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
                dispatch(setActiveCardStep({ name: "customize", step: 0 }));
                dispatch(setActiveCardCustomizationStep("card-design"));
                dispatch(setCardTemplateDetails(resetInitialData));
                dispatch(setEnvelopeStickerPositions([]));
                dispatch(setStickerPositionsPayload([]));
                dispatch(setSavedEnvelopeStickerPositions([]));
                dispatch(setIsLoginModalOpen(false));
                dispatch(
                  setUserGivenSavedCardTemplateDetails(resetInitialData)
                );
                dispatch(setIsBackdropSavingLoading(false));
                handleExternalSubmit();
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
          dispatch(setActiveCardStep({ name: "customize", step: 0 }));
          dispatch(setActiveCardCustomizationStep("card-design"));
          dispatch(setCardTemplateDetails(resetInitialData));
          dispatch(setEnvelopeStickerPositions([]));
          dispatch(setStickerPositionsPayload([]));
          dispatch(setSavedEnvelopeStickerPositions([]));
          dispatch(setIsLoginModalOpen(false));
          dispatch(setUserGivenSavedCardTemplateDetails(resetInitialData));
          dispatch(setIsBackdropSavingLoading(false));
          handleExternalSubmit();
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
