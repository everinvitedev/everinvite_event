import { useFavouriteCard } from "@/hooks/react-query/react-hooks/categorialPages.hooks";
import { getCookie } from "@/lib/functions/storage.lib";
import { BabyCardWrap } from "@/styles/StyledComponents/BabyCardWrap";
import Crown from "@/ui/Icons/Crown";
import WhiteLove from "@/ui/Icons/WhiteLove";
import { Box, Button, Typography } from "@mui/material";
import { memo, useEffect, useMemo, useState } from "react";
// import { useRouter } from "next/navigation";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { encryptID } from "@/lib/functions/_helpers.lib";
import {
  setActiveCardCustomizationStep as setActiveCardCustomizationStep_GROUP_GREETINGS,
  setActiveCardStep as setActiveCardStep_GROUP_GREETINGS,
  setCurrentRecipientId as setCurrentRecipientId_GROUP_GREETINGS,
  setEnvelopeStickerPositions as setEnvelopeStickerPositions_GROUP_GREETINGS,
  setGreetingCardsDetails as setGreetingCardsDetails_GROUP_GREETINGS,
  setIsBackdropSavingLoading as setIsBackdropSavingLoading_GROUP_GREETINGS,
  setIsGreetingCardTemplatedDetailsApiCalled as setIsGreetingCardTemplatedDetailsApiCalled_GROUP_GREETINGS,
  setIsGreetingSend as setIsGreetingSend_GROUP_GREETINGS,
  setMessageDetails,
  setSavedEnvelopeStickerPositions as setSavedEnvelopeStickerPositions_GROUP_GREETINGS,
  setStickerPositionsPayload as setStickerPositionsPayload_GROUP_GREETINGS,
  setUserGivenGlobalMsg as setUserGivenGlobalMsg_GROUP_GREETINGS,
  setUserGivenGlobalMsgTextStyle as setUserGivenGlobalMsgTextStyle_GROUP_GREETINGS,
  setUserGivenSavedGreetingCardTemplateDetails as setUserGivenSavedGreetingCardTemplateDetails_GROUP_GREETINGS,
  setUserSavedGlobalMsg as setUserSavedGlobalMsg_GROUP_GREETINGS,
  setUserSavedGlobalMsgTextStyle as setUserSavedGlobalMsgTextStyle_GROUP_GREETINGS
} from "@/reduxtoolkit/slices/groupGreetingCardSlice";

import {
  setActiveCardCustomizationStep,
  setActiveCardStep,
  setCurrentRecipientId,
  setEnvelopeStickerPositions,
  setCardTemplateDetails,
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

import assest from "@/json/assest";
import {
  setActiveCustomizationStep,
  setActiveInvitaionCardModule,
  setEnvelopeStickerPositions as setEnvelopeStickerPositionsForInvitation,
  setInvitationCardDetails,
  setIsBackdropSavingLoading as setIsBackdropSavingLoadingForInvitation,
  setIsInvitationCardSend,
  setIsLoginModalOpen,
  setSavedEnvelopeStickerPositions as setSavedEnvelopeStickerPositionsForInvitation,
  setStickerPositionsPayload as setStickerPositionsPayloadForInvitation,
  setUserGivenSavedInvitationCardTemplateDetails
} from "@/reduxtoolkit/slices/invitationCardSlice";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import CustomImagePreviewer from "../custom-image-previewer";
import CustomVideoPreviewer from "../custom-video-previewer";
import TemplateCardModal from "./template-card-modal";
import { primaryColors } from "@/themes/_muiPalette";

interface carProp {
  _id?: string;
  variant?: string;
  image?: any;
  text?: string;
  subText?: string;
  isFavourite?: boolean;
  slug?: string;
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

const fontsList = [
  "Arial",
  "Aboreto",
  "Abril Fatface",
  "Alex Brush",
  "Allura",
  "Arvo",
  "Bangers",
  "Barlow Semi Condensed",
  "Bodoni Moda SC",
  "Bungee",
  "Bungee Inline",
  "Bungee Shade",
  "Calistoga",
  "Chelsea Market",
  "Chewy",
  "Dancing Script",
  "Fjalla One",
  "Glegoo",
  "Gloock",
  "Gorditas",
  "Graduate",
  "Gwendolyn",
  "IBM Plex Mono",
  "IBM Plex Sans",
  "Josefin Sans",
  "Judson",
  "Lilita One",
  "Merienda",
  "Montaga",
  "MonteCarlo",
  "Montez",
  "Montserrat Subrayada",
  "Montserrat Underline",
  "Montserrat",
  "New Amsterdam",
  "New Rocker",
  "Nova Cut",
  "Pacifico",
  "Permanent Marker",
  "Pinyon Script",
  "Playball",
  "Playfair",
  "Playwrite NZ",
  "Poppins",
  "Quicksand",
  "Roboto",
  "Rye",
  "Sansita",
  "Sarala",
  "Sen",
  "Send Flowers",
  "Shrikhand",
  "Sigmar",
  "Sigmar One",
  "Silkscreen",
  "Smokum",
  "Sniglet",
  "Spectral",
  "Spicy Rice",
  "Suez One",
  "UnifrakturCook",
  "Vesper Libre",
  "Vollkorn",
  "Zen Loop"
];

const BabyCard = ({
  _id,
  file,
  fileType,
  variant,
  subText,
  preSelectedEnvelopeDetailsByAdmin,
  text,
  isFavourite,
  slug,
  card_text = "",
  background_color = primaryColors.colorEDEDF3 || ""
}: any) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { invitationCardDetails }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );
  const { editor, onReady, selectedObjects }: any = useFabricJSEditor();

  const [loadedFonts, setLoadedFonts] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [activeFavorite, setActiveFavorite] = useState(isFavourite || false);

  const { mutate: favoriteAction, isPending } = useFavouriteCard();

  const handelOpen = () => {
    setOpen(true);
  };

  const handelClose = () => {
    setOpen(false);
  };

  const handleFavorite = () => {
    const token = getCookie("everInvite_token");
    if (token) {
      favoriteAction(
        { template_id: _id },
        {
          onSuccess: (response) => {
            console.log("response=====", response);
            setActiveFavorite(!activeFavorite);
            toast.success(response?.data?.message || "");
          },
          onError: (error: any) => {
            console.log("response=====", error);
            toast.error(error?.response?.data?.message || "");
          }
        }
      );
    } else {
      router.push("/auth/login");
    }
  };
  const resetEditor = () => {
    // if (router.pathname.includes("greeting-card")) {
    //   dispatch(setIsTemplateCardSend(false));
    //   dispatch(setCardTemplateDetails(resetInitialData));
    //   dispatch(setActiveCardStep({ name: "customization", step: 0 }));
    //   dispatch(setActiveCardCustomizationStep("card-design"));
    //   dispatch(setCurrentRecipientId(""));
    //   dispatch(setEnvelopeStickerPositions([]));
    //   dispatch(setSavedEnvelopeStickerPositions([]));
    //   dispatch(setStickerPositionsPayload([]));
    //   dispatch(setIsBackdropSavingLoading(false));
    //   dispatch(setIsGreetingCardTemplatedDetailsApiCalled(false));
    //   dispatch(setUserGivenSavedCardTemplateDetails(resetInitialData));
    //   dispatch(setUserGivenGlobalMsg(""));
    //   dispatch(setUserSavedGlobalMsg(""));
    //   dispatch(setUserGivenGlobalMsgTextStyle(""));
    //   dispatch(setUserSavedGlobalMsgTextStyle(""));



    //   dispatch(setIsGreetingSend_GROUP_GREETINGS(false));
    //   dispatch(setGreetingCardsDetails_GROUP_GREETINGS(resetInitialData));
    //   dispatch(setActiveCardStep_GROUP_GREETINGS({ name: "customization", step: 0 }));
    //   dispatch(setActiveCardCustomizationStep_GROUP_GREETINGS("card-design"));
    //   dispatch(setCurrentRecipientId_GROUP_GREETINGS(""));
    //   dispatch(setEnvelopeStickerPositions_GROUP_GREETINGS([]));
    //   dispatch(setSavedEnvelopeStickerPositions_GROUP_GREETINGS([]));
    //   dispatch(setStickerPositionsPayload_GROUP_GREETINGS([]));
    //   dispatch(setIsBackdropSavingLoading_GROUP_GREETINGS(false));
    //   dispatch(setIsGreetingCardTemplatedDetailsApiCalled_GROUP_GREETINGS(false));
    //   dispatch(setUserGivenSavedGreetingCardTemplateDetails_GROUP_GREETINGS(resetInitialData));
    //   dispatch(setUserGivenGlobalMsg_GROUP_GREETINGS(""));
    //   dispatch(setUserSavedGlobalMsg_GROUP_GREETINGS(""));
    //   dispatch(setUserGivenGlobalMsgTextStyle_GROUP_GREETINGS(""));
    //   dispatch(setUserSavedGlobalMsgTextStyle_GROUP_GREETINGS(""));
    // } else {
    //   dispatch(setIsInvitationCardSend(false));
    //   dispatch(setActiveInvitaionCardModule({ step: "customize", value: 0 }));
    //   dispatch(setActiveCustomizationStep("card-design"));
    //   dispatch(setInvitationCardDetails(resetInitialData));
    //   dispatch(setEnvelopeStickerPositionsForInvitation([]));
    //   dispatch(setStickerPositionsPayloadForInvitation([]));
    //   dispatch(setSavedEnvelopeStickerPositionsForInvitation([]));
    //   dispatch(setIsLoginModalOpen(false));
    //   dispatch(
    //     setUserGivenSavedInvitationCardTemplateDetails(resetInitialData)
    //   );
    //   dispatch(setIsBackdropSavingLoadingForInvitation(false));
    //   dispatch(setMessageDetails({}));
    // }

    dispatch(setIsTemplateCardSend(false));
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
    dispatch(setIsTemplateCardSend(false))
  };
  const handleRedirection = (greeting_type = "") => {
    const encryptedId = encryptID ? encryptID(_id || "") : "";
    if (encryptedId) {
      resetEditor();
      if (router.pathname.includes("greeting-card")) {
        router.push(
          `/${greeting_type == "single" ? "greetings" : "group-greetings"}/${
            slug || "noslug"
          }/${encryptedId}`
        );
      } else {
        router.push(`/invitations/${slug || "noslug"}/${encryptedId}`);
      }
    }
  };

  const renderAppliedFontsInTransparent = useMemo(() => {
    const cardTextArray = card_text ? JSON.parse(card_text || "") : [];
    if (cardTextArray?.length > 0) {
      const getFontList = Array.from(
        new Set(cardTextArray?.map((_textObj: any) => _textObj?.fontFamily))
      );
      return (
        <div style={{ position: "relative", zIndex: -99 }}>
          <span
            style={{
              fontFamily: "Arial",
              transition: "font-family 0.3s ease",
              fontSize: "1px",
              opacity: 0
            }}
          >
            Arial
          </span>
          {!!getFontList &&
            getFontList?.length > 0 &&
            getFontList?.map((_i: any) => (
              <span
                style={{
                  fontFamily: _i,
                  transition: "font-family 0.3s ease",
                  padding: "30px",
                  fontSize: "1px",
                  opacity: 0
                }}
              >
                {_i}
              </span>
            ))}
        </div>
      );
    }
  }, [card_text]);

  useEffect(() => {
    if (editor && fabric && loadedFonts?.length > 0) {
      const { canvas } = editor;

      // Ensure canvas is ready and objects are selectable
      canvas.setHeight(750);
      canvas.setWidth(580);

      if (fileType == "image") {
        fabric.Image.fromURL(
          file
            ? `${process.env.NEXT_APP_BASE_URL}/uploads/card_template/${file}`
            : assest.uploadYourOwnDefaultImage,
          (img) => {
            const canvasWidth = canvas.getWidth();
            const canvasHeight = canvas.getHeight();
            const scaleX = canvasWidth / img.width!;
            const scaleY = canvasHeight / img.height!;
            const scale = Math.max(scaleX, scaleY);

            img.scale(scale);
            img.originX = "center";
            img.originY = "center";
            img.left = canvasWidth / 2;
            img.top = canvasHeight / 2;
            img.set({
              selectable: false // Ensure background image is not selectable
            });

            canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas));
          },
          {
            crossOrigin: "anonymous" // Allow cross-origin images
          }
        );
      }
      const cardTextArray = card_text ? JSON.parse(card_text || "") : [];
      // Add text objects
      !!cardTextArray &&
        cardTextArray?.length > 0 &&
        cardTextArray.forEach((textObj: any) => {
          const text =
            textObj.text && typeof textObj.text === "string"
              ? textObj.text
              : "";

          const fabricText = new fabric.Text(text, {
            left: textObj.left || 0,
            top: textObj.top || 0,
            fill: textObj.fill || "#000000",
            fontFamily: textObj.fontFamily || "Arial",
            fontSize: textObj.fontSize || 16,
            fontWeight: textObj.fontWeight || "normal",
            textAlign: textObj.textAlign || "left",
            fontStyle: textObj.fontStyle || "normal",
            charSpacing: textObj.charSpacing || 0,
            lineHeight: textObj.lineHeight || 0,
            hoverCursor: "default"
          }) as fabric.Text & { id?: string };

          fabricText.id = textObj?._id || "nooooooooooooooooooooooo"; // Add the id property
          fabricText.selectable = false;

          canvas.add(fabricText);
          canvas.renderAll(); // Ensure the canvas re-renders
        });
    }
    return () => !!editor && editor.canvas && editor.canvas.clear();
  }, [editor, fabric, invitationCardDetails, loadedFonts]);

  // const label = { inputProps: { "aria-label": "Switch demo" } };
  console.log("editor text", !!editor && editor.canvas);

  useEffect(() => {
    // Wait for the document fonts to be ready
    document.fonts.ready
      .then(() => {
        const successfullyLoadedFonts = fontsList.filter((font) =>
          document.fonts.check(`1em ${font}`)
        );
        setLoadedFonts(successfullyLoadedFonts);
      })
      .catch((error) => {
        console.error("An error occurred while loading fonts:", error);
        setLoadedFonts(["Arial"]);
      });
  }, []);

  console.log("variant=========================", variant);

  return (
    <BabyCardWrap>
      <Box style={{ position: "absolute", zIndex: "-1" }}>
        {renderAppliedFontsInTransparent}
      </Box>
      <Box
        className="img_up"
        // sx={{ backgroundColor: "red" }}
        sx={{
          ...(!!background_color
            ? background_color?.includes("#")
              ? {
                  backgroundColor: background_color || "#e4ecff"
                }
              : {
                  background: `url(${
                    process.env.NEXT_APP_BASE_URL +
                    "/uploads/texture/" +
                    background_color
                  }) no-repeat 0 0`,
                  backgroundSize: "cover"
                }
            : {})
        }}
      >
        <Box className="img_upAnc" onClick={handelOpen}>
          <Box
            className={
              !!preSelectedEnvelopeDetailsByAdmin &&
              Object.keys(preSelectedEnvelopeDetailsByAdmin || {})?.length > 0
                ? "img_upAncWrpr imgbacks has_overlay"
                : "img_upAncWrpr has_overlay"
            }
          >
            <Box
              className={`frontWrappHeadMain ${
                preSelectedEnvelopeDetailsByAdmin?.envelope_image
                  ? "has_envelope"
                  : ""
              }`}
            >
              <FabricJSCanvas
                className={
                  fileType == "video"
                    ? "videoCanvas sample_canvasWrapper"
                    : "sample_canvasWrapper"
                }
                onReady={onReady}
              />
              {fileType == "video" && (
                <Box className="customVideoFloat">
                  <CustomVideoPreviewer
                    src={file || ""}
                    width={2423}
                    height={2600}
                    page="categorical_pages"
                  />
                </Box>
              )}
            </Box>
            {!!preSelectedEnvelopeDetailsByAdmin &&
            Object.keys(preSelectedEnvelopeDetailsByAdmin || {})?.length > 0 ? (
              <Box className="img_upAncWrprBackcard">
                <CustomImagePreviewer
                  src={preSelectedEnvelopeDetailsByAdmin?.envelope_image || ""}
                  width={1800}
                  height={1800}
                  page="card_envelope"
                />
              </Box>
            ) : (
              ""
            )}
          </Box>
        </Box>
        {/* {variant == "Premium" && ( */}
        {variant == "Premium" && (
          <i style={{ zIndex: 1 }}>
            <Crown />
          </i>
        )}
        <Button
          // onClick={handelOpen}
          onClick={handleFavorite}
          className={activeFavorite ? "activeFavIcon" : ""}
        >
          <WhiteLove />
        </Button>
      </Box>

      <Box className="lowr_txt" onClick={handelOpen}>
        <Typography variant="body1">{text}</Typography>
        {/* <Typography
          variant="caption"
          className="lowr_txtSpn"
          dangerouslySetInnerHTML={{ __html: subText || "" }}
        /> */}
      </Box>

      <TemplateCardModal
        open={open}
        handelClose={handelClose}
        preSelectedEnvelopeDetailsByAdmin={preSelectedEnvelopeDetailsByAdmin}
        handleRedirection={handleRedirection}
        fileType={fileType}
        card_text={card_text}
        file={file}
        description={subText}
        variant={variant}
        background_color={background_color || ""}
      />
    </BabyCardWrap>
  );
};

export default memo(BabyCard);
