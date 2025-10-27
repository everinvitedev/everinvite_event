import { useFavouriteCard } from "@/hooks/react-query/react-hooks/categorialPages.hooks";
import { getCookie } from "@/lib/functions/storage.lib";
import { BabyCardWrap } from "@/styles/StyledComponents/BabyCardWrap";
import Crown from "@/ui/Icons/Crown";
import WhiteLove from "@/ui/Icons/WhiteLove";
import { Box, Button, Typography } from "@mui/material";
import { memo, useState } from "react";
// import { useRouter } from "next/navigation";
import { encryptID } from "@/lib/functions/_helpers.lib";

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
  setUserGivenGlobalMsgColor,
  setUserGivenGlobalMsgTextStyle,
  setUserGivenSavedCardTemplateDetails,
  setUserSavedGlobalMsg,
  setUserSavedGlobalMsgColor,
  setUserSavedGlobalMsgTextStyle
} from "@/reduxtoolkit/slices/cardTemplateSlice";

import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { primaryColors } from "@/themes/_muiPalette";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import TemplateCardEntryModal from "../modals/template-card-entry-modal";
import { TemplateCardTileWrap } from "@/styles/StyledComponents/TemplateCardTileWrap";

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

const TemplateCardTile = ({
  _id,
  file,
  thumbnail_image,
  thumbnail_upload_type,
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
    dispatch(setUserGivenGlobalMsgColor("#000000"));
    dispatch(setUserSavedGlobalMsgColor("#000000"));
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

  console.log("variant=========================", variant);

  return (
    <TemplateCardTileWrap>
      <Box
        className="img_up"
        // sx={{ backgroundColor: "red" }}
        sx={{
          ...(!!background_color
            ? background_color?.includes("#")
              ? {
                  backgroundColor: background_color || "#b4dfdd"
                }
              : {
                  background: `url(${
                    process.env.NEXT_APP_BASE_URL +
                    "/uploads/texture/" +
                    background_color
                  }) no-repeat 0 0`,
                  backgroundSize: "cover"
                }
            : { border: "1px solid black" })
        }}
      >
        <Box className="img_upAnc" onClick={handelOpen}>
          <Box
            className={
              !!preSelectedEnvelopeDetailsByAdmin &&
              Object.keys(preSelectedEnvelopeDetailsByAdmin || {})?.length > 0
                ? "img_upAncWrpr imgbacks "
                : "img_upAncWrpr "
            }
          >
            <Box
              className={`frontWrappHeadMain ${
                preSelectedEnvelopeDetailsByAdmin?.envelope_image
                  ? "has_envelope"
                  : ""
              }`}
            >
              {thumbnail_upload_type == "video" && (
                <Box className="customVideoFloat">
                  <CustomVideoPreviewer
                    src={thumbnail_image || file}
                    width={2423}
                    height={2600}
                    page="categorical_pages"
                  />
                </Box>
              )}
              {thumbnail_upload_type == "image" && (
                <Box className="customVideoFloat">
                  <CustomImagePreviewer
                    src={thumbnail_image || file}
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
      </Box>

      <TemplateCardEntryModal
        open={open}
        handelClose={handelClose}
        preSelectedEnvelopeDetailsByAdmin={preSelectedEnvelopeDetailsByAdmin}
        handleRedirection={handleRedirection}
        fileType={thumbnail_upload_type}
        card_text={card_text}
        file={file}
        description={subText}
        variant={variant}
        background_color={background_color || ""}
        thumbnail_image={thumbnail_image}
      />
    </TemplateCardTileWrap>
  );
};

export default memo(TemplateCardTile);
