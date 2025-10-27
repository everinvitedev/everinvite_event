import assest from "@/json/assest";
import { primaryColors } from "@/themes/_muiPalette";
import { dancingScript } from "@/themes/_muiTheme";
import { Box, styled } from "@mui/material";

export const CardDesignStyled = styled(Box)`
  &.greeetingTemplate {
    height: 100%;
  }
  &.cardDesignFutureData {
    .flipCardDesignOtr {
      .flipCardDesign.newsc {
        @media (max-width: 1199px) {
          max-height: inherit !important;
          padding-bottom: 0 !important;
        }
        .flipcardBtnWrps.futuredata {
          width: 100%;
          .upGreetingBox {
            width: 100%;
          }
        }
      }
    }
  }
  .card_replay_header {
    text-align: center;
    max-width: 490px;
    margin: 0 auto;
    .card_rep_main_head {
      color: ${primaryColors.black};
      font-size: 40px;
      margin-bottom: 10px;
      @media (max-width: 1199px) {
        font-size: 25px;
      }
    }
    > p {
      color: ${primaryColors.black};
      @media (max-width: 599px) {
        font-size: 12px;
      }
    }

    .card_replay_time {
      width: max-content;

      margin: 15px auto 15px;
      padding: 4px;
      border-radius: 69px;
      min-height: 45px;
      background-color: ${primaryColors.colorEEF3F3};
      padding-right: 50px;
      @media (max-width: 1199px) {
        margin: 8px auto;
        min-height: auto;
      }
      i {
        width: 37px;
        height: 37px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background-color: ${primaryColors.color198C8C};
      }
      p {
        width: calc(100% - 37px);
        padding-left: 10px;
        color: ${primaryColors.color198C8C};
        font-weight: 500;
        @media (max-width: 1199px) {
          font-size: 12px;
        }
      }
    }
  }
  .flipCardDesign {
    /* max-width: 61vh; */
    /* min-height: calc(100vh - 131px); */
    position: relative;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    min-height: calc(100vh - 172px);
    /* @media (max-width: 1199px) {
      flex-direction: inherit;
      max-width: 100%;
      min-height: inherit;
      max-height: calc(100vh - 221px);
    } */
    &.grpDetails {
      min-height: calc(100svh - 60px) !important;
    }
    @media (max-width: 1199px) {
      min-height: inherit;
      max-height: inherit;
      /* max-width: 382px; */
    }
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
    display: flex;
    flex-direction: column;
    margin: 0 auto;

    &.flipcardBtnWrps_greetings {
      position: absolute;
      right: 0;
      z-index: 10;
      @media (max-width: 899px) {
        display: flex;
        right: auto;
        top: 30px;
        flex-direction: row;
      }
      button {
        &:not(:last-child) {
          margin-bottom: 10px !important;
          margin-right: 0 !important;
          @media (max-width: 899px) {
            margin-bottom: 0 !important;
            margin-right: 10px !important;
          }
        }
      }
    }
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
    &.npgapLt {
      position: absolute;
      right: -180px;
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
  .toolBox {
    margin: 30px 0;
    padding: 30px;
    border: 1px solid #00191980;
    border-radius: 15px;
    min-width: 320px;
    width: 35vw;
    margin-left: 20px;
    @media (max-width: 1199px) {
      margin: 30px 0;
      width: 85vw;
    }
    .MuiButton-icon {
      margin-right: 0 !important;
      margin-left: 0 !important;
    }
  }
  .signature_view {
    font-family: ${dancingScript.style.fontFamily};
    font-size: 20px;
  }

  .btn_stack {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    @media (max-width: 1199px) {
      display: flex;
      flex-direction: row;
      justify-content: center;
      top: auto;
      transform: translate(0, 0);
      margin-top: 10px;
      position: relative;
    }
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
    margin-bottom: 15px;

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
      position: relative;
      margin-bottom: 15px;
      /* right: 0;
      top: 50%;
      transform: translateY(-50%); */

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
      /* max-width: 382px; */
      padding-left: 10vh;
      /* width: 100%; */
    }

    .front_slider_wrapper {
      width: 100%;
      position: relative;

      padding: 20px 50px;
      .customisedBackTxt {
        min-height: 150px;
        @media (max-width: 1199px) {
          min-height: 100px;
        }
      }
      .swiper_nav_wrap {
        position: absolute;
        width: calc(100% - 100px);
        top: 50%;
        transform: translateY(-50%);
        z-index: 11;
        justify-content: space-between;

        display: flex;
        flex-direction: row;
        @media (max-width: 1199px) {
          width: calc(100% - 20px);
          top: 50%;
          transform: translateY(-50%);
          z-index: 11;
        }
      }
      .swiper_nav {
        display: flex;
        color: ${primaryColors.primary2};
        font-size: 12px;
        min-width: auto;
        align-items: center;
        justify-content: space-between;
        display: flex;
        border-radius: 100px;
        padding: 6px 20px;
        @media (max-width: 1199px) {
          background-color: transparent;
        }
        span {
          display: none;
          position: relative;
          text-transform: none;
          @media (max-width: 1199px) {
            display: none;
          }
        }
        i {
          font-size: 0;
          line-height: 0;
          width: 30px;
          height: 30px;
          background-color: ${primaryColors.primary2};
          color: #fff;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          @media (max-width: 1199px) {
            width: 30px;
            height: 30px;
          }
        }

        &.prev {
          width: auto;
          padding: 0;
          left: -15px;
          @media (max-width: 1199px) {
            padding: 0;
            left: -15px;
          }
          i {
            margin-right: 10px;
          }
        }

        &.next {
          width: auto;
          padding: 0;
          right: 30px;
          @media (max-width: 1199px) {
            padding: 0;
            right: -15px;
          }
          i {
            margin-left: 10px;
          }
        }
      }
      .swiper-button-prev {
        top: calc(100% + 20px);
        display: none;
        left: 40%;

        &:after {
          color: #fff;
          font-size: 20px;
          content: "prevdsf";
        }
      }
      .swiper-button-next {
        top: calc(100% + 20px);
        display: none;
        right: 40%;
        &:after {
          color: #fff;
          font-size: 20px;
        }
      }
      .swiper-slide-shadow {
        /* display: none; */
        border-radius: 12px;
      }
      .swiper-slide {
        width: 100% !important;
        /* .canvas-container {
          width: 100% !important;
          canvas {
            width: 100% !important;
          }
        } */
      }

      @media (max-width: 1199px) {
        max-height: calc(100vh - 340px);
      }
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
      /* &.frontWrappHeadCardArea {
        width: 473px;
        @media (max-width: 1199px) {
          width: 100%;
        }
      } */
      &.frontcardDesign_slider_box {
        overflow: visible;
        .frontWrappHead {
          max-height: calc(100vh - 300px) !important;
          .frontWrappHeadMain {
            max-height: calc(100vh - 300px) !important;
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
        -moz-backface-visibility: hidden;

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
        -webkit-backface-visibility: hidden;
        backface-visibility: hidden;
        transform: rotateY(180deg);
        padding: 15px 50px;
        max-height: calc(100vh - 290px) !important;
        @media (max-width: 599px) {
          padding: 15px;
          max-height: calc(100vh - 502px) !important;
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

      .frontWrappHeadMain {
        opacity: 0;
        transition: all 0.3s ease-in-out 0s;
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
        max-height: calc(100vh - 300px) !important;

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
    &.fullwrapper {
      max-width: 100% !important;
    }

    &.filInputSec {
      max-width: 563px;
      margin: 0 auto;
      &.flipCardDesignOtr_greeting_editor {
        max-width: 780px;
        &.flipCardDesignOtr_greeting_editor_details {
          max-width: 940px;
        }
        &.flipCardDesignOtr_greeting_editor_swiper {
          max-width: 820px;
        }
        .flipCardDesign {
          @media (max-width: 1199px) {
            padding-bottom: 0;
            max-height: calc(100vh - 130px);
            padding-bottom: 100px;
          }
        }
      }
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
          padding-right: 164px;
          margin-bottom: 15px;
          @media (max-width: 1199px) {
            padding-right: 0;
          }
          @media (max-width: 599px) {
            padding-right: 20px;
            padding-left: 24px;
          }

          &.replaycard_two {
            @media (max-width: 599px) {
              padding: 0;
            }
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
    &.fullhtsc {
      min-height: 100%;
      align-items: inherit;
      justify-content: inherit;
      text-align: left;
    }
    &.customisedBackTxt_large {
      min-height: 51vh;
      align-items: flex-start;
      justify-content: flex-start;
      &.customisedBackTxt_medium {
        min-height: 45vh;
        @media (max-width: 899px) {
          min-height: 35vh;
        }
        @media (max-width: 599px) {
          min-height: 27vh;
        }
        @media (max-width: 420px) {
          min-height: 10vh;
        }

        &.customisedBackTxt_medium_two {
          min-height: 40vh;
          @media (max-width: 899px) {
            min-height: 25vh;
          }
          @media (max-width: 391px) {
            min-height: 10vh;
          }
        }
      }
      @media (max-width: 899px) {
        min-height: 43vh;
      }
      @media (max-width: 599px) {
        min-height: 39vh;
      }
      @media (max-width: 479px) {
        min-height: 22vh;
      }
    }
    p {
      color: ${primaryColors?.color919B9B};
      font-weight: 400;
      word-break: break-word;
      white-space: break-spaces;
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

  .swiperMainCardInr {
    video,
    canvas,
    img {
      border-radius: 15px;
    }
  }
`;
