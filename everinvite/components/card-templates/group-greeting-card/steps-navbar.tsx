import BtnLoader from "@/components/BtnLoader/BtnLoader";
import {
  useAddEnvelopeForGroupGreetingDetails,
  useAddRecipient,
  useDeleteUserIncompleteGroupGreetingCard,
  useGroupGreetingAddEnvelopeStickersDetails,
  useGroupGreetingAddTemplateBackgroundDetails,
  useUpdateRecipientMessage,
  useUpdateRecipientMessageForGroupGreeting
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import {
  GET_GROUP_GREETING_CARD_DETAILS
} from "@/hooks/react-query/react-key/greetingCard.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { decryptID } from "@/lib/functions/_helpers.lib";
import { getCookie } from "@/lib/functions/storage.lib";
import {
  setActiveCardCustomizationStep,
  setActiveCardStep,
  setCardTemplateDetails,
  setCurrentRecipientId,
  setEnvelopeStickerPositions,
  setIsBackdropSavingLoading,
  setIsGreetingCardTemplatedDetailsApiCalled,
  setIsLoginModalOpen,
  setSavedEnvelopeStickerPositions,
  setStickerPositionsPayload,
  setUserGivenGlobalMsg,
  setUserGivenGlobalMsgTextStyle,
  setUserGivenSavedCardTemplateDetails,
  setUserSavedGlobalMsg,
  setUserSavedGlobalMsgTextStyle
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import AddMessagesIcon from "@/ui/Icons/AddMessagesIcon";
import CustomiseIcon from "@/ui/Icons/CustomiseIcon";
import GiftCardIcon from "@/ui/Icons/GiftCardIcon";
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
    messageDetails,
    userSavedMessageDetails
  }: any = useAppSelector((s) => s.cardTemplateSlice);
  const { userSelectedCategoryData } = useAppSelector(
    (state) => state.userSlice
  );
  const [activeStep, setActiveStep] = useState(0);
  const [isWarnigModalOpen, setIsWarnigModalOpen] = useState(false);
  const [isInitialCardEnvelopeIdFound, setIsInitialCardEnvelopeIdFound] =
    useState(false);
  const [cardTemplateId, setCardTemplateId] = useState("");

  const { mutate: addEnvelopeDetails } =
    useAddEnvelopeForGroupGreetingDetails();
  const { mutate: addEnvelopeStickers } =
    useGroupGreetingAddEnvelopeStickersDetails();
  const { mutate: addTemplateBackground } =
    useGroupGreetingAddTemplateBackgroundDetails();

  const { mutate: addRecipient } = useAddRecipient();

  const { mutate: updateRecipientMessageGroupGreeting } =
    useUpdateRecipientMessageForGroupGreeting();


  const { mutate: deleteUserIncompleteGreetingsCard, isPending } =
    useDeleteUserIncompleteGroupGreetingCard();

  const showSavingBackdropLoadingHandler = () => {
    setTimeout(() => {
      dispatch(setIsBackdropSavingLoading(false));
    }, 2000);
    // }
  };

  const updateAddEnvelopeDetailsApiCallHandler = (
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
          ? { envelope_liner_id: cardTemplateDetails?.envelope?.liner?._id || "" }
          : {}),
        wanna_add: !!cardTemplateDetails?.categoryName ? "Upload Your Own" : "Normal"
      };
      addEnvelopeDetails(payload, {
        onSuccess: (response) => {
          console.log("show me the id", response, response?.data?.data?._id);
          const cardEnvelopeId: any = response?.data?.data?._id || "";
          _callback(cardEnvelopeId);
        },
        onError: () => showSavingBackdropLoadingHandler()
      });
    } else {
      _callback();
    }
  };
  const updateAddEnvelopeStickerApiCallHandler = (
    _callback: any = () => {},
    _cardEnvelopeId: any
  ) => {
    if (
      !!stickerPositionsPayload &&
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
    _callback = () => {},
    _cardEnvelopeId: any
  ) => {
    if (
      JSON.stringify(cardTemplateDetails?.background || {}) !=
      JSON.stringify(
        userGivenSavedCardTemplateDetails?.background || {}
      )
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
        recipient_type: "Group",
        recipients_arr:
          !!updatedPayload && updatedPayload?.length > 0 ? updatedPayload : []
      };
      console.log("addRecipientPayload=============", addRecipientPayload);

      addRecipient(addRecipientPayload, {
        onSuccess: () => {
          _callback();
          queryClient.invalidateQueries({
            queryKey: [GET_GROUP_GREETING_CARD_DETAILS]
          });
        },
        onError: () => showSavingBackdropLoadingHandler()
      });
    } else {
      _callback();
    }
  };

  const updateUserGivenMsgHandler = (_callback: any = () => {}) => {
    const {
      message_style: msgStyle,
      message: msg,
      text_color: txtClr,
      signature: sng
    } = messageDetails || {};
    const {
      message_style: UserSavedMsgStyle,
      message: UserSavedMsg,
      text_color: UserSavedTxtClr,
      signature: UserSavedSng
    } = userSavedMessageDetails || {};

    if (!msgStyle) {
      toast.error("Please select message font style.");
      return false;
    }
    if (!msg) {
      toast.error("Please give message.");
      return false;
    }
    if (!sng) {
      toast.error("Please enter signature");
      return false;
    }

    if (
      msgStyle != UserSavedMsgStyle ||
      msg != UserSavedMsg ||
      txtClr != UserSavedTxtClr||
      sng != UserSavedSng
    ) {
      const formData: FormData = new FormData();
      formData.append("card_envelope_id", cardTemplateDetails?.card_envelope_id || "");
      formData.append("response_type", "Host");
      formData.append("message", msg);
      formData.append("message_style", msgStyle);
      formData.append("text_color", txtClr);
      formData.append("signature", sng);

      updateRecipientMessageGroupGreeting(formData, {
        onSuccess: (response) => {
          _callback();
        }
      });
    } else {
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
        // if (!!token) {
        //   if (!!greetingCard?.envelope?.color) {
        updateAddEnvelopeDetailsApiCallHandler(
          (_cardEnvelopeIdFromEnvelopeDetailApi: any) =>
            updateAddEnvelopeStickerApiCallHandler(
              (_cardEnvelopeIdFromEnvelopeStickerApi: any) =>
                updateAddTemplateBackgroundApiCallHandler(() => {
                  dispatch(setActiveCardStep({ name: step, step: index }));
                  showSavingBackdropLoadingHandler();
                  setActiveStep(index);
                  setIsInitialCardEnvelopeIdFound(true);
                  // queryClient.invalidateQueries({
                  //   queryKey: [GET_GREETING_CARD_DETAILS]
                  // });
                }, _cardEnvelopeIdFromEnvelopeStickerApi),
              _cardEnvelopeIdFromEnvelopeDetailApi
            )
        );
        //   } else {
        //     toast.error("Please select Envelope first.");
        //   }
        // } else {
        //   dispatch(setIsLoginModalOpen(true));
        // }

        break;
      }
      case "giftcard": {
        // if (!!token) {
        dispatch(setActiveCardStep({ name: step, step: index }));
        // dispatch(setActiveCardCustomizationStep("card-design"));
        showSavingBackdropLoadingHandler();
        setActiveStep(index);
        // } else {
        //   dispatch(setIsLoginModalOpen(true));
        // }
        break;
      }
      case "recipient": {
        // if (!!token) {
        addRecipientList(() => {
          dispatch(setActiveCardStep({ name: step, step: index }));
          showSavingBackdropLoadingHandler();
          setActiveStep(index);
        });
        // } else {
        //   dispatch(setIsLoginModalOpen(true));
        // }

        break;
      }
      case "message": {
        // if (!!token) {
        // const { recipient: userUpdatedRecipientData } = greetingCard || {};
        // if (userUpdatedRecipientData?.length > 0) {
        updateUserGivenMsgHandler(() => {
          dispatch(setActiveCardStep({ name: step, step: index }));
          showSavingBackdropLoadingHandler();
          setActiveStep(index);
          setIsInitialCardEnvelopeIdFound(true);
        });
        // } else {
        //   toast.error("Please add recipient.");
        // }
        // } else {
        //   dispatch(setIsLoginModalOpen(true));
        // }
        break;
      }
      case "review-send": {
        // if (!!token) {
        //   const { recipient: userUpdatedRecipientData } = greetingCard || {};
        //   if (userUpdatedRecipientData?.length > 0) {
        // toast.error("Please add recipient");
        dispatch(setActiveCardStep({ name: step, step: index }));
        setActiveStep(index);
        //   } else {
        //     toast.error("Please add recipient.");
        //   }
        // } else {
        //   dispatch(setIsLoginModalOpen(true));
        // }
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
          dispatch(
            setUserGivenSavedCardTemplateDetails(resetInitialData)
          );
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
    if (!!isInitialCardEnvelopeIdFound && !!cardTemplateDetails?.card_envelope_id) {
      queryClient.invalidateQueries({
        queryKey: [GET_GROUP_GREETING_CARD_DETAILS]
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


  return (
    <>
      <Box className="greetingHeadTop">
        <Button
          className="crossIcon"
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
