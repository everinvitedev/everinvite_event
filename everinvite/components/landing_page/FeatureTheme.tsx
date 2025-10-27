import { useFeaturedThemeList } from "@/hooks/react-query/react-hooks/landingPage.hook";
import assest from "@/json/assest";
import { encryptID } from "@/lib/functions/_helpers.lib";
import { FeatureThemeWrapper } from "@/styles/StyledComponents/FeatureThemeWrapper";
import { Skeleton, Typography } from "@mui/material";
import { Box, Container } from "@mui/system";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import CustomImagePreviewer from "../custom-image-previewer";

import { useAppSelector } from "@/hooks/redux/useAppSelector";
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
import CustomVideoPreviewer from "../custom-video-previewer";

export const featureCardData = [
  {
    img: assest.baby,
    name: "Baby shower"
  },
  {
    img: assest.birthday,
    name: "Kids birthday themes"
  },
  {
    img: assest.woman,
    name: "Party themes"
  },
  {
    img: assest.navRatri,
    name: "Wedding themes"
  },
  {
    img: assest.deliciusFood,
    name: "Lunch/Dinner parties"
  }
];

const settings = {
  dots: false,
  infinite: false,
  speed: 1000,
  arrows: false,
  slidesToShow: 5,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1199,
      settings: {
        arrows: false,
        slidesToShow: 4,
        dots: true
      }
    },
    {
      breakpoint: 899,
      settings: {
        arrows: false,
        slidesToShow: 3,
        dots: true
      }
    },
    {
      breakpoint: 599,
      settings: {
        arrows: false,
        slidesToShow: 2,
        dots: true
      }
    },
    {
      breakpoint: 374,
      settings: {
        arrows: false,
        slidesToShow: 1,
        dots: true
      }
    }
  ]
};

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

const FeatureTheme = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { type } = useAppSelector((state) => state.userSlice);

  const { data: featuredThemeListData, isLoading } = useFeaturedThemeList();
  console.log("featuredThemeListData=============", featuredThemeListData);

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

  const handleRedirection = (_id = "", slug = "", type = "") => {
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
    <FeatureThemeWrapper>
      {!isLoading ? (
        !!featuredThemeListData &&
        featuredThemeListData?.length > 0 && (
          <Container fixed>
            <Typography variant="h2" className="featureText">
              Featured Template
            </Typography>
            <Slider {...settings}>
              {featuredThemeListData?.map((item: any, index: number) => (
                <Box
                  className="Sliding"
                  key={`sliding_${index + 1}`}
                  onClick={() =>
                    handleRedirection(item?._id, item?.slug, item?.type)
                  }
                >
                  <Box className="slideContent">
                    <figure className="slidCntImg">
                      {item?.thumbnail_upload_type == "image" ? (
                        <CustomImagePreviewer
                          // src={item?.file || assest?.uploadYourOwnDefaultImage}
                          src={
                            item?.thumbnail_image ||
                            assest?.uploadYourOwnDefaultImage
                          }
                          // alt,
                          width={212}
                          height={212}
                          page="card_template"
                          isStatic={!item?.file}
                        />
                      ) : (
                        <CustomVideoPreviewer
                          src={
                            item?.thumbnail_image ||
                            assest?.uploadYourOwnDefaultImage
                          }
                          width={2423}
                          height={2600}
                          page="card_template"
                          className="videopreviousCustm"
                        />
                      )}
                      {/* <CustomImagePreviewer
                        src={item?.file || assest?.uploadYourOwnDefaultImage}
                        // alt,
                        width={212}
                        height={212}
                        page="card_template"
                        isStatic={!item?.file}
                      /> */}
                    </figure>
                    <Typography className="cardName">
                      {item?.title || ""}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Slider>
          </Container>
        )
      ) : (
        <Container fixed>
          <Typography
            variant="h2"
            className="featureText"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <Skeleton variant="text" width="25%" />
          </Typography>
          <Slider {...settings}>
            {[1, 2, 3, 4, 5, 6].map((item: any, index: number) => (
              <Box className="Sliding" key={`sliding_${index + 1}`}>
                <Box className="slideContent">
                  <Skeleton
                    variant="rounded"
                    width={200}
                    height={200}
                    style={{
                      border: "0px",
                      borderRadius: "25%"
                    }}
                  />
                  <Typography
                    className="cardName"
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center"
                    }}
                  >
                    <Skeleton variant="text" width="50%" />
                  </Typography>
                </Box>
              </Box>
            ))}
          </Slider>
        </Container>
      )}
    </FeatureThemeWrapper>
  );
};

export default FeatureTheme;
