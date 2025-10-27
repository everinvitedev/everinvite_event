import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const AdminCardEditorWrapStyle = styled(Box)`
  .greetingsWrapper {
    min-height: 100vh;

    overflow: hidden;
  }

  .greetingseditorFlex {
    display: flex;
    flex-wrap: wrap;
    min-height: calc(100vh - 120px);
    justify-content: center;
    .flipCardSecRtt {
      width: calc(100% - 355px);
      flex-basis: calc(100% - 355px);
      min-width: 200px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .invitation_right {
      width: 355px;
      flex-basis: 355px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
  }

  .greetingHeadTop {
    background: ${primaryColors?.white};
    box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
    padding: 23px 30px 23px 70px;
    position: relative;
    z-index: 3;
    @media (max-width: 1199px) {
      padding: 12px 12px 12px 40px;
    }
    .crossIcon {
      padding: 0;
      min-width: inherit;
      background: ${primaryColors?.color292D32};
      color: ${primaryColors?.white};
      width: 30px;
      height: 30px;
      display: flex;
      justify-content: center;
      align-items: center;
      position: absolute;
      left: 30px;
      top: 50%;
      transform: translateY(-50%);
      @media (max-width: 1199px) {
        width: 20px;
        height: 20px;
        left: 8px;
      }
      svg {
        font-size: 21px;
      }
      &:hover {
        background: ${primaryColors?.primary2};
      }
    }
  }

  .greetingsMenuUl {
    @media (max-width: 1199px) {
      overflow: auto;
      padding: 5px 0;
      &::-webkit-scrollbar {
        height: 6px;
        background: ${primaryColors.colorF9F9F9};
        border-radius: 12px;
      }

      & ::-webkit-scrollbar-track {
      }

      &::-webkit-scrollbar-thumb {
        width: 6px;
        background: ${primaryColors.color198C8C};
        border-radius: 12px;
      }

      &::-webkit-scrollbar-thumb:hover {
        background-color: #329691;
      }
    }
    .MuiStepper-root {
      justify-content: center;
      @media (max-width: 1199px) {
        flex-wrap: nowrap;
        justify-content: flex-start;
      }
      .MuiStep-root {
        flex: inherit;
        padding: 0 42px;
        @media (max-width: 1199px) {
          white-space: nowrap;
        }
        @media (max-width: 599px) {
          padding: 0 23px;
        }
        &:first-child {
          padding-left: 0;
        }
        &:last-child {
          padding-right: 0;
        }
        .MuiStepLabel-root {
          flex-direction: row;
          align-items: center;
          cursor: pointer;
        }
        .MuiStepLabel-iconContainer {
          &.Mui-active,
          &.Mui-completed {
            svg {
              path {
                stroke: ${primaryColors?.primary1};
              }
            }
          }
        }
        .MuiStepLabel-labelContainer {
          padding-left: 10px;
          .MuiStepLabel-label {
            margin-top: 0;
            font-size: 16px;
            line-height: 1.3;
            color: ${primaryColors?.color919B9B};
            font-weight: 400;
            &.Mui-active,
            &.Mui-completed {
              color: ${primaryColors?.primary1};
              font-weight: 600;
            }
          }
        }
      }
    }
  }

  .GreeteingsEditWrp {
    /* background: linear-gradient(
        106.56deg,
        #b5cef5 7.26%,
        #9d9cef 57.15%,
        #8fccf0 91.83%
      ),
      linear-gradient(108.42deg, #007991 -22.21%, #78ffd6 98.92%); */
    padding: 20px 30px;
    min-height: 100vh;
    /* @media (max-width: 1199px) {
      padding: 0;
    } */
    @media (max-width: 1199px) {
      /* min-height: inherit;
      height: calc(100vh - 124px);
      overflow-y: auto;
      display: flex;
      justify-content: center;
      align-items: center;
      flex-direction: column; */
      padding: 20px 15px;
      > * {
        width: 100%;
      }
    }
    /* @media (max-width: 599px) {
      padding: 30px 15px;
    } */
    &.greyBack {
      background: ${primaryColors?.colorE5F2F2};
    }
    &.nopddngMbl {
      @media (max-width: 1199px) {
        padding: 0;
        height: 100% !important;
      }
      .flipCardSec {
        @media (max-width: 1199px) {
          height: auto;
          min-height: inherit;
          max-height: inherit;
        }
      }
      .canvasEaselStyld {
        @media (max-width: 1199px) {
          height: 50vh;
        }
      }
    }
  }

  /* Hide landscapeActive by default on larger screens */
  .landscapeActive {
    display: none;
  }

  @media only screen and (max-width: 899px) and (orientation: landscape) {
    .landscapeActive {
      position: fixed;
      width: 100%;
      height: 100%;
      background: #000;
      left: 0;
      top: 0;
      z-index: 1111;
      padding: 30px;
      font-size: 30px;
      color: #fff;
      line-height: 1.2;
      display: flex;
      justify-content: center;
      align-items: center;
      text-align: center;
    }
  }

  .loaderSaving {
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    z-index: 200;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: inherit;
    color: ${primaryColors?.white};
    font-size: 24px;
    .MuiCircularProgress-root {
      margin-right: 10px;
      svg {
        color: ${primaryColors?.white};
      }
    }
  }

  .greetingbtmBtn {
    display: flex;
    justify-content: center;
    margin-top: 20px;
    .MuiButtonBase-root {
      margin-right: 20px;
      &:last-child {
        margin-right: 0;
      }
    }
  }
`;
