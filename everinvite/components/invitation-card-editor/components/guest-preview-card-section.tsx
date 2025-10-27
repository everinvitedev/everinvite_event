import FreezedEnvelopeFront from "@/components/card-templates/common/components/freezed-envelope-front";
import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { CanvasCompStyled } from "@/styles/StyledComponents/CanvasCompStyled";
import { CardAnimStyled } from "@/styles/StyledComponents/CardAnimStyled";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { GuestUserEventBannerStyled } from "@/styles/StyledComponents/GuestUserEventBannerStyled";
import PlayIcon from "@/ui/Icons/PlayIcon";
import { Box, Button, useMediaQuery } from "@mui/material";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import gsap from "gsap";
import Image from "next/image";
import { memo, useEffect, useMemo, useState } from "react";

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

const GuestPreviewCardSection = ({ cardData, customClass }: any) => {
  const { editor, onReady, selectedObjects }: any = useFabricJSEditor();
  const { invitationCardDetails }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );

  const [loadedFonts, setLoadedFonts] = useState<string[]>([]);
  const [loadGsap, setLoadGsap] = useState(false);

  const {
    file,
    upload_type,
    card_text,
    uploadYourOwnFile,
    file_style,
    envelope_image,
    envelope_color,
    seal_image,
    liner_image,
    stamp_image,
    color,
    texture_image,
    sticker_position
  } = useMemo(() => {
    if (!!cardData && !!cardData && Object.keys(cardData || {})?.length > 0) {
      const {
        card_text,
        template_data,
        envelope_data,
        liner_data,
        stamp_data,
        seal_data,
        background_data,
        envelope_sticker_data,
        upload_your_own_data
      } = cardData || {};
      const { file, upload_type } = template_data || {};
      const { envelope_image, envelope_color } = envelope_data || {};
      const { liner_image } = liner_data || {};
      const { stamp_image } = stamp_data || {};
      const { image: seal_image } = seal_data || {};
      const { color, texture_data } = background_data || {};
      const { texture_image } = texture_data || {};
      // const { sticker_position } = envelope_sticker_data || {};

      const sticker_position =
        !!envelope_sticker_data && envelope_sticker_data?.length > 0
          ? envelope_sticker_data?.map((_sticker: any) => {
              const { sticker_position, ...rest } = _sticker;
              return sticker_position ? JSON.parse(sticker_position || "") : [];
            })
          : [];

      const { file: uploadYourOwnFile, file_style } =
        upload_your_own_data || {};

      return {
        file,
        upload_type,
        card_text,
        uploadYourOwnFile,
        file_style,
        envelope_image,
        envelope_color,
        seal_image,
        liner_image,
        stamp_image,
        color,
        texture_image,
        sticker_position
      };
    } else {
      return {
        file: "",
        upload_type: "",
        uploadYourOwnFile: "",
        file_style: "",
        card_text: "",
        envelope_image: "",
        envelope_color: "",
        seal_image: "",
        liner_image: "",
        stamp_image: "",
        color: "",
        texture_image: "",
        sticker_position: []
      };
    }
  }, [cardData]);

  const renderAppliedFontsInTransparent = useMemo(() => {
    const cardTextArray = card_text ? JSON.parse(card_text || "") : [];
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
  }, [card_text]);

  console.log(
    "renderAppliedFontsInTransparent===========================",
    cardData
  );
  // useEffect(() => {
  //   if (editor && fabric && loadedFonts?.length > 0) {
  //     const { canvas } = editor;

  //     canvas.clear();

  //     // Ensure canvas is ready and objects are selectable
  //     canvas.setHeight(750);
  //     canvas.setWidth(580);

  //     // Load and set background image (same as before)
  //     if (upload_type == "image") {
  //       fabric.Image.fromURL(
  //         uploadYourOwnFile
  //           ? `${process.env.NEXT_APP_BASE_URL}/uploads/upload_your_own/${uploadYourOwnFile}`
  //           : `${process.env.NEXT_APP_BASE_URL}/uploads/card_template/${file}`,
  //         (img) => {
  //           if (file_style) {
  //             const {
  //               type,
  //               originX,
  //               originY,
  //               left,
  //               top,
  //               width,
  //               height,
  //               fill,
  //               strokeWidth,
  //               strokeLineCap,
  //               strokeDashOffset,
  //               strokeLineJoin,
  //               strokeUniform,
  //               strokeMiterLimit,
  //               scaleX,
  //               scaleY,
  //               angle,
  //               flipX,
  //               flipY,
  //               opacity,
  //               visible,
  //               backgroundColor,
  //               fillRule,
  //               paintFirst,
  //               globalCompositeOperation,
  //               skewX,
  //               skewY,
  //               cropX,
  //               cropY,
  //               crossOrigin,
  //               filters
  //             } = file_style ? JSON.parse(file_style || "") : {};
  //             img.set({
  //               type,
  //               originX,
  //               originY,
  //               left,
  //               top,
  //               width,
  //               height,
  //               fill,
  //               strokeWidth,
  //               strokeLineCap,
  //               strokeDashOffset,
  //               strokeLineJoin,
  //               strokeUniform,
  //               strokeMiterLimit,
  //               scaleX,
  //               scaleY,
  //               angle,
  //               flipX,
  //               flipY,
  //               opacity,
  //               visible,
  //               backgroundColor,
  //               fillRule,
  //               paintFirst,
  //               globalCompositeOperation,
  //               skewX,
  //               skewY,
  //               cropX,
  //               cropY,
  //               crossOrigin,
  //               filters,
  //               selectable: false,
  //               evented: false
  //             });

  //             // Set background color to red

  //             // Add the image to the canvas
  //             canvas.add(img);

  //             // Render the canvas
  //           } else {
  //             const canvasWidth = canvas.getWidth();
  //             const canvasHeight = canvas.getHeight();
  //             const scaleX = canvasWidth / img.width!;
  //             const scaleY = canvasHeight / img.height!;
  //             const scale = Math.max(scaleX, scaleY);

  //             img.scale(scale);
  //             img.originX = "center";
  //             img.originY = "center";
  //             img.left = canvasWidth / 2;
  //             img.top = canvasHeight / 2;
  //             img.set({
  //               selectable: false // Ensure background image is not selectable
  //             });

  //             canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas));
  //           }
  //         },
  //         {
  //           crossOrigin: "anonymous" // Allow cross-origin images
  //         }
  //       );
  //     }

  //     const cardTextArray = card_text ? JSON.parse(card_text || "") : [];
  //     // Add text objects
  //     !!cardTextArray &&
  //       cardTextArray?.length > 0 &&
  //       cardTextArray.forEach((textObj: any) => {
  //         const text =
  //           textObj.text && typeof textObj.text === "string"
  //             ? textObj.text
  //             : "";

  //         const fabricText = new fabric.Text(text, {
  //           left: textObj.left || 0,
  //           top: textObj.top || 0,
  //           fill: textObj.fill || "#000000",
  //           fontFamily: textObj.fontFamily || "Arial",
  //           fontSize: textObj.fontSize || 16,
  //           fontWeight: textObj.fontWeight || "normal",
  //           textAlign: textObj.textAlign || "left",
  //           fontStyle: textObj.fontStyle || "normal",
  //           charSpacing: textObj.charSpacing || 0,
  //           lineHeight: textObj.lineHeight || 0,
  //           hoverCursor: "default"
  //         }) as fabric.Text & { id?: string };

  //         fabricText.id = textObj?._id || "nooooooooooooooooooooooo"; // Add the id property
  //         fabricText.selectable = false; // Add the id property

  //         canvas.add(fabricText);
  //         // canvas.renderAll(); // Ensure the canvas re-renders

  //         // setHasAnyText(false); // Prevent adding text multiple times
  //       });

  //     canvas.renderAll();
  //     setLoadGsap(true);
  //   }
  // }, [
  //   editor,
  //   fabric,
  //   cardData,
  //   loadedFonts,
  //   file,
  //   card_text,
  //   uploadYourOwnFile,
  //   file_style
  // ]);

  useEffect(() => {
    if (editor && fabric) {
      const { canvas } = editor;
      canvas.clear();

      const initializeCanvas = () => {
        canvas.setHeight(750);
        canvas.setWidth(580);
        canvas.selection = false;

        if (upload_type == "image") {
          fabric.Image.fromURL(
            uploadYourOwnFile
              ? `${process.env.NEXT_APP_BASE_URL}/uploads/upload_your_own/${uploadYourOwnFile}`
              : `${process.env.NEXT_APP_BASE_URL}/uploads/card_template/${file}`,
            (img) => {
              if (file_style) {
                const {
                  type,
                  originX,
                  originY,
                  left,
                  top,
                  width,
                  height,
                  fill,
                  strokeWidth,
                  strokeLineCap,
                  strokeDashOffset,
                  strokeLineJoin,
                  strokeUniform,
                  strokeMiterLimit,
                  scaleX,
                  scaleY,
                  angle,
                  flipX,
                  flipY,
                  opacity,
                  visible,
                  backgroundColor,
                  fillRule,
                  paintFirst,
                  globalCompositeOperation,
                  skewX,
                  skewY,
                  cropX,
                  cropY,
                  crossOrigin,
                  filters
                } = file_style ? JSON.parse(file_style || "") : {};

                img.set({
                  type,
                  originX,
                  originY,
                  left,
                  top,
                  width,
                  height,
                  fill,
                  strokeWidth,
                  strokeLineCap,
                  strokeDashOffset,
                  strokeLineJoin,
                  strokeUniform,
                  strokeMiterLimit,
                  scaleX,
                  scaleY,
                  angle,
                  flipX,
                  flipY,
                  opacity,
                  visible,
                  backgroundColor,
                  fillRule,
                  paintFirst,
                  globalCompositeOperation,
                  skewX,
                  skewY,
                  cropX,
                  cropY,
                  crossOrigin,
                  filters,
                  selectable: false,
                  evented: false
                });

                canvas.add(img);
              } else {
                const canvasWidth = canvas.getWidth();
                const canvasHeight = canvas.getHeight();
                const scaleX = canvasWidth / img.width!;
                const scaleY = canvasHeight / img.height!;
                const scale = Math.max(scaleX, scaleY);

                img.scale(scale);
                img.originX = "center";
                img.originY = "center";
                img.left = canvasWidth / 2;
                img.top = canvasHeight / 2;
                img.set({
                  selectable: false
                });

                canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas));
              }
            },
            {
              crossOrigin: "anonymous"
            }
          );
        }

        const cardTextArray = card_text ? JSON.parse(card_text || "") : [];

        loadedFonts?.length > 0 &&
          !!cardTextArray &&
          cardTextArray?.length > 0 &&
          cardTextArray.forEach((textObj: any) => {
            const text =
              textObj.text && typeof textObj.text === "string"
                ? textObj.text
                : "";

            const fabricText = new fabric.Text(text, {
              left: textObj.left || 0,
              top: textObj.top || 0,
              fill: textObj.fill || "#000000",
              fontFamily: textObj.fontFamily || "Arial",
              fontSize: textObj.fontSize || 16,
              fontWeight: textObj.fontWeight || "normal",
              textAlign: textObj.textAlign || "left",
              fontStyle: textObj.fontStyle || "normal",
              charSpacing: textObj.charSpacing || 0,
              lineHeight: textObj.lineHeight || 0,
              hoverCursor: "default"
            }) as fabric.Text & { id?: string };

            fabricText.id = textObj?._id || "nooooooooooooooooooooooo";
            fabricText.selectable = false;

            canvas.add(fabricText);
          });

        canvas.renderAll();
        setLoadGsap(true);
      };

      initializeCanvas();

      const handleResize = () => {
        initializeCanvas(); // Reinitialize on resize
      };

      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize); // Cleanup
      };
    }
  }, [
    editor,
    fabric,
    cardData,
    loadedFonts,
    file,
    card_text,
    uploadYourOwnFile,
    file_style
  ]);

  useEffect(() => {
    // Wait for the document fonts to be ready
    if (card_text) {
      document.fonts.ready
        .then(() => {
          const successfullyLoadedFonts = fontsList.filter((font) =>
            document.fonts.check(`1em ${font}`)
          );
          setLoadedFonts(successfullyLoadedFonts);
        })
        .catch((error) => {
          console.error("An error occurred while loading fonts:", error);
          setLoadedFonts([]);
        });
    }
  }, [card_text]);

  const isSmallScreen = useMediaQuery("(max-width: 899px)");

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
  }, [loadedFonts]);

  console.log("color", texture_image, color || "hfghvfh");
  console.log("loadedFonts============", loadedFonts);
  console.log("seal_image============", cardData?.seal_data);
  console.log("loadGsap============", loadGsap, sticker_position);

  return (
    <GuestUserEventBannerStyled>
      <Box
        id="parent-11"
        sx={{
          width: "100%",
          height: "100%",
          ...(!!color || !!texture_image
            ? color
              ? { backgroundColor: color }
              : {
                  background: `url(${`${process.env.NEXT_APP_BASE_URL}/uploads/texture/${texture_image}`}) no-repeat 0 0`,
                  backgroundSize: "cover"
                }
            : {})
        }}
      >
        {renderAppliedFontsInTransparent}
        <i className="feather_image">
          <Image src={assest.feather_img} alt="" width={80} height={104} />
        </i>
        <Box className="banner_main_wrap">
          {/* <CardDesignStyled>
            <Box
              className={
                customClass
                  ? `flipCardDesignOtr ${customClass}`
                  : "flipCardDesignOtr"
              }
            >
              <Box className="flipCardDesign">
                <Box className="cardDesignOuter">
                  <Box className="frontcardDesign">
                    <Box className="frontWrappHead">
                      <Box className="frontWrappHeadMain">
                        <FabricJSCanvas
                          className="sample-canvas"
                          onReady={onReady}
                        />
                        {upload_type == "video" && (
                          <Box className="customVideoFloat">
                            <CustomVideoPreviewer
                              src={file || ""}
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
                    <Image
                      src={
                        process.env.NEXT_APP_BASE_URL +
                        "/uploads/envelope/" +
                        envelope_image
                      }
                      width={2403}
                      height={2484}
                      alt="no image"
                    />
                    <Image
                      className="custom_cardBack"
                      src={
                        process.env.NEXT_APP_BASE_URL +
                        "/uploads/liner/" +
                        liner_image
                      }
                      alt=""
                      width={1521}
                      height={1604}
                    />
                    {renderAppliedFontsInTransparent}
                  </Box>
                </Box>
              </Box>
            </Box>
          </CardDesignStyled> */}
          {/* {!!isAnimationInitiated && ( */}
          <CardDesignStyled>
            <CardAnimStyled>
              <Box className="flipCardDesignOtr" sx={{ textAlign: "center" }}>
                <Box className="flipCardDesign singlepg new">
                  <Box className="flipcardBtnWrps npgapRt replaybtn">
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
                            {/* <Box className="canvas_easel fullwidth">
                                    <FreezedEnvelopeFront />
                                  </Box> */}
                            <Box className="boxCanvasScInner">
                              <CanvasCompStyled className="canvasEaselStyld">
                                <Box
                                  className="canvas_easel "
                                  sx={{
                                    backgroundColor: envelope_color || "White"
                                  }}
                                >
                                  {sticker_position?.length > 0 && (
                                    <FreezedEnvelopeFront
                                      _stickerPosistion={sticker_position}
                                      _envelopeColor={envelope_color}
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
                          {!!seal_image && (
                            <CustomImagePreviewer
                              className="custom_cardFrontsc seal_image"
                              src={seal_image || ""}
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
                                src={envelope_image || ""}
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
                                src={envelope_image || ""}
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
                                src={envelope_image || ""}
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
                              <Box className="boxAnimateFourBottomInFront">
                                <FabricJSCanvas
                                  className="sample-canvas sample_canvasWrapperGlbl canvasNotEdit"
                                  onReady={onReady}
                                />
                                {upload_type == "video" && (
                                  <Box className="customVideoFloat">
                                    <CustomVideoPreviewer
                                      src={file || ""}
                                      width={2423}
                                      height={2600}
                                      page="categorical_pages"
                                    />
                                  </Box>
                                )}
                              </Box>
                              <Box className="boxAnimateFourBottomInBack">
                                <Box className="customisedBackTxt"></Box>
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
          {/* )} */}
        </Box>
      </Box>
    </GuestUserEventBannerStyled>
  );
};

export default memo(GuestPreviewCardSection);