import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { Box, Button } from "@mui/material";
// import Image from "next/image";
import { memo, useEffect, useMemo, useState } from "react";

import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { useAppSelector } from "@/hooks/redux/useAppSelector";

import { Stack, useMediaQuery } from "@mui/system";
// import TextEditor from "./text-editor";
import CustomImagePreviewer from "@/components/custom-image-previewer";
import { CanvasCompStyled } from "@/styles/StyledComponents/CanvasCompStyled";
import { CardAnimStyled } from "@/styles/StyledComponents/CardAnimStyled";
import PlayIcon from "@/ui/Icons/PlayIcon";
import gsap from "gsap";
import dynamic from "next/dynamic";
import FreezedEnvelopeFront from "../common/components/freezed-envelope-front";
import FreezedTemplateCardCanvas from "../common/components/freezed-template-card-canvas";

const CustomMap = dynamic(() => import("@/components/custom-map"), {
  ssr: false
});

const fontsList = [
  "Arial",
  "Aboreto",
  "Abril Fatface",
  "Alex Brush",
  "Allura",
  "Arvo",
  "Bangers",
  "Barlow Semi Condensed",
  "Bodoni Moda SC",
  "Bungee",
  "Bungee Inline",
  "Bungee Shade",
  "Calistoga",
  "Chelsea Market",
  "Chewy",
  "Dancing Script",
  "Fjalla One",
  "Glegoo",
  "Gloock",
  "Gorditas",
  "Graduate",
  "Gwendolyn",
  "IBM Plex Mono",
  "IBM Plex Sans",
  "Josefin Sans",
  "Judson",
  "Lilita One",
  "Merienda",
  "Montaga",
  "MonteCarlo",
  "Montez",
  "Montserrat Subrayada",
  "Montserrat Underline",
  "Montserrat",
  "New Amsterdam",
  "New Rocker",
  "Nova Cut",
  "Pacifico",
  "Permanent Marker",
  "Pinyon Script",
  "Playball",
  "Playfair",
  "Playwrite NZ",
  "Poppins",
  "Quicksand",
  "Roboto",
  "Rye",
  "Sansita",
  "Sarala",
  "Sen",
  "Send Flowers",
  "Shrikhand",
  "Sigmar",
  "Sigmar One",
  "Silkscreen",
  "Smokum",
  "Sniglet",
  "Spectral",
  "Spicy Rice",
  "Suez One",
  "UnifrakturCook",
  "Vesper Libre",
  "Vollkorn",
  "Zen Loop"
];

const InvitationTemplateCardPreview = ({
  isAutoAnimationInactive = false
}: any) => {
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );

  const [loadedFonts, setLoadedFonts] = useState<string[]>([]);

  const {
    envelopeId,
    envelopeColor,
    envelopeImage,
    sealId,
    sealImage,
    linerId,
    linerImage,
    stampImage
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
        liner,
        stamp
      } = cardTemplateDetails?.envelope || {};
      const { _id: sealId, image: sealImage } = seal || {};
      const { _id: linerId, image: linerImage } = liner || {};
      const { image: stampImage } = stamp || {};
      return {
        envelopeId,
        envelopeColor,
        envelopeImage,
        sealId,
        sealImage,
        linerId,
        linerImage,
        stampImage
      };
    } else {
      return {
        envelopeId: "",
        envelopeColor: "",
        envelopeImage: "",
        sealId: "",
        sealImage: "",
        linerId: "",
        linerImage: "",
        stampImage: ""
      };
    }
  }, [cardTemplateDetails]);

  const renderAppliedFontsInTransparent = useMemo(() => {
    const cardTextArray =
      !!cardTemplateDetails &&
      cardTemplateDetails?.card_text &&
      cardTemplateDetails?.card_text?.length > 0
        ? cardTemplateDetails?.card_text
        : [];
    if (cardTextArray?.length > 0) {
      const getFontList = Array.from(
        new Set(cardTextArray?.map((_textObj: any) => _textObj?.fontFamily))
      );
      return (
        <div style={{ position: "relative", zIndex: -99 }}>
          <span
            style={{
              fontFamily: "Arial",
              transition: "font-family 0.3s ease",
              fontSize: "1px",
              opacity: 0
            }}
          >
            Arial
          </span>
          {!!getFontList &&
            getFontList?.length > 0 &&
            getFontList?.map((_i: any) => (
              <span
                style={{
                  fontFamily: _i,
                  transition: "font-family 0.3s ease",
                  fontSize: "1px",
                  opacity: 0
                }}
              >
                {_i}
              </span>
            ))}
        </div>
      );
    }
  }, [cardTemplateDetails]);

  useEffect(() => {
    // Wait for the document fonts to be ready
    document.fonts.ready
      .then(() => {
        const successfullyLoadedFonts = fontsList.filter((font) =>
          document.fonts.check(`1em ${font}`)
        );
        setLoadedFonts(successfullyLoadedFonts);
      })
      .catch((error) => {
        console.error("An error occurred while loading fonts:", error);
        setLoadedFonts(["Arial"]);
      });
  }, []);

  const isSmallScreen = useMediaQuery("(max-width: 899px)");
  // useEffect(() => {
  //   const initializeAnimation = () => {
  //     // gsap.set(".seal_image", { display: "none" });

  //     gsap.set(".stepWrapFlip", {
  //       transformStyle: "preserve-3d",
  //       perspective: 1000
  //     });
  //     gsap.set(".GreeteingsEditWrp,.flipCardSecRtt", {
  //       overflow: "inherit"
  //     });
  //     gsap.set(".greetingsCard", {
  //       overflow: "hidden"
  //     });

  //     gsap.set(".boxanimateSecStep1, .boxanimateSecStep3", {
  //       backfaceVisibility: "hidden",
  //       WebkitBackfaceVisibility: "hidden"
  //     });
  //     gsap.set(".boxanimateSecStep3", { rotateY: 180 });
  //     const boxAnimateFourBottomIn = document.querySelector(
  //       ".boxAnimateFourBottomIn"
  //     );
  //     const boxAnimateFourTop = document.querySelector(".boxAnimateFourTop");
  //     let gap = 0;
  //     if (boxAnimateFourBottomIn && boxAnimateFourTop) {
  //       const bottomRight =
  //         boxAnimateFourBottomIn.getBoundingClientRect().right;
  //       const topRight = boxAnimateFourTop.getBoundingClientRect().right;
  //       gap = topRight - bottomRight;
  //     }
  //     return gap;
  //   };
  //   let gap = initializeAnimation();
  //   const timeline = gsap.timeline({ paused: true });
  //   timeline
  //     .to(".stepWrapFlip", {
  //       duration: 1.2,
  //       delay: 1,
  //       rotateY: 180,
  //       ease: "power2.inOut"
  //     })
  //     .to(
  //       ".boxanimateSecStep1",
  //       { opacity: 0, duration: 1, ease: "power2.inOut" },
  //       "-=1"
  //     )
  //     .to(
  //       ".boxanimateSecStep4",
  //       {
  //         opacity: 1,
  //         visibility: "visible",
  //         duration: 1,
  //         ease: "power2.inOut"
  //       },
  //       "-=0.5"
  //     )
  //     .to(".boxanimateSecStep4", {
  //       clipPath:
  //         "polygon(36% 0%, 64% 0%, 100% 38%, 100% 70%, 100% 100%, 0 100%, 0% 70%, 0 38%)",
  //       ease: "power2.inOut",
  //       duration: 1
  //     })
  //     .to(".boxanimateSecStep4", { clipPath: "inherit" })
  //     .to(
  //       ".stepWrapFlip",
  //       {
  //         opacity: 0,
  //         duration: 0.3
  //       },
  //       "-=1"
  //     )
  //     .to(".boxAnimateFourBottomIn", {
  //       y: 0,
  //       duration: 1,
  //       ease: "power2.inOut"
  //     })

  //     .to(
  //       ".boxAnimateFourBtm,.boxAnimateFourTopIn",
  //       {
  //         yPercent: 50,
  //         duration: 1,
  //         ease: "power2.inOut"
  //       },
  //       "-=1"
  //     )
  //     .to(
  //       ".boxAnimateFourTopIn",
  //       {
  //         opacity: 0,
  //         duration: 1,
  //         ease: "power2.inOut"
  //       },
  //       "-=0.4"
  //     )
  //     .to(
  //       ".boxAnimateFourBottomIn",
  //       {
  //         x: gap,
  //         duration: 1,
  //         ease: "power2.inOut"
  //       },
  //       "-=0.8"
  //     )
  //     .to(
  //       ".boxAnimateFourBtm,.boxAnimateFourTopIn",
  //       {
  //         yPercent: 0,
  //         duration: 1,
  //         x: isSmallScreen ? -30 : -100,
  //         ease: "power2.inOut"
  //       },
  //       "-=0.8"
  //     )
  //     .to(".flipcardBtnWrps", {
  //       opacity: 1,
  //       duration: 1
  //     });

  //   timeline.play();
  //   // Handle resize and orientation change
  //   if (isAutoAnimationInactive) {
  //     timeline.progress(1);
  //   }
  //   const handleResize = () => {
  //     const newGap = initializeAnimation();
  //     // Update the x position in the timeline for boxAnimateFourBottomIn
  //     const boxAnimateFourBottomIn = document.querySelector(
  //       ".boxAnimateFourBottomIn"
  //     );
  //     if (boxAnimateFourBottomIn) {
  //       gsap.to(boxAnimateFourBottomIn, {
  //         x: newGap,
  //         ease: "power2.inOut"
  //       });
  //     }
  //   };
  //   // Add event listeners for resize and orientation change
  //   window.addEventListener("resize", handleResize);
  //   window.addEventListener("orientationchange", handleResize);
  //   const flipCardButton = document.querySelector(".replaybtnMain");
  //   const handleReplay = () => {
  //     timeline.kill();
  //     gap = initializeAnimation();
  //     timeline.play(0);
  //   };
  //   flipCardButton?.addEventListener("click", handleReplay);
  //   // Cleanup all event listeners
  //   return () => {
  //     flipCardButton?.removeEventListener("click", handleReplay);
  //     window.removeEventListener("resize", handleResize);
  //     window.removeEventListener("orientationchange", handleResize);
  //     timeline.kill();
  //   };
  // }, []);

  useEffect(() => {
    // Store original dimensions and gap
    const originalState = {
      width: window.innerWidth,
      height: window.innerHeight,
      gap: 0
    };

    const calculateGap = () => {
      const boxAnimateFourBottomIn = document.querySelector(
        ".boxAnimateFourBottomIn"
      );
      const boxAnimateFourTop = document.querySelector(".boxAnimateFourTop");

      if (boxAnimateFourBottomIn && boxAnimateFourTop) {
        const bottomRight =
          boxAnimateFourBottomIn.getBoundingClientRect().right;
        const topRight = boxAnimateFourTop.getBoundingClientRect().right;
        return topRight - bottomRight;
      }
      return 0;
    };

    const initializeAnimation = () => {
      gsap.set(".stepWrapFlip", {
        transformStyle: "preserve-3d",
        perspective: 1000
      });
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

      // Calculate gap and store it if it's the first time
      const currentGap = calculateGap();
      if (originalState.gap === 0) {
        originalState.gap = currentGap;
      }

      return currentGap;
    };

    // Initialize and get original gap
    const initialGap = initializeAnimation();
    originalState.gap = initialGap; // Store the initial gap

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
      // .to(
      //   ".boxanimateSecStep4 .boxAnimateFourBtm.boxFourInner",
      //   {
      //     paddingBottom: isSmallScreen ? "30px" : "5vh"
      //   },
      //   "-=0.5"
      // )
      .to(
        ".boxAnimateFourBottomIn",
        {
          x: originalState.gap, // Use the original gap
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
      .to(".flipcardBtnWrps", {
        opacity: 1,
        duration: 1
      });

    timeline.play();

    if (isAutoAnimationInactive) {
      timeline.progress(1);
    }

    // Handle resize with logic to maintain original proportions
    const handleResize = () => {
      requestAnimationFrame(() => {
        const boxAnimateFourBottomIn = document.querySelector(
          ".boxAnimateFourBottomIn"
        );

        if (boxAnimateFourBottomIn) {
          // Check if we're back to the original dimensions (with small tolerance)
          if (
            Math.abs(window.innerWidth - originalState.width) < 10 &&
            Math.abs(window.innerHeight - originalState.height) < 10
          ) {
            // We're back to original dimensions, use the original gap
            gsap.to(boxAnimateFourBottomIn, {
              x: originalState.gap,
              ease: "power2.inOut",
              duration: 0.3
            });
          } else {
            // We're at different dimensions, scale the gap proportionally
            const widthRatio = window.innerWidth / originalState.width;
            const scaledGap = originalState.gap * widthRatio;

            gsap.to(boxAnimateFourBottomIn, {
              x: scaledGap,
              ease: "power2.inOut",
              duration: 0.3
            });
          }
        }
      });
    };

    // Add event listeners for resize and orientation change
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    const flipCardButton = document.querySelector(".replaybtnMain");

    const handleReplay = () => {
      timeline.kill();
      // Always use the original values
      timeline.play(0);
    };

    flipCardButton?.addEventListener("click", handleReplay);

    return () => {
      flipCardButton?.removeEventListener("click", handleReplay);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      timeline.kill();
    };
  }, []);

  console.log("cardTemplateDetails-----------------", cardTemplateDetails);

  return (
    <Stack direction="row" sx={{ position: "relative", flexGrow: "1" }}>
      {renderAppliedFontsInTransparent}
      <Stack className="flipCardSecRtt">
        <Box className="flipCardSecRttInr">
          {/* <CardDesignStyled>
              <Box className="flipCardDesignOtr">
                <Box className="flipCardDesign">
                  <Box className="cardDesignOuter">
                    <Box
                      className="frontcardDesign"
                      sx={{ position: "relative" }}
                    >
                      <Box className="frontWrappHead">
                        <Box className="frontWrappHeadMain">
                          {loadedFonts?.length > 0 && (
                            <FreezedTemplateCardCanvas />
                          )}
                          {cardTemplateDetails?.templateCardfileType ==
                            "video" && (
                            <Box className="customVideoFloat">
                              <CustomVideoPreviewer
                                src={
                                  cardTemplateDetails?.templateCardfile || ""
                                }
                                width={2423}
                                height={2600}
                                page="categorical_pages"
                              />
                            </Box>
                          )}
                        </Box>
                      </Box>
                    </Box>
                    <Box className="backcardDesign">
                      {envelopeImage && (
                        <img
                          src={
                            process.env.NEXT_APP_BASE_URL +
                            "/uploads/envelope/" +
                            envelopeImage
                          }
                          width={2403}
                          height={2484}
                          alt="no image"
                        />
                      )}
                      {linerImage && (
                        <img
                          className="custom_cardBack"
                          src={
                            process.env.NEXT_APP_BASE_URL +
                            "/uploads/liner/" +
                            linerImage
                          }
                          alt=""
                          width={1521}
                          height={1604}
                        />
                      )}
                    </Box>
                  </Box>
                </Box>
              </Box>
            </CardDesignStyled> */}

          <CardDesignStyled>
            <CardAnimStyled>
              <Box className="flipCardDesignOtr" sx={{ textAlign: "center" }}>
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
                    <Button className="btnsecCardInnr replaybtnMain flipcardBtn">
                      <i className="iconflip">
                        <PlayIcon />
                      </i>{" "}
                      Replay
                    </Button>
                  </Box>
                  <Box className="boxanimateSec">
                    <Box className="boxanimateSecOtr">
                      <Box className="boxanimateSecStep2">
                        {!!envelopeImage && (
                          <CustomImagePreviewer
                            className="custom_cardFrontsc"
                            src={envelopeImage || ""}
                            width={2403}
                            height={2484}
                            page="card_envelope"
                            alt="no image envelope"
                          />
                        )}
                      </Box>
                      <Box className="stepWrapFlip">
                        <Box className="boxanimateSecStep1 stepperBannerCmn stepperBannerCmn">
                          <Box className="boxCanvasSc">
                            {/* <Box className="canvas_easel fullwidth">
                                    <FreezedEnvelopeFront />
                                  </Box> */}
                            <Box className="boxCanvasScInner">
                              <CanvasCompStyled className="canvasEaselStyld">
                                <Box
                                  className="canvas_easel"
                                  sx={{
                                    backgroundColor: envelopeColor || "White"
                                  }}
                                >
                                  <FreezedEnvelopeFront />
                                </Box>
                              </CanvasCompStyled>

                              {!!stampImage && (
                                <Box className="cab_sub_box">
                                  <img
                                    src={`${`${process.env.NEXT_APP_BASE_URL}/uploads/stamp/${stampImage}`}`}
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
                          {!!sealImage && (
                            <CustomImagePreviewer
                              className="custom_cardFrontsc seal_image"
                              src={sealImage || ""}
                              width={2403}
                              height={2484}
                              page="card_seal"
                              alt="no image envelope"
                            />
                          )}
                          <Box className="boxStepthreeTop">
                            {!!envelopeImage && (
                              <CustomImagePreviewer
                                className="custom_cardFrontsc"
                                src={envelopeImage || ""}
                                width={2403}
                                height={2484}
                                page="card_envelope"
                                alt="no image envelope"
                              />
                            )}
                          </Box>
                          <Box className="boxStepthreeBtm">
                            {!!envelopeImage && (
                              <CustomImagePreviewer
                                className="custom_cardFrontsc"
                                src={envelopeImage || ""}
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
                            {!!envelopeImage && (
                              <CustomImagePreviewer
                                className="custom_cardFrontsc"
                                src={envelopeImage || ""}
                                width={2403}
                                height={2484}
                                page="card_envelope"
                                alt="no image envelope"
                              />
                            )}
                          </Box>
                          <Box
                            className="boxAnimateFourBottomIn"
                            sx={{ zIndex: 999 }}
                          >
                            <Box className="boxAnimateFourBottomInMain">
                              <Box className="boxAnimateFourBottomInFront ">
                                {loadedFonts?.length > 0 && (
                                  <FreezedTemplateCardCanvas />
                                )}
                                {cardTemplateDetails?.templateCardfileType ==
                                  "video" && (
                                  <Box className="customVideoFloat">
                                    <CustomVideoPreviewer
                                      src={
                                        cardTemplateDetails?.templateCardfile ||
                                        ""
                                      }
                                      width={2423}
                                      height={2600}
                                      page="categorical_pages"
                                    />
                                  </Box>
                                )}
                              </Box>
                              <Box className="boxAnimateFourBottomInBack">
                                <Box className="customisedBackTxt">
                                  {/* <Typography variant="body1" sx={textStyle}>
                                          {message ||
                                            `Optional: Write your customized message here in a later
                                    step.`}
                                        </Typography> */}
                                </Box>
                              </Box>
                            </Box>
                          </Box>
                        </Box>
                        <Box className="boxAnimateFourBtm boxFourInner">
                          {!!envelopeImage && (
                            <CustomImagePreviewer
                              className="custom_cardFrontsc"
                              src={envelopeImage || ""}
                              width={2403}
                              height={2484}
                              page="card_envelope"
                              alt="no image envelope"
                            />
                          )}
                          {!!linerImage && (
                            <CustomImagePreviewer
                              className="animateFourLayer"
                              src={linerImage || ""}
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
      </Stack>
    </Stack>
  );
};

export default memo(InvitationTemplateCardPreview);
