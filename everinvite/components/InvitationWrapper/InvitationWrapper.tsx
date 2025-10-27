import { GreetingsWrapStyled } from "@/styles/StyledComponents/GreetingsWrapStyled";
import AddGuestIcon from "@/ui/Icons/AddGuestIcon";
import CustomiseIcon from "@/ui/Icons/CustomiseIcon";
import EventDetailsIcon from "@/ui/Icons/EventDetailsIcon";
import GiftingIcon from "@/ui/Icons/GiftingIcon";
import ReviewSendIcon from "@/ui/Icons/ReviewSendIcon";
import SettingsIcon from "@/ui/Icons/SettingsIcon";
import CloseIcon from "@mui/icons-material/Close";
import { Box, Button, Step, StepLabel, Stepper } from "@mui/material";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import AddGuest from "../AddGuest/AddGuest";
import CustomSeo from "../CustomSeo/CustomSeo";
import InvitationCardEditor from "../InvitationCardEditor/InvitationCardEditor";
import InvitationEventDetails from "../InvitationEventDetails/InvitationEventDetails";
import InvitationGiftDetails from "../InvitationGiftDetails/InvitationGiftDetails";
import InvitationReviewSend from "../InvitationReviewSend/InvitationReviewSend";
import InvitationSetting from "../InvitationSetting/InvitationSetting";

interface InvitationMenuProps {
  name: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

interface invititaionWrapperProps {
  greyBack?: boolean;
}

const InvitationWrapper: React.FC<invititaionWrapperProps> = ({ greyBack }) => {
  const [activeStep, setActiveStep] = useState(0);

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

  const goToFourSix = () => {
    setActiveStep(5);
  };

  const invitationMenu: InvitationMenuProps[] = [
    {
      name: "Customize",
      icon: <CustomiseIcon />,
      content: <InvitationCardEditor buttonClickNext={goToSecondStep} />
    },
    {
      name: "Event Details",
      icon: <EventDetailsIcon />,
      content: (
        <InvitationEventDetails
          buttonClickNext={goToThirdStep}
          buttonClickPrev={goToFirstStep}
        />
      )
    },
    {
      name: "Gifting",
      icon: <GiftingIcon />,
      content: (
        <InvitationGiftDetails
          buttonClickNext={goToFourStep}
          buttonClickPrev={goToSecondStep}
        />
      )
    },
    {
      name: "Settings",
      icon: <SettingsIcon />,
      content: (
        <InvitationSetting
          buttonClickNext={goToFourFive}
          buttonClickPrev={goToThirdStep}
        />
      )
    },
    {
      name: "Add Guest",
      icon: <AddGuestIcon />,
      content: (
        <AddGuest
          buttonClickPrev={goToFourStep}
          buttonClickNext={goToFourSix}
        />
      )
    },
    {
      name: "Review & Send",
      icon: <ReviewSendIcon />,
      content: <InvitationReviewSend buttonClickPrev={goToFourFive} />
    }
  ];

  useEffect(() => {
    let resizeTimer: number = 0;

    const calculateFlipCardHeight = (): void => {
      if (window.innerWidth <= 1199) {
        const flipCardElements =
          document.querySelectorAll<HTMLElement>(".flipCardSecRttInr");
        const greetingHeadTops =
          document.querySelectorAll<HTMLElement>(".greetingHeadTop");
        const flipCardSecLfts =
          document.querySelectorAll<HTMLElement>(".flipCardSecLft");
        const extraPadding = 110;

        if (
          flipCardElements.length &&
          greetingHeadTops.length &&
          flipCardSecLfts.length
        ) {
          const windowHeight = window.visualViewport
            ? window.visualViewport.height
            : window.innerHeight;
          const greetingHeight = Array.from(greetingHeadTops).reduce(
            (sum, el) => sum + el.offsetHeight,
            0
          );
          const leftSectionHeight = Array.from(flipCardSecLfts).reduce(
            (sum, el) => sum + el.offsetHeight,
            0
          );

          let newHeight =
            windowHeight - greetingHeight - leftSectionHeight - extraPadding;
          newHeight = Math.max(newHeight, 0); // Ensure the height is not negative

          flipCardElements.forEach((el) => {
            el.style.height = `${newHeight}px`;
          });
        }
      } else {
        // Reset height for desktop resolutions
        const flipCardElements =
          document.querySelectorAll<HTMLElement>(".flipCardSecRttInr");
        flipCardElements.forEach((el) => {
          el.style.height = "";
        });
      }
    };

    const handleResize = (): void => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(calculateFlipCardHeight, 250);
    };

    const handleOrientationChange = (): void => {
      setTimeout(calculateFlipCardHeight, 250);
    };

    const handleClick = (): void => {
      calculateFlipCardHeight();
    };

    // Initial calculation
    calculateFlipCardHeight();

    // Event listeners
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleOrientationChange);

    // Add click listeners to all buttons and anchors
    const buttons = document.querySelectorAll<HTMLButtonElement>("button");
    const anchors = document.querySelectorAll<HTMLAnchorElement>("a");
    buttons.forEach((button) => button.addEventListener("click", handleClick));
    anchors.forEach((anchor) => anchor.addEventListener("click", handleClick));

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleOrientationChange);
      buttons.forEach((button) =>
        button.removeEventListener("click", handleClick)
      );
      anchors.forEach((anchor) =>
        anchor.removeEventListener("click", handleClick)
      );
      clearTimeout(resizeTimer);
    };
  }, [activeStep]);

  useEffect(() => {
    let resizeTimer: number = 0;

    const calculateFlipCardHeight = (): void => {
      const isMobile = window.innerWidth <= 1199;
      const flipCardElements =
        document.querySelectorAll<HTMLElement>(".GreeteingsEditWrp");
      const greetingHeadTops =
        document.querySelectorAll<HTMLElement>(".greetingHeadTop");
      const flipCardSecLfts =
        document.querySelectorAll<HTMLElement>(".cmnpaddingFooter");
      const extraPadding = 0;

      if (isMobile) {
        if (
          flipCardElements.length &&
          greetingHeadTops.length &&
          flipCardSecLfts.length
        ) {
          const windowHeight = window.visualViewport
            ? window.visualViewport.height
            : window.innerHeight;
          const greetingHeight = Array.from(greetingHeadTops).reduce(
            (sum, el) => sum + el.offsetHeight,
            0
          );
          const leftSectionHeight = Array.from(flipCardSecLfts).reduce(
            (sum, el) => sum + el.offsetHeight,
            0
          );

          let newHeight =
            windowHeight - greetingHeight - leftSectionHeight - extraPadding;
          newHeight = Math.max(newHeight, 0); // Ensure the height is not negative

          flipCardElements.forEach((el) => {
            el.style.height = `${newHeight}px`;
          });

          console.log("Resized for mobile:", {
            newHeight,
            greetingHeight,
            leftSectionHeight
          });
        }
      } else {
        // Reset height for desktop resolutions
        flipCardElements.forEach((el) => {
          el.style.height = "";
        });

        console.log("Reset height for desktop");
      }
    };

    const handleResize = (): void => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(calculateFlipCardHeight, 250);
    };

    const handleOrientationChange = (): void => {
      setTimeout(calculateFlipCardHeight, 250);
    };

    const handleClick = (): void => {
      calculateFlipCardHeight();
    };

    // Initial calculation
    calculateFlipCardHeight();

    // Event listeners
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleOrientationChange);

    // Add click listeners to all buttons and anchors
    const buttons = document.querySelectorAll<HTMLButtonElement>("button");
    const anchors = document.querySelectorAll<HTMLAnchorElement>("a");
    buttons.forEach((button) => button.addEventListener("click", handleClick));
    anchors.forEach((anchor) => anchor.addEventListener("click", handleClick));

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleOrientationChange);
      clearTimeout(resizeTimer);
    };
  }, [activeStep]);

  useEffect(() => {
    let resizeTimer: number = 0;

    const calculateFlipCardHeight = (): void => {
      const isMobile = window.innerWidth <= 1199;
      const flipCardElements =
        document.querySelectorAll<HTMLElement>(".greetingsEditors");
      const greetingHeadTops =
        document.querySelectorAll<HTMLElement>(".greetingHeadTop");
      const flipCardSecLfts =
        document.querySelectorAll<HTMLElement>(".cmnpaddingFooter");
      const extraPadding = 53;

      if (isMobile) {
        if (
          flipCardElements.length &&
          greetingHeadTops.length &&
          flipCardSecLfts.length
        ) {
          const windowHeight = window.visualViewport
            ? window.visualViewport.height
            : window.innerHeight;
          const greetingHeight = Array.from(greetingHeadTops).reduce(
            (sum, el) => sum + el.offsetHeight,
            0
          );
          const leftSectionHeight = Array.from(flipCardSecLfts).reduce(
            (sum, el) => sum + el.offsetHeight,
            0
          );

          let newHeight =
            windowHeight - greetingHeight - leftSectionHeight - extraPadding;
          newHeight = Math.max(newHeight, 0); // Ensure the height is not negative

          flipCardElements.forEach((el) => {
            el.style.height = `${newHeight}px`;
          });

          console.log("Resized for mobile:", {
            newHeight,
            greetingHeight,
            leftSectionHeight
          });
        }
      } else {
        // Reset height for desktop resolutions
        flipCardElements.forEach((el) => {
          el.style.height = "";
        });

        console.log("Reset height for desktop");
      }
    };

    const handleResize = (): void => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(calculateFlipCardHeight, 250);
    };

    const handleOrientationChange = (): void => {
      setTimeout(calculateFlipCardHeight, 250);
    };

    const handleClick = (): void => {
      calculateFlipCardHeight();
    };

    // Initial calculation
    calculateFlipCardHeight();

    // Event listeners
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleOrientationChange);

    // Add click listeners to all buttons and anchors
    const buttons = document.querySelectorAll<HTMLButtonElement>("button");
    const anchors = document.querySelectorAll<HTMLAnchorElement>("a");
    buttons.forEach((button) => button.addEventListener("click", handleClick));
    anchors.forEach((anchor) => anchor.addEventListener("click", handleClick));

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleOrientationChange);
      clearTimeout(resizeTimer);
    };
  }, [activeStep]);

  useEffect(() => {
    let resizeTimer: number = 0;

    const calculateFlipCardHeight = (): void => {
      const isMobile = window.innerWidth <= 1199;
      const flipCardElements =
        document.querySelectorAll<HTMLElement>(".giftoverflowcmn");
      const greetingHeadTopsNew =
        document.querySelectorAll<HTMLElement>(".greetingHeadTop");
      const greetingHeadTops =
        document.querySelectorAll<HTMLElement>(".mblOpenBtn");

      if (isMobile) {
        if (
          flipCardElements.length &&
          greetingHeadTops.length &&
          greetingHeadTopsNew.length
        ) {
          const windowHeight = window.visualViewport
            ? window.visualViewport.height
            : window.innerHeight;
          const greetingHeight = Array.from(greetingHeadTops).reduce(
            (sum, el) => sum + el.offsetHeight,
            0
          );

          const greetingHeightNew = Array.from(greetingHeadTopsNew).reduce(
            (sum, el) => sum + el.offsetHeight,
            0
          );

          let newHeight = windowHeight - greetingHeight - greetingHeightNew;
          newHeight = Math.max(newHeight, 0); // Ensure the height is not negative

          flipCardElements.forEach((el) => {
            el.style.height = `${newHeight}px`;
          });

          console.log("Resized for mobile:", {
            newHeight,
            greetingHeight
          });
        }
      } else {
        // Reset height for desktop resolutions
        flipCardElements.forEach((el) => {
          el.style.height = "";
        });

        console.log("Reset height for desktop");
      }
    };

    const handleResize = (): void => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(calculateFlipCardHeight, 250);
    };

    const handleOrientationChange = (): void => {
      setTimeout(calculateFlipCardHeight, 250);
    };

    const handleClick = (): void => {
      calculateFlipCardHeight();
    };

    // Initial calculation
    calculateFlipCardHeight();

    // Event listeners
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleOrientationChange);

    // Add click listeners to all buttons and anchors
    const buttons = document.querySelectorAll<HTMLButtonElement>("button");
    const anchors = document.querySelectorAll<HTMLAnchorElement>("a");
    buttons.forEach((button) => button.addEventListener("click", handleClick));
    anchors.forEach((anchor) => anchor.addEventListener("click", handleClick));

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleOrientationChange);
      clearTimeout(resizeTimer);
    };
  }, [activeStep]);

  const router = useRouter();
  console.log(greyBack);

  return (
    // <GreetingsWrapStyled>
    //   <Box className="invitation_card_wrapper">
    //     <Box className="invitation_wrap_top">
    //       <Button className="crossIcon">
    //         <CloseIcon />
    //       </Button>
    //       <Box className="invitation_wrap_head_menu">
    //         <Stepper activeStep={activeStep} alternativeLabel connector={null}>
    //           {invitationMenu.map((item, index) => (
    //             <Step key={index} onClick={() => handleStepClick(index)}>
    //               <StepLabel icon={item?.icon}>{item?.name}</StepLabel>
    //             </Step>
    //           ))}
    //         </Stepper>
    //       </Box>
    //     </Box>
    //     <Box className="invitation_outer_sec">
    //       {invitationMenu[activeStep].content}
    //     </Box>
    //   </Box>
    // </GreetingsWrapStyled>

    <GreetingsWrapStyled>
      <CustomSeo pageName="Invitation Card Editor" />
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
              {invitationMenu.map((item, index) => (
                <Step
                  key={`invite_${index + 1}`}
                  onClick={() => handleStepClick(index)}
                >
                  <StepLabel icon={item?.icon}>{item?.name}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>
        </Box>
        <Box className="greetingOuterSec">
          {invitationMenu[activeStep].content}
        </Box>
      </Box>
    </GreetingsWrapStyled>
  );
};

export default InvitationWrapper;
