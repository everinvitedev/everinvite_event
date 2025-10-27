import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { CanvasCompStyled } from "@/styles/StyledComponents/CanvasCompStyled";
import { Box, Button } from "@mui/material";
import { memo, useMemo } from "react";
import { useDispatch } from "react-redux";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import CustomImagePreviewer from "@/components/custom-image-previewer";
import { ButtonStack } from "@/styles/StyledComponents/AddRecipientsStyled";
import { ButtonSize } from "typescript/enums";
import {
  setActiveCustomizationStep,
  setActiveInvitaionCardModule
} from "@/reduxtoolkit/slices/invitationCardSlice";
import { isMobileOnly } from "react-device-detect";
import FreezedCanvasInvitationCard from "./freezed-canvas-invitation-card";
import CustomFrontEnvelopeCanvas from "./custom-front-envelope-canvas";

const CustomFrontEnvelope = () => {
  const dispatch = useDispatch();
  const { invitationCardDetails, envelopeStickerPositions = [] }: any =
    useAppSelector((s) => s.invitationCardSlice);

  const nextSectionNavigateHandler = () =>
    isMobileOnly
      ? dispatch(
          setActiveInvitaionCardModule({ step: "event_details", value: 1 })
        )
      : dispatch(setActiveCustomizationStep("stickers"));
  const {
    envelopeColor,
    stampId,
    stampImage
    // currentlyAddedSticker,
    // position_list,
    // selected_stickers_ids
  } = useMemo(() => {
    if (
      !!invitationCardDetails &&
      !!invitationCardDetails?.envelope &&
      Object.keys(invitationCardDetails?.envelope || {})?.length > 0
    ) {
      const {
        color: envelopeColor,
        stamp,
        sticker
      } = invitationCardDetails?.envelope || {};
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
  }, [invitationCardDetails]);

  console.log(
    "@ payload sticker canvas show=======================",
    envelopeStickerPositions
  );
  return (
    <>
      <Box className="flipCardSecRtt">
        <Box className="flipCardSecRttInr">
          <CanvasCompStyled className="canvasEaselStyld">
            <Box className="canvas_easel">
              <CustomFrontEnvelopeCanvas />
            </Box>
            {!!stampImage && (
              <Box className="cab_sub_box">
                {/* <Image src={envelope_stamp} alt="" width={82} height={52} /> */}
                <img
                  src={`${
                    process.env.NEXT_APP_BASE_URL +
                    "/uploads/stamp/" +
                    stampImage
                  }`}
                  alt=""
                  width={82}
                  height={52}
                />
              </Box>
            )}
            <Box className="canvas_bg">
              {/* <Image src={assest.canvas_back_img} alt="" width={456} height={612} /> */}
              {/* <CustomVideoPreviewer
          path="https://videos.pexels.com/video-files/15465878/15465878-hd_1080_1920_30fps.mp4"
          width={456}
          height={612}
        /> */}
              {!!invitationCardDetails ? (
                invitationCardDetails?.categoryName == "upload_your_own" ? (
                  <FreezedCanvasInvitationCard />
                ) : invitationCardDetails?.templateCardfileType == "image" ? (
                  <CustomImagePreviewer
                    src={invitationCardDetails?.templateCardfile || ""}
                    width={456}
                    height={612}
                    page="card_template"
                  />
                ) : (
                  <CustomVideoPreviewer
                    src={invitationCardDetails?.templateCardfile || ""}
                    width={456}
                    height={612}
                    page="card_template"
                  />
                )
              ) : null}
            </Box>
          </CanvasCompStyled>
        </Box>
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
              onClick={nextSectionNavigateHandler}
            >
              <span className="nxtarrow">
                Next<span className="dotNxt">:</span>
              </span>{" "}
              <span className="origianlTxt">{"Stickers (Optional)"}</span>
            </Button>
          </ButtonStack>
        </Box>
      </Box>
    </>
  );
};

export default memo(CustomFrontEnvelope);
