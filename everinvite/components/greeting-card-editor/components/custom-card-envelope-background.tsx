import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { Box } from "@mui/material";
import Image from "next/image";
import { memo, useMemo } from "react";
import FreezedCardCanvas from "./freezed-card-canvas";

interface CardDefaultInterface {
  frontCard: string;
  backCard: string;
  customClass?: string | boolean;
}

const CustomCardEnvelopeBackground = ({
  frontCard,
  backCard,
  customClass
}: CardDefaultInterface) => {
  const { greetingCard }: any = useAppSelector((s) => s.cardsSlice);
  const {
    envelopeId,
    envelopeColor,
    envelopeImage,
    linerId,
    linerImage,
    stampId,
    stampImage,
    backgroundId,
    _background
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
        liner,
        stamp,
        background
      } = greetingCard?.envelope || {};
      const { _id: linerId, image: linerImage } = liner || {};
      const { _id: stampId, image: stampImage } = stamp || {};
      const { _id: backgroundId, color: _background } = background || {};
      return {
        envelopeId,
        envelopeColor,
        envelopeImage,
        linerId,
        linerImage,
        stampId,
        stampImage,
        backgroundId,
        _background
      };
    } else {
      return {
        envelopeId: "",
        envelopeColor: "",
        envelopeImage: "",
        linerId: "",
        linerImage: "",
        stampId: "",
        stampImage: "",
        backgroundId: "",
        _background: ""
      };
    }
  }, [greetingCard]);
  console.log("background===========================", _background);
  return (
    <CardDesignStyled>
      <Box
        className={
          customClass ? `flipCardDesignOtr ${customClass}` : "flipCardDesignOtr"
        }
      >
        <Box className="flipCardDesign">
          <Box className="cardDesignOuter backgroundCardDsgn">
            <Box className="frontcardDesign">
              <Box className="frontWrappHead">
                <Box className="frontWrappHeadMain">
                  {/* <Image
                    src={frontCard}
                    width={2423}
                    height={2600}
                    alt="no image"
                  /> */}
                  {/* <CustomVideoPreviewer
                    path="https://videos.pexels.com/video-files/15465878/15465878-hd_1080_1920_30fps.mp4"
                    width={2423}
                    height={2600}
                  /> */}
                  {!!greetingCard ? (
                    greetingCard?.categoryName == "upload_your_own" ? (
                      <FreezedCardCanvas />
                    ) : greetingCard?.templateCardfileType == "image" ? (
                      <CustomImagePreviewer
                        src={greetingCard?.templateCardfile || ""}
                        width={2423}
                        height={2600}
                        page="card_template"
                      />
                    ) : (
                      <CustomVideoPreviewer
                        src={greetingCard?.templateCardfile || ""}
                        width={2423}
                        height={2600}
                        page="card_template"
                      />
                    )
                  ) : null}
                </Box>
              </Box>
            </Box>

            <Box className="backcardDesign">
              {/* <Image src={backCard} width={2403} height={2484} alt="no image" /> */}
              {!!envelopeImage && (
                <Image
                  src={`${
                    process.env.NEXT_APP_BASE_URL +
                    "/uploads/envelope/" +
                    envelopeImage
                  }`}
                  width={2403}
                  height={2484}
                  alt="no image"
                />
              )}
              {!!linerImage && (
                <Image
                  className="custom_cardBack"
                  src={`${
                    process.env.NEXT_APP_BASE_URL +
                    "/uploads/liner/" +
                    linerImage
                  }`}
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

export default memo(CustomCardEnvelopeBackground);
