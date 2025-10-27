

import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { GreetingsEditorStyled } from "@/styles/StyledComponents/GreetingsEditorStyled";
import BatchIcon from "@/ui/Icons/BatchIcon";
import BucketIcon from "@/ui/Icons/BucketIcon";
import EmojiIcon from "@/ui/Icons/EmojiIcon";
import EnvelopeIcon from "@/ui/Icons/EnvelopeIcon";
import EnvelopeSettingIcon from "@/ui/Icons/EnvelopeSettingIcon";
import GallaryIcon from "@/ui/Icons/GallaryIcon";
import {
  Box,
  Button,
  Stack,
  Tab,
  Tabs,
  useMediaQuery,
  useTheme
} from "@mui/material";
import { memo, useEffect, useMemo, useState } from "react";
import { getCookie } from "@/lib/functions/storage.lib";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import InvitationTemplateCardOverview from "./invitation-template-card-overview";
import TemplateCardEnvelopeLinerSealOverview from "../common/components/template-card-envelope-liner-seal-overview";
import TemplateCardFreezedEnvelopeFront from "../common/components/template-card-freezed-envelope-front";
import TemplateCardEnvelopeFrontCanvasForStickers from "../common/components/template-card-envelope-front-canvas-for-stickers";
import TemplateCardBackgroundColorAndTexture from "../common/components/template-card-background-color-and-texture";
import {
  setIsLoginModalOpen,
  setCardTemplateDetails,
  setIsBackdropSavingLoading,
  setActiveCardCustomizationStep,
  setActiveCardStep
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import ColorAndSealOptions from "../common/options/color-and-seal-options";
import LinersOptions from "../common/options/liners-options";
import StampsOptions from "../common/options/stamps-options";
import StickersOptions from "../common/options/stickers-options";
import BackgroundColorsAndTextureOptions from "../common/options/background-colors-and-texture-options";
import InvitationTemplateCardUploadYourOwnVariantOverview from "./invitation-template-card-upload-your-own-variant-overview";
import { ButtonStack } from "@/styles/StyledComponents/AddRecipientsStyled";
import { ButtonSize } from "typescript/enums";
import { isMobile } from "react-device-detect";
import { useRouter } from "next/router";
import { decryptID } from "@/lib/functions/_helpers.lib";
import {
  useAddEnvelopeDetails,
  useAddEnvelopeStickersDetails,
  useAddTemplateBackgroundDetails
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { useQueryClient } from "@tanstack/react-query";
import { GET_GREETING_CARD_DETAILS } from "@/hooks/react-query/react-key/greetingCard.keys";
import InvitationTemplateCardPreview from "./invitation-template-card-preview";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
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

const InvitationCardCustomization = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const {
    cardTemplateDetails,
    activeCardCustomizationStep,
    userGivenSavedCardTemplateDetails,
    stickerPositionsPayload,
    envelopeStickerPositions,
    savedEnvelopeStickerPositions
  }: any = useAppSelector((s) => s.cardTemplateSlice);
  const [value, setValue] = useState("card-design");
  const [cardTemplateId, setCardTemplateId] = useState("");
  const [isInitialCardEnvelopeIdFound, setIsInitialCardEnvelopeIdFound] =
    useState(false);

  const { mutate: addEnvelopeDetails } = useAddEnvelopeDetails();
  const { mutate: addEnvelopeStickers } = useAddEnvelopeStickersDetails();
  const { mutate: addTemplateBackground } = useAddTemplateBackgroundDetails();

  const handleChange = (event: React.SyntheticEvent, newValue: any) => {
    if (!cardTemplateDetails?.templateCardfile) {
      toast.error("Please upload your card.");
      return false;
    }
    const token = getCookie("everInvite_token");
    if (!token) {
      dispatch(setIsLoginModalOpen(true));
      return false;
    }
    !!newValue && setValue(newValue);
  };

  const [editorMobile, editorMobileUpdate] = useState(false);

  const [editorText, editorTextUpdate] = useState(false);

  const invitationCross = () => {
    editorTextUpdate(false);
  };

  const theme = useTheme();
  const matchesLg = useMediaQuery(theme.breakpoints.up("lg"));

  const customizationRenderSection = useMemo(() => {
    switch (value) {
      case "card-design":
        return cardTemplateDetails?.categoryName == "upload_your_own" ? (
          <InvitationTemplateCardUploadYourOwnVariantOverview />
        ) : (
          <InvitationTemplateCardOverview />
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
        return <InvitationTemplateCardPreview isAutoAnimationInactive={true} />;
      default:
        return <></>;
    }
  }, [value, cardTemplateDetails]);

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

  const handleTabValueGetter = (_tabValue: string) => {
    if (!["card-envelope", "card-design"].includes(_tabValue)) {
      return false;
    } else {
      editorMobileUpdate(false);
    }
    editorMobileUpdate(false);
  };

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
      JSON.stringify(userSavedLiner) != JSON.stringify(userUpdatedLiner) ||
      JSON.stringify(userGivenSavedCardTemplateDetails?.card_text || []) !=
        JSON.stringify(cardTemplateDetails?.card_text || [])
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

  const btnActionHandler = useMemo(() => {
    let btnText: string = "";
    let clickToAction: any = () => {};
    const token = getCookie("everInvite_token");
    if (isMobile) {
      btnText = "Envelopes";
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
          btnText = "Envelopes";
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

  useEffect(() => {
    !!activeCardCustomizationStep && setValue(activeCardCustomizationStep);
  }, [activeCardCustomizationStep]);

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

  useEffect(() => {
    if (
      !!isInitialCardEnvelopeIdFound &&
      !!cardTemplateDetails?.card_envelope_id
    ) {
      queryClient.invalidateQueries({
        queryKey: [GET_GREETING_CARD_DETAILS]
      });
      dispatch(setActiveCardStep({ name: "event_details", step: 1 }));
      showSavingBackdropLoadingHandler();
      setIsInitialCardEnvelopeIdFound(false);
    }
  }, [isInitialCardEnvelopeIdFound, cardTemplateDetails?.card_envelope_id]);

  return (
    <GreetingsEditorStyled className="invitation_editor">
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
            value === "card-design"
              ? "flipCardSec full empty invitationEdit emptyInvite"
              : "invitationEdit full flipCardSec"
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
                {greetingsTabContent.map((item) => (
                  <Tab
                    value={item?.tab_value || ""}
                    label={
                      <>
                        <i className="iconDsn">{item?.icon}</i>
                        {item?.name}
                      </>
                    }
                    disableRipple
                    onClick={() => handleTabValueGetter(item?.tab_value || "")}
                    // onClick={() => editorMobileUpdate(false)}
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
          {/* <Stack
            sx={{ flex: 1 }}
            alignItems={"center"}
            justifyContent={"center"}
            direction={"row"}
          >
            {customizationRenderSection}
          </Stack> */}
          <Box className="flipCardSecRtt">
            <Box className="flipCardSecRttInr">
              {customizationRenderSection}
            </Box>
            <Box className="filcardBtn btntxtClr">{btnActionHandler}</Box>
            {/* <Box className="filcardBtn btntxtClr">
              <Box className="filcardBtn btntxtClr">
                <ButtonStack
                  direction="row"
                  alignItems="center"
                  justifyContent="flex-end"
                  ButtonSize={ButtonSize.LARGE}
                  className="thankYoubtnDwn"
                >
                  <Button
                    className="contained-btn arrowBtnprt"
                    //  onClick={clickToAction}
                    // onClick={nextSectionNavigateHandler}
                  >
                    <span className="nxtarrow">
                      Next<span className="dotNxt">:</span>
                    </span>{" "}
                    <span className="origianlTxt">{"Stickers (Optional)"}</span>
                  </Button>
                </ButtonStack>
              </Box>
            </Box> */}
          </Box>
        </Box>
      </Box>
    </GreetingsEditorStyled>
  );
};

export default memo(InvitationCardCustomization);
