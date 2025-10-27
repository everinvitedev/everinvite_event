import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const CardFlipSecOnePageStyled = styled(Box)`
  .frontcardDesign {
    line-height: 0;
    z-index: 1;
    width: 100%;
    /* position: absolute;
       right: 0;
       top: 0;
       height: 100%; */
    /* max-width: 46vh; */
    border-radius: 12px;
    overflow: hidden;
    height: 100%;
    /* height: calc(100vh - 300px); */

    max-height: calc(100vh - 172px);
    &.frontcardDesign_slider_box {
      overflow: visible;
      .frontWrappHead {
        max-height: calc(100vh - 300px) !important;
        .frontWrappHeadMain {
          max-height: calc(100vh - 300px) !important;
          padding: 15px 70px !important;
          @media (max-width: 599px) {
            padding: 0 60px !important;
          }
          .sample_canvasWrapper {
            max-height: calc(100vh - 300px) !important;
            .canvas-container {
              max-height: calc(100vh - 300px) !important;

              canvas {
                max-height: calc(100vh - 300px) !important;
              }
            }
          }
        }
      }
    }
    @media (max-width: 1199px) {
      max-height: calc(100vh - 250px);
    }
    .frontWrappHead {
      height: 100%;
      transition: transform 0.8s;
      transform-style: preserve-3d;
      perspective: 1000px;
    }
    /* &:hover {
         .frontWrappHead {
           transform: rotateY(180deg);
         }
       } */
    .frontWrappHeadMain {
      height: 100%;
      -webkit-backface-visibility: hidden;
      backface-visibility: hidden;
      padding: 15px 70px !important;
      @media (max-width: 599px) {
        padding: 0 60px !important;
      }

      img {
        width: auto;
        height: auto;
        object-fit: contain;
        object-position: right;
        border-radius: 12px;
        max-height: calc(100vh - 172px);
        max-width: 100%;
        /* max-height: 60vh;
           @media (max-width: 1199px) {
             max-height: 48vh;
           } */
        @media (max-width: 1199px) {
          max-height: calc(100vh - 250px);
        }
      }
      video {
        width: auto;
        height: auto;
        object-fit: contain;
        object-position: right;
        border-radius: 12px;
        max-height: calc(100vh - 220px);
        max-width: 100%;
      }
    }
    .front_slider_wrapper {
      position: absolute;
      box-sizing: border-box;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      height: 80%;
      -webkit-backface-visibility: hidden;
      backface-visibility: hidden;
      transform: rotateY(180deg);
      padding: 15px 70px !important;
      height: 63vh !important;
      @media (min-width: 1900px) {
        height: 683px !important;
      }
      @media (max-width: 1399px) {
        height: 61vh !important;
      }
      @media (max-width: 599px) {
        padding: 0 60px !important;
      }

      .swiper_nav_wrap {
        @media (max-width: 1399px) {
          width: calc(100% - 97px) !important;
        }
        @media (max-width: 599px) {
          width: calc(100% - 110px) !important ;
        }
      }
      .backWrappHeadMain {
        position: relative;
        -webkit-backface-visibility: visible;
        backface-visibility: visible;
        transform: rotateY(0deg);
      }
      .swiper {
        height: 100%;
      }
    }
    .backWrappHeadMain {
      position: absolute;
      box-sizing: border-box;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: ${primaryColors?.white};
      padding: 25px;
      overflow-y: auto;
      overflow-x: hidden;
      -webkit-backface-visibility: hidden;
      backface-visibility: hidden;
      transform: rotateY(180deg);

      border-radius: 12px;
      @media (max-width: 1399px) {
        padding: 15px;
      }
    }

    .custom_uploads_wrapper {
      margin-top: 15px;
      .upload_div {
        border: 1px dashed ${primaryColors.color919B9B};
        padding: 20px 15px;
        min-height: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        @media (max-width: 599px) {
          padding: 10px;
        }
        .inner_textarea {
          textarea {
            width: 100%;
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
            @media (max-width: 599px) {
              font-size: 13px;
            }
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
    }
  }

  .greeting_editor_wrap {
    .greeting_editor_left {
      flex-basis: calc(100% - 457px);
      max-width: calc(100% - 457px);
      padding-right: 25px;
      @media (max-width: 1399px) {
        flex-basis: calc(100% - 350px);
        max-width: calc(100% - 350px);
      }
      @media (max-width: 1199px) {
        width: 100%;
        flex-basis: 100%;
        padding-left: 0;
        padding-right: 0;
        max-width: none;
      }
    }
    .with_padding {
      padding: 24px;
    }
  }
  .onlycardWrapper {
    height: 100vh;
    &.with_padding {
      padding: 24px;
    }
    &.onlycardWrapper_stack {
      display: flex;
      justify-content: center;
      &:has(.greeting_rightt_wrapper) {
        justify-content: flex-start;
      }
      &.multiEditorsCard {
        height: auto;
        min-height: 100vh;
        overflow: hidden;
        /* .boxanimateSec {
          max-width: 55vh;
        } */
        .GreeteingsEditWrp {
          padding: 0;
          min-height: inherit;

          .flipCardDesign {
            min-height: inherit !important;
            padding-right: 218px;
            @media (max-width: 1399px) {
              padding-right: 158px;
            }
            @media (max-width: 599px) {
              padding-right: 0;
            }
          }
          .flipCardSec.full {
            align-items: flex-start;
            .flipCardSecRtt {
              .flipCardSecRttInr {
                height: auto;
              }
            }
          }
        }
      }
    }
    .flipCardDesign {
      padding-top: 23px;
      min-height: calc(100vh - 30px) !important;
      text-align: center;
      .flipcardBtnWrps {
        width: auto;
      }
    }
    .cardDesignOuter.flipsectn {
      &.flip {
        .frontWrappHeadMain {
        }
      }
      .frontcardDesign {
        max-height: calc(100vh - 120px);
        .frontWrappHeadMain {
          img {
            max-height: calc(100vh - 120px);
          }
          video {
            max-height: calc(100vh - 120px);
          }
        }
      }
    }
  }
  .wrapper_innerInfo {
    position: relative;
    input {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      z-index: 2;
      appearance: none;
      cursor: pointer;
    }
    .up_sticker {
      position: relative;
      z-index: 3;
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
  .copy_box {
    background: ${primaryColors.white};
  }
  .upGreetingBox {
    margin-bottom: 20px;
    padding: 10px 15px;
    border-radius: 15px;
    background: ${primaryColors.white};
    max-width: 800px;
    margin: 0 auto;
    box-shadow: 7px 13px 45px 4px rgb(68, 68, 68, 0.5);
    h2 {
      font-size: 28px;
    }
    .copy_link_text {
      text-align: center;
      margin-top: 10px;
    }
  }

  .copy_heading {
    h3 {
      color: #004040;
      font-size: 25px;
      text-align: center;
      font-weight: 400;
    }
    p {
      text-align: center;
      margin: 0 0 15px;
    }
  }

  .copy_link_text {
    text-align: left;
    width: 100%;
    margin-bottom: 10px;
    color: #001919;
    font-weight: 500;
  }
  .copy_box {
    display: flex;
    align-items: center;
    border: 1px solid #dfe5ee;
    border-radius: 8px;
    padding: 4px;
    max-width: 100%;
    overflow: hidden;
    p {
      color: #919b9b;
      font-size: 16px;
      font-weight: 300;
      flex: 1;
      padding-right: 2px;
      margin: 0;
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
    }
    .copy_btn {
      background-color: #198c8c;
      width: 48px;
      height: 48px;
      padding: 0;
      min-width: auto;
      border-radius: 8px;
      align-items: center;
      justify-content: center;
      margin-top: 0;
    }
  }
`;
