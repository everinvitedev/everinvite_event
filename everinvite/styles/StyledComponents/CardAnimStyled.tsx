import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const CardAnimStyled = styled(Box)`
  .cab_sub_box {
    position: absolute;
    top: 16px;
    right: 15px;
    border-radius: 8px;
    overflow: hidden;
    z-index: 3;
    @media (max-width: 599px) {
      right: 10px;
      top: 10px;
      width: 70px;
      height: 50px;
    }
  }

  .seal_image {
    width: auto;
    height: auto;
    /* max-width: 100px !important; */
    max-height: 8vh !important;
    position: absolute;
    left: 50%;
    transform: translateX(-52%);
    bottom: 10%;
    object-fit: contain;
    z-index: 20;
  }
  .canvas_easel {
    &.fullwidth {
      width: 100%;
      height: 100%;

      .sample-canvas {
        width: 100%;
        height: 100%;
        .canvas-container {
          width: 100% !important;
          height: 100% !important;
          canvas {
            width: 100% !important;
            height: 100% !important;
          }
        }
      }
    }
  }
  .flipcardBtnWrps {
    opacity: 0;
  }
  img {
    max-width: 100%;
    height: auto;
  }
  .boxanimateSecOtr {
    position: relative;
    /* max-width: 660px;
    @media (max-width: 1199px) {
      max-width: 450px;
    } */
  }
  .boxanimateSec {
    /* padding-left: 200px; */
    position: relative;
    /* max-width: 65vh; */
    max-width: 60vh;
    line-height: 0;
    /* @media (max-width: 1399px) {
      padding-left: 120px;
    } */
    @media (max-width: 1199px) {
      padding-left: 80px;
      /* max-width: 65vh; */
    }
    @media (max-width: 899px) {
      padding-left: 30px;
    }
  }
  .boxanimateSecStep2 {
    visibility: hidden;
  }
  .stepWrapFlip {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 100%;
    height: 100%;
  }
  .boxanimateSecStep1 {
    position: absolute;
    width: calc(100% - 3px);
    height: 62%;
    right: 0px;
    bottom: 0;
    /* opacity: 0; */
    &.new {
      height: auto;
      max-height: 100%;
      .cab_sub_box {
        top: 62px;
      }
    }
  }
  .boxanimateSecStep3 {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 100%;
    height: 100%;

    .boxStepthreeTop {
      height: 103.4%;
      transform: rotateX(180deg) scaleY(1.26);
      transform-origin: 50% 37.6%;
      position: relative;
      z-index: 2;
      top: -1.2%;
      img {
        clip-path: polygon(100% 0%, 2000% 35%, -130% 37.9%, 0% 38%, 0 0%);
        height: 100%;
      }
    }
    .boxStepthreeBtm {
      position: absolute;
      bottom: 0;
      right: 0;
      img {
        height: 100%;
        clip-path: polygon(
          36% 73%,
          64% 73%,
          100% 37%,
          100% 70%,
          100% 100%,
          50% 100%,
          0 100%,
          0% 70%,
          0% 35%,
          0 37%
        );
      }
    }
  }
  .boxCanvasSc {
    height: 100%;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    .stampSec {
      position: absolute;
      right: 20px;
      top: 20px;
      max-width: 51px;
    }
  }
  .reciepentName {
    .reciepentHd {
      color: #fff;
      line-height: 1.3;
    }
  }

  .boxAnimateFourTopIn {
    position: absolute;
    z-index: 2;
    bottom: 0;
    right: 0;
    left: 0;
    width: 100%;
    height: 100%;
    clip-path: polygon(
      36% 70%,
      64% 70%,
      100% 38%,
      100% 70%,
      100% 100%,
      0 100%,
      0% 70%,
      0 38%
    );
  }

  .boxAnimateFourBottomIn {
    position: absolute;
    bottom: 0;
    right: 0;
    left: 0;
    height: 100%;
    /* width: 80%; */
    width: 92%;
    /* width: 85%; */
    margin: 0 auto;
    transform: translateY(30%);
    z-index: 1;

    img {
      height: 100%;
      width: 100%;
      border-radius: 15px;
    }
  }

  .boxanimateSecStep4 {
    position: absolute;
    bottom: 0;
    right: 0;
    left: 0;
    width: 100%;
    height: 100%;

    visibility: hidden;
    clip-path: polygon(
      36% 100%,
      64% 100%,
      100% 38%,
      100% 70%,
      100% 100%,
      0 100%,
      0% 70%,
      0 38%
    );
    opacity: 0;
    /* /* visibility: hidden; */

    .boxAnimateFourBtm {
      z-index: 0;
    }

    .boxAnimateFourTop {
      z-index: 2;
    }
    .boxFourInner {
      position: absolute;
      bottom: 0;
      right: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      /* padding-bottom: 5vh;
      @media (max-width: 1199px) {
        padding-bottom: 30px;
      } */
      img {
        height: 100%;
      }
    }

    .animateFourLayer {
      z-index: 2;
      height: 100%;
      position: absolute;
      bottom: 0px;
      left: 0px;
      right: 0px;
      margin: 0px auto;
      width: 100%;
      max-width: 100%;
      mask-image: url("/assets/images/custom_bgNewImg.png");
      mask-size: 100% 100%;
      mask-repeat: no-repeat;
      mask-type: alpha;
      object-position: center top;
      object-fit: cover;
    }
  }

  .boxAnimateFourBottomInFront,
  .boxAnimateFourBottomInBack {
    position: absolute;
    width: 100%;
    height: 100%;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
  }
  .boxAnimateFourBottomInFront {
    video,
    canvas {
      width: 100%;
      height: 100%;
      border-radius: 12px;
      object-fit: cover;
    }
    &.boxanimtedScNew {
      .sample_canvasWrapper {
        height: 100%;
        .canvas-container {
          width: 100% !important;
          height: 100% !important;
          canvas {
            width: 100% !important;
            height: 100% !important;
            border-radius: 10px;
          }
        }
      }
    }
  }
  .boxAnimateFourBottomInMain {
    transition: transform 0.6s;
    transform-style: preserve-3d;
    position: absolute;
    width: 100%;
    height: 100%;
    left: 0;
    bottom: 0;
    &.flipped {
      transform: rotateY(180deg);
    }
  }
  .boxAnimateFourBottomInBack {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    height: 100%;
    background: rgb(255, 255, 255);
    padding: 25px;
    overflow: hidden auto;
    backface-visibility: hidden;
    transform: rotateY(180deg);
    border-radius: 12px;
    &.swiperSc {
      padding: 0;
      background: transparent;
      .sample_canvasWrapperGlbl {
        .canvas-container {
          canvas,
          video,
          img {
            border-radius: 10px;
            /* overflow: hidden; */
          }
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
              font-size: 30px;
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
      .swiper {
        height: 100%;
      }
      .front_slider_wrapper {
        width: 100%;
        height: 100%;
      }
      .backWrappHeadMain {
        background: rgb(255, 255, 255);
        border-radius: 12px;
        padding: 25px;
        box-sizing: border-box;
        height: 100%;
        overflow: auto;
      }
      .swiper_nav_wrap {
        position: absolute;
        width: 100%;
        top: 50%;
        transform: translateY(-50%);
        z-index: 11;
        justify-content: space-between;

        display: flex;
        flex-direction: row;
        @media (max-width: 1199px) {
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
          right: -15px;
          @media (max-width: 1199px) {
            padding: 0;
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
    }
  }

  .customVideoPlayer {
    width: 100%;
    height: 100%;
    video {
      width: 100%;
      height: 100%;
      border-radius: 15px;
    }
  }
  &.greeetingTemplateAnim {
    height: 100%;
    .flipCardDesignOtr {
      height: 100%;
    }
    .flipCardDesign {
      min-height: inherit;
      height: 100%;
    }
    .boxanimateSec {
      height: 100%;
    }
    .boxanimateSecOtr {
      height: 100%;
    }
    .boxAnimateFourBottomInFront {
      img {
        object-fit: contain;
      }
    }
    .boxanimateSecStep3 .boxStepthreeBtm {
      height: 100%;
    }
  }
  .front_slider_wrapper {
    &.full {
      .swiper-cards {
        .swiper-slide {
          width: 100% !important;
        }
      }
    }
  }
  .backWrappHeadMainImage {
    line-height: 0;
    height: 100%;
  }
`;
