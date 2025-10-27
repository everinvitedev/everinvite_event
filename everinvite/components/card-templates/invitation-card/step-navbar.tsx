// import CustomSeo from "@/components/CustomSeo/CustomSeo";
// import InvitationEventDetails from "@/components/InvitationEventDetails/InvitationEventDetails";
// import InvitationGiftDetails from "@/components/InvitationGiftDetails/InvitationGiftDetails";
// import InvitationReviewSend from "@/components/InvitationReviewSend/InvitationReviewSend";
// import InvitationSetting from "@/components/InvitationSetting/InvitationSetting";
import AddGuest from "@/components/invitation-card-editor/add-guest";
import EventDetails from "@/components/invitation-card-editor/event-details";
import InvitationCardCustomization from "@/components/invitation-card-editor/invitation-card-customization";
import ReviewAndSend from "@/components/invitation-card-editor/review-and-send";
import Settings from "@/components/invitation-card-editor/settings";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import {
  setActiveCardStep,
  setEnvelopeStickerPositions,
  setCardTemplateDetails,
  setIsBackdropSavingLoading,
  setIsLoginModalOpen,
  setSavedEnvelopeStickerPositions,
  setUserGivenSavedCardTemplateDetails,
  setActiveCardCustomizationStep,
  setStickerPositionsPayload
} from "@/reduxtoolkit/slices/cardTemplateSlice";
// import { GreetingsWrapStyled } from "@/styles/StyledComponents/GreetingsWrapStyled";
import AddGuestIcon from "@/ui/Icons/AddGuestIcon";
import CustomiseIcon from "@/ui/Icons/CustomiseIcon";
import EventDetailsIcon from "@/ui/Icons/EventDetailsIcon";
import GiftingIcon from "@/ui/Icons/GiftingIcon";
import ReviewSendIcon from "@/ui/Icons/ReviewSendIcon";
import SettingsIcon from "@/ui/Icons/SettingsIcon";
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
import { useRouter } from "next/router";
import React, { memo, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Gifting from "./gifting";
import { getCookie } from "@/lib/functions/storage.lib";
import { toast } from "sonner";
import {
  useAddEnvelopeDetails,
  useAddEnvelopeStickersDetails,
  useAddRecipient,
  useAddTemplateBackgroundDetails,
  useDeleteUserIncompleteGreetingCard
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { decryptID } from "@/lib/functions/_helpers.lib";
import { GET_GREETING_CARD_DETAILS } from "@/hooks/react-query/react-key/greetingCard.keys";
import { useQueryClient } from "@tanstack/react-query";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import Image from "next/image";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
// import BtnLoader from "../BtnLoader/BtnLoader";
import assest from "@/json/assest";
import BtnLoader from "@/components/BtnLoader/BtnLoader";

const resetInitialData = {
  variant: "Free",
  templateCardfile: "",
  templateCardfileType: "",
  card_envelope_id: "",
  card_background_id: "",
  isEnvelopePreselectedByAdmin: false,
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
  card_envelope_event_data: {},
  card_question_data: []
};

const StepNavbar = () => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const router = useRouter();
  const {
    activeCardStep,
    cardTemplateDetails,
    userGivenSavedCardTemplateDetails,
    savedEnvelopeStickerPositions,
    stickerPositionsPayload,
    envelopeStickerPositions
  }: any = useAppSelector((s) => s.cardTemplateSlice);
  const { userData, type, userSelectedCategoryData } = useAppSelector(
    (state) => state.userSlice
  );
  const [activeStep, setActiveStep] = useState<any>(0);
  const [cardTemplateId, setCardTemplateId] = useState("");
  const [isInitialCardEnvelopeIdFound, setIsInitialCardEnvelopeIdFound] =
    useState(false);
  const [isWarnigModalOpen, setIsWarnigModalOpen] = useState(false);

  const invitationMenu: any = [
    {
      name: "Customize",
      step_name: "customization",
      icon: <CustomiseIcon />,
      content: <InvitationCardCustomization />
    },
    {
      name: "Event Details",
      step_name: "event_details",
      icon: <EventDetailsIcon />,
      content: <EventDetails />
    },
    // {
    //   name: "Gifting",
    //   step_name: "gifting",
    //   icon: <GiftingIcon />,
    //   content: <Gifting />
    // },
    {
      name: "Settings",
      step_name: "settings",
      icon: <SettingsIcon />,
      content: <Settings />
    },
    {
      name: "Add Guest",
      step_name: "add_guest",
      icon: <AddGuestIcon />,
      content: <AddGuest />
    },
    {
      name: "Review & Send",
      step_name: "review_and_send",
      icon: <ReviewSendIcon />,
      content: <ReviewAndSend />
    }
  ];

  const { mutate: addEnvelopeDetails } = useAddEnvelopeDetails();
  const { mutate: addEnvelopeStickers } = useAddEnvelopeStickersDetails();
  const { mutate: addTemplateBackground } = useAddTemplateBackgroundDetails();

  const { mutate: addRecipient, isPending: addRecipientLoader } =
    useAddRecipient();

  const { mutate: deleteUserIncompleteGreetingsCard, isPending } =
    useDeleteUserIncompleteGreetingCard();

  const showSavingBackdropLoadingHandler = () => {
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
      JSON.stringify(userSavedLiner) != JSON.stringify(userUpdatedLiner) ||
      JSON.stringify(
        userGivenSavedCardTemplateDetails?.card_text || []
      ) != JSON.stringify(cardTemplateDetails?.card_text || [])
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
              envelope_liner_id:
                cardTemplateDetails?.envelope?.liner?._id || ""
            }
          : {}),
        card_text:
          !!cardTemplateDetails?.card_text &&
          cardTemplateDetails?.card_text?.length > 0
            ? JSON.stringify(cardTemplateDetails?.card_text || [])
            : "",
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
    const {
      recipient: userSavedRecipientData,
      isGuestListVisible: userSavedGuestListVisibleStatus
    } = userGivenSavedCardTemplateDetails || {};
    const {
      recipient: userUpdatedRecipientData,
      isGuestListVisible: userUpdateGuestListVisibleStatus
    } = cardTemplateDetails || {};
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
        JSON.stringify(modifiedUserUpdatedRecipientData) ||
      JSON.stringify(userSavedGuestListVisibleStatus) !=
        JSON.stringify(userUpdateGuestListVisibleStatus)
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
        !!userSavedRecipientData && userSavedRecipientData?.length > 0
          ? userSavedRecipientData
          : [],
        !!userUpdatedRecipientData && userUpdatedRecipientData?.length > 0
          ? userUpdatedRecipientData
          : []
      );
      const addRecipientPayload = {
        card_envelope_id: cardTemplateDetails?.card_envelope_id,
        template_id: cardTemplateId || "",
        envelope_id: cardTemplateDetails?.envelope?._id || "",
        recipient_type: "Normal",

        ...(JSON.stringify(modifiedUserSavedRecipientData) !=
        JSON.stringify(modifiedUserUpdatedRecipientData)
          ? {
              recipients_arr:
                !!updatedPayload && updatedPayload?.length > 0
                  ? updatedPayload
                  : []
            }
          : {}),
        ...(JSON.stringify(userSavedGuestListVisibleStatus) !=
        JSON.stringify(userUpdateGuestListVisibleStatus)
          ? { isGuestListVisible: !!cardTemplateDetails?.isGuestListVisible }
          : {})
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

  const handleActiveModule = (
    _moduleName: string,
    _moduleValue: number | string
  ) => {
    const token = getCookie("everInvite_token");
    const { name: currentStep } = activeCardStep || {};

    if (!token) {
      dispatch(setIsLoginModalOpen(true));
      return false;
    }
    if (!cardTemplateDetails?.templateCardfile) {
      toast.error("Please upload your card.");
      return false;
    }

    if (!cardTemplateDetails?.envelope?.color) {
      toast.error("Please select Envelope first.");
      return false;
    }

    if (["customization", "event_details"].includes(currentStep)) {
      if (["customization", "event_details"].includes(_moduleName)) {
      } else {
        if (
          !cardTemplateDetails?.card_envelope_event_data
            ?.card_envelope_event_id
        ) {
          toast.error("Please fill up event details.");
          return false;
        }
      }
    } else {
      if (
        [
          "customization",
          "event_details",
          "gifting",
          "settings",
          "add_guest"
        ].includes(_moduleName)
      ) {
      } else {
        if (!(cardTemplateDetails?.recipient?.length > 0)) {
          toast.error("Please add guest.");
          return false;
        }
      }
    }

    switch (currentStep) {
      case "customization": {
        updateAddEnvelopeDetailsApiCallHandler(
          (_cardEnvelopeIdFromEnvelopeDetailApi: any) =>
            updateAddEnvelopeStickerApiCallHandler(
              (_cardEnvelopeIdFromEnvelopeStickerApi: any) =>
                updateAddTemplateBackgroundApiCallHandler(() => {
                  dispatch(
                    setActiveCardStep({
                      name: _moduleName,
                      step: _moduleValue
                    })
                  );
                  showSavingBackdropLoadingHandler();
                  setActiveStep(_moduleValue);
                  setIsInitialCardEnvelopeIdFound(true);
                }, _cardEnvelopeIdFromEnvelopeStickerApi),
              _cardEnvelopeIdFromEnvelopeDetailApi
            )
        );
        

        break;
      }
      case "event_details": {
        setActiveStep(_moduleValue);
        dispatch(
          setActiveCardStep({
            name: _moduleName,
            step: _moduleValue
          })
        );
        break;
      }
      case "gifting": {
        setActiveStep(_moduleValue);
        dispatch(
          setActiveCardStep({
            name: _moduleName,
            step: _moduleValue
          })
        );
        break;
      }
      case "settings": {
        setActiveStep(_moduleValue);
        dispatch(
          setActiveCardStep({
            name: _moduleName,
            step: _moduleValue
          })
        );
        break;
      }
      case "add_guest": {
        addRecipientList(() => {
          setActiveStep(_moduleValue);
          dispatch(
            setActiveCardStep({
              name: _moduleName,
              step: _moduleValue
            })
          );
        });
        
        break;
      }
      case "review_and_send": {
        setActiveStep(_moduleValue);
        dispatch(
          setActiveCardStep({
            name: _moduleName,
            step: _moduleValue
          })
        );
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
      router.push(`/invitation-card/${slug || ""}`);
    }
  };

  const handleBackToTemplateListingPage = () => {
    deleteUserIncompleteGreetingsCard(
      { card_envelope_id: cardTemplateDetails?.card_envelope_id || "" },
      {
        onSuccess: () => {
          const { _id, slug } = userSelectedCategoryData || {};
          dispatch(
            setActiveCardStep({ name: "customization", step: 0 })
          );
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
          router.push(`/invitation-card/${slug || ""}`);
        }
      }
    );
  };

  useEffect(() => {
    const { name,step } = activeCardStep || {};
    if (!!name && !!`${step}`) {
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

  console.log("upload========", cardTemplateDetails?.templateCardfile);

  return (
    <>
      <Box className="greetingHeadTop">
        <Button className="crossIcon" onClick={warningModalHandler}>
          <CloseIcon />
        </Button>
        <Box className="greetingsMenuUl">
          <Stepper activeStep={activeStep} alternativeLabel connector={null}>
            {invitationMenu.map((item: any, index: number) => (
              <Step
                key={`invite_${index + 1}`}
                onClick={() => handleActiveModule(item?.step_name, index)}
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

export default memo(StepNavbar);
