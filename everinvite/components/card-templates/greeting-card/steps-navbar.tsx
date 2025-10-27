import BtnLoader from "@/components/BtnLoader/BtnLoader";
import {
  useAddEnvelopeDetails,
  useAddEnvelopeStickersDetails,
  useAddRecipient,
  useAddTemplateBackgroundDetails,
  useDeleteUserIncompleteGreetingCard,
  useUpdateGlobalMessage,
  useUpdateRecipientMessage
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { GET_GREETING_CARD_DETAILS } from "@/hooks/react-query/react-key/greetingCard.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { decryptID } from "@/lib/functions/_helpers.lib";
import { getCookie } from "@/lib/functions/storage.lib";
import {
  setActiveCardCustomizationStep,
  setActiveCardStep,
  setCurrentRecipientId,
  setEnvelopeStickerPositions,
  setCardTemplateDetails,
  setIsBackdropSavingLoading,
  setIsGreetingCardTemplatedDetailsApiCalled,
  setSavedEnvelopeStickerPositions,
  setStickerPositionsPayload,
  setUserGivenGlobalMsg,
  setUserGivenGlobalMsgTextStyle,
  setUserGivenSavedCardTemplateDetails,
  setUserSavedGlobalMsg,
  setUserSavedGlobalMsgTextStyle,
  setIsLoginModalOpen
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import AddMessagesIcon from "@/ui/Icons/AddMessagesIcon";
import CustomiseIcon from "@/ui/Icons/CustomiseIcon";
import GiftCardIcon from "@/ui/Icons/GiftCardIcon";
import GreetingsSentIcon from "@/ui/Icons/GreetingsSentIcon";
import RecipentsIcon from "@/ui/Icons/RecipentsIcon";
import ReviewSendIcon from "@/ui/Icons/ReviewSendIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  Button,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/router";
import { memo, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
// import BtnLoader from "../BtnLoader/BtnLoader";

const resetInitialData = {
  variant: "Free",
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
  recipient: []
};

const greetingsMenu: any = [
  {
    name: "Customize",
    step: "customization",
    icon: <CustomiseIcon />
  },
  // {
  //   name: "Gift Card",
  //   step: "giftcard",
  //   icon: <GiftCardIcon />
  // },
  {
    name: "Add Recipients",
    step: "recipient",
    icon: <RecipentsIcon />
  },
  {
    name: "Add Messages",
    step: "message",
    icon: <AddMessagesIcon />
  },
  {
    name: "Review & Send",
    step: "review-send",
    icon: <ReviewSendIcon />
  }
];

const StepsNavbar = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const {
    activeCardStep,
    cardTemplateDetails,
    stickerPositionsPayload,
    userGivenSavedCardTemplateDetails,
    envelopeStickerPositions,
    savedEnvelopeStickerPositions,
    isBackdropSavingLoading,
    userGivenGlobalMsg,
    userSavedGlobalMsg,
    userGivenGlobalMsgTextStyle,
    userSavedGlobalMsgTextStyle,
    userGivenGlobalMsgColor,
    userSavedGlobalMsgColor
  }: any = useAppSelector((s) => s.cardTemplateSlice);
  const { userData, type, userSelectedCategoryData } = useAppSelector(
    (state) => state.userSlice
  );
  const [activeStep, setActiveStep] = useState(0);
  const [isWarnigModalOpen, setIsWarnigModalOpen] = useState(false);
  const [isInitialCardEnvelopeIdFound, setIsInitialCardEnvelopeIdFound] =
    useState(false);
  const [cardTemplateId, setCardTemplateId] = useState("");

  const { mutate: addEnvelopeDetails } = useAddEnvelopeDetails();
  const { mutate: addEnvelopeStickers } = useAddEnvelopeStickersDetails();
  const { mutate: addTemplateBackground } = useAddTemplateBackgroundDetails();

  const { mutate: addRecipient } = useAddRecipient();

  const { mutate: updateGlobalMessage } = useUpdateGlobalMessage();
  const { mutate: updateRecipientMessage } = useUpdateRecipientMessage();

  const { mutate: deleteUserIncompleteGreetingsCard, isPending } =
    useDeleteUserIncompleteGreetingCard();

  const showSavingBackdropLoadingHandler = () => {
    console.log("cameeeeeeeeeeeeeeeeeee");
    // dispatch(setIsBackdropSavingLoading(true));
    // if (!!isBackdropSavingLoading) {
    setTimeout(() => {
      dispatch(setIsBackdropSavingLoading(false));
    }, 2000);
    // }
  };

  const updateAddEnvelopeDetailsApiCallHandler = (
    // payload = {},
    _callback: any = () => {}
  ) => {
    const {
      _id: userSavedEnvelopeId,
      seal: userSavedSeal,
      stamp: userSavedStamp,
      liner: userSavedLiner
    } = !!userGivenSavedCardTemplateDetails &&
    !!userGivenSavedCardTemplateDetails?.envelope
      ? userGivenSavedCardTemplateDetails?.envelope
      : {
          _id: "",
          liner: {
            _id: "",
            image: ""
          },
          seal: {
            _id: "",
            image: ""
          },
          stamp: { _id: "", image: "" }
        };
    const {
      _id: userUpdateEnvelopeId,
      seal: userUpdatedSeal,
      stamp: userUpdatedStamp,
      liner: userUpdatedLiner
    } = !!cardTemplateDetails && !!cardTemplateDetails?.envelope
      ? cardTemplateDetails?.envelope
      : {
          _id: "",
          liner: {
            _id: "",
            image: ""
          },
          seal: {
            _id: "",
            image: ""
          },
          stamp: { _id: "", image: "" }
        };

    if (
      (!!cardTemplateDetails?.isEnvelopePreselectedByAdmin &&
        !cardTemplateDetails?.card_envelope_id) ||
      userSavedEnvelopeId != userUpdateEnvelopeId ||
      JSON.stringify(userSavedSeal) != JSON.stringify(userUpdatedSeal) ||
      JSON.stringify(userSavedStamp) != JSON.stringify(userUpdatedStamp) ||
      JSON.stringify(userSavedLiner) != JSON.stringify(userUpdatedLiner)
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      const payload = {
        ...(!!cardTemplateDetails?.card_envelope_id
          ? { card_envelope_id: cardTemplateDetails?.card_envelope_id }
          : {}),
        template_id: cardTemplateId || "",
        envelope_id: cardTemplateDetails?.envelope?._id || "",
        color: cardTemplateDetails?.envelope?.color || "",
        ...(!!cardTemplateDetails?.envelope?.seal?._id
          ? { seal_id: cardTemplateDetails?.envelope?.seal?._id || "" }
          : {}),
        ...(!!cardTemplateDetails?.envelope?.stamp?._id
          ? { stamp_id: cardTemplateDetails?.envelope?.stamp?._id || "" }
          : {}),
        ...(!!cardTemplateDetails?.envelope?.liner?._id
          ? {
              envelope_liner_id: cardTemplateDetails?.envelope?.liner?._id || ""
            }
          : {}),
        wanna_add: !!cardTemplateDetails?.categoryName
          ? "Upload Your Own"
          : "Normal"
      };
      addEnvelopeDetails(payload, {
        onSuccess: (response) => {
          console.log("show me the id", response, response?.data?.data?._id);
          const cardEnvelopeId: any = response?.data?.data?._id || "";
          // setCardEnvelopeId(response?.data?.data?._id || "");
          _callback(cardEnvelopeId);
        },
        onError: () => showSavingBackdropLoadingHandler()
      });
    } else {
      _callback();
    }
  };
  const updateAddEnvelopeStickerApiCallHandler = (
    // payload = {},
    _callback: any = () => {},
    _cardEnvelopeId: any
  ) => {
    if (
      !!stickerPositionsPayload &&
      // stickerPositionsPayload?.length > 0 &&
      JSON.stringify(savedEnvelopeStickerPositions) !=
        JSON.stringify(envelopeStickerPositions)
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      const payload = {
        ...(!!cardTemplateDetails?.card_envelope_id
          ? { card_envelope_id: cardTemplateDetails?.card_envelope_id }
          : !!_cardEnvelopeId
          ? { card_envelope_id: _cardEnvelopeId }
          : {}),
        template_id: cardTemplateId || "",
        envelope_id: cardTemplateDetails?.envelope?._id || "",
        envelope_stickers: stickerPositionsPayload || []
      };
      addEnvelopeStickers(payload, {
        onSuccess: (response) => {
          _callback(_cardEnvelopeId);
          showSavingBackdropLoadingHandler();
        },
        onError: () => showSavingBackdropLoadingHandler()
      });
    } else {
      _callback(_cardEnvelopeId);
    }
  };
  const updateAddTemplateBackgroundApiCallHandler = (
    // payload = {},
    _callback = () => {},
    _cardEnvelopeId: any
  ) => {
    if (
      JSON.stringify(cardTemplateDetails?.background || {}) !=
      JSON.stringify(userGivenSavedCardTemplateDetails?.background || {})
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      const payload = {
        ...(!!cardTemplateDetails?.card_envelope_id
          ? { card_envelope_id: cardTemplateDetails?.card_envelope_id }
          : !!_cardEnvelopeId
          ? { card_envelope_id: _cardEnvelopeId }
          : {}),
        template_id: cardTemplateId || "",
        envelope_id: cardTemplateDetails?.envelope?._id || "",
        ...(!!cardTemplateDetails?.card_background_id
          ? { card_background_id: cardTemplateDetails?.card_background_id }
          : {}),
        color: cardTemplateDetails?.background?.color?.includes("#")
          ? cardTemplateDetails?.background?.color
          : "",
        texture_id: cardTemplateDetails?.background?.color?.includes("#")
          ? null
          : cardTemplateDetails?.background?._id
      };
      console.log(
        "payload=======================",
        payload,
        cardTemplateDetails
      );

      addTemplateBackground(payload, {
        onSuccess: (response) => {
          dispatch(
            setCardTemplateDetails({
              ...cardTemplateDetails,
              ...(!!cardTemplateDetails?.card_envelope_id
                ? { card_envelope_id: cardTemplateDetails?.card_envelope_id }
                : !!_cardEnvelopeId
                ? { card_envelope_id: _cardEnvelopeId }
                : {})
            })
          );
          _callback();
        },
        onError: () => showSavingBackdropLoadingHandler()
      });
    } else {
      dispatch(
        setCardTemplateDetails({
          ...cardTemplateDetails,
          ...(!!cardTemplateDetails?.card_envelope_id
            ? { card_envelope_id: cardTemplateDetails?.card_envelope_id }
            : !!_cardEnvelopeId
            ? { card_envelope_id: _cardEnvelopeId }
            : {})
        })
      );
      _callback();
    }
  };

  const addRecipientList = (_callback = () => {}) => {
    const { recipient: userSavedRecipientData } =
      userGivenSavedCardTemplateDetails || {};
    const { recipient: userUpdatedRecipientData } = cardTemplateDetails || {};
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
      dispatch(setIsBackdropSavingLoading(true));

      const getNewlyAddedRecipient = (array1: any, array2: any) => {
        return array2.filter((item2: any) => {
          // Check if any item in array1 matches item2
          return !array1.some((item1: any) => {
            // Match based on '_id' or fallback to 'name', 'email', and 'number'
            return (
              item1._id === item2._id ||
              (item1.name === item2.name &&
                item1.email === item2.email &&
                item1.number === item2.number)
            );
          });
        });
      };

      const updatedPayload = getNewlyAddedRecipient(
        userSavedRecipientData,
        userUpdatedRecipientData
      );

      const addRecipientPayload = {
        card_envelope_id: cardTemplateDetails?.card_envelope_id,
        template_id: cardTemplateId || "",
        envelope_id: cardTemplateDetails?.envelope?._id || "",
        recipient_type: "Normal",
        recipients_arr:
          !!updatedPayload && updatedPayload?.length > 0 ? updatedPayload : []
      };
      console.log("addRecipientPayload=============", addRecipientPayload);

      addRecipient(addRecipientPayload, {
        onSuccess: () => {
          _callback();
          queryClient.invalidateQueries({
            queryKey: [GET_GREETING_CARD_DETAILS]
          });
        },
        onError: () => showSavingBackdropLoadingHandler()
      });
    } else {
      _callback();
    }
  };

  const updateCardGlobalMessageHandler = (_callback: any = () => {}) => {
    if (
      userSavedGlobalMsg != userGivenGlobalMsg ||
      userGivenGlobalMsgTextStyle != userSavedGlobalMsgTextStyle ||
      userGivenGlobalMsgColor != userSavedGlobalMsgColor
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      updateGlobalMessage(
        {
          card_envelope_id: cardTemplateDetails?.card_envelope_id,
          global_message: userGivenGlobalMsg || "",
          global_text: userGivenGlobalMsgTextStyle || "",
          text_color: userGivenGlobalMsgColor || ""
        },
        {
          onSuccess: () => {
            _callback();
          },
          onError: () => showSavingBackdropLoadingHandler()
        }
      );
    } else {
      _callback();
    }
  };
  const updateRecipientMessageHandler = (_callback = () => {}) => {
    const { recipient: userSavedRecipientData } =
      userGivenSavedCardTemplateDetails || {};
    const { recipient: userUpdatedRecipientData } = cardTemplateDetails || {};
    const modifiedUserSavedRecipientData =
      !!userSavedRecipientData && userSavedRecipientData?.length > 0
        ? userSavedRecipientData?.map((_recipient: any) => ({
            ...(!!_recipient?._id ? { _id: _recipient?._id } : {}),
            name: _recipient?.name,
            email: _recipient?.email,
            number: _recipient?.number,
            message: _recipient?.message,
            text: _recipient?.text,
            text_color: _recipient?.text_color
          }))
        : [];
    const modifiedUserUpdatedRecipientData =
      !!userUpdatedRecipientData && userUpdatedRecipientData?.length > 0
        ? userUpdatedRecipientData?.map((_recipient: any) => ({
            ...(!!_recipient?._id ? { _id: _recipient?._id } : {}),
            name: _recipient?.name,
            email: _recipient?.email,
            number: _recipient?.number,
            message: _recipient?.message,
            text: _recipient?.text,
            text_color: _recipient?.text_color
          }))
        : [];
    if (
      JSON.stringify(modifiedUserSavedRecipientData) !=
      JSON.stringify(modifiedUserUpdatedRecipientData)
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      const updatedPayload = cardTemplateDetails?.recipient?.map(
        (_recipient: any) => ({
          _id: _recipient?._id,
          message:
            _recipient?.type == "Global"
              ? userGivenGlobalMsg
              : _recipient?.message,
          type: _recipient?.type || "Global",
          text: _recipient?.text || "",
          text_color: _recipient?.text_color || "",
        })
      );
      updateRecipientMessage(
        {
          // card_envelope_id: greetingCard?.card_envelope_id,
          // template_id: cardTemplateId || "",
          // envelope_id: greetingCard?.envelope?._id || "",
          recipients_arr: updatedPayload
        },
        {
          onSuccess: () => {
            _callback();
          },
          onError: () => showSavingBackdropLoadingHandler()
        }
      );
    } else {
      console.log(
        "userSavedGlobalMsg != userGivenGlobalMsg 55555555555555555",
        userSavedGlobalMsg,
        userGivenGlobalMsg
      );
      _callback();
    }
  };

  const handleStepClick = (index: number, step: string) => {
    const token = getCookie("everInvite_token");
    const { recipient: userUpdatedRecipientData } = cardTemplateDetails || {};
    const { name: currentStep } = activeCardStep || {};
    if (!token) {
      dispatch(setIsLoginModalOpen(true));
      return false;
    }

    if (!cardTemplateDetails?.templateCardfile) {
      toast.error("Please upload your greeting card.");
      return false;
    }

    if (!cardTemplateDetails?.envelope?.color) {
      toast.error("Please select Envelope first.");
      return false;
    }

    if (["customization", "giftcard"].includes(currentStep)) {
      if (
        !["customization", "giftcard", "recipient"].includes(step) &&
        !userUpdatedRecipientData?.length
      ) {
        toast.error("Please add recipient.");
        return false;
      }
    } else if (
      !["customization", "giftcard"].includes(step) &&
      !userUpdatedRecipientData?.length
    ) {
      toast.error("Please add recipient.");
      return false;
    }

    switch (currentStep) {
      case "customization": {
        updateAddEnvelopeDetailsApiCallHandler(
          (_cardEnvelopeIdFromEnvelopeDetailApi: any) =>
            updateAddEnvelopeStickerApiCallHandler(
              (_cardEnvelopeIdFromEnvelopeStickerApi: any) =>
                updateAddTemplateBackgroundApiCallHandler(() => {
                  dispatch(setActiveCardStep({ name: step, step: index }));
                  showSavingBackdropLoadingHandler();
                  setActiveStep(index);
                  setIsInitialCardEnvelopeIdFound(true);
                }, _cardEnvelopeIdFromEnvelopeStickerApi),
              _cardEnvelopeIdFromEnvelopeDetailApi
            )
        );

        break;
      }
      case "giftcard": {
        dispatch(setActiveCardStep({ name: step, step: index }));
        showSavingBackdropLoadingHandler();
        setActiveStep(index);
        break;
      }
      case "recipient": {
        addRecipientList(() => {
          dispatch(setActiveCardStep({ name: step, step: index }));
          showSavingBackdropLoadingHandler();
          setActiveStep(index);
        });

        break;
      }
      case "message": {
        updateCardGlobalMessageHandler(() =>
          updateRecipientMessageHandler(() => {
            dispatch(setActiveCardStep({ name: step, step: index }));
            showSavingBackdropLoadingHandler();
            setActiveStep(index);
            setIsInitialCardEnvelopeIdFound(true);
          })
        );

        break;
      }
      case "review-send": {
        dispatch(setActiveCardStep({ name: step, step: index }));
        setActiveStep(index);
        break;
      }
      default: {
        break;
      }
    }
  };

  const warningModalHandler = () => {
    const token = getCookie("everInvite_token");
    const { _id, slug } = userSelectedCategoryData || {};
    if (!!token && !!cardTemplateDetails?.card_envelope_id) {
      setIsWarnigModalOpen(!isWarnigModalOpen);
    } else {
      router.push(`/greeting-card/${slug || ""}`);
    }
  };
  const handleBackToTemplateListingPage = () => {
    deleteUserIncompleteGreetingsCard(
      { card_envelope_id: cardTemplateDetails?.card_envelope_id || "" },
      {
        onSuccess: () => {
          const { _id, slug } = userSelectedCategoryData || {};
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
          router.push(`/greeting-card/${slug || ""}`);
        }
      }
    );
  };

  useEffect(() => {
    if (!!activeCardStep && Object.keys(activeCardStep || {})) {
      const { name, step } = activeCardStep || {};
      setActiveStep(step);
    }
  }, [activeCardStep]);

  useEffect(() => {
    if (
      !!isInitialCardEnvelopeIdFound &&
      !!cardTemplateDetails?.card_envelope_id
    ) {
      queryClient.invalidateQueries({
        queryKey: [GET_GREETING_CARD_DETAILS]
      });
      setIsInitialCardEnvelopeIdFound(false);
    }
  }, [isInitialCardEnvelopeIdFound, cardTemplateDetails?.card_envelope_id]);

  useEffect(() => {
    const { query }: any = router;
    if (
      !!query &&
      !!query?.params &&
      query?.params?.length == 2 &&
      !!query?.params[1]
    ) {
      const template_id = decryptID(query?.params[1] || "");
      console.log("404 in", template_id);
      if (!!template_id) {
        setCardTemplateId(template_id);
      } else {
      }
    } else {
    }
  }, [router]);

  console.log("isInitialCardEnvelopeIdFound", isInitialCardEnvelopeIdFound);
  console.log(
    "userGivenSavedGreetingCardTemplateDetails",
    userGivenSavedCardTemplateDetails?.recipient,
    cardTemplateDetails?.recipient
  );
  console.log(
    "cardTemplateDetails======================>",
    cardTemplateDetails
  );

  return (
    <>
      <Box className="greetingHeadTop">
        <Button
          className="crossIcon"
          // onClick={() => router.push("/greeting-card")}
          onClick={warningModalHandler}
        >
          <CloseIcon />
        </Button>
        <Box className="greetingsMenuUl">
          <Stepper activeStep={activeStep} alternativeLabel connector={null}>
            {greetingsMenu.map((item: any, index: number) => (
              <Step
                key={`step_${index + 1}`}
                onClick={() => handleStepClick(index, item?.step)}
              >
                <StepLabel icon={item?.icon}>{item?.name}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>
      </Box>

      {/* Warning Modal */}
      <MuiModalWrapper
        open={isWarnigModalOpen}
        onClose={warningModalHandler}
        noHeader
        className="cmnModalStyled greetingsSendModal"
      >
        <BtoBModalWrap className="greetingSent top">
          <Box className="greetingsSentIcon">
            <Image
              src={assest?.crossIconRed}
              width={80}
              height={80}
              alt="no image"
            />
          </Box>
          <Box className="greetingsSentTxt">
            <Typography variant="h2" className="greetingsSentHead">
              Unsaved Changes Alert!
            </Typography>
            <Typography className="greetingsSentPara">
              You have unsaved changes on this page. If you leave now, your
              changes will be lost. Are you sure you want to continue?
            </Typography>
          </Box>
          <Stack
            direction="column"
            alignItems="center"
            className="Btn_Stack gapmarginTop"
          >
            {!isPending ? (
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                onClick={handleBackToTemplateListingPage}
                fullWidth
                type="submit"
                disableRipple
              >
                Ok
              </CustomButtonPrimary>
            ) : (
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                fullWidth
                disableRipple
              >
                <BtnLoader btnText="Loading..." />
              </CustomButtonPrimary>
            )}

            <CustomButtonPrimary
              variant="text"
              color="primary"
              fullWidth
              onClick={warningModalHandler}
              disableRipple
            >
              Cancel
            </CustomButtonPrimary>
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper>
    </>
  );
};

export default memo(StepsNavbar);
