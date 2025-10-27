import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import {
  setActiveCustomizationStep,
  setActiveInvitaionCardModule
} from "@/reduxtoolkit/slices/invitationCardSlice";
import { ButtonStack } from "@/styles/StyledComponents/AddRecipientsStyled";
import { CustomEnvelopeCardStyled } from "@/styles/StyledComponents/CustomCardEnvelopeStyled";
import { Box, Button } from "@mui/material";
import Image from "next/image";
import { memo, useMemo } from "react";
import { isMobile } from "react-device-detect";
import { useDispatch } from "react-redux";
import { ButtonSize } from "typescript/enums";
import FreezedCanvasInvitationCard from "./freezed-canvas-invitation-card";

const CustomInvitaionCardEnvelope = () => {
  const dispatch = useDispatch();
  const { invitationCardDetails, activeCustomizationStep }: any =
    useAppSelector((s) => s.invitationCardSlice);

  const nextSectionNavigateHandler = () =>
    isMobile
      ? dispatch(
          setActiveInvitaionCardModule({ step: "event_details", value: 1 })
        )
      : dispatch(
          setActiveCustomizationStep(
            activeCustomizationStep == "card-envelope"
              ? "envelope-liner"
              : "stamp"
          )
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
      !!invitationCardDetails &&
      !!invitationCardDetails?.envelope &&
      Object.keys(invitationCardDetails?.envelope || {})?.length > 0
    ) {
      const {
        id: envelopeId,
        color: envelopeColor,
        image: envelopeImage,
        seal,
        liner
      } = invitationCardDetails?.envelope || {};
      const { _id: sealId, image: sealImage } = seal || {};
      const { _id: linerId, image: linerImage } = liner || {};
      console.log(
        "invitationCardDetails-------------------------------",
        // { sealId, sealImage, linerId, linerImage },
        invitationCardDetails.envelope,
        "seal",
        seal,
        "liner",
        liner
      );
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
  }, [invitationCardDetails]);
  console.log(
    "invitationCardDetails-------------------------------",
    invitationCardDetails?.envelope
  );
  return (
    <Box className="flipCardSecRtt">
      <Box className="flipCardSecRttInr">
        <CustomEnvelopeCardStyled>
          <Box className="custom_card_main">
            <Image
              src={`${
                process.env.NEXT_APP_BASE_URL +
                "/uploads/envelope/" +
                envelopeImage
              }`}
              alt=""
              width={1521}
              height={1604}
            />
            <Image
              className="custom_cardBack"
              src={`${
                // process.env.NEXT_APP_BASE_URL + "/uploads/liner/" + linerImage
                process.env.NEXT_APP_BASE_URL + "/uploads/liner/" + linerImage
              }`}
              alt=""
              width={1521}
              height={1604}
            />
          </Box>
          <Box className="custom_card_bg">
            {/* <Image
              src={assest.custom_card_bg_img}
              alt=""
              width={1375}
              height={1532}
            /> */}
            {/* <CustomVideoPreviewer
          path="https://videos.pexels.com/video-files/15465878/15465878-hd_1080_1920_30fps.mp4"
          width={1375}
          height={1532}
        /> */}
            {!!invitationCardDetails ? (
              invitationCardDetails?.categoryName == "upload_your_own" ? (
                <FreezedCanvasInvitationCard />
              ) : invitationCardDetails?.templateCardfileType == "image" ? (
                <CustomImagePreviewer
                  src={invitationCardDetails?.templateCardfile || ""}
                  width={1375}
                  height={1532}
                  page="card_template"
                />
              ) : (
                <CustomVideoPreviewer
                  src={invitationCardDetails?.templateCardfile || ""}
                  width={1375}
                  height={1532}
                  page="card_template"
                />
              )
            ) : null}
          </Box>
          {!!sealImage && (
            <Box className="custom_badge">
              <Image
                src={`${
                  process.env.NEXT_APP_BASE_URL + "/uploads/seal/" + sealImage
                }`}
                alt=""
                width={111}
                height={112}
              />
            </Box>
          )}
        </CustomEnvelopeCardStyled>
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
            <span className="origianlTxt">
              {activeCustomizationStep == "card-envelope"
                ? "Envelope Liners (Optional)"
                : "Stamps (Optional)"}
            </span>
          </Button>
        </ButtonStack>
      </Box>
    </Box>
  );
};

export default memo(CustomInvitaionCardEnvelope);
