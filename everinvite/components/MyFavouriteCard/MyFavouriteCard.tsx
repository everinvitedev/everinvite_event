import { useFavouriteCard } from "@/hooks/react-query/react-hooks/categorialPages.hooks";
import assest from "@/json/assest";
import { MyFavouriteCardStyled } from "@/styles/StyledComponents/MyFavouriteCardStyled";
import FavouritedIcon from "@/ui/Icons/FavouritedIcon";
import SpecialIcon from "@/ui/Icons/SpecialIcon";
import WhiteLove from "@/ui/Icons/WhiteLove";
import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";
import React, { useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { FAVOURITE_CARD_LIST } from "@/hooks/react-query/react-key/categorialPages.keys";
import CustomImagePreviewer from "../custom-image-previewer";
import { toast } from "sonner";
import CustomVideoPreviewer from "../custom-video-previewer";
import { encryptID } from "@/lib/functions/_helpers.lib";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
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

// interface MyFavouriteCardProps {
//   mostRated?: boolean;
//   img: string;
//   title: string;
//   desc: string;
// }

const MyFavouriteCard: React.FC<any> = ({
  template,
  isFavourite
  // _id
}) => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const dispatch = useDispatch();
  const {
    variant,
    title,
    image,
    description,
    _id,
    file,
    thumbnail_image,
    upload_type,
    type,
    slug
  } = useMemo(
    () =>
      !!template && Object.keys(template || {}).length > 0
        ? { ...template }
        : {},
    [template]
  );
  const { mutate: favoriteAction, isPending } = useFavouriteCard();
  const handleFavorite = () => {
    favoriteAction(
      { template_id: _id },
      {
        onSuccess: (response) => {
          // refetch();
          queryClient.invalidateQueries({ queryKey: [FAVOURITE_CARD_LIST] });
          console.log("response=====", response);
          toast.success(response?.data?.message || "");
        },
        onError: (error: any) => {
          console.log("response=====err", error);
          toast.error(error?.response?.data?.message || "");
        }
      }
    );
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
    dispatch(setIsTemplateCardSend(false));
    dispatch(setUserGivenGlobalMsgColor("#000000"));
    dispatch(setUserSavedGlobalMsgColor("#000000"));
  };

  const handleRedirection = () => {
    const encryptedId = encryptID ? encryptID(_id || "") : "";
    if (encryptedId) {
      resetEditor();
      if (type == "Greeting") {
        router.push(`/greetings/${slug || "no-slug"}/${encryptedId}`);
      } else {
        router.push(`/invitations/${slug || "no-slug"}/${encryptedId}`);
      }
    }
  };

  return (
    <MyFavouriteCardStyled>
      <Box className="card_top">
        {variant == "Premium" && (
          <i className="spc_icon">
            <SpecialIcon />
          </i>
        )}
        <Box className="prImageWrappranc" onClick={handleRedirection}>
          {/* <img src={assest.fav_img_1} alt="" className="pr_image" /> */}
          {/* <CustomImagePreviewer
            src={image || assest.babyShower}
            // alt,
            // alt={image || ""}
            width={244}
            height={251}
            page="categorical_pages"
            isStatic={!image}
          /> */}

          {upload_type == "image" ? (
            <CustomImagePreviewer
              src={thumbnail_image || ""}
              width={244}
              height={251}
              page="categorical_pages"
            />
          ) : (
            <CustomVideoPreviewer
              src={thumbnail_image || ""}
              width={244}
              height={251}
              page="categorical_pages"
            />
          )}
        </Box>
        <Button
          type="button"
          className="add_to_fav_btn"
          onClick={handleFavorite}
          disabled={isPending}
        >
          {isFavourite ? <FavouritedIcon /> : <WhiteLove />}
        </Button>
      </Box>
      <Box className="card_btm">
        {!!title && (
          <Typography variant="h3" className="pr_title">
            <Link href="#url">{title}</Link>
          </Typography>
        )}
        {!!description && (
          <Typography dangerouslySetInnerHTML={{ __html: description || "" }} />
        )}
      </Box>
    </MyFavouriteCardStyled>
  );
};

export default MyFavouriteCard;
