/* eslint-disable no-undef */
import Seo from "@/components/Seo/Seo";
import useOnlineStatus from "@/hooks/utils/useDetectOnline";
import { WrapperStyle } from "@/styles/StyledComponents/WrapperStyle";
import { primaryColors } from "@/themes/_muiPalette";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import { useRouter } from "next/router";
import React, { useEffect, useMemo } from "react";
import Footer from "../Footer/Footer";
import Header from "../Header/Header";

interface wrapperProps {
  children: React.ReactNode;
  isLoggedIn?: boolean;
  pageName?: string;
  pageDescription?: string;
  isDasBoardHeader?: boolean;
}

const Wrapper = (props: wrapperProps) => {
  const { isLoggedIn, children, pageName, pageDescription, isDasBoardHeader } =
    props;

  const [open, setOpen] = React.useState(false);
  const handleClose = () => {
    setOpen(false);
  };
  // const handleOpen = () => {
  //   setOpen(true);
  // };

  // useEffect(() => {
  //   if (document) {
  //     const hdrElm = document.querySelector<HTMLElement>(".main_head");
  //     const hdrHeight = hdrElm?.clientHeight;
  //     const paaddngELM = document.querySelector<HTMLElement>(".body_content");
  //     if (!!paaddngELM) {
  //       paaddngELM.style.paddingTop = hdrHeight + "px";
  //     }
  //   }
  // });
  const router = useRouter();

  const routerText = router.pathname.split("");

  routerText.shift();
  const favText = routerText.join("").toString().toLowerCase();
  const projectName = "EverInvite";

  useOnlineStatus();

  const defaultPageName = useMemo(() => {
    if (!!favText) {
      const getLastEle =
        favText?.split("/")?.length > 0
          ? favText.split("/").at(-1)
            ? favText.split("/").at(-1)?.replaceAll("-", " ")
            : ""
          : "";
      return getLastEle;
    } else {
      return "";
    }
  }, [favText]);


  const calculateMinHeight = () => {
    if (typeof window !== "undefined") {
      // Get the heights of the header and footer
      const mainHead = document.querySelector(".main_head") as HTMLElement;
      const footerStyld = document.querySelector(".footerStyld") as HTMLElement;
      const bodyContent = document.querySelector(
        ".body_content"
      ) as HTMLElement;

      if (mainHead && footerStyld && bodyContent) {
        // Convert 100vh to pixels
        const vh = window.innerHeight; // This represents 100vh in pixels

        // Calculate the heights of the header and footer
        const mainHeadHeight = mainHead.getBoundingClientRect().height;
        const footerStyldHeight = footerStyld.getBoundingClientRect().height;

        // Calculate the minHeight by subtracting header and footer heights from 100vh
        const minHeight = mainHeadHeight + footerStyldHeight;

        // Set the minHeight for the body_content
        bodyContent.style.minHeight = `calc(100vh - ${mainHeadHeight}px - ${footerStyldHeight}px)`;
      }
    }
  };

  useEffect(() => {
    // Calculate minHeight on page load
    calculateMinHeight();

    // Handle window resize and orientation change
    const handleResize = () => {
      setTimeout(() => {
        calculateMinHeight();
      }, 100); // Adjust the timeout duration as needed
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    // Cleanup event listeners on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, []);

  return (
    <WrapperStyle>
      <Seo
        title={
          router.pathname === "/"
            ? `${projectName}`
            : `${pageName || defaultPageName} | ${projectName}`
        }
        canonical=""
        description={pageDescription || ""}
        url=""
        image=""
      />
      <Header isLoggedIn={isLoggedIn} dasBoardHeader={isDasBoardHeader} />

      <Box className="body_content">{children}</Box>

      <Footer />

      <Backdrop
        sx={{
          color: `${primaryColors?.white}`,
          zIndex: (theme) => theme.zIndex.drawer + 1
        }}
        open={open}
        onClick={handleClose}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    </WrapperStyle>
  );
};

export default Wrapper;
