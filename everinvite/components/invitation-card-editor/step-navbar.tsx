import CustomSeo from "@/components/CustomSeo/CustomSeo";
import InvitationEventDetails from "@/components/InvitationEventDetails/InvitationEventDetails";
import InvitationGiftDetails from "@/components/InvitationGiftDetails/InvitationGiftDetails";
import InvitationReviewSend from "@/components/InvitationReviewSend/InvitationReviewSend";
import InvitationSetting from "@/components/InvitationSetting/InvitationSetting";
import AddGuest from "@/components/invitation-card-editor/add-guest";
import EventDetails from "@/components/invitation-card-editor/event-details";
import InvitationCardCustomization from "@/components/invitation-card-editor/invitation-card-customization";
import ReviewAndSend from "@/components/invitation-card-editor/review-and-send";
import Settings from "@/components/invitation-card-editor/settings";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import {
  setActiveInvitaionCardModule,
  setEnvelopeStickerPositions,
  setInvitationCardDetails,
  setIsBackdropSavingLoading,
  setIsLoginModalOpen,
  setSavedEnvelopeStickerPositions,
  setUserGivenSavedInvitationCardTemplateDetails,
  setActiveCustomizationStep,
  setStickerPositionsPayload
} from "@/reduxtoolkit/slices/invitationCardSlice";
import { GreetingsWrapStyled } from "@/styles/StyledComponents/GreetingsWrapStyled";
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
import BtnLoader from "../BtnLoader/BtnLoader";
import assest from "@/json/assest";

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
    activeModule,
    invitationCardDetails,
    userGivenSavedInvitationCardTemplateDetails,
    savedEnvelopeStickerPositions,
    stickerPositionsPayload,
    envelopeStickerPositions
  }: any = useAppSelector((s) => s.invitationCardSlice);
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
      step_name: "customize",
      icon: <CustomiseIcon />,
      content: <InvitationCardCustomization />
    },
    {
      name: "Event Details",
      step_name: "event_details",
      icon: <EventDetailsIcon />,
      content: <EventDetails />
    },
    {
      name: "Gifting",
      step_name: "gifting",
      icon: <GiftingIcon />,
      content: <Gifting />
    },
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
    } = !!userGivenSavedInvitationCardTemplateDetails &&
    !!userGivenSavedInvitationCardTemplateDetails?.envelope
      ? userGivenSavedInvitationCardTemplateDetails?.envelope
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
    } = !!invitationCardDetails && !!invitationCardDetails?.envelope
      ? invitationCardDetails?.envelope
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
      (!!invitationCardDetails?.isEnvelopePreselectedByAdmin &&
        !invitationCardDetails?.card_envelope_id) ||
      userSavedEnvelopeId != userUpdateEnvelopeId ||
      JSON.stringify(userSavedSeal) != JSON.stringify(userUpdatedSeal) ||
      JSON.stringify(userSavedStamp) != JSON.stringify(userUpdatedStamp) ||
      JSON.stringify(userSavedLiner) != JSON.stringify(userUpdatedLiner) ||
      JSON.stringify(
        userGivenSavedInvitationCardTemplateDetails?.card_text || []
      ) != JSON.stringify(invitationCardDetails?.card_text || [])
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      const payload = {
        ...(!!invitationCardDetails?.card_envelope_id
          ? { card_envelope_id: invitationCardDetails?.card_envelope_id }
          : {}),
        template_id: cardTemplateId || "",
        envelope_id: invitationCardDetails?.envelope?._id || "",
        color: invitationCardDetails?.envelope?.color || "",
        ...(!!invitationCardDetails?.envelope?.seal?._id
          ? { seal_id: invitationCardDetails?.envelope?.seal?._id || "" }
          : {}),
        ...(!!invitationCardDetails?.envelope?.stamp?._id
          ? { stamp_id: invitationCardDetails?.envelope?.stamp?._id || "" }
          : {}),
        ...(!!invitationCardDetails?.envelope?.liner?._id
          ? {
              envelope_liner_id:
                invitationCardDetails?.envelope?.liner?._id || ""
            }
          : {}),
        card_text:
          !!invitationCardDetails?.card_text &&
          invitationCardDetails?.card_text?.length > 0
            ? JSON.stringify(invitationCardDetails?.card_text || [])
            : "",
        wanna_add: !!invitationCardDetails?.categoryName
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
        ...(!!invitationCardDetails?.card_envelope_id
          ? { card_envelope_id: invitationCardDetails?.card_envelope_id }
          : !!_cardEnvelopeId
          ? { card_envelope_id: _cardEnvelopeId }
          : {}),
        template_id: cardTemplateId || "",
        envelope_id: invitationCardDetails?.envelope?._id || "",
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
      JSON.stringify(invitationCardDetails?.background || {}) !=
      JSON.stringify(
        userGivenSavedInvitationCardTemplateDetails?.background || {}
      )
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      const payload = {
        ...(!!invitationCardDetails?.card_envelope_id
          ? { card_envelope_id: invitationCardDetails?.card_envelope_id }
          : !!_cardEnvelopeId
          ? { card_envelope_id: _cardEnvelopeId }
          : {}),
        template_id: cardTemplateId || "",
        envelope_id: invitationCardDetails?.envelope?._id || "",
        ...(!!invitationCardDetails?.card_background_id
          ? { card_background_id: invitationCardDetails?.card_background_id }
          : {}),
        color: invitationCardDetails?.background?.color?.includes("#")
          ? invitationCardDetails?.background?.color
          : "",
        texture_id: invitationCardDetails?.background?.color?.includes("#")
          ? null
          : invitationCardDetails?.background?._id
      };
      console.log(
        "payload=======================",
        payload,
        invitationCardDetails
      );

      addTemplateBackground(payload, {
        onSuccess: (response) => {
          dispatch(
            setInvitationCardDetails({
              ...invitationCardDetails,
              ...(!!invitationCardDetails?.card_envelope_id
                ? { card_envelope_id: invitationCardDetails?.card_envelope_id }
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
        setInvitationCardDetails({
          ...invitationCardDetails,
          ...(!!invitationCardDetails?.card_envelope_id
            ? { card_envelope_id: invitationCardDetails?.card_envelope_id }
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
    } = userGivenSavedInvitationCardTemplateDetails || {};
    const {
      recipient: userUpdatedRecipientData,
      isGuestListVisible: userUpdateGuestListVisibleStatus
    } = invitationCardDetails || {};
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

    console.log(
      "showwwwwwwwwwww when update",
      JSON.stringify(modifiedUserSavedRecipientData) !=
        JSON.stringify(modifiedUserUpdatedRecipientData),
      modifiedUserSavedRecipientData,
      modifiedUserUpdatedRecipientData,
      userGivenSavedInvitationCardTemplateDetails
    );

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
        card_envelope_id: invitationCardDetails?.card_envelope_id,
        template_id: cardTemplateId || "",
        envelope_id: invitationCardDetails?.envelope?._id || "",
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
          ? { isGuestListVisible: !!invitationCardDetails?.isGuestListVisible }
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
    const { step: currentStep } = activeModule || {};

    if (!token) {
      dispatch(setIsLoginModalOpen(true));
      return false;
    }
    if (!invitationCardDetails?.templateCardfile) {
      toast.error("Please upload your card.");
      return false;
    }

    if (!invitationCardDetails?.envelope?.color) {
      toast.error("Please select Envelope first.");
      return false;
    }

    if (["customize", "event_details"].includes(currentStep)) {
      if (["customize", "event_details"].includes(_moduleName)) {
      } else {
        if (
          !invitationCardDetails?.card_envelope_event_data
            ?.card_envelope_event_id
        ) {
          toast.error("Please fill up event details.");
          return false;
        }
      }
    } else {
      if (
        [
          "customize",
          "event_details",
          "gifting",
          "settings",
          "add_guest"
        ].includes(_moduleName)
      ) {
      } else {
        if (!(invitationCardDetails?.recipient?.length > 0)) {
          toast.error("Please add guest.");
          return false;
        }
      }
    }

    switch (currentStep) {
      case "customize": {
        updateAddEnvelopeDetailsApiCallHandler(
          (_cardEnvelopeIdFromEnvelopeDetailApi: any) =>
            updateAddEnvelopeStickerApiCallHandler(
              (_cardEnvelopeIdFromEnvelopeStickerApi: any) =>
                updateAddTemplateBackgroundApiCallHandler(() => {
                  //  setActiveInvitaionCardModule({ step: _moduleName, value: _moduleValue })
                  dispatch(
                    setActiveInvitaionCardModule({
                      step: _moduleName,
                      value: _moduleValue
                    })
                  );
                  showSavingBackdropLoadingHandler();
                  // setActiveStep(index);
                  setActiveStep(_moduleValue);
                  setIsInitialCardEnvelopeIdFound(true);
                  console.log("currentStep^^^^^^^^^^^^^^^^^^^", {
                    step: _moduleName,
                    value: _moduleValue
                  });
                }, _cardEnvelopeIdFromEnvelopeStickerApi),
              _cardEnvelopeIdFromEnvelopeDetailApi
            )
        );

        break;
      }
      case "event_details": {
        setActiveStep(_moduleValue);
        dispatch(
          setActiveInvitaionCardModule({
            step: _moduleName,
            value: _moduleValue
          })
        );
        break;
      }
      case "gifting": {
        setActiveStep(_moduleValue);
        dispatch(
          setActiveInvitaionCardModule({
            step: _moduleName,
            value: _moduleValue
          })
        );
        break;
      }
      case "settings": {
        setActiveStep(_moduleValue);
        dispatch(
          setActiveInvitaionCardModule({
            step: _moduleName,
            value: _moduleValue
          })
        );
        break;
      }
      case "add_guest": {
        addRecipientList(() => {
          setActiveStep(_moduleValue);
          dispatch(
            setActiveInvitaionCardModule({
              step: _moduleName,
              value: _moduleValue
            })
          );
        });
        break;
      }
      case "review_and_send": {
        setActiveStep(_moduleValue);
        dispatch(
          setActiveInvitaionCardModule({
            step: _moduleName,
            value: _moduleValue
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
    if (!!token && !!invitationCardDetails?.card_envelope_id) {
      setIsWarnigModalOpen(!isWarnigModalOpen);
    } else {
      router.push(`/invitation-card/${slug || ""}`);
    }
  };

  const handleBackToTemplateListingPage = () => {
    deleteUserIncompleteGreetingsCard(
      { card_envelope_id: invitationCardDetails?.card_envelope_id || "" },
      {
        onSuccess: () => {
          const { _id, slug } = userSelectedCategoryData || {};
          dispatch(
            setActiveInvitaionCardModule({ step: "customize", value: 0 })
          );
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
          router.push(`/invitation-card/${slug || ""}`);
        }
      }
    );
  };

  useEffect(() => {
    const { step, value } = activeModule || {};
    if (!!step && !!`${value}`) {
      setActiveStep(value);
    }
  }, [activeModule]);

  useEffect(() => {
    if (
      !!isInitialCardEnvelopeIdFound &&
      !!invitationCardDetails?.card_envelope_id
    ) {
      queryClient.invalidateQueries({
        queryKey: [GET_GREETING_CARD_DETAILS]
      });
      setIsInitialCardEnvelopeIdFound(false);
    }
  }, [isInitialCardEnvelopeIdFound, invitationCardDetails?.card_envelope_id]);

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

  console.log("upload========", invitationCardDetails?.templateCardfile);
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
