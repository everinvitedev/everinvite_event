import { AddMessagesWrapper } from "@/styles/StyledComponents/AddMessagesStyled";
import BackArrowIocn from "@/ui/Icons/BackArrowIocn";
import { Box, IconButton, useMediaQuery, useTheme } from "@mui/material";
import React, { useState } from "react";
import { ButtonSize } from "typescript/enums";
import FlowCommonButton from "../RecipientComponent/FlowCommonButton";
import CloseIconModal from "@/ui/Icons/CloseIconModal";

interface MessaesWrapperInterface {
  leftImage?: string | boolean | React.ReactNode | any;
  children?: React.ReactNode;
  buttonName?: string;
  buttonWithNext?: string;
  extraClass?: string;
  isArrowCustom?: string | boolean;
  buttonNormalSize?: boolean;
  isArrowHide?: boolean;
  buttonNameTxt?: string | boolean;
  lastTrueNxt?: string | boolean;
  hidenext?: string | boolean;
  lastTrue?: string | boolean;
  isLoading?: boolean;
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
  hideBottomButtons?: boolean;
}

function MessaesWrapper({
  leftImage,
  extraClass,
  buttonWithNext,
  buttonName,
  buttonNormalSize,
  buttonClickNext,
  buttonClickPrev,
  isArrowHide,
  isArrowCustom,
  buttonNameTxt,
  lastTrueNxt,
  hidenext,
  lastTrue,
  hideBottomButtons,
  isLoading = false,
  children
}: MessaesWrapperInterface) {
  const [cardOpen, cardOpenUpdate] = useState(false);
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));

  return (
    <AddMessagesWrapper
      className={extraClass && extraClass}
      direction="row"
      flexWrap="wrap"
    >
      {leftImage && <Box className="lftPartWrap">{leftImage}</Box>}

      <Box className="RttPartWrap RttPartWrapInvitation ">
        <Box className="mainBox_wrapper">
          <Box
            className={
              cardOpen
                ? "mainBoxWrpIn giftoverflowcmn active"
                : "mainBoxWrpIn giftoverflowcmn"
            }
          >
            <IconButton
              className="crossIconGlb"
              sx={{ display: { xs: "", lg: "none" } }}
              onClick={() => cardOpenUpdate(!cardOpen)}
            >
              <CloseIconModal />
            </IconButton>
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
          {!hideBottomButtons && (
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
                      <IconButton
                        className={
                          lastTrueNxt
                            ? "nextbtnMbls clrPicks active"
                            : "nextbtnMbls clrPicks"
                        }
                        onClick={() => cardOpenUpdate(!cardOpen)}
                      >
                        {buttonNameTxt}
                      </IconButton>
                    )
                  }
                  ButtonSize={ButtonSize.LARGE}
                  buttonClickNext={buttonClickNext}
                  buttonClickPrev={buttonClickPrev}
                />
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </AddMessagesWrapper>
  );
}

export default MessaesWrapper;
