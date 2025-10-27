import { AddMessagesWrapper } from "@/styles/StyledComponents/AddMessagesStyled";
import BackArrowIocn from "@/ui/Icons/BackArrowIocn";
import { Box, IconButton, useMediaQuery, useTheme } from "@mui/material";
import React, { memo } from "react";
import { ButtonSize } from "typescript/enums";
import FlowCommonButton from "../RecipientComponent/FlowCommonButton";

interface MessaesWrapperInterface {
  leftImage?: string | boolean | React.ReactNode | any;
  children?: React.ReactNode;
  buttonName?: string;
  buttonWithNext?: string;
  extraClass?: string;
  isArrowCustom?: string | boolean;
  buttonNormalSize?: boolean;
  isLoading?: boolean;
  isArrowHide?: boolean;
  buttonNameTxt?: string | boolean;
  hidenext?: string | boolean;
  lastTrue?: string | boolean;
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

function MessaesWrapperInvitation({
  leftImage,
  extraClass,
  buttonWithNext,
  buttonName,
  buttonNormalSize,
  buttonClickNext,
  buttonClickPrev,
  isArrowHide,
  isArrowCustom,
  lastTrue,
  buttonNameTxt,
  hidenext,
  isLoading = false,
  children
}: MessaesWrapperInterface) {
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));

  return (
    <AddMessagesWrapper
      className={extraClass && extraClass}
      direction="row"
      flexWrap="wrap"
    >
      <Box className="lftPartWrap">{leftImage}</Box>
      <Box className="RttPartWrap RttPartWrapInvitation">
        <Box className="mainBox_wrapper">
          <Box className="mainBoxWrpIn giftoverflowcmn active">
            {children}

            {isArrowHide ? null : (
              <Box
                className={
                  lastTrue
                    ? "mblOpenBtn mblOpenBtnGlbl active"
                    : "mblOpenBtn mblOpenBtnGlbl"
                }
                sx={{ marginTop: "18px", display: { xs: "block", lg: "none" } }}
              >
                <IconButton
                  className="backbtnCmnDesign"
                  onClick={buttonClickPrev}
                >
                  <BackArrowIocn />
                </IconButton>
                <FlowCommonButton
                  normalText={isArrowCustom || ""}
                  btnText={isArrowCustom || buttonWithNext || "Next"}
                  ButtonSize={ButtonSize.LARGE}
                  buttonClickNext={buttonClickNext}
                />
              </Box>
            )}
          </Box>
          <Box
            className={
              buttonNormalSize
                ? "btmBoxBtn cmn_flowBtms buttonNormal cmnpaddingFooter"
                : "cmn_flowBtms btmBoxBtn cmnpaddingFooter"
            }
          >
            {/* <Box
              className="leftNavSec"
              sx={{ display: { xs: "", lg: "none" } }}
            >
              <Button
                className="leftNavSecArrow"
                onClick={() => cardOpenUpdate(!cardOpen)}
              >
                <KeyboardArrowRightIcon />
              </Button>
            </Box> */}

            <Box className={hidenext ? "RttNavSec hidenext" : "RttNavSec"}>
              <FlowCommonButton
                isBack
                normalText={buttonName || ""}
                btnText={buttonName || buttonWithNext || "Review & Send"}
                mobileMenuArrow={
                  isLargeScreen ? null : (
                    <IconButton className="nextbtnMbls">
                      {buttonNameTxt}
                    </IconButton>
                  )
                }
                ButtonSize={ButtonSize.LARGE}
                buttonClickNext={buttonClickNext}
                buttonClickPrev={buttonClickPrev}
                isLoading={isLoading}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </AddMessagesWrapper>
  );
}

export default memo(MessaesWrapperInvitation);
