import GroupCardCustomizationStep from "@/components/card-templates/group-greeting-card/group-card-customization-step";
import AddGiftCard from "@/components/card-templates/group-greeting-card/add-gift-card";
import CustomSeo from "@/components/CustomSeo/CustomSeo";
import { useGroupGreetingCardDetails } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { decryptID } from "@/lib/functions/_helpers.lib";
import {
  setActiveCardCustomizationStep,
  setEnvelopeStickerPositions,
  setCardTemplateDetails,
  setIsBackdropSavingLoading,
  setIsGreetingCardTemplatedDetailsApiCalled,
  setIsLoginModalOpen,
  setMessageDetails,
  setSavedEnvelopeStickerPositions,
  setUserGivenGlobalMsg,
  setUserGivenGlobalMsgTextStyle,
  setUserGivenSavedCardTemplateDetails,
  setUserSavedGlobalMsg,
  setUserSavedGlobalMsgTextStyle,
  setUserSavedMessageDetails
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { setGuestLoginToVievCard } from "@/reduxtoolkit/slices/invitationCardSlice";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import { GreetingsWrapStyled } from "@/styles/StyledComponents/GreetingsWrapStyled";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CopyIcon from "@/ui/Icons/CopyIcon";
import GreetingsSentIcon from "@/ui/Icons/GreetingsSentIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import {
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography
} from "@mui/material";
import { useRouter } from "next/router";
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import AddRecipients from "@/components/card-templates/group-greeting-card/add-recipients";
import AddMessage from "@/components/card-templates/group-greeting-card/add-message";
import ReviewSend from "@/components/card-templates/group-greeting-card/review-send";
import StepsNavbar from "@/components/card-templates/group-greeting-card/steps-navbar";
import { getGroupGreetingsCardDetails } from "@/api/functions/user.api";
import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";

interface GreetingsMenuItem {
  name: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

interface greetingsInterface {
  greyBack?: boolean;
}

const GroupGreetingsCard = ({
  data: pageProps
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  // start here
  const router = useRouter();
  const dispatch = useDispatch();

  const [activeStep, setActiveStep] = useState(0);
  const [greetingsSent, setGreetingsSent] = useState(false);
  const [shareLink, setShareLink] = useState(false);
  const [cardTemplateId, setCardTemplateId] = useState("");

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

  const handelgreetingsSentClose = () => {
    // setGreetingsSent(false);
    router.push("/dashboard/group-greetings");
    // dispatch(setIsGreetingSend(false));

    // dispatch(setGreetingCardsDetails({}));
    dispatch(setMessageDetails({}));
  };

  const {
    cardTemplateDetails,
    activeCardCustomizationStep,
    activeCardStep,
    isGreetingCardTemplatedDetailsApiCalled,
    isBackdropSavingLoading,
    envelopeStickerPositions,
    savedEnvelopeStickerPositions,
    isTemplateCardSend,
    isLoginModalOpen,
    userGivenSavedCardTemplateDetails
  }: any = useAppSelector((s) => s.cardTemplateSlice);
  const { guestLoginToVievCard }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );

  const { userData } = useAppSelector((state) => state.userSlice);

  console.log(
    "activeCardCustomizationStep =====>",
    activeCardCustomizationStep,
    activeCardStep
  );

  const renderCurrentStepSection = useMemo(() => {
    const { name, step } = activeCardStep || {};
    switch (name) {
      case "customization":
        return <GroupCardCustomizationStep />;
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

  const copyToClickBoard = () => {
    navigator.clipboard.writeText(
      window.location.origin +
        `/card/group-greeting-editor` +
        `/${cardTemplateId}` +
        `/${cardTemplateDetails?.card_envelope_id}` +
        `/${userData?._id}`
    );
    toast.success("The link has been copied");
  };

  const {
    data: greentingCardTemplateDetailsData,
    isLoading: greentingCardTemplateDetailsLoading,
    isSuccess: greentingCardTemplateDetailsSuccess,
    isFetched,
    isFetching
    // refetch
  } = useGroupGreetingCardDetails(
    cardTemplateId,
    cardTemplateDetails?.card_envelope_id || "",
    !!cardTemplateId,
    1,
    10
  );

  useEffect(() => {
    // console.log(
    //   "stickerPositions======================> out",
    //   isGreetingCardTemplatedDetailsApiCalled,
    //   "isLoading",
    //   greentingCardTemplateDetailsLoading,
    //   "isSuccess",
    //   greentingCardTemplateDetailsSuccess
    // );
    if (
      // !!greentingCardTemplateDetailsSuccess &&
      !greentingCardTemplateDetailsLoading &&
      // !isFetching &&
      // isFetched &&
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
        upload_your_own_data,
        own_editor_data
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
        global_text: globalText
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

      console.log(
        "templateEnvelopeDetails=================",
        templateEnvelopeDetails
      );

      const isThisTemplateUploadYourOwnCategory =
        !!category_data &&
        !!category_data?.title &&
        category_data?.title == "Upload Your Own"
          ? true
          : false;

      const { file: uploadYourOwnFile, file_style } =
        upload_your_own_data || {};
      const {
        multiple_card_envelope_id,
        editor_id,
        message,
        image,
        sticker_img,
        signature,
        message_style,
        text_color
      } = own_editor_data || {};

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
          // // _id: envelopeID || "",
          // // color: envelopeColor || "",
          // // image: envelopeImage || "",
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
        messageData: {
          multiple_card_envelope_id,
          editor_id,
          message,
          image,
          sticker_img,
          signature,
          message_style
        }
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
        dispatch(
          setMessageDetails({
            multiple_card_envelope_id,
            editor_id,
            message,
            image,
            sticker_img,
            signature,
            message_style: message_style || "Arial",
            text_color
          })
        );
        dispatch(
          setUserSavedMessageDetails({
            multiple_card_envelope_id,
            editor_id,
            message,
            image,
            sticker_img,
            signature,
            message_style: message_style || "Arial",
            text_color
          })
        );
        loginModalCloseHandler();
        console.log(
          "stickerPositions======================> called",
          stickerPositions,
          updatedPayload
        );
      }

      // dispatch(setCardTemplateDetails(updatedPayload));
      // dispatch(setUserGivenSavedCardTemplateDetails(updatedPayload));
      // dispatch(setEnvelopeStickerPositions(stickerPositions));
      // dispatch(setSavedEnvelopeStickerPositions(stickerPositions));
      // dispatch(setIsGreetingCardTemplatedDetailsApiCalled(false));
      // dispatch(setUserGivenGlobalMsg(globalMessage || ""));
      // dispatch(setUserSavedGlobalMsg(globalMessage || ""));
      // dispatch(setUserGivenGlobalMsgTextStyle(globalText || ""));
      // dispatch(setUserSavedGlobalMsgTextStyle(globalText || ""));
      // dispatch(setIsBackdropSavingLoading(false));
      // dispatch(setActiveCardCustomizationStep("card-design"));
      // dispatch(
      //   setMessageDetails({
      //     multiple_card_envelope_id,
      //     editor_id,
      //     message,
      //     image,
      //     sticker_img,
      //     signature,
      //     message_style: message_style || "Arial",
      //     text_color
      //   })
      // );
      // dispatch(
      //   setUserSavedMessageDetails({
      //     multiple_card_envelope_id,
      //     editor_id,
      //     message,
      //     image,
      //     sticker_img,
      //     signature,
      //     message_style: message_style || "Arial",
      //     text_color
      //   })
      // );
      // loginModalCloseHandler();
      // console.log(
      //   "stickerPositions======================> called",
      //   stickerPositions,
      //   updatedPayload
      // );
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

  console.log(
    "cardTemplateDetails userGivenSavedCardTemplateDetails------------------",
    cardTemplateDetails,
    userGivenSavedCardTemplateDetails
  );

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
      {/* Greetings Sent */}
      <MuiModalWrapper
        open={isTemplateCardSend}
        // onClose={handelgreetingsSentClose}
        noHeader
        className="cmnModalStyled greetingsSendModal"
      >
        <BtoBModalWrap className="greetingSent top">
          <Box className="greetingsSentIcon">
            <GreetingsSentIcon />
          </Box>
          <Box className="greetingsSentTxt">
            <Typography variant="h2" className="greetingsSentHead">
              {!!cardTemplateDetails?.date
                ? "Share Your Link"
                : "Your Greeting Card has been send"}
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
            {!!cardTemplateDetails?.date && (
              <>
                <Box className="copy_heading">
                  {/* <Typography variant="h3">Share Your Link</Typography> */}
                  {/* <Typography>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
                commodo at sit mi sed gravida et imperdiet
              </Typography> */}
                </Box>
                <Typography className="copy_link_text">
                  Click to Copy Link
                </Typography>
                <Box className="copy_box" onClick={copyToClickBoard}>
                  <Typography>
                    {window.location.origin +
                      `/card/group-greeting-editor` +
                      `/${cardTemplateId}` +
                      `/${cardTemplateDetails?.card_envelope_id}` +
                      `/${userData?._id}`}
                  </Typography>
                  <Button className="copy_btn">
                    <CopyIcon />
                  </Button>
                </Box>
              </>
            )}
            {/* <CustomButtonPrimary
              variant="text"
              color="primary"
              fullWidth
              onClick={copyToClickBoard}
              className="cancelBtn"
              disableRipple
            >
              Click to copy the link and share the link with editors
            </CustomButtonPrimary> */}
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

export default GroupGreetingsCard;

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
    const response = await getGroupGreetingsCardDetails(
      template_id || "",
      "",
      1,
      10
    );

    console.log(
      "grp template_id-------------------------------------------",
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
