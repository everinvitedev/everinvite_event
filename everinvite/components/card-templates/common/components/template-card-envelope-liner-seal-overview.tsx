import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { CustomEnvelopeCardStyled } from "@/styles/StyledComponents/CustomCardEnvelopeStyled";
import { Box } from "@mui/material";
import Image from "next/image";
import { memo, useMemo } from "react";
import FreezedTemplateCardCanvas from "./freezed-template-card-canvas";
// import FreezedCardCanvas from "./freezed-card-canvas";

const TemplateCardEnvelopeLinerSealOverview = () => {
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );
  const {
    envelopeId,
    envelopeColor,
    envelopeImage,
    sealId,
    sealImage,
    linerId,
    linerImage
  } = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.envelope &&
      Object.keys(cardTemplateDetails?.envelope || {})?.length > 0
    ) {
      const {
        id: envelopeId,
        color: envelopeColor,
        image: envelopeImage,
        seal,
        liner
      } = cardTemplateDetails?.envelope || {};
      const { _id: sealId, image: sealImage } = seal || {};
      const { _id: linerId, image: linerImage } = liner || {};

      return {
        envelopeId,
        envelopeColor,
        envelopeImage,
        sealId,
        sealImage,
        linerId,
        linerImage
      };
    } else {
      return {
        envelopeId: "",
        envelopeColor: "",
        envelopeImage: "",
        sealId: "",
        sealImage: "",
        linerId: "",
        linerImage: ""
      };
    }
  }, [cardTemplateDetails]);
  return (
    <CustomEnvelopeCardStyled>
      <Box className="custom_card_main">
        {!!envelopeImage && (
          <CustomImagePreviewer
            className="custom_cardFrontsc"
            src={envelopeImage || ""}
            width={1521}
            height={1604}
            page="card_envelope"
            alt="no image envelope"
          />
        )}
        {!!linerImage && (
          <CustomImagePreviewer
            className="custom_cardBack"
            src={linerImage || ""}
            width={1521}
            height={1604}
            page="card_liner"
            alt="no image liner"
          />
        )}
      </Box>
      <Box className="custom_card_bg">
        {!!cardTemplateDetails ? (
          cardTemplateDetails?.categoryName == "upload_your_own" ? (
            <FreezedTemplateCardCanvas />
          ) : cardTemplateDetails?.templateCardfileType == "image" ? (
            <CustomImagePreviewer
              src={cardTemplateDetails?.templateCardfile || ""}
              width={1375}
              height={1532}
              page="card_template"
            />
          ) : (
            <CustomVideoPreviewer
              src={cardTemplateDetails?.templateCardfile || ""}
              width={1375}
              height={1532}
              page="card_template"
            />
          )
        ) : null}
      </Box>
      {!!sealImage && (
        <Box className="custom_badge">
          <CustomImagePreviewer
            className="custom_cardBack"
            src={sealImage || ""}
            width={111}
            height={112}
            page="card_seal"
            alt="no image seal"
          />
        </Box>
      )}
    </CustomEnvelopeCardStyled>
  );
};

export default memo(TemplateCardEnvelopeLinerSealOverview);
