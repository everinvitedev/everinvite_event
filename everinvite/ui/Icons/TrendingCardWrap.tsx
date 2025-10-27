import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const TrendingCardWrap = styled(Box)`
  position: relative;
  z-index: 9;
  .small_flowr {
    position: absolute;
    left: 64px;
    top: 20px;
    @media (max-width: 599px) {
      left: 10px;
      top: 0px;
    }
  }
  .topStackWrap {
    @media (max-width: 599px) {
      justify-content: center;
    }
  }
  h2 {
    color: ${primaryColors.primary1};
    @media (max-width: 599px) {
      width: 100%;
      text-align: center;
      margin-bottom: 10px;
    }
  }

  .btn_ex {
    font-weight: 400;
    color: ${primaryColors.color198C8C};
    text-decoration: underline;
    padding: 0;
    &:hover {
      background-color: transparent;
      color: ${primaryColors.primary1};
      text-decoration: underline;
    }
  }
  .down_wrap {
    margin-top: 30px;
    .heading_bx {
      max-width: 455px;
    }
    .party_theme {
      /* background: #e5f2f2; */
      border-radius: 30px;
      position: relative;
      padding: 40px 45px 70px 45px;
      overflow: hidden;
      max-height: 750px;
      height: 100%;
      @media (max-width: 1199px) {
        padding: 30px 24px 40px;
      }
      @media (max-width: 899px) {
        padding: 20px 16px;
        border-radius: 20px;
      }
      .confetiOne {
        position: absolute;
        left: 30px;
        top: 170px;
      }
      .confetiTwo {
        position: absolute;
        bottom: 34px;
        right: 85px;
      }
      .BookGrid {
        position: absolute;
        bottom: 0;
        left: 0;
      }
      .confetiUp {
        position: absolute;
        right: 0;
        top: 0;
        width: 30%;
      }

      h3 {
        font-weight: 400;
        color: ${primaryColors.color087091};
      }
      p {
        padding-top: 14px;
      }
      .book {
        margin: 0 auto;
        max-width: 340px;
        margin-top: 35px;
        position: relative;
        figure {
          filter: drop-shadow(19px 5px 40px rgba(15, 60, 60, 0.3))
            drop-shadow(6px 3px 1px rgba(0, 0, 0, 0.19));
        }
        video {
          width: 100%;
          height: auto;
        }
      }
    }
    .up_comp {
      /* background: #e4ecff; */
      border-radius: 30px;
      min-height: 347px;
      position: relative;
      overflow: hidden;
      @media (max-width: 899px) {
        border-radius: 20px;
      }

      @media (max-width: 599px) {
        min-height: 220px;
      }
      .rgtbook {
        position: absolute;
        right: -20px;
        top: -5px;
        @media (max-width: 1199px) {
          height: 100%;
          top: 0;
          object-fit: contain;
          object-position: bottom right;
        }
      }
      .crakerone {
        position: absolute;
        left: 0;
        bottom: 95px;
      }
      .crakerTwo {
        position: absolute;
        left: 58px;
        top: 0px;
      }
      .side_text_box {
        max-width: 122px;
        position: absolute;
        left: 22px;
        bottom: 30px;
        @media (max-width: 599px) {
          left: 16px;
          bottom: 16px;
        }

        p {
          font-size: 20px;
          line-height: 1.2;
          font-weight: 400;
        }
      }
    }
    .down_box {
      min-height: 347px;

      /* background: #ead0b7; */
      border-radius: 30px;
      position: relative;
      overflow: hidden;
      @media (max-width: 899px) {
        border-radius: 20px;
      }

      @media (max-width: 599px) {
        min-height: 220px;
      }
      .rgt_book {
        position: absolute;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        object-fit: cover;
      }
      .rgt_bookFloat {
        position: absolute;
        width: 100%;
        height: 100%;
        top: -9%;
        right: -4%;
        object-fit: contain;
        object-position: right top;
      }
      .side_text_box {
        max-width: 122px;
        position: absolute;
        left: 22px;
        bottom: 30px;
        @media (max-width: 599px) {
          left: 16px;
          bottom: 16px;
        }

        p {
          font-size: 20px;
          line-height: 1.2;
          font-weight: 400;
          @media (max-width: 599px) {
            font-size: 18px;
          }
        }
      }
    }
  }

  .rightTopCartBoxImg {
    .sample_canvasWrapper {
      position: absolute;
      width: 60%;
      transform: rotate(-25deg);
      right: 0;
      bottom: 0;
      height: 88%;
      @media (max-width: 899px) {
        width: 40%;
      }
      .canvas-container {
        width: 100% !important;
        height: 100% !important;
        position: static !important;
      }
      .lower-canvas {
        position: static !important;
        width: 100% !important;
        height: auto !important;
      }
      .upper-canvas {
        width: 100% !important;
        height: auto !important;
      }
    }
  }
  .rightBottomCartBoxImg {
    video {
      position: absolute;
      width: 55% !important;
      transform: rotate(-20deg);
      right: 0;
      top: 0;
      height: 80% !important;
      @media (max-width: 899px) {
        width: 40% !important;
      }
    }
    .sample_canvasWrapper {
      position: absolute;
      width: 55%;
      transform: rotate(-20deg);
      right: 0;
      top: 0;
      height: 80%;
      z-index: 2;
      @media (max-width: 899px) {
        width: 40%;
      }
      .canvas-container {
        width: 100% !important;
        height: 100% !important;
        position: static !important;
      }
      .lower-canvas {
        position: static !important;
        width: 100% !important;
        height: auto !important;
      }
      .upper-canvas {
        width: 100% !important;
        height: auto !important;
      }
    }
    &.videoFloatRight{
      video{
        width: 100% !important;
        height: 100% !important;
        transform: inherit !important;
        position: static !important;
      }
    }
  }

  .mainImgBlogHome {
    position: relative;
    .sample_canvasWrapper {
      position: absolute;
      width: 90%;
      right: 0;
      top: 0;
      height: 80%;
      @media (max-width: 899px) {
        width: 100%;
        height: auto;
        position: relative;
      }
      .canvas-container {
        width: 100% !important;
        height: 100% !important;
        position: static !important;
      }
      .lower-canvas {
        position: static !important;
        width: 100% !important;
        height: auto !important;
      }
      .upper-canvas {
        width: 100% !important;
        height: auto !important;
      }
    }
  }

  .imagePreviewerSc {
    position: absolute;
    width: 55%;
    transform: rotate(-20deg);
    right: 0;
    top: 0;
    height: 80%;
    z-index: 2;
    @media (max-width: 899px) {
      width: 40%;
    }
    img,video{
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }
`;
