import { getGreetingsCardDetails } from "@/api/functions/user.api";
import CustomSeo from "@/components/CustomSeo/CustomSeo";
import AddGuest from "@/components/card-templates/invitation-card/add-guest";
import EventDetails from "@/components/card-templates/invitation-card/event-details";
import Gifting from "@/components/card-templates/invitation-card/gifting";
import InvitationCardCustomization from "@/components/card-templates/invitation-card/invitation-card-customization";
import ReviewAndSend from "@/components/card-templates/invitation-card/review-and-send";
import Settings from "@/components/card-templates/invitation-card/settings";
import StepNavbar from "@/components/card-templates/invitation-card/step-navbar";
// import AddGuest from "@/components/invitation-card-editor/add-guest";
// import EventDetails from "@/components/invitation-card-editor/event-details";
// import Gifting from "@/components/invitation-card-editor/gifting";
// import InvitationCardCustomization from "@/components/invitation-card-editor/invitation-card-customization";
// import ReviewAndSend from "@/components/invitation-card-editor/review-and-send";
// import Settings from "@/components/invitation-card-editor/settings";
// import StepNavbar from "@/components/invitation-card-editor/step-navbar";
import { useGreetingCardDetails } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { decryptID } from "@/lib/functions/_helpers.lib";
import {
  // setGuestLoginToVievCard,
  setCardTemplateDetails,
  setEnvelopeStickerPositions,
  setIsBackdropSavingLoading,
  setIsLoginModalOpen,
  setSavedEnvelopeStickerPositions,
  setUserGivenSavedCardTemplateDetails
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { setGuestLoginToVievCard } from "@/reduxtoolkit/slices/invitationCardSlice";
import { GreetingsWrapStyled } from "@/styles/StyledComponents/GreetingsWrapStyled";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import GreetingsSentIcon from "@/ui/Icons/GreetingsSentIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { Box, CircularProgress, Stack, Typography } from "@mui/material";
import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import { useRouter } from "next/router";
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";

const InvitationCardEditor = ({
  data: pageProps
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const {
    activeCardStep,
    cardTemplateDetails,
    isLoginModalOpen,
    isBackdropSavingLoading,
    isTemplateCardSend,
    userGivenSavedCardTemplateDetails
  }: any = useAppSelector((s) => s.cardTemplateSlice);
  const { guestLoginToVievCard }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );
  const [activeStep, setActiveStep] = useState(0);
  const [cardTemplateId, setCardTemplateId] = useState("");
  const [loadedFonts, setLoadedFonts] = useState<string[]>([]);

  const {
    data: invitationCardTemplateDetailsData,
    isLoading: invitationCardTemplateDetailsLoading,
    isSuccess: invitationCardTemplateDetailsSuccess,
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

  const loginModalCloseHandler = () => {
    dispatch(setIsLoginModalOpen(false));
  };
  const loginModalRedirectionalHandler = () => {
    dispatch(
      setGuestLoginToVievCard({
        page: "invitation-card-view",
        url: router.asPath || ""
      })
    );
    router.push(`/auth/login/`);
    loginModalCloseHandler();
  };

  const handelInvitationsSentClose = () => {
    // setGreetingsSent(false);
    router.push("/dashboard/invitation-cards");
    // dispatch(setIsGreetingSend(false));
  };

  // console.log(greyBack);
  const renderModuleSectionHandler = useMemo(() => {
    const { name, value } = activeCardStep || {};
    switch (name) {
      case "customization":
        return <InvitationCardCustomization />;
      case "event_details":
        return <EventDetails />;
      case "gifting":
        return <Gifting />;
      case "settings":
        return <Settings />;
      case "add_guest":
        return <AddGuest />;
      case "review_and_send":
        return <ReviewAndSend />;
      default:
        return <></>;
    }
  }, [activeCardStep]);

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
  //         greetingHeadTops.length &&
  //         greetingHeadTopsNew.length
  //       ) {
  //         const windowHeight = window.visualViewport
  //           ? window.visualViewport.height
  //           : window.innerHeight;
  //         const greetingHeight = Array.from(greetingHeadTops).reduce(
  //           (sum, el) => sum + el.offsetHeight,
  //           0
  //         );

  //         const greetingHeightNew = Array.from(greetingHeadTopsNew).reduce(
  //           (sum, el) => sum + el.offsetHeight,
  //           0
  //         );

  //         let newHeight = windowHeight - greetingHeight - greetingHeightNew;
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
      if (template_id) {
        setCardTemplateId(template_id);
      } else {
        router.push("/404");
      }
    } else {
      router.push("/404");
    }
  }, [router]);

  useEffect(() => {
    if (
      !invitationCardTemplateDetailsLoading &&
      Object.keys(invitationCardTemplateDetailsData || {})?.length > 0
    ) {
      const {
        _id,
        background_color,
        variant,
        card_text,
        file,
        upload_type,
        card_envelope_data,
        texture_data_admin,
        envelope_data_admin,
        card_envelope_event_data,
        envelope_data,
        seal_data,
        liner_data,
        stamp_data,
        envelope_sticker_data,
        background_data,
        recipient_data,
        co_host_data,
        card_question_data,
        category_data,
        upload_your_own_data
      } = invitationCardTemplateDetailsData || {};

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
        card_text: userSavedCardText,
        isGuestListVisible
      } = card_envelope_data || {};
      const { _id: sealID, image: sealImage } = seal_data || {};
      const { _id: linerID, liner_image: linerImage } = liner_data || {};
      const { _id: stampID, stamp_image: stampImage } = stamp_data || {};
      const {
        _id: backgroundID,
        color: backgroundColor,
        texture_data: textureData
      } = background_data || {};
      const {
        _id: card_envelope_event_id,
        event_name,
        event_date,
        event_time,
        event_timezone,
        event_location,
        location,
        host_name,
        host_phone,
        notes
        // co_hosts
      } = card_envelope_event_data || {};
      const [long, lat] =
        !!location?.coordinates && location?.coordinates?.length > 0
          ? location?.coordinates
          : [];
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

      console.log(
        "templateEnvelopeDetails=================",
        templateEnvelopeDetails
      );
      const cardTextArray = card_envelope_id
        ? userSavedCardText
          ? JSON.parse(userSavedCardText || "")
          : []
        : card_text
        ? JSON.parse(card_text || "")
        : [];
      const isThisTemplateUploadYourOwnCategory = !!(
        !!category_data &&
        !!category_data?.title &&
        category_data?.title == "Upload Your Own"
      );

      const { file: uploadYourOwnFile, file_style } =
        upload_your_own_data || {};

      const updatedPayload = {
        _id,
        variant,
        cardType: "invitation",
        categoryName: isThisTemplateUploadYourOwnCategory
          ? "upload_your_own"
          : "",
        subcategory_id:
          (invitationCardTemplateDetailsData as any)?.subcategory_id || "",
        file_style,
        card_text: cardTextArray,
        templateCardfile: isThisTemplateUploadYourOwnCategory
          ? uploadYourOwnFile
          : file || "",
        templateCardfileType: upload_type || "",
        card_envelope_id: card_envelope_id || "",
        card_background_id: backgroundID || "",
        isEnvelopePreselectedByAdmin: !!preSelectedEnvelopeIDByAdmin,
        cardImage: "",
        isGuestListVisible: !!isGuestListVisible,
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
          // _id: "",
          // color: "",
          // image: "",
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
          !!recipient_data && recipient_data?.length > 0 ? recipient_data : [],
        ...(!!card_envelope_event_data &&
        Object.keys(card_envelope_event_data || {}).length > 0
          ? {
              card_envelope_event_data: {
                card_envelope_event_id,
                event_name,
                event_date,
                event_time,
                event_timezone,
                event_location,
                host_name,
                host_phone,
                notes,
                // co_hosts: !!co_hosts ? JSON.parse(co_hosts || "") : [],
                // co_hosts: co_hosts,
                long,
                lat
              }
            }
          : {}),
        co_host_data: co_host_data || [],
        card_question_data
      };

      const stickerPositions =
        !!envelope_sticker_data && envelope_sticker_data?.length > 0
          ? envelope_sticker_data?.map((_sticker: any) => {
              const { sticker_position, ...rest } = _sticker;
              return sticker_position ? JSON.parse(sticker_position || "") : [];
            })
          : [];
      const { page, url } = guestLoginToVievCard || {};
      console.log(
        "sanitizedPayload out---------------",
        updatedPayload,
        invitationCardTemplateDetailsData
      );
      console.log("guestLoginToVievCard---------------", guestLoginToVievCard);
      if (page && url) {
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
              _id:
                backgroundID || textureID
                  ? backgroundID || textureID
                  : textureIDByAdmin,
              color:
                backgroundColor || textureImage
                  ? backgroundColor || textureImage
                  : background_color || textureImageByAdmin
            }
          };
        }
        dispatch(setCardTemplateDetails(sanitizedPayload));
        dispatch(
          setUserGivenSavedCardTemplateDetails(
            cardTemplateDetails?.tempalteCardType == "upload_your_own"
              ? updatedPayload
              : card_envelope_id
              ? sanitizedPayload
              : updatedPayload
          )
        );
        dispatch(setEnvelopeStickerPositions(stickerPositions));
        dispatch(setSavedEnvelopeStickerPositions(stickerPositions));
        dispatch(setIsBackdropSavingLoading(false));
      }
    }
  }, [
    invitationCardTemplateDetailsLoading,
    invitationCardTemplateDetailsSuccess,
    invitationCardTemplateDetailsData,
    isFetched,
    isFetching
  ]);

  useEffect(() => {
    const getFontList: any =
      Array.isArray(cardTemplateDetails?.card_text) &&
      cardTemplateDetails.card_text.length > 0
        ? Array.from(
            new Set(
              cardTemplateDetails.card_text.map(
                (textObj: any) => textObj?.fontFamily
              )
            )
          ).filter(Boolean)
        : [];

    if (getFontList.length === 0) {
      setLoadedFonts(["Arial"]);
      return;
    }

    // ✅ Wait for the browser to finish parsing font styles
    document.fonts.ready
      .then(() => {
        const fontLoadPromises = getFontList.map((fontName: any) =>
          document.fonts.load(`1rem "${fontName}"`).then(() => fontName)
        );

        return Promise.all(fontLoadPromises);
      })
      .then((loadedFonts) => {
        console.log("✅ Fonts loaded:", loadedFonts);
        setLoadedFonts(
          loadedFonts && loadedFonts?.length > 0 ? loadedFonts : ["Arial"]
        );
      })
      .catch((err) => {
        console.error("Font load error", err);
        setLoadedFonts(["Arial"]);
      });

    // document.body.classList.add('overflow-hide-body') //
  }, [cardTemplateDetails?.card_text]);

  useEffect(() => {
    // Add class on first mount
    document.body.classList.add("overflow-hide-body");

    const updateBodyClass = () => {
      if (
        activeCardStep?.name === "review_and_send" &&
        activeCardStep?.step === 4
      ) {
        document.body.classList.remove("overflow-hide-body");
        console.log("Condition met: Removed class");
      } else {
        document.body.classList.add("overflow-hide-body");
        console.log("Condition not met: Added class");
      }
    };

    // Slight delay ensures DOM is ready before manipulation
    const timeout = setTimeout(updateBodyClass, 0);

    return () => {
      clearTimeout(timeout);
      document.body.classList.remove("overflow-hide-body");
      console.log("Unmount: Removed class");
    };
  }, [activeCardStep]);

  console.log("areAllElementsPresent------------------->", loadedFonts);

  console.log("activeCardStep", activeCardStep);

  console.log(
    "cardTemplateDetails?.recipient--------------------------------------------------",
    cardTemplateDetails?.card_text
  );
  console.log(
    "card_text outside--------------------------------------------------",
    cardTemplateDetails
  );

  console.log(
    "show cardTemplateDetails--------------------------------------------------",
    userGivenSavedCardTemplateDetails,
    cardTemplateDetails
  );

  return (
    <GreetingsWrapStyled>
      <CustomSeo
        pageName={pageProps?.seo_details.seo_meta_title || ""}
        pageDescription={pageProps?.seo_details.seo_meta_description || ""}
      />
      {!!isBackdropSavingLoading && (
        <Stack spacing={2} className="loaderSaving">
          <CircularProgress size="30px" />
          Saving...
        </Stack>
      )}
      {loadedFonts && loadedFonts?.length > 0 && (
        <Box className="greetingsWrapper">
          <Box className="landscapeActive">
            This feature is available only in portrait orientation
          </Box>
          <StepNavbar />
          {!invitationCardTemplateDetailsLoading && (
            <Box className="greetingOuterSec">{renderModuleSectionHandler}</Box>
          )}
        </Box>
      )}
      {/* LOGIN MODAL */}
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
      {/* iNVITATION SEND CONFIRMATION MODAL */}
      <MuiModalWrapper
        open={isTemplateCardSend}
        onClose={handelInvitationsSentClose}
        noHeader
        className="cmnModalStyled greetingsSendModal"
      >
        <BtoBModalWrap className="greetingSent top">
          <Box className="greetingsSentIcon">
            <GreetingsSentIcon />
          </Box>
          <Box className="greetingsSentTxt">
            <Typography variant="h2" className="greetingsSentHead">
              Invitation Sent
            </Typography>
            <Typography className="greetingsSentPara">
              We will send the secure invitation card link to the guest. Thank
              you for using EverInvite.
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
              onClick={handelInvitationsSentClose}
              className="cancelBtn"
              disableRipple
            >
              Close
            </CustomButtonPrimary>
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper>
    </GreetingsWrapStyled>
  );
};

export default InvitationCardEditor;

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
