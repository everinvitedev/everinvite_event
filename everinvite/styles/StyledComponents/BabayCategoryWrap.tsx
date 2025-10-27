import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const BabayCategoryWrap = styled(Box)`
  .filterCatagorySec {
    position: relative;
    .PinkFlower {
      position: absolute;
      left: 0;
      bottom: 15%;
      z-index: -1;
      @media (max-width: 1199px) {
        width: 80px;
      }
    }
    .BlueFlower {
      position: absolute;
      left: 5%;
      top: 35%;
      z-index: -1;
      @media (max-width: 1199px) {
        left: 4px;
      }
    }
    .suhuttel {
      position: absolute;
      right: 2%;
      bottom: 10%;
      z-index: -1;
      @media (max-width: 1199px) {
        right: 0;
        width: 30px;
      }
    }
    .smallPInk {
      position: absolute;
      right: 4%;
      top: 13%;
      z-index: -1;
      @media (max-width: 1199px) {
        right: 4px;
      }
    }
  }
  .filterHdng {
    margin-bottom: 14px;

    @media (max-width: 1199px) {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    h3 {
      font-weight: 400;
    }
  }
  .filterIconBtn {
    position: relative;
    display: none;
    @media (max-width: 1199px) {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 36px;
      background: ${primaryColors.primary2};
      border-radius: 10px;
      min-width: auto;
      padding: 8px 20px;
      color: ${primaryColors.white};
      &:hover {
        background: ${primaryColors.primary1};
      }
      svg {
        margin-right: 6px;
        path {
          fill: ${primaryColors.white};
        }
      }
    }
  }
  .filteringLftSd {
    @media (max-width: 1199px) {
      position: fixed;
      width: 310px;
      background: ${primaryColors.white};
      z-index: 9999;
      height: 100vh;
      top: 0;
      left: 0;
      padding: 10px 16px;
      transform: translateX(-100%);
      transition: 0.3s ease-in-out;
      &.active {
        transform: inherit;
      }
    }
    .filterWrapMobile {
      display: none;
      @media (max-width: 1199px) {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 10px;
      }
      .closeFilterBtn {
        min-width: auto;
        margin-left: auto;
        padding: 0;
        background: transparent;
      }
    }

    .allAccordianList_wrapper {
      @media (max-width: 1199px) {
        overflow-y: auto;
        height: calc(100vh - 80px);
        padding-right: 10px;
      }
    }
    .MuiAccordion-root {
      box-shadow: none;
      border-top: 1px solid ${primaryColors.colorE9E9E9};
      border-radius: 0;
      padding: 20px 0;
      margin: 0;

      ::before {
        display: none;
      }
      .MuiAccordionSummary-root {
        padding: 0;
        min-height: inherit;

        .MuiSvgIcon-root {
          font-size: 10px;
        }
        .MuiAccordionSummary-content {
          margin: 0;
          p {
            font-size: 18px;
            font-weight: 400;
          }
        }
      }
      .MuiAccordionDetails-root {
        padding: 0;
        margin-top: 15px;
        max-height: 170px;
        overflow-y: auto;
        overflow-x: hidden;
        .MuiFormControlLabel-root {
          display: flex;
          align-items: center;
          margin: 0;

          :not(:last-child) {
            margin-bottom: 14px;
          }
          .MuiButtonBase-root {
            padding: 0;
          }
          .MuiCheckbox-root {
            &.Mui-checked {
              & + .MuiFormControlLabel-label {
                font-weight: 600;
              }
            }
          }

          .MuiTypography-root {
            font-size: 14px;
            white-space: nowrap;
            padding-left: 12px;
            font-weight: 400;
          }
        }
        .colorWrapper {
          ul {
            display: flex;
            flex-wrap: wrap;
            margin: 0 -3px;
            margin-bottom: -15px;
            li {
              width: calc(100% / 6);

              /* display: flex;
              align-items: center;
              justify-content: center; */
              text-align: center;
              display: inline-block;
              padding: 0 3px;
              margin-bottom: 15px;

              .colorIcon {
                width: 31px;
                height: 31px;
                border-radius: 50%;
                padding: 0;
                min-width: 31px;
                position: relative;
                border: 0 !important;
                &:after {
                  position: absolute;
                  content: "";
                  left: 0;
                  top: 0;
                  width: 100%;
                  height: 100%;
                  border: 1px solid ${primaryColors?.colorD7D7D7};
                  border-radius: 50%;
                }
                &.selected {
                  &:after {
                    border-color: ${primaryColors?.primary};
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  .relevnce_stack {
    @media (max-width: 479px) {
      flex-wrap: wrap;
    }
    p {
      font-weight: 400;
      @media (max-width: 479px) {
        margin: 6px 0;
        width: 100%;
      }
    }
    .sort {
      font-weight: 500;
      padding-right: 20px;
      font-size: 14px;

      @media (max-width: 599px) {
        padding-right: 10px;
      }
      @media (max-width: 479px) {
        margin: 0;
        width: auto;
      }
    }
    .MuiStack-root {
      @media (max-width: 479px) {
        width: 100%;
        .MuiInputBase-root {
          width: calc(100% - 60px);
        }
      }
    }
  }
  .grid_card_list {
    margin-top: 20px;
  }

  .showMoreTxt {
    padding: 0;
    font-size: 14px;
    line-height: 1.2;
    color: ${primaryColors?.primary2};
    background: transparent !important;
    &:hover {
      color: ${primaryColors?.primary};
    }
  }
  .overlayFilter {
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.6);
    display: none;
    z-index: 999;
    &.active {
      display: block;
    }
  }

  .noCardMock {
    background: ${primaryColors?.colorE5F2F2};
    min-height: 300px;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 25px;
    @media (max-width: 599px) {
      min-height: 200px;
      border-radius: 10px;
    }
  }
`;
