import { StepperButtonProps } from "@/reduxtoolkit/interfaces/interfaces";
import { ButtonStack } from "@/styles/StyledComponents/AddRecipientsStyled";
import BackArrowIocn from "@/ui/Icons/BackArrowIocn";
import { Button, IconButton } from "@mui/material";
import React from "react";
import BtnLoader from "../BtnLoader/BtnLoader";

const FlowCommonButton: React.FC<StepperButtonProps> = ({
  isBack,
  btnText,
  normalText,
  ButtonSize,
  buttonClickNext,
  buttonClickPrev,
  customClass,
  // onClick,
  mobileMenuArrow,
  isLoading = false,
  ...props
}) => {
  return (
    <ButtonStack
      direction="row"
      alignItems="center"
      justifyContent="flex-end"
      ButtonSize={ButtonSize}
      className={customClass && customClass}
      {...props}
    >
      {isBack ? (
        <IconButton className="outline-backBtn" onClick={buttonClickPrev}>
          <BackArrowIocn />
        </IconButton>
      ) : null}
      {mobileMenuArrow && mobileMenuArrow}
      {isLoading ? (
        <Button className="contained-btn arrowBtnprt">
          <BtnLoader btnText="Purchasing..." />
        </Button>
      ) : (
        <Button className="contained-btn arrowBtnprt" onClick={buttonClickNext}>
          {normalText ? (
            <span className="normalTxtSpn">{normalText}</span>
          ) : (
            <>
              <span className="nxtarrow">
                Next<span className="dotNxt">:</span>
              </span>{" "}
              <span className="origianlTxt">{btnText}</span>{" "}
            </>
          )}
        </Button>
      )}
    </ButtonStack>
  );
};

export default FlowCommonButton;
