import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { CanvasCompStyled } from "@/styles/StyledComponents/CanvasCompStyled";
import { CardAnimStyled } from "@/styles/StyledComponents/CardAnimStyled";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { GreetingsEditorStyled } from "@/styles/StyledComponents/GreetingsEditorStyled";
import FlipIcon from "@/ui/Icons/flipIcon";
import PlayIcon from "@/ui/Icons/PlayIcon";
import {
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
  useMediaQuery
} from "@mui/material";
import gsap from "gsap";
import { useEffect, useMemo, useState } from "react";

import FreezedEnvelopeFront from "@/components/card-templates/common/components/freezed-envelope-front";
import FreezedTemplateCardCanvas from "@/components/card-templates/common/components/freezed-template-card-canvas";
import { useRecipientGetsGreetingCard } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { GreetingsWrapStyled } from "@/styles/StyledComponents/GreetingsWrapStyled";
import { useRouter } from "next/router";
import { getTemplateSeoDetails } from "@/api/functions/user.api";
import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import CustomSeo from "@/components/CustomSeo/CustomSeo";

const Greetings = ({
  data: pageProps
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const { slug } = router.query;
  const [isFlipped, setIsFlipped] = useState(false);
  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };
  const [
    isRecipientGreetingCardApiCalled,
    setIsRecipientGreetingCardApiCalled
  ] = useState(false);
  const [
    {
      background_data,
      envelope_data,
      liner_data,
      stamp_data,
      seal_data,
      upload_your_own_data,
      template_data,
      envelope_sticker_data,
      recipient_data
    },
    setRecipientGreetingCardData
  ] = useState<any>({});

  const { mutate: getRecipientGreetingCard, isPending } =
    useRecipientGetsGreetingCard();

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

  const userGivenTextStyle = useMemo(() => {
    const { fontFamily } =
      !!recipient_data && !!recipient_data?.text
        ? (!!recipient_data?.text && JSON.parse(recipient_data?.text)) || {
            fontFamily: ""
          }
        : { fontFamily: "" };
    return fontFamily || "";
  }, [recipient_data]);

  useEffect(() => {
    const { slug }: any = router.query || { slug: "" };
    if (slug) {
      const [saltedCardEnvelopeId, recipient_id] = slug
        ? slug.split("-recipientId=")
        : [];
      const card_envelope_id = saltedCardEnvelopeId
        ? saltedCardEnvelopeId.slice(10, -10)
        : "";
      // return { card_envelope_id, recipient_id };
      if (
        !!card_envelope_id &&
        !!recipient_id
        // &&
        // !!isRecipientGreetingCardApiCalled
      ) {
        getRecipientGreetingCard(
          {
            card_envelope_id,
            recipient_id,
            type: "receiver"
          },
          {
            onSuccess: (response) => {
              console.log("show me response", response?.data?.data);
              setRecipientGreetingCardData(response?.data?.data || {});
              setIsRecipientGreetingCardApiCalled(true);
            }
          }
        );
      }
    }
  }, []);

  const isSmallScreen = useMediaQuery("(max-width: 899px)");
  useEffect(() => {
    if (!isRecipientGreetingCardApiCalled) {
      return;
    }
    const initializeAnimation = () => {
      // gsap.set(".seal_image", { display: "none" });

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
      }
      return gap;
    };
    let gap = initializeAnimation();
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
          zIndex: 1,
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
          x: gap,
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
      const newGap = initializeAnimation();
      // Update the x position in the timeline for boxAnimateFourBottomIn
      const boxAnimateFourBottomIn = document.querySelector(
        ".boxAnimateFourBottomIn"
      );
      if (boxAnimateFourBottomIn) {
        gsap.to(boxAnimateFourBottomIn, {
          x: newGap,
          ease: "power2.inOut"
        });
      }
    };
    // Add event listeners for resize and orientation change
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);
    const flipCardButton = document.querySelector(".replaybtnMain");
    const handleReplay = () => {
      timeline.kill();
      gap = initializeAnimation();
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
  }, [isRecipientGreetingCardApiCalled]);

  console.log(
    "upload_your_own_data----------------------",
    upload_your_own_data
  );

  return (
    <>
      <CustomSeo
        pageName={pageProps?.seo_details.seo_meta_title || ""}
        pageDescription={pageProps?.seo_details.seo_meta_description || ""}
      />
      <GreetingsWrapStyled>
        <Box className="greetingsCard">
          {!isRecipientGreetingCardApiCalled && (
            <Stack spacing={2} className="loaderSaving">
              <CircularProgress size="30px" />
              Saving...
            </Stack>
          )}
          {isRecipientGreetingCardApiCalled && (
            <Box className="greetingOuterSec">
              <GreetingsEditorStyled>
                <Box
                  className="GreeteingsEditWrp nopddngMbl GreeteingsEditBgSc"
                  sx={{
                    ...(background_data
                      ? background_data?.color?.includes("#")
                        ? { backgroundColor: background_data?.color }
                        : {
                            background: `url(${
                              `${process.env.NEXT_APP_BASE_URL}/uploads/texture/${background_data?.texture_data?.texture_image}` ||
                              ""
                            }) no-repeat 0 0`,
                            backgroundSize: "cover"
                          }
                      : {})
                  }}
                >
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
                                      {!!envelope_data?.envelope_image && (
                                        <CustomImagePreviewer
                                          className="custom_cardFrontsc"
                                          src={
                                            envelope_data?.envelope_image || ""
                                          }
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
                                                    envelope_data?.envelope_color ||
                                                    ""
                                                }}
                                              >
                                                {!!stamp_data?.stamp_image && (
                                                  <Box className="cab_sub_box stampsc">
                                                    <img
                                                      src={`${`${process.env.NEXT_APP_BASE_URL}/uploads/stamp/${stamp_data?.stamp_image}`}`}
                                                      alt=""
                                                      width={82}
                                                      height={52}
                                                    />
                                                  </Box>
                                                )}
                                                <FreezedEnvelopeFront
                                                  _stickerPosistion={
                                                    stickerPosition
                                                  }
                                                  _envelopeColor={
                                                    envelope_data?.envelope_color
                                                  }
                                                />
                                              </Box>
                                            </CanvasCompStyled>
                                          </Box>
                                        </Box>
                                      </Box>

                                      <Box className="boxanimateSecStep3">
                                        {!!seal_data?.image && (
                                          <CustomImagePreviewer
                                            className="custom_cardFrontsc seal_image"
                                            src={seal_data?.image || ""}
                                            width={2403}
                                            height={2484}
                                            page="card_seal"
                                            alt="no image envelope"
                                          />
                                        )}
                                        <Box className="boxStepthreeTop">
                                          {!!envelope_data?.envelope_image && (
                                            <CustomImagePreviewer
                                              className="custom_cardFrontsc"
                                              src={
                                                envelope_data?.envelope_image ||
                                                ""
                                              }
                                              width={2403}
                                              height={2484}
                                              page="card_envelope"
                                              alt="no image envelope"
                                            />
                                          )}
                                        </Box>
                                        <Box className="boxStepthreeBtm">
                                          {!!envelope_data?.envelope_image && (
                                            <CustomImagePreviewer
                                              className="custom_cardFrontsc"
                                              src={
                                                envelope_data?.envelope_image ||
                                                ""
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
                                          {!!envelope_data?.envelope_image && (
                                            <CustomImagePreviewer
                                              className="custom_cardFrontsc"
                                              src={
                                                envelope_data?.envelope_image ||
                                                ""
                                              }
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
                                            <Box className="boxAnimateFourBottomInFront boxanimtedScNew">
                                              {upload_your_own_data ? (
                                                <FreezedTemplateCardCanvas
                                                  file={
                                                    upload_your_own_data?.file ||
                                                    ""
                                                  }
                                                  fileStyle={
                                                    upload_your_own_data?.file_style ||
                                                    ""
                                                  }
                                                  isUploadYourOwn={
                                                    !!upload_your_own_data?.file
                                                  }
                                                />
                                              ) : template_data ? (
                                                template_data?.upload_type ==
                                                "image" ? (
                                                  <CustomImagePreviewer
                                                    src={
                                                      template_data?.file || ""
                                                    }
                                                    width={2423}
                                                    height={2600}
                                                    page="card_template"
                                                  />
                                                ) : (
                                                  <CustomVideoPreviewer
                                                    src={
                                                      template_data?.file || ""
                                                    }
                                                    width={2423}
                                                    height={2600}
                                                    page="card_template"
                                                  />
                                                )
                                              ) : null}
                                            </Box>
                                            <Box className="boxAnimateFourBottomInBack">
                                              <Box className="customisedBackTxt">
                                                <Typography
                                                  variant="body1"
                                                  sx={{
                                                    fontFamily:
                                                      userGivenTextStyle,
                                                    transition:
                                                      "font-family 0.3s ease",
                                                    ...(recipient_data?.text_color
                                                      ? {
                                                          color: `${recipient_data?.text_color} !important`
                                                        }
                                                      : {})
                                                  }}
                                                >
                                                  {recipient_data?.message ||
                                                    ""}
                                                </Typography>
                                              </Box>
                                            </Box>
                                          </Box>
                                        </Box>
                                      </Box>
                                      <Box className="boxAnimateFourBtm boxFourInner">
                                        {!!envelope_data?.envelope_image && (
                                          <CustomImagePreviewer
                                            className="custom_cardFrontsc"
                                            src={
                                              envelope_data?.envelope_image ||
                                              ""
                                            }
                                            width={2403}
                                            height={2484}
                                            page="card_envelope"
                                            alt="no image envelope"
                                          />
                                        )}
                                        {!!liner_data?.liner_image && (
                                          <CustomImagePreviewer
                                            className="animateFourLayer"
                                            src={liner_data?.liner_image || ""}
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
          )}
        </Box>
      </GreetingsWrapStyled>
    </>
  );
};

export default Greetings;

export const getServerSideProps = async (
  context: GetServerSidePropsContext
) => {
  try {
    let card_envelope_id = "";
    const { slug }: any = context.query || { slug: "" };
    if (slug) {
      const [saltedCardEnvelopeId] = slug ? slug.split("-recipientId=") : [];
      card_envelope_id = saltedCardEnvelopeId
        ? saltedCardEnvelopeId.slice(10, -10)
        : "";
    }
    const response = await getTemplateSeoDetails(card_envelope_id);

    console.log(
      "getTemplateSeoDetails---------------------------------",
      card_envelope_id,
      response?.data?.data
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
