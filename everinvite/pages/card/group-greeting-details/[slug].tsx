import { getGroupGreetingsCardDetails } from "@/api/functions/user.api";
import FreezedEnvelopeFront from "@/components/card-templates/common/components/freezed-envelope-front";
import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import CustomSeo from "@/components/CustomSeo/CustomSeo";
import FreezedCardCanvas from "@/components/group-greeting-card-editor/components/freezed-card-canvas";
import { useGroupGreetingCardDetails } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { decryptID } from "@/lib/functions/_helpers.lib";
import { CanvasCompStyled } from "@/styles/StyledComponents/CanvasCompStyled";
import { CardAnimStyled } from "@/styles/StyledComponents/CardAnimStyled";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { CardFlipSecOnePageStyled } from "@/styles/StyledComponents/CardFlipSecOnePageStyled";
import { GreetingsEditorStyled } from "@/styles/StyledComponents/GreetingsEditorStyled";
import { GreetingsWrapStyled } from "@/styles/StyledComponents/GreetingsWrapStyled";
import ArrowNextIcon from "@/ui/Icons/ArrowNextIcon";
import ArrowPrevIcon from "@/ui/Icons/ArrowPrevIcon";
import PlayIcon from "@/ui/Icons/PlayIcon";
import {
  Box,
  Button,
  Stack,
  Theme,
  Typography,
  useMediaQuery
} from "@mui/material";
import gsap from "gsap";
import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import { useRouter } from "next/router";
import { useEffect, useMemo, useRef, useState } from "react";
import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { EffectCards, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const GroupGreetingDetailsPage = ({
  data: pageProps
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const swiperRef = useRef<any>(null);

  const router = useRouter();
  const [isFlipped, setIsFlipped] = useState(false);
  const [{ template_id, card_envelope_is, host_id }, setGroupGreetingsId] =
    useState<any>({});
  const [allEditorsDataList, setAllEditorsDataList] = useState<any>(null);

  const { userData }: any = useAppSelector((s) => s.userSlice);

  const { data: greentingCardTemplateDetailsData, isLoading } =
    useGroupGreetingCardDetails(
      template_id,
      card_envelope_is,

      !!template_id && !!card_envelope_is,
      1,
      10,
      host_id
    );

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    swiperRef.current?.slideTo(0);
  };

  const swipperNextHandler = () => {
    if (swiperRef.current) {
      swiperRef.current?.slideNext();
    }
  };

  const swipperPrevHandler = () => {
    if (swiperRef.current) {
      swiperRef.current?.slidePrev();
    }
  };

  const isSmallScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down(1200)
  );

  const {
    file,
    upload_type,
    card_sending_date,
    envelope_image,
    envelope_color,
    image,
    liner_image,
    stamp_image,
    background_data,
    hostId,
    allEditorsId,
    allRecipientNames,
    card_envelope_id,
    all_editor_data,
    catagoryName,
    uploadYourOwnFile,
    file_style,
    envelope_sticker_data,
    background_color
  } = useMemo(() => {
    const {
      file,
      upload_type,
      booking_data,
      envelope_data,
      seal_data,
      liner_data,
      stamp_data,
      background_data,
      host_editor_data,
      all_editor_data,
      recipient_data,
      card_envelope_data,
      category_data,
      upload_your_own_data,
      envelope_sticker_data,
      background_color
    } = greentingCardTemplateDetailsData || {};
    const { card_sending_date } = booking_data || {};
    const { envelope_image, envelope_color } = envelope_data || {};
    const { image } = seal_data || {};
    const { liner_image } = liner_data || {};
    const { stamp_image } = stamp_data || {};
    const { _id: card_envelope_id } = card_envelope_data || {};
    const { editor_id: hostId } = host_editor_data || {};
    const { title: catagoryName } = category_data || {};
    const { file: uploadYourOwnFile, file_style } = upload_your_own_data || {};

    const allEditorsId =
      !!all_editor_data && all_editor_data?.length > 0
        ? all_editor_data?.map((_editor: any) => _editor?.editor_id)
        : [];

    const allRecipientNames =
      !!recipient_data && recipient_data?.length > 0
        ? recipient_data?.map((_recipient: any) => _recipient.name)
        : [];

    return {
      file,
      upload_type,
      card_sending_date,
      envelope_image,
      envelope_color,
      image,
      liner_image,
      stamp_image,
      background_data,
      hostId,
      allEditorsId,
      allRecipientNames,
      card_envelope_id,
      all_editor_data,
      catagoryName,
      uploadYourOwnFile,
      file_style,
      envelope_sticker_data,
      background_color
    };
  }, [greentingCardTemplateDetailsData]);

  const stickerPosition = useMemo(() => {
    const pasedStickerPositionList =
      !!envelope_sticker_data && envelope_sticker_data?.length > 0
        ? envelope_sticker_data?.map((_sticker: any) => {
            const { sticker_position, ...rest } = _sticker;
            return sticker_position ? JSON.parse(sticker_position || "") : [];
          })
        : [];
    return pasedStickerPositionList;
  }, [envelope_sticker_data]);

  useEffect(() => {
    // const token = getCookie("everInvite_token");
    // if (token) {
    // const [template_id, card_envelope_is]: any = router.query.params || [];
    const { slug }: any = router.query || { slug: "" };
    if (slug) {
      const decodedSlug = decryptID(slug);
      const [template_id, multiple_card_envelope_id, host_id] = decodedSlug
        ? decodedSlug?.split("/")
        : [];
      console.log("slug------------------------", {
        template_id,
        multiple_card_envelope_id,
        host_id
      });
      setGroupGreetingsId({
        template_id,
        card_envelope_is: multiple_card_envelope_id,
        host_id
      });
    } else {
      setGroupGreetingsId({
        template_id: "",
        card_envelope_is: "",
        host_id: ""
      });
    }
    // } else {
    // }
  }, [userData, router]);

  useEffect(() => {
    if (!!all_editor_data && all_editor_data?.length > 0) {
      setAllEditorsDataList(all_editor_data);
    }
  }, [all_editor_data]);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    // Calculate initial gap once
    const calculateInitialGap = () => {
      const boxAnimateFourBottomIn = document.querySelector(
        ".boxAnimateFourBottomIn"
      );
      const boxAnimateFourTop = document.querySelector(".boxAnimateFourTop");
      let gap = 0;

      if (boxAnimateFourBottomIn && boxAnimateFourTop) {
        const bottomRight =
          boxAnimateFourBottomIn.getBoundingClientRect().right;
        const topRight = boxAnimateFourTop.getBoundingClientRect().right;
        gap = topRight - bottomRight;
      }

      return gap;
    };

    const initializeAnimation = () => {
      // Ensure elements exist before setting properties
      const swiperBoxes = document.querySelectorAll(".swiperBoxes");
      const swiperNavWrap = document.querySelectorAll(".swiper_nav_wrap");

      gsap.set(".stepWrapFlip", {
        transformStyle: "preserve-3d",
        perspective: 1000
      });

      // Set initial opacity for swiper elements
      if (swiperBoxes.length) {
        swiperBoxes.forEach((el) => gsap.set(el, { opacity: 0 }));
      }
      if (swiperNavWrap.length) {
        swiperNavWrap.forEach((el) => gsap.set(el, { opacity: 0 }));
      }

      gsap.set(".GreeteingsEditWrp,.flipCardSecRtt", {
        overflow: "inherit"
      });
      gsap.set(".greetingsCard", {
        overflow: "hidden"
      });

      gsap.set(".boxanimateSecStep1, .boxanimateSecStep3", {
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden"
      });
      gsap.set(".boxanimateSecStep3", { rotateY: 180 });
    };

    // Add a small delay to ensure DOM is fully loaded
    const initializationTimeout = setTimeout(() => {
      // Calculate gap only once
      const initialGap = calculateInitialGap();
      initializeAnimation();

      const timeline = gsap.timeline({ paused: true });

      timeline
        .to(".stepWrapFlip", {
          duration: 1.2,
          delay: 2,
          rotateY: 180,
          ease: "power2.inOut"
        })
        .to(
          ".boxanimateSecStep1",
          { opacity: 0, duration: 1, ease: "power2.inOut" },
          "-=1"
        )
        .to(
          ".boxanimateSecStep4",
          {
            opacity: 1,
            visibility: "visible",
            duration: 1,
            ease: "power2.inOut"
          },
          "-=0.5"
        )
        .to(".boxanimateSecStep4", {
          clipPath:
            "polygon(36% 0%, 64% 0%, 100% 38%, 100% 70%, 100% 100%, 0 100%, 0% 70%, 0 38%)",
          ease: "power2.inOut",
          duration: 1
        })
        .to(".boxanimateSecStep4", { clipPath: "inherit" })
        .to(
          ".stepWrapFlip",
          {
            opacity: 0,
            duration: 0.3
          },
          "-=1"
        )
        .to(".boxAnimateFourBottomIn", {
          y: 0,
          duration: 1,
          ease: "power2.inOut"
        })
        .to(
          ".boxAnimateFourBtm,.boxAnimateFourTopIn",
          {
            yPercent: 50,
            duration: 1,
            ease: "power2.inOut"
          },
          "-=1"
        )
        .to(
          ".boxAnimateFourTopIn",
          {
            opacity: 0,
            duration: 1,
            ease: "power2.inOut"
          },
          "-=0.4"
        )
        .to(
          ".boxAnimateFourBottomIn",
          {
            x: initialGap, // Use the initial, pre-calculated gap
            duration: 1,
            ease: "power2.inOut"
          },
          "-=0.8"
        )
        .to(
          ".boxAnimateFourBtm,.boxAnimateFourTopIn",
          {
            yPercent: 0,
            duration: 1,
            x: isSmallScreen ? -60 : -120,
            scale: 0.8,
            ease: "power2.inOut"
          },
          "-=0.8"
        )
        .to(
          ".boxanimateSecStep4 .boxFourInner,.boxAnimateFourBottomInBack",
          {
            overflow: "inherit"
          },
          "-=0.8"
        )
        .to(".swiperBoxes", {
          opacity: 1,
          duration: 0.5
        })
        .to(".swiper_nav_wrap", {
          opacity: 1,
          duration: 0.5
        })
        .to(".boxAnimateFourBottomIn", {
          zIndex: 2
        })
        .to(".flipcardBtnWrps", {
          opacity: 1,
          duration: 1
        });

      timeline.play();

      // Handle resize and orientation change
      const handleResize = () => {
        // Re-initialize animation, but preserve opacity
        initializeAnimation();

        const boxAnimateFourBottomIn = document.querySelector(
          ".boxAnimateFourBottomIn"
        );
        if (boxAnimateFourBottomIn) {
          gsap.to(boxAnimateFourBottomIn, {
            x: initialGap, // Always use the initial gap
            ease: "power2.inOut"
          });
        }

        // Ensure swiperBoxes and swiper_nav_wrap remain at opacity 1
        gsap.to(".swiperBoxes", {
          opacity: 1,
          duration: 0.3,
          stagger: 0.5,
          ease: "power2.inOut"
        });

        gsap.to(".swiper_nav_wrap", {
          opacity: 1,
          duration: 0.3
        });
      };

      // Add event listeners for resize and orientation change
      window.addEventListener("resize", handleResize);
      window.addEventListener("orientationchange", handleResize);

      const flipCardButton = document.querySelector(".replaybtnMain");
      const handleReplay = () => {
        timeline.kill();
        initializeAnimation();
        timeline.play(0);
      };
      flipCardButton?.addEventListener("click", handleReplay);

      // Cleanup all event listeners and timeout
      return () => {
        clearTimeout(initializationTimeout);
        flipCardButton?.removeEventListener("click", handleReplay);
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("orientationchange", handleResize);
        timeline.kill();
      };
    }, 100); // Small delay to ensure DOM is ready

    // Return cleanup for the outer useEffect
    return () => {
      clearTimeout(initializationTimeout);
    };
  }, [isLoading, isSmallScreen]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      console.log("Delayed: Adding class");
      document.body.classList.add("overflow-hide-body");
    }, 0); // Delay to ensure DOM is ready

    return () => {
      clearTimeout(timeout);
      console.log("Unmount: Removing class");
      document.body.classList.remove("overflow-hide-body");
    };
  }, []);

  console.log(
    "greentingCardTemplateDetailsData------------------------------------------",
    background_color
  );

  return (
    <>
      <CustomSeo
        pageName={pageProps?.seo_details.seo_meta_title || ""}
        pageDescription={pageProps?.seo_details.seo_meta_description || ""}
      />
      <CardFlipSecOnePageStyled>
        <Box className="greeting_editor_wrap">
          <Box
            className="onlycardWrapper with_padding onlycardWrapper_stack multiEditorsCard"
            sx={{
              ...(background_data
                ? background_data?.color
                  ? { backgroundColor: background_data?.color }
                  : !!background_data?.texture_data &&
                    !!background_data?.texture_data?.texture_image
                  ? {
                      background: `url(${`${process.env.NEXT_APP_BASE_URL}/uploads/texture/${background_data?.texture_data?.texture_image}`}) no-repeat 0 0`,
                      backgroundSize: "cover"
                    }
                  : {}
                : { background: background_color })
            }}
          >
            <Box className="greeting_editor_left">
              <CardDesignStyled>
                <Box className="flipCardDesignOtr filInputSec fileCardReplay flipCardDesignOtr_greeting_editor flipCardDesignOtr_greeting_editor_swiper fullwrapper">
                  <Box className="flipCardDesign grpDetails">
                    <Box className="flipcardBtnWrps cardreplay" />

                    <GreetingsWrapStyled>
                      <Box className="greetingOuterSec">
                        <GreetingsEditorStyled>
                          <Box className="GreeteingsEditWrp nopddngMbl">
                            <Box className="flipCardSec empty full grettingsfirst">
                              <Box className="flipCardSecRtt">
                                <Box className="flipCardSecRttInr">
                                  <CardDesignStyled>
                                    <CardAnimStyled>
                                      <Box
                                        className="flipCardDesignOtr"
                                        sx={{ textAlign: "center" }}
                                      >
                                        <Box className="flipCardDesign singlepg new">
                                          <Box className="flipcardBtnWrps npgapRt replaybtn">
                                            {/* <Button
                                              className="btnsecCardInnr flipcardBtn"
                                              onClick={handleFlip}
                                            >
                                              <i className="iconflip">
                                                <FlipIcon />
                                              </i>{" "}
                                              Flip Card
                                            </Button> */}
                                            <Button
                                              className="btnsecCardInnr replaybtnMain flipcardBtn"
                                              onClick={() =>
                                                swiperRef.current &&
                                                swiperRef.current?.slideTo(0)
                                              }
                                            >
                                              <i className="iconflip">
                                                <PlayIcon />
                                              </i>{" "}
                                              Replay
                                            </Button>
                                          </Box>
                                          <Box className="boxanimateSec">
                                            <Box className="boxanimateSecOtr">
                                              <Box className="boxanimateSecStep2">
                                                {!!envelope_image && (
                                                  <CustomImagePreviewer
                                                    className="custom_cardFrontsc"
                                                    src={envelope_image || ""}
                                                    width={2403}
                                                    height={2484}
                                                    page="card_envelope"
                                                    alt="no image envelope"
                                                  />
                                                )}
                                              </Box>
                                              <Box className="stepWrapFlip">
                                                <Box className="boxanimateSecStep1 stepperBannerCmn">
                                                  <Box className="boxCanvasSc">
                                                    <Box className="boxCanvasScInner">
                                                      <CanvasCompStyled className="canvasEaselStyld">
                                                        <Box
                                                          className="canvas_easel"
                                                          sx={{
                                                            backgroundColor:
                                                              envelope_color ||
                                                              ""
                                                          }}
                                                        >
                                                          {stickerPosition?.length >
                                                            0 && (
                                                            <FreezedEnvelopeFront
                                                              _stickerPosistion={
                                                                stickerPosition
                                                              }
                                                              _envelopeColor={
                                                                envelope_color
                                                              }
                                                            />
                                                          )}
                                                        </Box>
                                                      </CanvasCompStyled>

                                                      {!!stamp_image && (
                                                        <Box className="cab_sub_box">
                                                          <img
                                                            src={`${`${process.env.NEXT_APP_BASE_URL}/uploads/stamp/${stamp_image}`}`}
                                                            alt=""
                                                            width={82}
                                                            height={52}
                                                          />
                                                        </Box>
                                                      )}
                                                    </Box>
                                                  </Box>
                                                </Box>

                                                <Box className="boxanimateSecStep3">
                                                  {!!image && (
                                                    <CustomImagePreviewer
                                                      className="custom_cardFrontsc seal_image"
                                                      src={image || ""}
                                                      width={2403}
                                                      height={2484}
                                                      page="card_seal"
                                                      alt="no image envelope"
                                                    />
                                                  )}
                                                  <Box className="boxStepthreeTop">
                                                    {!!envelope_image && (
                                                      <CustomImagePreviewer
                                                        className="custom_cardFrontsc"
                                                        src={
                                                          envelope_image || ""
                                                        }
                                                        width={2403}
                                                        height={2484}
                                                        page="card_envelope"
                                                        alt="no image envelope"
                                                      />
                                                    )}
                                                  </Box>
                                                  <Box className="boxStepthreeBtm">
                                                    {!!envelope_image && (
                                                      <CustomImagePreviewer
                                                        className="custom_cardFrontsc"
                                                        src={
                                                          envelope_image || ""
                                                        }
                                                        width={2403}
                                                        height={2484}
                                                        page="card_envelope"
                                                        alt="no image envelope"
                                                      />
                                                    )}
                                                  </Box>
                                                </Box>
                                              </Box>
                                              <Box className="boxanimateSecStep4">
                                                <Box className="boxAnimateFourTop boxFourInner">
                                                  <Box className="boxAnimateFourTopIn">
                                                    {!!envelope_image && (
                                                      <CustomImagePreviewer
                                                        className="custom_cardFrontsc"
                                                        src={
                                                          envelope_image || ""
                                                        }
                                                        width={2403}
                                                        height={2484}
                                                        page="card_envelope"
                                                        alt="no image envelope"
                                                      />
                                                    )}
                                                  </Box>
                                                  <Box className="boxAnimateFourBottomIn">
                                                    <Box className="boxAnimateFourBottomInMain flipped">
                                                      <Box className="boxAnimateFourBottomInFront">
                                                        {catagoryName ==
                                                        "Upload Your Own" ? (
                                                          <FreezedCardCanvas
                                                            file={
                                                              uploadYourOwnFile
                                                            }
                                                            fileStyle={
                                                              file_style
                                                            }
                                                          />
                                                        ) : upload_type ==
                                                          "image" ? (
                                                          <CustomImagePreviewer
                                                            src={file || ""}
                                                            width={2423}
                                                            height={2600}
                                                            page="card_template"
                                                          />
                                                        ) : (
                                                          <CustomVideoPreviewer
                                                            src={file || ""}
                                                            width={2423}
                                                            height={2600}
                                                            page="card_template"
                                                            className="backWrappHeadMainAllPs"
                                                          />
                                                        )}
                                                      </Box>
                                                      <Box className="boxAnimateFourBottomInBack swiperSc">
                                                        <Box className="front_slider_wrapper">
                                                          {!!allEditorsDataList &&
                                                            allEditorsDataList?.length >
                                                              0 && (
                                                              <Stack className="swiper_nav_wrap">
                                                                <Button
                                                                  className="swiper_nav prev"
                                                                  onClick={
                                                                    swipperPrevHandler
                                                                  }
                                                                >
                                                                  <i>
                                                                    <ArrowPrevIcon />
                                                                  </i>
                                                                  <span>
                                                                    Prev
                                                                  </span>
                                                                </Button>
                                                                <Button
                                                                  className="swiper_nav next"
                                                                  onClick={
                                                                    swipperNextHandler
                                                                  }
                                                                >
                                                                  <span>
                                                                    Next
                                                                  </span>
                                                                  <i>
                                                                    <ArrowNextIcon />
                                                                  </i>
                                                                </Button>
                                                              </Stack>
                                                            )}

                                                          <Swiper
                                                            effect="cards"
                                                            grabCursor
                                                            modules={[
                                                              EffectCards,
                                                              Navigation
                                                            ]}
                                                            className="mySwiper"
                                                            navigation
                                                            breakpoints={{
                                                              320: {
                                                                width: 320,
                                                                slidesPerView: 1
                                                              },
                                                              768: {
                                                                width: 768,
                                                                slidesPerView: 1 // Ensure only 1 slide is visible on medium screens
                                                              },
                                                              1024: {
                                                                slidesPerView: 1 // Ensure only 1 slide is visible on large screens
                                                              }
                                                            }}
                                                            allowTouchMove={
                                                              false
                                                            }
                                                            onSwiper={(
                                                              swiper
                                                            ) =>
                                                              (swiperRef.current =
                                                                swiper)
                                                            }
                                                          >
                                                            <SwiperSlide>
                                                              <Box className="backWrappHeadMainImage backWrappHeadMainAllPs swiperMainCardInr">
                                                                {catagoryName ==
                                                                "Upload Your Own" ? (
                                                                  <FreezedCardCanvas
                                                                    file={
                                                                      uploadYourOwnFile
                                                                    }
                                                                    fileStyle={
                                                                      file_style
                                                                    }
                                                                  />
                                                                ) : upload_type ==
                                                                  "image" ? (
                                                                  <CustomImagePreviewer
                                                                    src={
                                                                      file || ""
                                                                    }
                                                                    width={2423}
                                                                    height={
                                                                      2600
                                                                    }
                                                                    page="card_template"
                                                                  />
                                                                ) : (
                                                                  <CustomVideoPreviewer
                                                                    src={
                                                                      file || ""
                                                                    }
                                                                    width={2423}
                                                                    height={
                                                                      2600
                                                                    }
                                                                    page="card_template"
                                                                  />
                                                                )}
                                                              </Box>
                                                            </SwiperSlide>
                                                            {!!allEditorsDataList &&
                                                              allEditorsDataList?.map(
                                                                (
                                                                  _editorData: any,
                                                                  index: number
                                                                ) => {
                                                                  const {
                                                                    message,
                                                                    message_style,
                                                                    sticker_img,
                                                                    image,
                                                                    signature,
                                                                    text_color
                                                                  } =
                                                                    _editorData ||
                                                                    {};
                                                                  return (
                                                                    <SwiperSlide className="swiperBoxes">
                                                                      <Box className="backWrappHeadMain">
                                                                        <Box className="customisedMsgWrapr">
                                                                          <Box className="customisedBackTxt customisedBackTxt_large customisedBackTxt_medium customisedBackTxt_medium_two">
                                                                            <pre>
                                                                              <Typography
                                                                                variant="body1"
                                                                                sx={{
                                                                                  fontFamily:
                                                                                    message_style,
                                                                                  transition:
                                                                                    "font-family 0.3s ease",
                                                                                  ...(text_color
                                                                                    ? {
                                                                                        color: `${text_color} !important`
                                                                                      }
                                                                                    : {})
                                                                                }}
                                                                              >
                                                                                {
                                                                                  message
                                                                                }
                                                                              </Typography>
                                                                            </pre>
                                                                          </Box>
                                                                        </Box>
                                                                        <Stack
                                                                          direction="row"
                                                                          className="custom_uploads_wrapper"
                                                                          flexWrap="wrap"
                                                                          justifyContent="space-between"
                                                                        >
                                                                          <Box className="upload_div full textarea_wrap textarea_wrap_small">
                                                                            <Box className="inner_textarea">
                                                                              <Typography
                                                                                sx={{
                                                                                  ...(signature
                                                                                    ? {
                                                                                        fontFamily:
                                                                                          "Great Vibes"
                                                                                      }
                                                                                    : {})
                                                                                }}
                                                                              >
                                                                                {signature ||
                                                                                  "Add Signature"}
                                                                              </Typography>
                                                                            </Box>
                                                                          </Box>
                                                                        </Stack>
                                                                      </Box>
                                                                    </SwiperSlide>
                                                                  );
                                                                }
                                                              )}
                                                          </Swiper>
                                                        </Box>
                                                      </Box>
                                                    </Box>
                                                  </Box>
                                                </Box>
                                                <Box className="boxAnimateFourBtm boxFourInner">
                                                  {!!envelope_image && (
                                                    <CustomImagePreviewer
                                                      className="custom_cardFrontsc"
                                                      src={envelope_image || ""}
                                                      width={2403}
                                                      height={2484}
                                                      page="card_envelope"
                                                      alt="no image envelope"
                                                    />
                                                  )}
                                                  {!!liner_image && (
                                                    <CustomImagePreviewer
                                                      className="animateFourLayer"
                                                      src={liner_image || ""}
                                                      width={2000}
                                                      height={2000}
                                                      page="card_liner"
                                                      alt="no image envelope"
                                                    />
                                                  )}
                                                </Box>
                                              </Box>
                                            </Box>
                                          </Box>
                                        </Box>
                                      </Box>
                                    </CardAnimStyled>
                                  </CardDesignStyled>
                                </Box>
                              </Box>
                            </Box>
                          </Box>
                        </GreetingsEditorStyled>
                      </Box>
                    </GreetingsWrapStyled>
                  </Box>
                </Box>
              </CardDesignStyled>
            </Box>
          </Box>
        </Box>
      </CardFlipSecOnePageStyled>
    </>
  );
};

export default GroupGreetingDetailsPage;

export const getServerSideProps = async (
  context: GetServerSidePropsContext
) => {
  try {
    // const { query, resolvedUrl }: any = context;
    // let template_id = "";

    // if (
    //   !!query &&
    //   !!query?.params &&
    //   query?.params?.length == 2 &&
    //   !!query?.params[1]
    // ) {
    //   template_id = decryptID(query?.params[1] || "");
    // }

    const { slug }: any = context.query || { slug: "" };
    let template_id = "";
    let multiple_card_envelope_id = "";
    let host_id = "";
    if (slug) {
      const decodedSlug = decryptID(slug);
      [template_id, multiple_card_envelope_id, host_id] = decodedSlug
        ? decodedSlug?.split("/")
        : [];
      console.log("slug------------------------", {
        template_id,
        multiple_card_envelope_id,
        host_id
      });
    }

    // recipientGetsGreetingsCard
    const response = await getGroupGreetingsCardDetails(
      template_id,
      multiple_card_envelope_id,
      1,
      10,
      host_id
    );

    const { title, description, thumbnail_image } = response?.data?.data || {};

    return {
      props: {
        data: {
          seo_details: {
            seo_canonical_url: `${process.env.NEXT_APP_BASE_URL}${
              context?.resolvedUrl || ""
            }`,
            seo_meta_description: description || "",
            seo_meta_keyword: title || "",
            seo_meta_title: title || "",
            seo_og_description: description || "",
            seo_og_graph_image: `${
              process.env.NEXT_APP_BASE_URL
            }/uploads/card_template/${thumbnail_image || ""}`,
            seo_og_title: title || "",
            seo_page_name: title || "",
            seo_page_url: `${process.env.NEXT_APP_BASE_URL}${
              context?.resolvedUrl || ""
            }`
          }
        }
      }
    };
  } catch (error) {
    console.log(error);

    return {
      props: {
        data: null,
        error: "Failed to load about us."
      }
    };
  }
};
