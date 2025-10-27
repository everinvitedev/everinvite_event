import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { CustomEnvelopeCardStyled } from "@/styles/StyledComponents/CustomCardEnvelopeStyled";
import { Box } from "@mui/material";
import Image from "next/image";
import { memo, useMemo } from "react";
import FreezedCardCanvas from "./freezed-card-canvas";

const CustomCardEnvelope = () => {
  const { greetingCard }: any = useAppSelector((s) => s.groupGreetingCardSlice);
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
      !!greetingCard &&
      !!greetingCard?.envelope &&
      Object.keys(greetingCard?.envelope || {})?.length > 0
    ) {
      const {
        id: envelopeId,
        color: envelopeColor,
        image: envelopeImage,
        seal,
        liner
      } = greetingCard?.envelope || {};
      const { _id: sealId, image: sealImage } = seal || {};
      const { _id: linerId, image: linerImage } = liner || {};
      console.log(
        "greetingCard-------------------------------",
        // { sealId, sealImage, linerId, linerImage },
        greetingCard.envelope,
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
  }, [greetingCard]);
  // console.log(
  //   "greetingCard-------------------------------",
  //   greetingCard?.envelope
  // );

  return (
    <CustomEnvelopeCardStyled>
      <Box className="custom_card_main">
        <Image
          src={`${
            process.env.NEXT_APP_BASE_URL + "/uploads/envelope/" + envelopeImage
          }`}
          alt=""
          width={1521}
          height={1604}
        />
        <Image
          className="custom_cardBack"
          src={`${
            process.env.NEXT_APP_BASE_URL + "/uploads/liner/" + linerImage
          }`}
          alt=""
          width={1521}
          height={1604}
        />
      </Box>
      <Box className="custom_card_bg">
        {!!greetingCard ? (
          greetingCard?.categoryName == "upload_your_own" ? (
            <FreezedCardCanvas />
          ) : greetingCard?.templateCardfileType == "image" ? (
            <CustomImagePreviewer
              src={greetingCard?.templateCardfile || ""}
              width={1375}
              height={1532}
              page="card_template"
            />
          ) : (
            <CustomVideoPreviewer
              src={greetingCard?.templateCardfile || ""}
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
  );
};

export default memo(CustomCardEnvelope);
