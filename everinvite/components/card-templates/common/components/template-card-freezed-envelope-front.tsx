import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { CanvasCompStyled } from "@/styles/StyledComponents/CanvasCompStyled";
import { Box } from "@mui/material";
import { memo, useMemo } from "react";
import FreezedEnvelopeFront from "./freezed-envelope-front";
import FreezedTemplateCardCanvas from "./freezed-template-card-canvas";

const TemplateCardFreezedEnvelopeFront = () => {
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );
  const { stampImage } = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.envelope &&
      Object.keys(cardTemplateDetails?.envelope || {})?.length > 0
    ) {
      const { stamp } = cardTemplateDetails?.envelope || {};
      const { image: stampImage } = stamp || {};
      return {
        stampImage
      };
    } else {
      return {
        stampImage: ""
      };
    }
  }, [cardTemplateDetails]);
  return (
    <CanvasCompStyled className="canvasEaselStyld">
      <Box className="canvas_easel">
        <FreezedEnvelopeFront />
        {!!stampImage && (
          <Box className="cab_sub_box stampsc">
            <img
              src={`${
                process.env.NEXT_APP_BASE_URL + "/uploads/stamp/" + stampImage
              }`}
              alt=""
              width={82}
              height={52}
            />
          </Box>
        )}
      </Box>

      <Box className="canvas_bg">
        {!!cardTemplateDetails ? (
          cardTemplateDetails?.categoryName == "upload_your_own" ? (
            <FreezedTemplateCardCanvas />
          ) : cardTemplateDetails?.templateCardfileType == "image" ? (
            <CustomImagePreviewer
              src={cardTemplateDetails?.templateCardfile || ""}
              width={456}
              height={612}
              page="card_template"
            />
          ) : (
            <CustomVideoPreviewer
              src={cardTemplateDetails?.templateCardfile || ""}
              width={456}
              height={612}
              page="card_template"
            />
          )
        ) : null}
      </Box>
    </CanvasCompStyled>
  );
};

export default memo(TemplateCardFreezedEnvelopeFront);
