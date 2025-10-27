import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { CanvasCompStyled } from "@/styles/StyledComponents/CanvasCompStyled";
import { Box } from "@mui/material";
import { memo, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { useFabricJSEditor } from "fabricjs-react";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import CustomImagePreviewer from "@/components/custom-image-previewer";
import FreezedCardCanvas from "./freezed-card-canvas";
import CustomEnvelopeFrontGiftcard from "./custom-envelope-front-giftcard";

const CustomEnvelopeFront = () => {
  const dispatch = useDispatch();
  const { editor, onReady }: any = useFabricJSEditor();
  const {
    greetingCard,
    activeCardStep,
    activeCardCustomizationStep,
    envelopeStickerPositions
  }: any = useAppSelector((s) => s.groupGreetingCardSlice);
  const [isCanvasReadyToRender, setIsCanvasReadyToRender] = useState(false);
  const {
    envelopeColor,
    stampId,
    stampImage
    // currentlyAddedSticker,
    // position_list,
    // selected_stickers_ids
  } = useMemo(() => {
    if (
      !!greetingCard &&
      !!greetingCard?.envelope &&
      Object.keys(greetingCard?.envelope || {})?.length > 0
    ) {
      const {
        color: envelopeColor,
        stamp,
        sticker
      } = greetingCard?.envelope || {};
      const { _id: stampId, image: stampImage } = stamp || {};
      // const { _id: stickerID, image: stickerImage } =
      sticker || {};
      return {
        envelopeColor,
        stampId,
        stampImage
        // stickerID,
        // stickerImage,
        // position_list,
        // selected_stickers_ids

        // envelope_stamp,
        // envelope_stickers,
        // envelope_color
      };
    } else {
      return {
        envelopeColor: "",
        stampId: "",
        stampImage: ""
        // stickerID:'',
        // stickerImage:'',
        // position_list: [],
        // selected_stickers_ids: []
      };
    }
  }, [greetingCard]);


  return (
    <CanvasCompStyled className="canvasEaselStyld">
      <Box className="canvas_easel">
        {/* <FabricJSCanvas className="sample-canvas" onReady={onReady} /> */}
        <CustomEnvelopeFrontGiftcard />
      </Box>

      {!!stampImage && (
        <Box className="cab_sub_box">
          {/* <Image src={envelope_stamp} alt="" width={82} height={52} /> */}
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
      <Box className="canvas_bg">
        {!!greetingCard ? (
          greetingCard?.categoryName == "upload_your_own" ? (
            <FreezedCardCanvas />
          ) : greetingCard?.templateCardfileType == "image" ? (
            <CustomImagePreviewer
              src={greetingCard?.templateCardfile || ""}
              width={456}
              height={612}
              page="card_template"
            />
          ) : (
            <CustomVideoPreviewer
              src={greetingCard?.templateCardfile || ""}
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

export default memo(CustomEnvelopeFront);
