import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import { GreetingsWrapStyled } from "@/styles/StyledComponents/GreetingsWrapStyled";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import AddMessagesIcon from "@/ui/Icons/AddMessagesIcon";
import CustomiseIcon from "@/ui/Icons/CustomiseIcon";
import GiftCardIcon from "@/ui/Icons/GiftCardIcon";
import GreetingsSentIcon from "@/ui/Icons/GreetingsSentIcon";
import RecipentsIcon from "@/ui/Icons/RecipentsIcon";
import ReviewSendIcon from "@/ui/Icons/ReviewSendIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  Button,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography
} from "@mui/material";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import AddGiftCard from "../AddgiftCard/AddGiftCard";
import AddMessages from "../AddMessages/AddMessages";
import CustomSeo from "../CustomSeo/CustomSeo";
import GreetingsCardEditor from "../GreetingsCardEditor/GreetingsCardEditor";
import AddRecipients from "../RecipientComponent/RecipientComponent";
import ReviewSend from "../ReviewSend/ReviewSend";

interface GreetingsMenuItem {
  name: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

interface greetingsInterface {
  greyBack?: boolean;
}

function GreetingsWrapper({ greyBack }: greetingsInterface) {
  // start here

  const [activeStep, setActiveStep] = useState(0);
  const [greetingsSent, setGreetingsSent] = useState(false);
  const [shareLink, setShareLink] = useState(false);

  const handelShareLinkOpen = () => {
    setShareLink(true);
  };

  // const handelShareLinkClose = () => {
  //   setShareLink(false);
  // };

  const handelgreetingsSentOpen = () => {
    setGreetingsSent(true);
  };

  const handelgreetingsSentClose = () => {
    setGreetingsSent(false);
  };

  const handleGreetingsShareModalOpen = () => {
    handelShareLinkOpen();
    handelgreetingsSentOpen();
  };

  const handleStepClick = (index: number) => {
    setActiveStep(index);
  };

  const goToFirstStep = () => {
    setActiveStep(0);
  };

  const goToSecondStep = () => {
    setActiveStep(1);
  };

  const goToThirdStep = () => {
    setActiveStep(2);
  };

  const goToFourStep = () => {
    setActiveStep(3);
  };

  const goToFourFive = () => {
    setActiveStep(4);
  };

  const greetingsMenu: GreetingsMenuItem[] = [
    {
      name: "Customize",
      icon: <CustomiseIcon />,
      content: <GreetingsCardEditor buttonClickNext={goToSecondStep} />
    },
    {
      name: "Gift Card",
      icon: <GiftCardIcon />,
      content: (
        <AddGiftCard
          buttonClickNext={goToThirdStep}
          buttonClickPrev={goToFirstStep}
        />
      )
    },
    {
      name: "Add Recipients",
      icon: <RecipentsIcon />,
      content: (
        <AddRecipients
          buttonClickNext={goToFourStep}
          buttonClickPrev={goToSecondStep}
        />
      )
    },
    {
      name: "Add Messages",
      icon: <AddMessagesIcon />,
      content: (
        <AddMessages
          goToFirstStep={goToFirstStep}
          buttonClickNext={goToFourFive}
          buttonClickPrev={goToThirdStep}
        />
      )
    },
    {
      name: "Review & Send",
      icon: <ReviewSendIcon />,
      content: (
        <ReviewSend
          buttonClickPrev={goToFourStep}
          buttonClickNext={handleGreetingsShareModalOpen}
        />
      )
    }
  ];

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
  // }, [activeStep]);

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
  // }, [activeStep]);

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
  // }, [activeStep]);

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
  // }, [activeStep]);

  const router = useRouter();

  console.log("greyBack", greyBack, shareLink);

  return (
    <GreetingsWrapStyled>
      <CustomSeo pageName="Greetings Editor" />
      <Box className="greetingsWrapper">
        <Box className="landscapeActive">
          This feature is available only in portrait orientation
        </Box>
        <Box className="greetingHeadTop">
          <Button
            className="crossIcon"
            onClick={() => router.push("/greeting-card")}
          >
            <CloseIcon />
          </Button>
          <Box className="greetingsMenuUl">
            <Stepper activeStep={activeStep} alternativeLabel connector={null}>
              {greetingsMenu.map((item, index) => (
                <Step
                  key={`step_${index + 1}`}
                  onClick={() => handleStepClick(index)}
                >
                  <StepLabel icon={item?.icon}>{item?.name}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>
        </Box>
        <Box className="greetingOuterSec">
          {greetingsMenu[activeStep].content}
        </Box>
      </Box>

      {/* Greetings Sent */}
      <MuiModalWrapper
        open={greetingsSent}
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

      {/* Share Your Link */}
      {/* <MuiModalWrapper
        open={shareLink}
        onClose={handelShareLinkClose}
        className="shareLinksec cmnModalStyled"
      >
        <BtoBModalWrap className="shareLinkModal">
          <Box className="secheadingModal">
            <Typography variant="h2" className="HeadingModalHd">
              Share Your Link
            </Typography>
            <Typography variant="body1">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
              commodo at sit mi sed gravida et imperdiet
            </Typography>
          </Box>
          <Box className="shareLink">
            <Box className="copyInput">
              <InputFieldCommon
                placeholder="https://www.everinvite.com/cards/0102A4L2NH7BLM..."
                isHeading
                headingText="Copy Link"
                className="copyBtn"
                adorMentIcon={<CopyBtn2 />}
                disabled
              />
            </Box>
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
              onClick={handelShareLinkClose}
              className="cancelBtn"
              disableRipple
            >
              Cancel
            </CustomButtonPrimary>
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper> */}
    </GreetingsWrapStyled>
  );
}

export default GreetingsWrapper;
