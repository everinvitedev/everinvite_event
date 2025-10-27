/* eslint-disable no-nested-ternary */
/* eslint-disable react/require-default-props */
import { primaryColors } from "@/themes/_muiPalette";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
// eslint-disable-next-line import/order
import TextField, { StandardTextFieldProps } from "@mui/material/TextField";
import { Box, styled } from "@mui/system";

import { Typography } from "@mui/material";
import React, { forwardRef } from "react";
import OpenCloseIcon from "../Icons/OpenCloseIcon";
import OpenOpenIcon from "../Icons/OpenOpenIcon";

const InputWrap = styled(TextField as any)`
  .MuiInputBase-root {
    height: auto;
    box-sizing: border-box;
    font-size: 16px;
    font-weight: 400;
    color: #000000;
    border-radius: 10px;
    padding: 6.5px 16px;
    border: 1px solid ${primaryColors?.colorDFE5EE};
    background: ${primaryColors?.white};
    min-height: 55px;
    width: 100%;

    @media (max-width: 600px) {
      padding: 5px 10px;
    }

    input[type="text"],
    input[type="email"],
    input[type="url"],
    input[type="password"],
    input[type="search"],
    input[type="number"],
    input[type="tel"],
    input[type="range"],
    input[type="date"],
    input[type="month"],
    input[type="week"],
    input[type="time"],
    input[type="datetime"],
    input[type="datetime-local"],
    input[type="color"],
    textarea {
      color: #000000 !important;
      border: 0;
      padding-left: 0;
      font-weight: 400;
      &::placeholder {
        color: ${primaryColors?.mainFontColor};
        opacity: 1;
      }
      &:focus {
        border: 0;
        background: transparent;
      }
    }
    textarea {
      /* height: 125px !important; */
      padding: 20px 10px 20px 51px;
      @media (max-width: 600px) {
        padding: 20px 10px 20px 30px;
      }
    }
    &.Mui-error {
      input[type="text"],
      input[type="email"],
      input[type="url"],
      input[type="password"],
      input[type="search"],
      input[type="number"],
      input[type="tel"],
      input[type="range"],
      input[type="date"],
      input[type="month"],
      input[type="week"],
      input[type="time"],
      input[type="datetime"],
      input[type="datetime-local"],
      input[type="color"],
      textarea {
        border-color: ${primaryColors?.errorMain};
      }
    }
    .MuiOutlinedInput-notchedOutline {
      display: none;
      /* border-color: var(--primaryD3D7DF); */
    }
    #outlined-adornment-password {
      border: 0;
      padding: 0;
      height: 39px;
      font-size: 16px;
      &::placeholder {
        color: ${primaryColors?.mainFontColor};
        opacity: 1;
      }
    }
    button {
      background-color: transparent;
      color: var(--textPrimaryColor);
      padding: 0;
      &:focus {
        background-color: transparent;
        color: var(--textPrimaryColor);
      }
      &:hover {
        background-color: transparent;
        color: var(--textPrimaryColor);
      }
      img {
        position: static !important;
        transform: inherit !important;
        top: 0;
        left: 0;
        width: 20px;
      }
      svg {
        font-size: 20px;
      }
    }
  }

  &.disbleIcon {
    .MuiInputAdornment-positionEnd {
      display: none;
    }
    .MuiInputBase-root {
      .MuiInputBase-input {
        padding-right: 0;
      }
    }
  }
`;

type InputFieldCommonProps = StandardTextFieldProps & {
  isPassword?: boolean;
  adorMentIcon?: JSX.Element;
  adorMentCallBackFun?: () => void;
  isHeading?: boolean;
  headingText?: string;
  endIconDisable?: boolean;
  readOnly?: boolean;
  maxLength?: number;
};

const InputFieldCommon = forwardRef<HTMLInputElement, InputFieldCommonProps>(
  (
    {
      isPassword = false,
      adorMentIcon,
      endIconDisable,
      isHeading,
      headingText,
      adorMentCallBackFun,
      maxLength,
      readOnly = false,
      ...others
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (
      event: React.MouseEvent<HTMLButtonElement>
    ) => {
      event.preventDefault();
    };
    return (
      <>
        {isHeading && (
          <Box className="Input_heading">
            <Typography variant="body1">{headingText}</Typography>
          </Box>
        )}

        <InputWrap
          fullWidth
          variant="outlined"
          className={endIconDisable ? "disbleIcon" : ""}
          type={
            isPassword ? (showPassword ? "text" : "password") : others?.type
          }
          InputProps={{
            inputRef: ref,
            readOnly,
            endAdornment: isPassword ? (
              <InputAdornment position="end">
                <IconButton
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  disableRipple
                >
                  {showPassword ? <OpenOpenIcon /> : <OpenCloseIcon />}
                </IconButton>
              </InputAdornment>
            ) : (
              <InputAdornment position="end">
                <InputAdornment position="end">
                  <IconButton onClick={adorMentCallBackFun} disableRipple>
                    {adorMentIcon}
                  </IconButton>
                </InputAdornment>
              </InputAdornment>
            )
          }}
          inputProps={{
            maxLength: maxLength
          }}
          {...others}
        />
      </>
    );
  }
);

export default InputFieldCommon;
