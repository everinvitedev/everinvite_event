import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { CanvasCompStyled } from "@/styles/StyledComponents/CanvasCompStyled";
import { CardAnimStyled } from "@/styles/StyledComponents/CardAnimStyled";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import FlipIcon from "@/ui/Icons/flipIcon";
import PlayIcon from "@/ui/Icons/PlayIcon";
import { Box, Button, Typography, useMediaQuery } from "@mui/material";
import gsap from "gsap";
import { memo, useEffect, useMemo, useState } from "react";
import FreezedEnvelopeFront from "../common/components/freezed-envelope-front";
import FreezedTemplateCardCanvas from "../common/components/freezed-template-card-canvas";

const GreetingTemplateCardOverview = ({
  isAutoAnimationInactive = false
}: any) => {
  const {
    cardTemplateDetails,
    currentRecipientId,
    userGivenGlobalMsg,
    userGivenGlobalMsgTextStyle,
    userGivenGlobalMsgColor
  }: any = useAppSelector((s) => s.cardTemplateSlice);
  const [isFlipped, setIsFlipped] = useState(false);

  const { envelopeImage, linerImage, sealImage, stampImage, color } =
    useMemo(() => {
      if (
        !!cardTemplateDetails &&
        !!cardTemplateDetails?.envelope &&
        Object.keys(cardTemplateDetails?.envelope || {})?.length > 0
      ) {
        const {
          image: envelopeImage,
          color,
          seal,
          liner,
          stamp
        } = cardTemplateDetails?.envelope || {};
        const { image: sealImage } = seal || {};
        const { image: linerImage } = liner || {};
        const { image: stampImage } = stamp || {};
        return {
          envelopeImage,
          linerImage,
          sealImage,
          stampImage,
          color
        };
      } else {
        return {
          envelopeImage: "",
          linerImage: "",
          sealImage: "",
          stampImage: "",
          color: ""
        };
      }
    }, [cardTemplateDetails]);

  const { message, textStyle } = useMemo(() => {
    if (currentRecipientId) {
      const recipientList =
        !!cardTemplateDetails &&
        !!cardTemplateDetails?.recipient &&
        cardTemplateDetails?.recipient?.length > 0
          ? cardTemplateDetails?.recipient
          : [];

      const getRecipient = recipientList?.filter(
        (_recipient: any) => _recipient?._id == currentRecipientId
      );
      if (!!getRecipient && getRecipient?.length > 0) {
        const { message, text, type, text_color } = getRecipient[0] || {};
        return {
          message:
            type == "Global"
              ? userGivenGlobalMsg
              : message || userGivenGlobalMsg,
          textStyle: {
            ...(text || userGivenGlobalMsgTextStyle
              ? JSON.parse(
                  type == "Global"
                    ? userGivenGlobalMsgTextStyle
                    : text || userGivenGlobalMsgTextStyle
                )
              : {}),
            transition: "font-family 0.3s ease",
            color: `${
              type == "Global"
                ? userGivenGlobalMsgColor
                : text_color || userGivenGlobalMsgColor
            } !important`
          }
        };
      } else {
        return {
          message: userGivenGlobalMsg,
          textStyle: {
            ...(userGivenGlobalMsgTextStyle
              ? JSON.parse(userGivenGlobalMsgTextStyle)
              : {}),
            transition: "font-family 0.3s ease",
            color: `${userGivenGlobalMsgColor} !important`
          }
        };
      }
    } else {
      return {
        message: userGivenGlobalMsg,
        textStyle: {
          ...(userGivenGlobalMsgTextStyle
            ? JSON.parse(userGivenGlobalMsgTextStyle)
            : {}),
          transition: "font-family 0.3s ease",
          color: `${userGivenGlobalMsgColor} !important`
        }
      };
    }
  }, [
    cardTemplateDetails,
    currentRecipientId,
    userGivenGlobalMsg,
    userGivenGlobalMsgTextStyle,
    userGivenGlobalMsgColor
  ]);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  console.log(
    "cardTemplateDetails-----------------------------",
    cardTemplateDetails
  );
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
  //   if (isAutoAnimationInactive) {
  //     timeline.progress(1);
  //   }
  //   // Handle resize and orientation change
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
    // Store the original window dimensions and gap
    const originalState = {
      width: window.innerWidth,
      height: window.innerHeight,
      gap: 0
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

        // Store the initial gap only once
        if (originalState.gap === 0) {
          originalState.gap = gap;
        }
      }

      // Always return the current calculated gap
      return gap;
    };

    // Initialize and get the original gap
    const initialGap = initializeAnimation();

    console.log("Initial gap:", initialGap);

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
          x: originalState.gap, // Use the original gap value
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

    // Handle resize and orientation change
    const handleResize = () => {
      requestAnimationFrame(() => {
        const boxAnimateFourBottomIn = document.querySelector(
          ".boxAnimateFourBottomIn"
        );

        if (boxAnimateFourBottomIn) {
          // Check if we're back to original dimensions (within a small tolerance)
          if (
            Math.abs(window.innerWidth - originalState.width) < 10 &&
            Math.abs(window.innerHeight - originalState.height) < 10
          ) {
            // Use the original gap when returning to original dimensions
            gsap.to(boxAnimateFourBottomIn, {
              x: originalState.gap,
              ease: "power2.inOut",
              duration: 0.3
            });
          } else {
            // For different dimensions, scale proportionally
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
      // For replay, we use the original gap value
      timeline.play(0);
    };

    flipCardButton?.addEventListener("click", handleReplay);

    // Cleanup all event listeners
    return () => {
      flipCardButton?.removeEventListener("click", handleReplay);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      timeline.kill();
    };
  }, []);

  return (
    <CardDesignStyled>
      <CardAnimStyled>
        <Box className="flipCardDesignOtr" sx={{ textAlign: "center" }}>
          <Box className="flipCardDesign singlepg new">
            <Box className="flipcardBtnWrps npgapRt replaybtn">
              <Button
                className="btnsecCardInnr flipcardBtn"
                onClick={handleFlip}
              >
                <i className="iconflip">
                  <FlipIcon />
                </i>{" "}
                Flip Card
              </Button>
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
                  <Box className="boxanimateSecStep1 stepperBannerCmn">
                    <Box className="boxCanvasSc">
                      {/* <Box className="canvas_easel fullwidth">
                        <FreezedEnvelopeFront />
                      </Box> */}
                      <Box className="boxCanvasScInner">
                        <CanvasCompStyled className="canvasEaselStyld">
                          <Box
                            className="canvas_easel"
                            sx={{ backgroundColor: color || "White" }}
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
                    <Box className="boxAnimateFourBottomIn">
                      <Box
                        className={
                          isFlipped
                            ? "boxAnimateFourBottomInMain flipped"
                            : "boxAnimateFourBottomInMain"
                        }
                      >
                        <Box className="boxAnimateFourBottomInFront">
                          {!!cardTemplateDetails &&
                          cardTemplateDetails?.categoryName ==
                            "upload_your_own" ? (
                            <FreezedTemplateCardCanvas />
                          ) : cardTemplateDetails?.templateCardfileType ? (
                            cardTemplateDetails?.templateCardfileType ==
                            "image" ? (
                              <CustomImagePreviewer
                                src={
                                  cardTemplateDetails?.templateCardfile || ""
                                }
                                width={2423}
                                height={2600}
                                page="card_template"
                              />
                            ) : (
                              <CustomVideoPreviewer
                                src={
                                  cardTemplateDetails?.templateCardfile || ""
                                }
                                width={2423}
                                height={2600}
                                page="card_template"
                              />
                            )
                          ) : null}
                          {/* {!!cardTemplateDetails?.templateCardfileType &&
                            !!cardTemplateDetails?.templateCardfileType &&
                            (cardTemplateDetails?.templateCardfileType ==
                            "image" ? (
                              <CustomImagePreviewer
                                src={
                                  cardTemplateDetails?.templateCardfile || ""
                                }
                                width={2423}
                                height={2600}
                                page="card_template"
                              />
                            ) : (
                              <CustomVideoPreviewer
                                src={
                                  cardTemplateDetails?.templateCardfile || ""
                                }
                                width={2423}
                                height={2600}
                                page="card_template"
                                className="customVideoPlayer"
                              />
                            ))} */}
                        </Box>
                        <Box className="boxAnimateFourBottomInBack">
                          <Box className="customisedBackTxt fullhtsc">
                            <pre>
                              <Typography variant="body1" sx={textStyle}>
                                {message ||
                                  `Optional: Write your customized message here in a later step.`}
                              </Typography>
                            </pre>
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
  );
};

export default memo(GreetingTemplateCardOverview);
