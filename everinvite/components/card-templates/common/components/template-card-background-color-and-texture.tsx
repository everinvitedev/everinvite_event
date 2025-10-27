import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { Box } from "@mui/material";
import Image from "next/image";
import { memo, useMemo } from "react";
import FreezedTemplateCardCanvas from "./freezed-template-card-canvas";
// import FreezedCardCanvas from "./freezed-card-canvas";

const TemplateCardBackgroundColorAndTexture = () => {
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );
  const { envelopeImage, linerImage } = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.envelope &&
      Object.keys(cardTemplateDetails?.envelope || {})?.length > 0
    ) {
      const {
        id: envelopeId,
        color: envelopeColor,
        image: envelopeImage,
        liner,
        stamp,
        background
      } = cardTemplateDetails?.envelope || {};
      const { _id: linerId, image: linerImage } = liner || {};
      const { _id: stampId, image: stampImage } = stamp || {};
      const { _id: backgroundId, color: _background } = background || {};
      return {
        envelopeImage,
        linerImage
      };
    } else {
      return {
        envelopeImage: "",
        linerImage: ""
      };
    }
  }, [cardTemplateDetails]);

  const renderCardArea = useMemo(() => {
    const { cardType } = cardTemplateDetails;
    console.log("cardType=======", cardType);

    return cardTemplateDetails ? (
      cardTemplateDetails?.categoryName == "upload_your_own" ? (
        <FreezedTemplateCardCanvas />
      ) : cardType == "greeting" ? (
        cardTemplateDetails?.templateCardfileType == "image" ? (
          <CustomImagePreviewer
            src={cardTemplateDetails?.templateCardfile || ""}
            width={2423}
            height={2600}
            page="card_template"
          />
        ) : (
          <CustomVideoPreviewer
            src={cardTemplateDetails?.templateCardfile || ""}
            width={2423}
            height={2600}
            page="card_template"
          />
        )
      ) : (
        cardType == "invitation" && (
          <>
            <FreezedTemplateCardCanvas />
            {cardTemplateDetails?.templateCardfileType == "video" && (
              <Box className="customVideoFloat">
                <CustomVideoPreviewer
                  src={cardTemplateDetails?.templateCardfile || ""}
                  width={2423}
                  height={2600}
                  page="categorical_pages"
                />
              </Box>
            )}
          </>
        )
      )
    ) : null;
  }, [cardTemplateDetails]);
  return (
    <CardDesignStyled>
      <Box className="flipCardDesignOtr">
        <Box className="flipCardDesign">
          <Box className="cardDesignOuter backgroundCardDsgn">
            <Box className="frontcardDesign frontWrappHeadCardArea">
              <Box className="frontWrappHead">
                <Box className="frontWrappHeadMain frontheadCardnew">
                  {renderCardArea}
                </Box>
              </Box>
            </Box>

            <Box className="backcardDesign">
              {/* <Image src={backCard} width={2403} height={2484} alt="no image" /> */}
              {!!envelopeImage && (
                <Image
                  src={`${`${process.env.NEXT_APP_BASE_URL}/uploads/envelope/${envelopeImage}`}`}
                  width={2403}
                  height={2484}
                  alt="no image"
                />
              )}
              {!!linerImage && (
                <Image
                  className="custom_cardBack"
                  src={`${`${process.env.NEXT_APP_BASE_URL}/uploads/liner/${linerImage}`}`}
                  alt=""
                  width={1521}
                  height={1604}
                />
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </CardDesignStyled>
  );
};

export default memo(TemplateCardBackgroundColorAndTexture);
