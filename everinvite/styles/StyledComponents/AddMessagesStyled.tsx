import { primaryColors } from "@/themes/_muiPalette";
import { Box, Stack, styled } from "@mui/material";

export const AddMessagesWrapper = styled(Stack)`
  .label_text {
    font-weight: 500;
    font-size: 16px;
    color: #001919;
    display: block;
    margin-bottom: 10px;
  }

  .input_single {
    &.text_color_single {
      border-radius: 8px;
      padding: 20px 15px;
      border: 1px solid ${primaryColors.colorDFE5EE};
      .color_pick_btn {
        padding: 0;
        width: auto;
        min-width: auto;
        background: transparent !important;
      }
      .text_color_input_div {
        margin: 0 0 20px;
        .MuiFormControl-root {
          .MuiInputBase-root {
            min-height: 35px;
          }
          .MuiInputBase-input {
            padding: 0;
            text-align: center;
            color: ${primaryColors.primary};
            font-size: 12px;
            font-weight: 400;
          }
        }
      }

      .color_pallete {
        margin: 0 -5px;
        display: flex;
        flex-wrap: wrap;
        max-height: 150px;
        overflow: auto;
        padding-right: 12px;
        li {
          padding: 0 5px;
          margin: 5px 0;
          width: calc(100% / 7);
          justify-content: center;

          button {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            min-width: auto;
            padding: 0;
            min-width: 32px;
            max-width: 100%;
            aspect-ratio: 1/1;
            border: 1px solid transparent;

            &.active {
              border-color: ${primaryColors.black};
            }
          }
        }
      }
    }
  }

  .color_pallete {
    margin: 0 -5px;
    display: flex;
    flex-wrap: wrap;

    padding-right: 12px;
    li {
      padding: 0 5px;
      margin: 5px 0;
      width: calc(100% / 7);
      justify-content: center;

      button {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        min-width: auto;
        padding: 0;
        min-width: 32px;
        max-width: 100%;
        aspect-ratio: 1/1;
        border: 1px solid transparent;

        &.active {
          border-color: ${primaryColors.black};
        }
      }
    }
  }
  &.greeting_rightt_wrapper {
    flex: 1;
    .RttPartWrap {
      height: calc(100svh - 60px);

      &.RttPartWrapInvitation {
        top: 0;
      }
    }
    @media (max-width: 1199px) {
      position: absolute;
    }
    .btmBoxBtn {
      @media (min-width: 1200px) {
        display: none;
      }
    }
    .mainBox_wrapper {
      @media (min-width: 1200px) {
        padding-bottom: 0;
      }

      .mainBoxWrpIn {
        @media (min-width: 1200px) {
          height: calc(100vh - 100px);
        }
      }
    }
    .upload_div {
      border: 1px dashed ${primaryColors.color919B9B};
      padding: 20px 15px;
      min-height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      .inner_textarea {
        text-align: center;
        textarea {
          background-color: transparent;
        }
        p {
          color: ${primaryColors.color919B9B};
        }

        .textarea_div {
          textarea {
            border: none;
            outline: none;
            text-align: center;
            resize: none;
          }
        }
      }
      &.full {
        width: 100%;
        margin: 0 0 15px;
      }
      &.half {
        width: 48%;
      }
      .upload_btn {
        text-align: center;
        flex-direction: column;
        &:hover {
          background-color: transparent;
        }
        p {
          text-transform: none;
          color: ${primaryColors.color919B9B};
        }
        input {
          opacity: 0;
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          cursor: pointer;
        }
      }
    }
    .topSenderBox {
      margin: 0 0 20px;
    }
  }
  .RttPartWrap {
    flex-basis: 457px;
    max-width: 457px;

    background: rgba(255, 255, 255, 0.7);
    border-radius: 12px;
    box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
    position: relative;
    @media (max-width: 1199px) {
      flex-basis: 100%;
      max-width: 100%;
      position: fixed;
      z-index: 4;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      border-radius: 0;
      box-shadow: inherit;
      background: transparent;
    }
    &.RttPartWrapInvitation {
      @media (max-width: 1199px) {
        top: 58px;
      }
    }
    > .mainBox_wrapper {
      @media (max-width: 1199px) {
        height: 100%;
      }
    }
  }
  .mainBox_wrapper {
    position: relative;
    /* height: calc(100vh - 130px); */
    /* overflow-y: auto; */
    padding: 20px 0;
    padding-bottom: 100px;
    @media (max-width: 1199px) {
      padding: 0 0;
    }
    > * {
      @media (max-width: 1199px) {
        pointer-events: all;
      }
    }

    .mainBoxWrpIn {
      height: calc(100vh - 232px);
      padding: 0 20px;
      overflow-y: auto;
      overflow-x: hidden;
      @media (max-width: 1199px) {
        background: rgba(255, 255, 255, 1);
        box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
        padding: 20px;
        width: 100%;
        height: 100%;
        transform: translateX(-100%);
        position: relative;
        z-index: 10;
        height: calc(100svh - 124px);
      }
      &.active {
        @media (max-width: 1199px) {
          transform: inherit;
        }
      }
    }

    .sender-box {
      border-radius: 8px;
      padding: 28px;
    }

    .topSenderBox {
      position: relative;
      padding: 28px 27px;
      background: rgba(255, 255, 255, 0.7);
      box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
      border-radius: 8px;
      @media (max-width: 1199px) {
        border: 1px solid ${primaryColors?.borderprimary};
        padding: 20px 20px;
      }
      .con-box {
        &:not(:last-child) {
          margin-bottom: 24px;
        }
        p {
          font-weight: 300;
          font-size: 16px;
          color: ${primaryColors.color919B9B};
        }
        ul {
          margin-top: 6px;
          li {
            font-weight: 500;
            font-size: 16px;
            color: ${primaryColors.primary};
            &:not(:last-child) {
              margin-bottom: 6px;
            }
          }
        }
        .btmgapSec {
          margin-bottom: 13px;
        }
      }
      .textarea_div {
        /* textarea {
          font-family: "Great Vibes";
        } */
      }
    }
    .RadionListBox {
      position: relative;
      padding: 20px 27px;
      background: rgba(255, 255, 255, 0.7);
      box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
      border-radius: 8px;
      margin: 16px 0;
      @media (max-width: 1199px) {
        border: 1px solid ${primaryColors?.borderprimary};
        padding: 20px 20px;
      }
      .MuiRadioGroup-root {
        @media (max-width: 1199px) {
          margin-bottom: -15px;
        }
        span {
          color: ${primaryColors.primary};
          font-size: 16px;
          font-weight: 500;
          @media (max-width: 1199px) {
            margin-top: -2px;
          }
        }
        .MuiFormControlLabel-root {
          &:not(:last-child) {
            margin: 0 100px 0 0;
          }
          @media (max-width: 1199px) {
            margin-left: 0;
            margin-right: 40px !important;
            margin-bottom: 15px !important;
          }
          /* @media (max-width: 1199px) {
            margin: 0;
          } */
          .MuiRadio-root {
            @media (max-width: 1199px) {
              padding: 0;
              margin-right: 10px;
            }
          }
        }
      }
    }

    .radioBox {
      .MuiFormControlLabel-label {
        font-weight: 500;
      }
    }
    .accordinBoxMain {
      position: relative;
      margin-top: 20px;
      /* width: 350px; */
      width: 100%;

      .MuiPaper-root {
        background: rgba(255, 255, 255, 0.7);
        box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
        border-radius: 8px;
        border: 1px solid ${primaryColors.white};

        &.Mui-expanded {
          border: 1px solid ${primaryColors.primary};
          .MuiAccordionDetails-root {
            border-top: 1px solid ${primaryColors.primary};
          }
        }

        @media (max-width: 1199px) {
          border: 1px solid ${primaryColors?.borderprimary};
        }
        &:not(:last-child) {
          margin-bottom: 16px;
        }
        &::before {
          display: none;
        }
      }
      .MuiAccordionSummary-root {
        padding: 16px 27px;
        height: auto;
        min-height: auto;
        @media (max-width: 1199px) {
          padding: 16px 20px;
        }
        .MuiAccordionSummary-content {
          margin: 0;
          padding: 0;
          h4 {
            font-size: 16px;
            font-weight: 500;
            color: ${primaryColors.primary};
          }
        }
        .MuiAccordionSummary-expandIconWrapper {
          font-size: 16px;
          font-weight: 500;
          color: ${primaryColors.primary};
        }
      }
      .MuiAccordionDetails-root {
        padding: 11px 27px 19px;
        border-top: 1px solid ${primaryColors.colorDFE5EE};

        @media (max-width: 1199px) {
          padding: 15px 20px;
        }
      }
    }
    .btmBoxBtn {
      position: absolute;
      left: 0;
      bottom: 0;
      width: 100%;
      padding: 0 20px 20px;
      > .MuiStack-root {
        justify-content: flex-start;
      }
      &.buttonNormal {
        .contained-btn {
          min-width: inherit;
        }
      }
    }
  }

  .lftPartWrap {
    flex-basis: calc(100% - 457px);
    max-width: calc(100% - 457px);
    padding-right: 25px;
    > .MuiStack-root {
      justify-content: center;
    }
    @media (max-width: 1199px) {
      flex-basis: 100%;
      max-width: 100%;
      padding: 0;
    }
  }

  .cmnBackBox {
    background: rgba(255, 255, 255, 0.7);
    box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
    border-radius: 8px;
    margin-bottom: 15px;
    padding: 18px 17px;
    &:last-child {
      margin-bottom: 0;
    }
    @media (max-width: 1199px) {
      border: 1px solid ${primaryColors?.borderprimary};
    }
  }
  &.invitationwrapEdit {
    .lftPartWrap {
      flex-basis: calc(100% - 445px);
      max-width: calc(100% - 445px);
      @media (max-width: 1199px) {
        flex-basis: 100%;
        max-width: 100%;
      }
    }
    .RttPartWrap {
      flex-basis: 445px;
      max-width: 445px;
      max-height: max-content;
      position: fixed;
      right: 15px;
      width: 445px;
      @media (max-width: 1199px) {
        flex-basis: 100%;
        max-width: 100%;
        width: 100%;
      }
    }
  }
  .select_singleNewstyl {
    .MuiInputBase-root {
      width: 100%;
      border-radius: 5px;
    }
  }
`;

export const MessageDetailsBox = styled(Box)`
  .wrapper_innerInfo {
    position: relative;
    label {
      font-weight: 500;
      font-size: 16px;
      color: ${primaryColors.primary};
      display: block;
      margin-bottom: 10px;
    }
    .MuiInputBase-multiline {
      height: 162px;
      padding: 16px 20px !important;
      padding: 0;
      textarea {
        height: 100% !important;
        padding: 0 !important;
        overflow-y: auto !important;
        &::-webkit-scrollbar {
          width: 0;
        }

        /* Track */
        &::-webkit-scrollbar-track {
          background: transparent;
        }

        /* Handle */
        &::-webkit-scrollbar-thumb {
          background: transparent;
        }
      }
    }
    .inputUpload {
      position: absolute;
      left: 0;
      top: 0;
      cursor: pointer;
      width: 100%;
      height: 100%;
      opacity: 0;
      z-index: 2;
      appearance: none;
    }
  }
  .addImgBox {
    position: relative;
    margin: 16px 0;
    .wrapper_UploadBox {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border: 1px dashed ${primaryColors.colorCDD5E0};
      border-radius: 8px;
      padding: 17px 10px;
      transition: 0.3s ease-in-out;
      &:hover {
        opacity: 0.7;
      }
      p {
        color: ${primaryColors.color919B9B};
        font-size: 16px;
        font-weight: 300;
      }
      input {
        position: absolute;
        content: "";
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        opacity: 0;
        appearance: none;
        cursor: pointer;
      }
    }
  }

  .uploadImg_wrap {
    figure {
      width: 100%;
      height: 88px;
      position: relative;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 8px;
      }
      button {
        width: 35px;
        height: 35px;
        min-width: auto;
        border-radius: 50%;
        background: ${primaryColors.primary};
        position: absolute;
        right: 5px;
        top: 5px;

        &:hover {
          background: ${primaryColors.black};
        }
      }
    }
  }
  .stickerWrap {
    position: relative;
    ul {
      display: inline-flex;
      align-items: center;
      background: rgba(255, 255, 255, 0.7);
      box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
      border-radius: 8px;
      padding: 20px 17px;
      @media (max-width: 1199px) {
        border: 1px solid ${primaryColors?.borderprimary};
        flex-wrap: wrap;
      }

      li {
        width: auto;
        @media (max-width: 1199px) {
          margin-bottom: 15px;
        }
        &:not(:last-child) {
          margin-right: 17px;
        }
        button {
          min-width: 31px;
          padding: 0;
          padding: 0;

          &:hover {
            transform: scale(1.02);
            background: transparent;
          }
        }
      }
    }
  }
  .signature_boxWrap {
    position: relative;
    margin-top: 16px;
    .MuiInputBase-multiline {
      height: 79px;
      padding: 16px 20px;
      textarea {
        height: 100% !important;
        padding: 0 !important;
      }
    }
  }
`;
