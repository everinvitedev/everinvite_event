import { primaryColors } from "@/themes/_muiPalette";
import { Stack, styled } from "@mui/material";

export const GroupGreetingsSidebarWrapper = styled(Stack)`
  &.greeting_rightt_wrapper {
    flex: 1;
    .cmn_flowBtms {
      .btnbox_stack {
        justify-content: flex-end !important;
      }
    }
    .contained-btn {
      background-color: ${primaryColors.color292D32};
      color: ${primaryColors.white};
      text-transform: none;
      font-size: 16px;
      font-weight: 500;
      gap: 3px;
      display: inline-flex;
      border-radius: 46px;
      min-height: 55px;
      padding: 5px 45px;
      &.toggle_btn {
        display: none;
        @media (max-width: 1199px) {
          display: block;
        }
      }

      @media (max-width: 1599px) {
        padding: 5px 30px;
        min-height: 45px;
        min-width: 300px;
      }
      @media (max-width: 1199px) {
        min-width: inherit;
      }

      &:hover {
        background-color: ${primaryColors.primary2};
        color: ${primaryColors.white};
      }

      span.nxtarrow {
        color: ${primaryColors.white};
      }
      .normalTxtSpn {
        color: ${primaryColors.white};
      }
    }
    .RttPartWrap {
      height: calc(100svh - 60px);

      &.RttPartWrapInvitation {
        top: 0;
      }
    }
    @media (max-width: 1199px) {
      position: absolute;
    }

    .mainBox_wrapper {
      @media (min-width: 1200px) {
        padding-bottom: 0;
      }

      .mainBoxWrpIn {
        @media (min-width: 1200px) {
          height: calc(100vh - 165px);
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
    height: 100%;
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
      @media (max-width: 1199px) {
        flex-basis: 100%;
        max-width: 100%;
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
