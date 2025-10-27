import { getGreetingsCardDetails } from "@/api/functions/user.api";
import AddGiftCard from "@/components/card-templates/greeting-card/add-gift-card";
import AddMessage from "@/components/card-templates/greeting-card/add-message";
import AddRecipients from "@/components/card-templates/greeting-card/add-recipients";
import CardCustomizationStep from "@/components/card-templates/greeting-card/card-customization-step";
import ReviewSend from "@/components/card-templates/greeting-card/review-send";
import StepsNavbar from "@/components/card-templates/greeting-card/steps-navbar";
import CustomSeo from "@/components/CustomSeo/CustomSeo";
import { useGreetingCardDetails } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { decryptID } from "@/lib/functions/_helpers.lib";
import {
  setActiveCardCustomizationStep,
  setCardTemplateDetails,
  setEnvelopeStickerPositions,
  setIsBackdropSavingLoading,
  setIsGreetingCardTemplatedDetailsApiCalled,
  setIsLoginModalOpen,
  setIsTemplateCardSend,
  setSavedEnvelopeStickerPositions,
  setUserGivenGlobalMsg,
  setUserGivenGlobalMsgColor,
  setUserGivenGlobalMsgTextStyle,
  setUserGivenSavedCardTemplateDetails,
  setUserSavedGlobalMsg,
  setUserSavedGlobalMsgColor,
  setUserSavedGlobalMsgTextStyle
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { setGuestLoginToVievCard } from "@/reduxtoolkit/slices/invitationCardSlice";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import { GreetingsWrapStyled } from "@/styles/StyledComponents/GreetingsWrapStyled";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import GreetingsSentIcon from "@/ui/Icons/GreetingsSentIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { Box, CircularProgress, Stack, Typography } from "@mui/material";
import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import { useRouter } from "next/router";
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";

interface greetingsInterface {
  greyBack?: boolean;
}

const GreetingsCard = ({
  data: pageProps
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  // start here
  const router = useRouter();
  const dispatch = useDispatch();

  const [cardTemplateId, setCardTemplateId] = useState("");

  const loginModalCloseHandler = () => {
    dispatch(setIsLoginModalOpen(false));
  };
  const loginModalRedirectionalHandler = () => {
    dispatch(
      setGuestLoginToVievCard({
        page: "greeting-card-view",
        url: router.asPath || ""
      })
    );
    router.push(`/auth/login/`);
    loginModalCloseHandler();
  };

  const handelgreetingsSentClose = () => {
    router.push("/dashboard/greeting-cards");
    dispatch(setIsTemplateCardSend(false));
    dispatch(setCardTemplateDetails({}));
  };

  const {
    cardTemplateDetails,
    activeCardStep,
    isBackdropSavingLoading,
    isTemplateCardSend,
    isLoginModalOpen
  }: any = useAppSelector((s) => s.cardTemplateSlice);
  const { guestLoginToVievCard }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );

  const renderCurrentStepSection = useMemo(() => {
    const { name } = activeCardStep || {};
    switch (name) {
      case "customization":
        return <CardCustomizationStep />;
      case "giftcard":
        return <AddGiftCard />;
      case "recipient":
        return <AddRecipients />;
      case "message":
        return <AddMessage />;
      case "review-send":
        return <ReviewSend />;
      default:
        return <></>;
    }
  }, [activeCardStep]);

  const {
    data: greentingCardTemplateDetailsData,
    isLoading: greentingCardTemplateDetailsLoading,
    isSuccess: greentingCardTemplateDetailsSuccess,
    isFetched,
    isFetching
    // refetch
  } = useGreetingCardDetails(
    cardTemplateId,
    cardTemplateDetails?.card_envelope_id || "",
    !!cardTemplateId,
    1,
    10
  );

  useEffect(() => {
    if (
      !greentingCardTemplateDetailsLoading &&
      Object.keys(greentingCardTemplateDetailsData || {})?.length > 0
    ) {
      const {
        background_color,
        variant,
        file,
        upload_type,
        card_envelope_data,
        envelope_data_admin,
        texture_data_admin,
        envelope_data,
        seal_data,
        liner_data,
        stamp_data,
        envelope_sticker_data,
        background_data,
        recipient_data,
        category_data,
        upload_your_own_data
      } = greentingCardTemplateDetailsData || {};
      const {
        _id: preSelectedEnvelopeIDByAdmin,
        envelope_image: preSelectedEnvelopeImageByAdmin,
        envelope_color: preSelectedEnvelopeColorByAdmin
      } = envelope_data_admin || {};
      const {
        _id: envelopeID,
        envelope_image: envelopeImage,
        envelope_color: envelopeColor
      } = envelope_data || {};
      const {
        _id: card_envelope_id,
        global_message: globalMessage,
        global_text: globalText,
        text_color: globalTextColor
      } = card_envelope_data || {};
      const { _id: sealID, image: sealImage } = seal_data || {};
      const { _id: linerID, liner_image: linerImage } = liner_data || {};
      const { _id: stampID, stamp_image: stampImage } = stamp_data || {};
      const {
        _id: backgroundID,
        color: backgroundColor,
        texture_data: textureData
      } = background_data || {};
      const { _id: textureID, texture_image: textureImage } = textureData || {};
      const { _id: textureIDByAdmin, texture_image: textureImageByAdmin } =
        texture_data_admin || {};

      const templateEnvelopeDetails =
        !!envelope_data && Object.keys(envelope_data || {})?.length > 0
          ? {
              _id: envelopeID || "",
              color: envelopeColor || "",
              image: envelopeImage || ""
            }
          : !!envelope_data_admin &&
            Object.keys(envelope_data_admin || {})?.length > 0
          ? {
              _id: preSelectedEnvelopeIDByAdmin || "",
              color: preSelectedEnvelopeColorByAdmin || "",
              image: preSelectedEnvelopeImageByAdmin || ""
            }
          : { _id: "", color: "", image: "" };

      const isThisTemplateUploadYourOwnCategory =
        !!category_data &&
        !!category_data?.title &&
        category_data?.title == "Upload Your Own"
          ? true
          : false;

      const { file: uploadYourOwnFile, file_style } =
        upload_your_own_data || {};

      const updatedPayload = {
        variant,
        cardType: "greeting",
        categoryName: isThisTemplateUploadYourOwnCategory
          ? "upload_your_own"
          : "",
        file_style,
        templateCardfile: isThisTemplateUploadYourOwnCategory
          ? uploadYourOwnFile
          : file || "",
        templateCardfileType: upload_type || "",
        card_envelope_id: !!card_envelope_id ? card_envelope_id : "",
        card_background_id: !!backgroundID ? backgroundID : "",
        isEnvelopePreselectedByAdmin: !!envelope_data_admin?._id,
        cardImage: "",
        background: {
          _id: "",
          color: ""
          // _id: !!(backgroundID || textureID)
          //   ? backgroundID || textureID
          //   : textureIDByAdmin,
          // color: !!(backgroundColor || textureImage)
          //   ? backgroundColor || textureImage
          //   : background_color || textureImageByAdmin
        },
        envelope: {
          // ...templateEnvelopeDetails,
          // liner: {
          //   _id: linerID || "",
          //   image: linerImage || ""
          // },
          // seal: {
          //   _id: sealID || "",
          //   image: sealImage || ""
          // },
          // stamp: { _id: stampID || "", image: stampImage || "" },
          // sticker: { _id: "", image: "" }
        },
        recipient:
          !!recipient_data && recipient_data?.length > 0 ? recipient_data : []
      };

      const stickerPositions =
        !!envelope_sticker_data && envelope_sticker_data?.length > 0
          ? envelope_sticker_data?.map((_sticker: any) => {
              const { sticker_position, ...rest } = _sticker;
              return !!sticker_position
                ? JSON.parse(sticker_position || "")
                : [];
            })
          : [];
      const { page, url } = guestLoginToVievCard || {};
      if (page && url) {
        console.log("sanitizedPayload out---------------", updatedPayload);
        dispatch(
          setGuestLoginToVievCard({
            page: "",
            url: ""
          })
        );
      } else {
        let sanitizedPayload = updatedPayload;
        if (texture_data_admin || envelope_data_admin) {
          sanitizedPayload = {
            ...updatedPayload,
            envelope: {
              ...templateEnvelopeDetails,
              liner: {
                _id: linerID || "",
                image: linerImage || ""
              },
              seal: {
                _id: sealID || "",
                image: sealImage || ""
              },
              stamp: { _id: stampID || "", image: stampImage || "" },
              sticker: { _id: "", image: "" }
            },
            background: {
              _id: !!(backgroundID || textureID)
                ? backgroundID || textureID
                : textureIDByAdmin,
              color: !!(backgroundColor || textureImage)
                ? backgroundColor || textureImage
                : background_color || textureImageByAdmin
            }
          };
        }
        dispatch(setCardTemplateDetails(sanitizedPayload));
        dispatch(
          setUserGivenSavedCardTemplateDetails(
            card_envelope_id ? sanitizedPayload : updatedPayload
          )
        );
        dispatch(setEnvelopeStickerPositions(stickerPositions));
        dispatch(setSavedEnvelopeStickerPositions(stickerPositions));
        dispatch(setIsGreetingCardTemplatedDetailsApiCalled(false));
        dispatch(setUserGivenGlobalMsg(globalMessage || ""));
        dispatch(setUserSavedGlobalMsg(globalMessage || ""));
        dispatch(setUserGivenGlobalMsgColor(globalTextColor || ""));
        dispatch(setUserSavedGlobalMsgColor(globalTextColor || ""));
        dispatch(
          setUserGivenGlobalMsgTextStyle(
            globalText || JSON.stringify({ fontFamily: "Arial" })
          )
        );
        dispatch(
          setUserSavedGlobalMsgTextStyle(
            globalText || JSON.stringify({ fontFamily: "Arial" })
          )
        );
        dispatch(setIsBackdropSavingLoading(false));
        dispatch(setActiveCardCustomizationStep("card-design"));
        loginModalCloseHandler();
      }

      // dispatch(setCardTemplateDetails(updatedPayload));
      // dispatch(setUserGivenSavedCardTemplateDetails(updatedPayload));
      // dispatch(setEnvelopeStickerPositions(stickerPositions));
      // dispatch(setSavedEnvelopeStickerPositions(stickerPositions));
      // dispatch(setIsGreetingCardTemplatedDetailsApiCalled(false));
      // dispatch(setUserGivenGlobalMsg(globalMessage || ""));
      // dispatch(setUserSavedGlobalMsg(globalMessage || ""));
      // dispatch(setUserGivenGlobalMsgColor(globalTextColor || ""));
      // dispatch(setUserSavedGlobalMsgColor(globalTextColor || ""));
      // dispatch(setUserGivenGlobalMsgTextStyle(globalText || ""));
      // dispatch(setUserSavedGlobalMsgTextStyle(globalText || ""));
      // dispatch(setIsBackdropSavingLoading(false));
      // dispatch(setActiveCardCustomizationStep("card-design"));
      // loginModalCloseHandler();
    }
  }, [
    greentingCardTemplateDetailsLoading,
    greentingCardTemplateDetailsSuccess,
    greentingCardTemplateDetailsData,
    isFetched,
    isFetching
  ]);

  useEffect(() => {
    const { query }: any = router;
    if (
      !!query &&
      !!query?.params &&
      query?.params?.length == 2 &&
      !!query?.params[1]
    ) {
      const template_id = decryptID(query?.params[1] || "");
      console.log("404 in", template_id);
      if (!!template_id) {
        setCardTemplateId(template_id);
      } else {
        router.push("/404");
      }
    } else {
      router.push("/404");
    }
  }, [router]);

  // useEffect(() => {
  //   let resizeTimer: number = 0;

  //   const calculateFlipCardHeight = (): void => {
  //     if (window.innerWidth <= 1199) {
  //       const flipCardElements =
  //         document.querySelectorAll<HTMLElement>(".flipCardSecRttInr");
  //       const greetingHeadTops =
  //         document.querySelectorAll<HTMLElement>(".greetingHeadTop");
  //       const flipCardSecLfts =
  //         document.querySelectorAll<HTMLElement>(".flipCardSecLft");
  //       const extraPadding = 110;

  //       if (
  //         flipCardElements.length &&
  //         greetingHeadTops.length &&
  //         flipCardSecLfts.length
  //       ) {
  //         const windowHeight = window.visualViewport
  //           ? window.visualViewport.height
  //           : window.innerHeight;
  //         const greetingHeight = Array.from(greetingHeadTops).reduce(
  //           (sum, el) => sum + el.offsetHeight,
  //           0
  //         );
  //         const leftSectionHeight = Array.from(flipCardSecLfts).reduce(
  //           (sum, el) => sum + el.offsetHeight,
  //           0
  //         );

  //         let newHeight =
  //           windowHeight - greetingHeight - leftSectionHeight - extraPadding;
  //         newHeight = Math.max(newHeight, 0); // Ensure the height is not negative

  //         flipCardElements.forEach((el) => {
  //           el.style.height = `${newHeight}px`;
  //         });
  //       }
  //     } else {
  //       // Reset height for desktop resolutions
  //       const flipCardElements =
  //         document.querySelectorAll<HTMLElement>(".flipCardSecRttInr");
  //       flipCardElements.forEach((el) => {
  //         el.style.height = "";
  //       });
  //     }
  //   };

  //   const handleResize = (): void => {
  //     clearTimeout(resizeTimer);
  //     resizeTimer = window.setTimeout(calculateFlipCardHeight, 250);
  //   };

  //   const handleOrientationChange = (): void => {
  //     setTimeout(calculateFlipCardHeight, 250);
  //   };

  //   const handleClick = (): void => {
  //     calculateFlipCardHeight();
  //   };

  //   // Initial calculation
  //   calculateFlipCardHeight();

  //   // Event listeners
  //   window.addEventListener("resize", handleResize);
  //   window.addEventListener("orientationchange", handleOrientationChange);

  //   // Add click listeners to all buttons and anchors
  //   const buttons = document.querySelectorAll<HTMLButtonElement>("button");
  //   const anchors = document.querySelectorAll<HTMLAnchorElement>("a");
  //   buttons.forEach((button) => button.addEventListener("click", handleClick));
  //   anchors.forEach((anchor) => anchor.addEventListener("click", handleClick));

  //   // Cleanup
  //   return () => {
  //     window.removeEventListener("resize", handleResize);
  //     window.removeEventListener("orientationchange", handleOrientationChange);
  //     buttons.forEach((button) =>
  //       button.removeEventListener("click", handleClick)
  //     );
  //     anchors.forEach((anchor) =>
  //       anchor.removeEventListener("click", handleClick)
  //     );
  //     clearTimeout(resizeTimer);
  //   };
  // }, [activeCardStep]);

  // useEffect(() => {
  //   let resizeTimer: number = 0;

  //   const calculateFlipCardHeight = (): void => {
  //     const isMobile = window.innerWidth <= 1199;
  //     const flipCardElements =
  //       document.querySelectorAll<HTMLElement>(".GreeteingsEditWrp");
  //     const greetingHeadTops =
  //       document.querySelectorAll<HTMLElement>(".greetingHeadTop");
  //     const flipCardSecLfts =
  //       document.querySelectorAll<HTMLElement>(".cmnpaddingFooter");
  //     const extraPadding = 0;

  //     if (isMobile) {
  //       if (
  //         flipCardElements.length &&
  //         greetingHeadTops.length &&
  //         flipCardSecLfts.length
  //       ) {
  //         const windowHeight = window.visualViewport
  //           ? window.visualViewport.height
  //           : window.innerHeight;
  //         const greetingHeight = Array.from(greetingHeadTops).reduce(
  //           (sum, el) => sum + el.offsetHeight,
  //           0
  //         );
  //         const leftSectionHeight = Array.from(flipCardSecLfts).reduce(
  //           (sum, el) => sum + el.offsetHeight,
  //           0
  //         );

  //         let newHeight =
  //           windowHeight - greetingHeight - leftSectionHeight - extraPadding;
  //         newHeight = Math.max(newHeight, 0); // Ensure the height is not negative

  //         flipCardElements.forEach((el) => {
  //           el.style.height = `${newHeight}px`;
  //         });

  //         console.log("Resized for mobile:", {
  //           newHeight,
  //           greetingHeight,
  //           leftSectionHeight
  //         });
  //       }
  //     } else {
  //       // Reset height for desktop resolutions
  //       flipCardElements.forEach((el) => {
  //         el.style.height = "";
  //       });
  //     }
  //   };

  //   const handleResize = (): void => {
  //     clearTimeout(resizeTimer);
  //     resizeTimer = window.setTimeout(calculateFlipCardHeight, 250);
  //   };

  //   const handleOrientationChange = (): void => {
  //     setTimeout(calculateFlipCardHeight, 250);
  //   };

  //   const handleClick = (): void => {
  //     calculateFlipCardHeight();
  //   };

  //   // Initial calculation
  //   calculateFlipCardHeight();

  //   // Event listeners
  //   window.addEventListener("resize", handleResize);
  //   window.addEventListener("orientationchange", handleOrientationChange);

  //   // Add click listeners to all buttons and anchors
  //   const buttons = document.querySelectorAll<HTMLButtonElement>("button");
  //   const anchors = document.querySelectorAll<HTMLAnchorElement>("a");
  //   buttons.forEach((button) => button.addEventListener("click", handleClick));
  //   anchors.forEach((anchor) => anchor.addEventListener("click", handleClick));

  //   // Cleanup
  //   return () => {
  //     window.removeEventListener("resize", handleResize);
  //     window.removeEventListener("orientationchange", handleOrientationChange);
  //     clearTimeout(resizeTimer);
  //   };
  // }, [activeCardStep]);

  // useEffect(() => {
  //   let resizeTimer: number = 0;

  //   const calculateFlipCardHeight = (): void => {
  //     const isMobile = window.innerWidth <= 1199;
  //     const flipCardElements =
  //       document.querySelectorAll<HTMLElement>(".greetingsEditors");
  //     const greetingHeadTops =
  //       document.querySelectorAll<HTMLElement>(".greetingHeadTop");
  //     const flipCardSecLfts =
  //       document.querySelectorAll<HTMLElement>(".cmnpaddingFooter");
  //     const extraPadding = 53;

  //     if (isMobile) {
  //       if (
  //         flipCardElements.length &&
  //         greetingHeadTops.length &&
  //         flipCardSecLfts.length
  //       ) {
  //         const windowHeight = window.visualViewport
  //           ? window.visualViewport.height
  //           : window.innerHeight;
  //         const greetingHeight = Array.from(greetingHeadTops).reduce(
  //           (sum, el) => sum + el.offsetHeight,
  //           0
  //         );
  //         const leftSectionHeight = Array.from(flipCardSecLfts).reduce(
  //           (sum, el) => sum + el.offsetHeight,
  //           0
  //         );

  //         let newHeight =
  //           windowHeight - greetingHeight - leftSectionHeight - extraPadding;
  //         newHeight = Math.max(newHeight, 0); // Ensure the height is not negative

  //         flipCardElements.forEach((el) => {
  //           el.style.height = `${newHeight}px`;
  //         });

  //         console.log("Resized for mobile:", {
  //           newHeight,
  //           greetingHeight,
  //           leftSectionHeight
  //         });
  //       }
  //     } else {
  //       // Reset height for desktop resolutions
  //       flipCardElements.forEach((el) => {
  //         el.style.height = "";
  //       });

  //       console.log("Reset height for desktop");
  //     }
  //   };

  //   const handleResize = (): void => {
  //     clearTimeout(resizeTimer);
  //     resizeTimer = window.setTimeout(calculateFlipCardHeight, 250);
  //   };

  //   const handleOrientationChange = (): void => {
  //     setTimeout(calculateFlipCardHeight, 250);
  //   };

  //   const handleClick = (): void => {
  //     calculateFlipCardHeight();
  //   };

  //   // Initial calculation
  //   calculateFlipCardHeight();

  //   // Event listeners
  //   window.addEventListener("resize", handleResize);
  //   window.addEventListener("orientationchange", handleOrientationChange);

  //   // Add click listeners to all buttons and anchors
  //   const buttons = document.querySelectorAll<HTMLButtonElement>("button");
  //   const anchors = document.querySelectorAll<HTMLAnchorElement>("a");
  //   buttons.forEach((button) => button.addEventListener("click", handleClick));
  //   anchors.forEach((anchor) => anchor.addEventListener("click", handleClick));

  //   // Cleanup
  //   return () => {
  //     window.removeEventListener("resize", handleResize);
  //     window.removeEventListener("orientationchange", handleOrientationChange);
  //     clearTimeout(resizeTimer);
  //   };
  // }, [activeCardStep]);

  // useEffect(() => {
  //   let resizeTimer: number = 0;

  //   const calculateFlipCardHeight = (): void => {
  //     const isMobile = window.innerWidth <= 1199;
  //     const flipCardElements =
  //       document.querySelectorAll<HTMLElement>(".giftoverflowcmn");
  //     const greetingHeadTopsNew =
  //       document.querySelectorAll<HTMLElement>(".greetingHeadTop");
  //     const greetingHeadTops =
  //       document.querySelectorAll<HTMLElement>(".mblOpenBtn");

  //     if (isMobile) {
  //       if (
  //         flipCardElements.length &&
  //         greetingHeadTopsNew.length &&
  //         greetingHeadTops.length
  //       ) {
  //         const windowHeight = window.visualViewport
  //           ? window.visualViewport.height
  //           : window.innerHeight;
  //         const greetingHeight = Array.from(greetingHeadTops).reduce(
  //           (sum, el) => sum + el.offsetHeight,
  //           0
  //         );

  //         const greetingHeadTopsHeight = Array.from(greetingHeadTopsNew).reduce(
  //           (sum, el) => sum + el.offsetHeight,
  //           0
  //         );

  //         let newHeight =
  //           windowHeight - greetingHeight - greetingHeadTopsHeight;
  //         newHeight = Math.max(newHeight, 0); // Ensure the height is not negative

  //         flipCardElements.forEach((el) => {
  //           el.style.height = `${newHeight}px`;
  //         });

  //         console.log("Resized for mobile:", {
  //           newHeight,
  //           greetingHeight
  //         });
  //       }
  //     } else {
  //       // Reset height for desktop resolutions
  //       flipCardElements.forEach((el) => {
  //         el.style.height = "";
  //       });

  //       console.log("Reset height for desktop");
  //     }
  //   };

  //   const handleResize = (): void => {
  //     clearTimeout(resizeTimer);
  //     resizeTimer = window.setTimeout(calculateFlipCardHeight, 250);
  //   };

  //   const handleOrientationChange = (): void => {
  //     setTimeout(calculateFlipCardHeight, 250);
  //   };

  //   const handleClick = (): void => {
  //     calculateFlipCardHeight();
  //   };

  //   // Initial calculation
  //   calculateFlipCardHeight();

  //   // Event listeners
  //   window.addEventListener("resize", handleResize);
  //   window.addEventListener("orientationchange", handleOrientationChange);

  //   // Add click listeners to all buttons and anchors
  //   const buttons = document.querySelectorAll<HTMLButtonElement>("button");
  //   const anchors = document.querySelectorAll<HTMLAnchorElement>("a");
  //   buttons.forEach((button) => button.addEventListener("click", handleClick));
  //   anchors.forEach((anchor) => anchor.addEventListener("click", handleClick));

  //   // Cleanup
  //   return () => {
  //     window.removeEventListener("resize", handleResize);
  //     window.removeEventListener("orientationchange", handleOrientationChange);
  //     clearTimeout(resizeTimer);
  //   };
  // }, [activeCardStep]);

  return (
    <GreetingsWrapStyled>
      <CustomSeo
        pageName={pageProps?.seo_details.seo_meta_title || ""}
        pageDescription={pageProps?.seo_details.seo_meta_description || ""}
      />
      <Box className="greetingsCard">
        {!!isBackdropSavingLoading && (
          <Stack spacing={2} className="loaderSaving">
            <CircularProgress size="30px" />
            Saving...
          </Stack>
        )}
        <Box className="landscapeActive">
          This feature is available only in portrait orientation
        </Box>
        <StepsNavbar />
        <Box className="greetingOuterSec">{renderCurrentStepSection}</Box>
      </Box>
      {/* GREETING SEND MODAL */}
      <MuiModalWrapper
        open={isTemplateCardSend}
        onClose={handelgreetingsSentClose}
        noHeader
        className="cmnModalStyled greetingsSendModal"
      >
        <BtoBModalWrap className="greetingSent top">
          <Box className="greetingsSentIcon">
            <GreetingsSentIcon />
          </Box>
          <Box className="greetingsSentTxt">
            <Typography variant="h2" className="greetingsSentHead">
              Greetings Sent
            </Typography>
            <Typography className="greetingsSentPara">
              We will send the secure greetings card link to the recipient at
              the scheduled time. Thank you for using EverInvite.
            </Typography>
          </Box>
          <Stack
            direction="column"
            alignItems="center"
            className="Btn_Stack greetingsSent"
          >
            <CustomButtonPrimary
              variant="text"
              color="primary"
              fullWidth
              onClick={handelgreetingsSentClose}
              className="cancelBtn"
              disableRipple
            >
              Close
            </CustomButtonPrimary>
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper>
      {/* Login Alert Modal */}
      <MuiModalWrapper
        open={isLoginModalOpen}
        onClose={loginModalCloseHandler}
        noHeader
        className="cmnModalStyled greetingsSendModal"
      >
        <BtoBModalWrap className="greetingSent top">
          <Box className="greetingsSentTxt">
            <Typography variant="h2" className="greetingsSentHead">
              Log In to Continue
            </Typography>
            <Typography className="greetingsSentPara">
              Access your personalized experience by logging in. Your next step
              is just a click away!
            </Typography>
          </Box>
          <Stack
            direction="column"
            alignItems="center"
            className="Btn_Stack gapmarginTop"
          >
            <CustomButtonPrimary
              variant="contained"
              color="primary"
              onClick={loginModalRedirectionalHandler}
              fullWidth
              type="submit"
              disableRipple
            >
              Login
            </CustomButtonPrimary>
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper>
    </GreetingsWrapStyled>
  );
};

export default GreetingsCard;

export const getServerSideProps = async (
  context: GetServerSidePropsContext
) => {
  try {
    const { query, resolvedUrl }: any = context;
    let template_id = "";

    if (
      !!query &&
      !!query?.params &&
      query?.params?.length == 2 &&
      !!query?.params[1]
    ) {
      template_id = decryptID(query?.params[1] || "");
    }
    const response = await getGreetingsCardDetails(
      template_id || "",
      "",
      1,
      10
    );

    console.log(
      "template_id-------------------------------------------",
      template_id,
      response?.data?.data
    );

    const { title, description, thumbnail_image } = response?.data?.data || {};

    return {
      props: {
        data: {
          seo_details: {
            seo_canonical_url: `${process.env.NEXT_APP_BASE_URL}${resolvedUrl}`,
            seo_meta_description: description || "",
            seo_meta_keyword: title || "",
            seo_meta_title: title || "",
            seo_og_description: description || "",
            seo_og_graph_image: `${
              process.env.NEXT_APP_BASE_URL
            }/uploads/card_template/${thumbnail_image || ""}`,
            seo_og_title: title || "",
            seo_page_name: title || "",
            seo_page_url: `${process.env.NEXT_APP_BASE_URL}${resolvedUrl}`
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
