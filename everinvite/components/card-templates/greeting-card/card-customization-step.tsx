import { GreetingsEditorStyled } from "@/styles/StyledComponents/GreetingsEditorStyled";
import BatchIcon from "@/ui/Icons/BatchIcon";
import BucketIcon from "@/ui/Icons/BucketIcon";
import EmojiIcon from "@/ui/Icons/EmojiIcon";
import EnvelopeIcon from "@/ui/Icons/EnvelopeIcon";
import EnvelopeSettingIcon from "@/ui/Icons/EnvelopeSettingIcon";
import GallaryIcon from "@/ui/Icons/GallaryIcon";

import {
  useAddEnvelopeDetails,
  useAddEnvelopeStickersDetails,
  useAddTemplateBackgroundDetails
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { GET_GREETING_CARD_DETAILS } from "@/hooks/react-query/react-key/greetingCard.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { decryptID } from "@/lib/functions/_helpers.lib";
import { getCookie } from "@/lib/functions/storage.lib";
import {
  setActiveCardCustomizationStep,
  setActiveCardStep,
  setCardTemplateDetails,
  setIsBackdropSavingLoading,
  setIsLoginModalOpen
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { ButtonStack } from "@/styles/StyledComponents/AddRecipientsStyled";
import { Box, Button, Tab, Tabs, useMediaQuery, useTheme } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";
import React, { useEffect, useMemo, useState } from "react";
import { isMobile } from "react-device-detect";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { ButtonSize } from "typescript/enums";
import TemplateCardBackgroundColorAndTexture from "../common/components/template-card-background-color-and-texture";
import TemplateCardEnvelopeFrontCanvasForStickers from "../common/components/template-card-envelope-front-canvas-for-stickers";
import TemplateCardEnvelopeLinerSealOverview from "../common/components/template-card-envelope-liner-seal-overview";
import TemplateCardFreezedEnvelopeFront from "../common/components/template-card-freezed-envelope-front";
import BackgroundColorsAndTextureOptions from "../common/options/background-colors-and-texture-options";
import ColorAndSealOptions from "../common/options/color-and-seal-options";
import LinersOptions from "../common/options/liners-options";
import StampsOptions from "../common/options/stamps-options";
import StickersOptions from "../common/options/stickers-options";
import GreetingCardUploadYourOwnVarientOverview from "./greeting-card-upload-your-own-varient-overview";
import GreetingTemplateCardOverview from "./greeting-template-card-overview";

function a11yProps(index: number) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`
  };
}

const greetingsTabContent = [
  {
    name: (
      <>
        Card <br /> Design
      </>
    ),
    icon: <GallaryIcon />,
    tab_value: "card-design"
  },
  {
    name: "Envelope",
    icon: <EnvelopeIcon />,
    tab_value: "card-envelope"
  },
  {
    name: (
      <>
        Envelope <br /> Liner
      </>
    ),
    icon: <EnvelopeSettingIcon />,
    tab_value: "envelope-liner"
  },
  {
    name: "Stamp",
    icon: <BatchIcon />,
    tab_value: "stamp"
  },
  {
    name: "Stickers",
    icon: <EmojiIcon />,
    tab_value: "stickers"
  },
  {
    name: "Background",
    icon: <BucketIcon />,
    tab_value: "background"
  }
];

const CardCustomizationStep = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const {
    activeCardCustomizationStep,
    cardTemplateDetails,
    stickerPositionsPayload,
    userGivenSavedCardTemplateDetails,
    envelopeStickerPositions,
    savedEnvelopeStickerPositions
  }: any = useAppSelector((s) => s.cardTemplateSlice);

  const theme = useTheme();
  const [value, setValue] = React.useState<any>("");
  const [editorMobile, editorMobileUpdate] = useState(false);
  const [isInitialCardEnvelopeIdFound, setIsInitialCardEnvelopeIdFound] =
    useState(false);
  const [cardTemplateId, setCardTemplateId] = useState("");
  const matchesLg = useMediaQuery(theme.breakpoints.up("lg"));

  const { mutate: addEnvelopeDetails } = useAddEnvelopeDetails();
  const { mutate: addEnvelopeStickers } = useAddEnvelopeStickersDetails();
  const { mutate: addTemplateBackground } = useAddTemplateBackgroundDetails();

  const showSavingBackdropLoadingHandler = () => {
    setTimeout(() => {
      dispatch(setIsBackdropSavingLoading(false));
    }, 2000);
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
    console.log(
      "@ payload sticker steps nav bar=======================",
      envelopeStickerPositions
    );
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

  const handleChange = (event: React.SyntheticEvent, newValue: any) => {
    const token = getCookie("everInvite_token");
    if (!cardTemplateDetails?.templateCardfile) {
      toast.error("Please upload your greeting card.");
      return false;
    }
    if (!token) {
      dispatch(setIsLoginModalOpen(true));
      return false;
    }
    if (
      !["card-envelope", "card-design"].includes(newValue) &&
      !envelopeColor
    ) {
      toast.error("Please select Envelope first.");
    } else {
      setValue(newValue);
    }
  };
  const handleTabValueGetter = (_tabValue: string) => {
    const token = getCookie("everInvite_token");
    if (!cardTemplateDetails?.templateCardfile) {
      // toast.error("Please enter your greeting card.");
      return false;
    }
    if (!token) {
      // dispatch(setIsLoginModalOpen(true));
      return false;
    }
    if (
      !["card-envelope", "card-design"].includes(_tabValue) &&
      !envelopeColor
    ) {
      return false;
    } else {
      // editorMobileUpdate(false);
      dispatch(setActiveCardCustomizationStep(_tabValue || ""));
    }
    editorMobileUpdate(false);
    //   dispatch(setActiveCardCustomizationStep(_tabValue || ""));
  };

  const customizationRenderSection = useMemo(() => {
    switch (activeCardCustomizationStep) {
      case "card-design":
        return cardTemplateDetails?.categoryName == "upload_your_own" ? (
          <GreetingCardUploadYourOwnVarientOverview />
        ) : (
          <GreetingTemplateCardOverview />
        );
      case "card-envelope":
        return <TemplateCardEnvelopeLinerSealOverview />;
      case "envelope-liner":
        return <TemplateCardEnvelopeLinerSealOverview />;
      case "stamp":
        return <TemplateCardFreezedEnvelopeFront />;
      case "stickers":
        return <TemplateCardEnvelopeFrontCanvasForStickers />;
      case "background":
        // return <TemplateCardBackgroundColorAndTexture />;
        return <GreetingTemplateCardOverview isAutoAnimationInactive={true} />;
      default:
        return <></>;
    }
  }, [activeCardCustomizationStep, cardTemplateDetails]);

  const sidebarPanelRenderSection = useMemo(() => {
    switch (value) {
      case "card-design":
        return <></>;
      case "card-envelope":
        return <ColorAndSealOptions />;
      case "envelope-liner":
        return <LinersOptions />;
      case "stamp":
        return <StampsOptions />;
      case "stickers":
        return <StickersOptions />;
      case "background":
        return <BackgroundColorsAndTextureOptions />;
      default:
        return <></>;
    }
  }, [value]);

  const btnActionHandler = useMemo(() => {
    let btnText: string = "";
    let clickToAction: any = () => {};
    const token = getCookie("everInvite_token");
    if (isMobile) {
      btnText = "Gift Card (Optional)";
      clickToAction = () => {
        // dispatch(setActiveCardStep({ name: "giftcard", step: 1 }));

        if (!!token) {
          if (!cardTemplateDetails?.templateCardfile) {
            toast.error("Please upload your greeting card.");
            return false;
          }
          updateAddEnvelopeDetailsApiCallHandler(
            (_cardEnvelopeIdFromEnvelopeDetailApi: any) =>
              updateAddEnvelopeStickerApiCallHandler(
                (_cardEnvelopeIdFromEnvelopeStickerApi: any) =>
                  updateAddTemplateBackgroundApiCallHandler(() => {
                    setIsInitialCardEnvelopeIdFound(true);
                  }, _cardEnvelopeIdFromEnvelopeStickerApi),
                _cardEnvelopeIdFromEnvelopeDetailApi
              )
          );
        } else {
          dispatch(setIsLoginModalOpen(true));
        }
      };
    } else {
      switch (value) {
        case "card-design": {
          btnText = "Envelopes";
          clickToAction = () => {
            if (!cardTemplateDetails?.templateCardfile) {
              toast.error("Please upload your greeting card.");
              return false;
            }
            if (!token) {
              dispatch(setIsLoginModalOpen(true));
              return false;
            }
            setValue("card-envelope");
            dispatch(setActiveCardCustomizationStep("card-envelope"));
          };
          break;
        }
        case "card-envelope": {
          btnText = "Envelope Liners (Optional)";
          clickToAction = () => {
            if (!cardTemplateDetails?.templateCardfile) {
              toast.error("Please upload your greeting card.");
              return false;
            }
            if (!token) {
              dispatch(setIsLoginModalOpen(true));
              return false;
            }
            setValue("envelope-liner");
            dispatch(setActiveCardCustomizationStep("envelope-liner"));
          };
          break;
        }
        case "envelope-liner": {
          btnText = "Stamps (Optional)";
          clickToAction = () => {
            if (!cardTemplateDetails?.templateCardfile) {
              toast.error("Please upload your greeting card.");
              return false;
            }
            if (!token) {
              dispatch(setIsLoginModalOpen(true));
              return false;
            }
            setValue("stamp");
            dispatch(setActiveCardCustomizationStep("stamp"));
          };
          break;
        }
        case "stamp": {
          btnText = "Stickers (Optional)";
          clickToAction = () => {
            if (!cardTemplateDetails?.templateCardfile) {
              toast.error("Please upload your greeting card.");
              return false;
            }
            if (!token) {
              dispatch(setIsLoginModalOpen(true));
              return false;
            }
            setValue("stickers");
            dispatch(setActiveCardCustomizationStep("stickers"));
          };
          break;
        }
        case "stickers": {
          btnText = "Background (Optional)";
          clickToAction = () => {
            if (!cardTemplateDetails?.templateCardfile) {
              toast.error("Please upload your greeting card.");
              return false;
            }
            if (!token) {
              dispatch(setIsLoginModalOpen(true));
              return false;
            }
            setValue("background");
            dispatch(setActiveCardCustomizationStep("background"));
          };
          break;
        }
        case "background": {
          // btnText = "Gift Card (Optional)";
          btnText = "Add Recipients";
          clickToAction = () => {
            if (!cardTemplateDetails?.templateCardfile) {
              toast.error("Please upload your greeting card.");
              return false;
            }

            if (!!token) {
              updateAddEnvelopeDetailsApiCallHandler(
                (_cardEnvelopeIdFromEnvelopeDetailApi: any) =>
                  updateAddEnvelopeStickerApiCallHandler(
                    (_cardEnvelopeIdFromEnvelopeStickerApi: any) =>
                      updateAddTemplateBackgroundApiCallHandler(() => {
                        // dispatch(setActiveCardStep({ name: step, step: index }));
                        // dispatch(
                        //   setActiveCardStep({ name: "giftcard", step: 1 })
                        // );
                        // // dispatch(setActiveCardCustomizationStep("card-design"));
                        // showSavingBackdropLoadingHandler();
                        setIsInitialCardEnvelopeIdFound(true);
                        // setActiveStep(index);
                        // queryClient.invalidateQueries({
                        //   queryKey: [GET_GREETING_CARD_DETAILS]
                        // });
                      }, _cardEnvelopeIdFromEnvelopeStickerApi),
                    _cardEnvelopeIdFromEnvelopeDetailApi
                  )
              );
            } else {
              dispatch(setIsLoginModalOpen(true));
            }
          };
          break;
        }
        default: {
        }
      }
    }

    return (
      <ButtonStack
        direction="row"
        alignItems="center"
        justifyContent="flex-end"
        ButtonSize={ButtonSize.LARGE}
        className="thankYoubtnDwn"
      >
        <Button className="contained-btn arrowBtnprt" onClick={clickToAction}>
          <span className="nxtarrow">
            Next<span className="dotNxt">:</span>
          </span>{" "}
          <span className="origianlTxt">{btnText}</span>
        </Button>
      </ButtonStack>
    );
  }, [value, cardTemplateDetails, userGivenSavedCardTemplateDetails]);

  const { backgroundId, _background, envelopeColor } = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      Object.keys(cardTemplateDetails || {})?.length > 0
    ) {
      const { background } = cardTemplateDetails || {};
      const { _id: backgroundId, color: _background } = background || {};
      const { color: envelopeColor } = cardTemplateDetails?.envelope || {};
      return {
        backgroundId,
        _background,
        envelopeColor
      };
    } else {
      return {
        backgroundId: "",
        _background: "",
        envelopeColor: ""
      };
    }
  }, [cardTemplateDetails]);

  useEffect(() => {
    if (!!activeCardCustomizationStep && value != activeCardCustomizationStep) {
      setValue(activeCardCustomizationStep);
    }
  }, [activeCardCustomizationStep]);

  useEffect(() => {
    if (
      !!isInitialCardEnvelopeIdFound &&
      !!cardTemplateDetails?.card_envelope_id
    ) {
      queryClient.invalidateQueries({
        queryKey: [GET_GREETING_CARD_DETAILS]
      });
      // dispatch(setActiveCardStep({ name: "giftcard", step: 1 }));
      dispatch(setActiveCardStep({ name: "recipient", step: 1 }));
      showSavingBackdropLoadingHandler();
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

  console.log(
    "cardTemplateDetails--------------------------------",
    cardTemplateDetails
  );

  return (
    <>
      <GreetingsEditorStyled>
        <Box
          className="GreeteingsEditWrp nopddngMbl"
          sx={{
            ...(!!_background
              ? _background?.includes("#")
                ? { backgroundColor: _background }
                : {
                    background: `url(${
                      process.env.NEXT_APP_BASE_URL +
                      "/uploads/texture/" +
                      _background
                    }) no-repeat 0 0`,
                    backgroundSize: "cover"
                  }
              : {})
          }}
        >
          <Box
            className={
              value == "card-design"
                ? "flipCardSec empty full grettingsfirst"
                : "flipCardSec full"
            }
          >
            <Box className="flipCardSecLft">
              <Box className="flipCardSecLftTab">
                <Tabs
                  orientation="vertical"
                  value={value}
                  onChange={handleChange}
                  aria-label="Vertical tabs example"
                >
                  {greetingsTabContent.map((item, index) => (
                    <Tab
                      value={item?.tab_value || ""}
                      label={
                        <>
                          <i className="iconDsn">{item?.icon}</i>
                          {item?.name}
                        </>
                      }
                      {...a11yProps(index)}
                      disableRipple
                      onClick={() =>
                        handleTabValueGetter(item?.tab_value || "")
                      }
                    />
                  ))}
                </Tabs>
              </Box>
              {editorMobile ? (
                ""
              ) : value === "card-design" ? (
                ""
              ) : (
                <Box className="envelopClrRtPrt">
                  <Button
                    className="closeSec"
                    sx={{ display: { xs: "", lg: "none" } }}
                    onClick={() => editorMobileUpdate(!editorMobile)}
                  >
                    Close
                  </Button>
                  <Box className="envelopClrRtPrt_inner">
                    {sidebarPanelRenderSection}
                  </Box>
                </Box>
              )}
            </Box>

            <Box className="flipCardSecRtt">
              <Box className="flipCardSecRttInr">
                {customizationRenderSection}
              </Box>
              <Box className="filcardBtn btntxtClr">{btnActionHandler}</Box>
            </Box>
          </Box>
        </Box>
      </GreetingsEditorStyled>
    </>
  );
};

export default CardCustomizationStep;
