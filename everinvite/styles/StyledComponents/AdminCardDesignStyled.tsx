import assest from "@/json/assest";
import { primaryColors } from "@/themes/_muiPalette";
import { dancingScript } from "@/themes/_muiTheme";
import { Box, styled } from "@mui/material";

export const AdminCardDesignStyled = styled(Box)`
  .flipCardDesign {
    /* max-width: 61vh; */
    /* min-height: calc(100vh - 131px); */
    position: relative;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    min-height: calc(100vh - 120px);
    /* @media (max-width: 1199px) {
      flex-direction: inherit;
      max-width: 100%;
      min-height: inherit;
      max-height: calc(100vh - 221px);
    } */

    > * {
      width: 100%;
      @media (max-width: 1199px) {
        width: auto;
      }
    }
    &.new {
      padding-right: 160px;
      @media (max-width: 1599px) {
        padding-right: 122px;
      }
      @media (max-width: 599px) {
        padding-right: 0;
      }
    }
    &.singlepg {
      min-height: calc(100svh - 120px);
      display: inline-flex;
      justify-content: center;
      margin: 0 auto;
      @media (max-width: 1599px) {
        padding-right: 138px;
      }
      @media (max-width: 599px) {
        padding-right: 0;
      }
      @media (max-width: 1199px) {
        min-height: calc(100svh - 220px);
      }
    }
  }

  .viewSmallIconSelected {
    display: flex;
    flex-wrap: wrap;
    li {
      width: 44%;
      margin: 5px;
    }
  }
  .flipcardBtnWrps {
    display: table;
    margin: 0 auto;
    .flipcardBtn {
      margin-left: 130px;
      @media (max-width: 1199px) {
        min-width: 147px;
        margin-left: 20px;
        margin-bottom: 20px;
      }
      @media (max-width: 1199px) {
        min-width: 107px;
        margin-left: 9vh;
      }
    }
    &.cardreplay {
      @media (max-width: 1199px) {
        margin-bottom: 20px;
        .MuiButtonBase-root {
          margin: 0;
          margin-right: 15px;
          &:last-child {
            margin-right: 0;
          }
        }
      }
    }
    &.npgapRt {
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      width: auto;
      @media (max-width: 599px) {
        position: static;
        transform: inherit;
        margin-bottom: 20px;
      }
      .btnsecCardInnr {
        margin: 0;
        margin-bottom: 18px;
        &:last-child {
          margin-bottom: 0;
        }
      }
      &.replaybtn {
        flex-direction: inherit;
        @media (max-width: 599px) {
          display: flex;
          align-items: center;
          flex-direction: row;
        }
        .btnsecCardInnr {
          display: flex;
          min-width: 145px;
          @media (max-width: 1599px) {
            min-width: 117px;
          }
          @media (max-width: 599px) {
            margin-bottom: 0;
            margin-right: 10px;
            &:last-child {
              margin-right: 0;
            }
          }
        }
      }
    }
  }

  .signature_view {
    font-family: ${dancingScript.style.fontFamily};
    font-size: 20px;
  }
  .flipcardBtn {
    padding: 0;
    margin: 0;
    min-width: inherit;
    background: rgba(255, 255, 255, 0.8);
    box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.08);
    border-radius: 50px;
    font-size: 16px;
    line-height: 1.2;
    font-weight: 600;
    color: ${primaryColors?.primary};
    text-transform: none;
    padding: 12px 25px;
    margin-bottom: 30px;

    @media (max-width: 1599px) {
      font-size: 14px;
      padding: 10px 17px;
    }

    @media (max-width: 599px) {
      font-size: 12px;
      padding: 12px 10px;
      min-width: inherit;
    }

    .iconflip {
      line-height: 0;
      margin-right: 10px;
      @media (max-width: 1599px) {
        margin-right: 5px;
      }
      svg {
        @media (max-width: 1599px) {
          width: 13px;
          height: auto;
        }
        @media (max-width: 599px) {
          width: 10px;
        }
      }
    }

    &.replayCard {
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      margin: 0;
      @media (max-width: 1199px) {
        transform: inherit;
        position: static;
      }
    }
    &:hover {
      background: #d7d7d7;
    }
  }

  .addUploadImg_wrap {
    figure {
      width: 100%;
      height: 157px;
      position: relative;
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 8px;
      }
    }
  }

  .cardDesignOuter {
    /* max-width: 61vh; */
    position: relative;
    z-index: 1;
    /* max-height: calc(100vh - 300px);
    min-height: calc(100vh - 300px); */

    padding: 0;
    display: inline-flex;
    align-items: center;
    filter: drop-shadow(19px 5px 40px rgba(15, 60, 60, 0.3));
    padding-left: 17vh;
    width: auto;

    @media (max-width: 1199px) {
      filter: drop-shadow(19px 5px 10px rgba(15, 60, 60, 0.3));
      padding-left: 0vh;
    }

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
      @media (max-width: 1199px) {
        max-height: calc(100vh - 172px);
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
      .backWrappHeadMain {
        position: absolute;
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
    }
    .backcardDesign {
      height: 80%;
      line-height: 0;
      z-index: -1;
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      max-width: 46vh;
      /* width: 100%; */
      /* max-width: 42vh; */

      @media (max-width: 1199px) {
        height: 90%;
        max-width: 100%;
      }

      img {
        /* width: 100%; */
        height: 100%;
        object-fit: contain;
        object-position: left;
        /* width: 100%; */
        width: auto;
        &.custom_cardBack {
          z-index: 2;
          height: 100%;
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          margin: 0 auto;
          width: 100%;
          max-width: 100%;
          -webkit-mask-image: url(${assest?.custom_bgNewImg});
          mask-image: url(${assest?.custom_bgNewImg});
          -webkit-mask-size: 100% 100%;
          mask-size: 100% 100%;
          -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
          mask-type: alpha;
          object-position: top;
          object-fit: cover;
          mask-position: 1px 0px;
        }
      }
    }
    &.flip {
      .frontcardDesign {
        .frontWrappHead {
          transform: rotateY(180deg);
        }
      }
    }
    &.OnlyBackCard {
      width: 100%;
      .frontcardDesign {
        background: ${primaryColors?.white};
        border-radius: 12px;
        padding: 27px;
        max-height: calc(100vh - 203px);
        min-height: calc(100vh - 203px);
        overflow-y: auto;
        @media (max-width: 1199px) {
          max-height: calc(100vh - 343px);
          min-height: calc(100vh - 343px);
        }
      }
    }
    &.flipsectn {
      .frontcardDesign {
        max-height: calc(100vh - 300px);
        @media (max-width: 1199px) {
          max-height: calc(100vh - 340px);
        }
        .frontWrappHeadMain {
          img {
            max-height: calc(100vh - 300px);
            @media (max-width: 1199px) {
              max-height: calc(100vh - 340px);
            }
            @supports (-webkit-touch-callout: none) {
              @media (max-width: 599px) {
                max-height: calc(100vh - 400px);
              }
            }
          }
          video {
            max-height: calc(100vh - 172px);
            @media (max-width: 1199px) {
              max-height: calc(100vh - 250px);
            }
            @media (max-width: 599px) {
              max-height: calc(100vh - 300px);
            }
            /* @media (max-width: 1199px) {
              max-height: calc(100vh - 340px);
            }
            @supports (-webkit-touch-callout: none) {
              @media (max-width: 599px) {
                max-height: calc(100vh - 400px);
              }
            } */
          }
        }
      }
    }
    &.new {
      &.flipsectn {
        .frontcardDesign {
          max-height: calc(100vh - 172px);
          @media (max-width: 1199px) {
            max-height: calc(100vh - 250px);
          }
          @media (max-width: 599px) {
            max-height: calc(100vh - 300px);
          }
          .frontWrappHeadMain {
            img {
              max-height: calc(100vh - 172px);
              @media (max-width: 1199px) {
                max-height: calc(100vh - 250px);
              }
              @media (max-width: 599px) {
                max-height: calc(100vh - 300px);
              }
            }
          }
        }
        .backcardDesign {
          height: 80%;
          max-height: calc(100vh - 250px);
          max-width: 100%;
          @media (max-width: 1199px) {
            max-height: calc(100vh - 280px);
            max-width: inherit;
          }
          @media (max-width: 599px) {
            max-height: calc(100vh - 330px);
          }
          img {
            width: auto;
            max-width: 100%;
            max-height: calc(100vh - 250px);
            object-fit: fill;
            @media (max-width: 1199px) {
              max-height: calc(100vh - 280px);
            }
            @media (max-width: 599px) {
              max-height: calc(100vh - 330px);
            }
            &.custom_cardFrontsc {
              height: 100%;
            }
            &.custom_cardBack {
              width: 100%;
              object-fit: cover;
            }
          }
        }
      }
    }
    &.backgroundCardDsgn {
      .backcardDesign {
        height: 80%;
        max-height: calc(100vh - 220px);
        max-width: 100%;

        @media (max-width: 1199px) {
          max-width: inherit;
          max-height: calc(100vh - 290px);
        }
        @media (max-width: 599px) {
        }
        img {
          width: auto;
          max-width: 100%;
          max-height: calc(100vh - 220px);
          object-fit: fill;
          @media (max-width: 1199px) {
            max-height: calc(100vh - 290px);
          }
          @media (max-width: 599px) {
          }
          &.custom_cardFrontsc {
            height: 100%;
          }
          &.custom_cardBack {
            width: 100%;
            object-fit: cover;
          }
        }
      }
    }

    &.singlePg {
      &.flipsectn {
        .frontcardDesign {
          max-height: calc(100svh - 120px);
          @media (max-width: 1199px) {
            max-height: calc(100svh - 220px);
          }
          .frontWrappHeadMain {
            img {
              max-height: calc(100svh - 120px);
              @media (max-width: 1199px) {
                max-height: calc(100svh - 220px);
              }
            }
          }
        }
      }
    }
  }

  .flipCardDesignOtr {
    position: relative;
    &.filInputSec {
      max-width: 563px;
      margin: 0 auto;
      .flipCardDesign {
        min-height: inherit;
        max-width: 100%;
      }
      .cardDesignOuter {
        max-width: 100%;
        padding-left: 130px;
        @media (max-width: 479px) {
          padding-left: 50px;
        }
        &.replaycard {
          padding-right: 148px;
          @media (max-width: 1199px) {
            padding-right: 0;
          }
        }
        .backcardDesign {
          max-width: 400px;
          height: 80%;
        }
      }

      .flipcardBtnWrps {
        text-align: center;
      }
    }
    &.fileCardReplay {
      max-width: 714px;
      .flipcardBtnWrps {
        .flipcardBtn {
          margin-left: 0;
        }
      }
    }
    &.greetingsEditors {
      height: calc(100vh - 127px);
      @media (max-width: 1199px) {
        height: calc(100vh - 177px);
      }
      .flipCardDesign {
        height: 100%;
      }
      .cardDesignOuter {
        max-height: 100%;
        .frontcardDesign {
          height: auto;
          max-height: 100%;
          .frontWrappHeadMain {
            img {
              max-height: calc(100vh - 127px);
              @media (max-width: 1199px) {
                max-height: calc(100vh - 177px);
              }
            }
            video {
              max-height: calc(100vh - 127px);
              @media (max-width: 1199px) {
                max-height: calc(100vh - 177px);
              }
            }
          }
        }
      }
    }
  }

  .thankYoubtnDwn {
    position: absolute;
    right: 0;
    bottom: 0;
  }

  .customisedBackTxt {
    border: 1px dashed ${primaryColors?.color919B9B};
    border-radius: 8px;
    padding: 26px;
    min-height: 220px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    p {
      color: ${primaryColors?.color919B9B};
      font-weight: 400;
    }
    span {
      margin-top: 10px;
    }
    .msgErr {
      color: red;
    }
    &.msgSlct {
      padding: 0;
      border: 0;
      border-radius: 0;
      min-height: inherit;
      .MuiFormControl-root {
        .MuiInputBase-root {
          border: 1px dashed ${primaryColors?.color919B9B};
          border-radius: 8px;
          padding: 26px;
          min-height: 220px;
          text-align: center;
          display: flex;
          justify-content: center;
          align-items: center;
          font-weight: 400;
          textarea {
            padding: 0;
            color: ${primaryColors?.color919B9B};
            font-weight: 400;
            height: 100% !important;
            text-align: center;
            color: ${primaryColors?.black};
            &::-webkit-input-placeholder {
              /* Chrome */
              color: ${primaryColors?.color919B9B};
              opacity: 1;
            }
            &:-ms-input-placeholder {
              /* IE 10+ */
              color: ${primaryColors?.color919B9B};
              opacity: 1;
            }
            &::-moz-placeholder {
              /* Firefox 19+ */
              color: ${primaryColors?.color919B9B};
              opacity: 1;
            }
            &:-moz-placeholder {
              /* Firefox 4 - 18 */
              color: ${primaryColors?.color919B9B};
              opacity: 1;
            }
          }
          .MuiInputAdornment-root {
            display: none;
          }
        }
      }
    }
  }
  .addImgSectn {
    margin-top: 15px;
  }
  .addImgUploaders {
    padding: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 157px;
    flex-direction: column;
    background: ${primaryColors?.colorF8F8F8};
    border-radius: 8px;
    font-size: 16px;
    line-height: 1.2;
    color: ${primaryColors?.color919B9B};
    font-weight: 400;
    position: relative;
    text-transform: none;
    text-align: center;
    width: 100%;
    overflow: hidden;
    &.stickerUpload {
      min-height: 138px;
      height: 100%;
    }
    .iconImg {
      display: block;
      line-height: 0;
      margin-bottom: 12px;
      min-height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .uploadIconPrt {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      cursor: pointer;
    }
    &.stickermain {
      ul {
        padding: 0;
        margin: 0 - 10px;
        margin-bottom: -20px;
        display: flex;
        flex-wrap: wrap;
        li {
          padding: 0;
          margin: 0;
          width: 50%;
          flex-basis: 50%;
          padding: 0 10px;
          margin-bottom: 20px;
        }
      }
    }
    .uploadImgMains {
      position: absolute;
      width: 100%;
      height: 100%;
      left: 0;
      top: 0;
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
  }

  .listInnerImg {
    min-height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    img {
      width: 100%;
      max-height: 50px;
      object-fit: contain;
    }
  }

  .editBtn {
    &:hover {
      background-color: ${primaryColors.primary};
    }
  }

  .add-textarea {
    padding: 0;
    border: none;
    border-radius: 0;
    display: block;

    .MuiFormControl-root {
      border: 1px dashed #919b9b;
      border-radius: 8px;
      padding: 20px;
      min-height: 220px;
      justify-content: center;

      .MuiInputBase-root {
        border: none;
        padding: 0;
        font-family: inherit;

        .MuiInputAdornment-root {
          display: none;
        }
      }

      textarea {
        padding: 0;
        text-align: center;
      }
    }

    .show-character {
      margin-top: 15px;
      display: block;
      font-size: 14px;
    }
  }

  .customVideoFloat {
    position: absolute;
    z-index: -99;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    > div {
      height: 100%;
    }
    video {
      width: 100% !important;
      height: 100% !important;
      object-fit: cover !important;
      max-height: inherit !important;
    }
  }

  .sample-canvas {
    height: 100% !important;
    width: 100% !important;
    .canvas-container {
      height: auto;
      max-width: 580px !important;
      width: calc(100vw - 375px) !important;
      canvas {
        height: auto !important;
        max-width: 580px !important;
        width: calc(100vw - 375px) !important;
      }
    }
  }
`;
