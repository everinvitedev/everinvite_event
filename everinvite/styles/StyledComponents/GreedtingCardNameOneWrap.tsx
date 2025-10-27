import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const GreedtingCardNameOneWrap = styled(Box)`
  padding: 20px;
  display: flex;
  align-items: center;
  position: relative;
  background: ${primaryColors.white};
  border: 1px solid ${primaryColors.colorEBEBEB};
  box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
  border-radius: 20px;
  margin-top: 20px;
  .sample_canvasWrapper {
    width: 200px;
    height: 270px;
    @media (max-width: 599px) {
      width: 140px;
      height: 180px;
      margin: 0 auto 30px;
    }
    .canvas-container {
      width: 100% !important;
      height: 100% !important;
      canvas {
        width: 100% !important;
        height: 100% !important;
      }
    }
  }
  @media (max-width: 1199px) {
    border-radius: 10px;
    padding: 12px;
  }

  @media (max-width: 599px) {
    flex-wrap: wrap;
    padding: 10px;
  }
  figure {
    width: 123px;
    height: 174px;
    line-height: 0;
    filter: drop-shadow(13.9319px 3.6663px 12.3304px rgba(15, 60, 60, 0.2))
      drop-shadow(4.39956px 2.19978px 0.73326px rgba(0, 0, 0, 0.19));

    @media (max-width: 599px) {
      width: 100%;
      max-width: 140px;
      margin: 0 auto 10px;
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  .rgt_cont {
    p {
      font-size: 20px;
      font-weight: 500;
      margin-bottom: 20px;

      @media (max-width: 599px) {
        margin-bottom: 10px;
        font-size: 18px;
      }
    }
    .span_txt {
      display: flex;
      align-items: center;
      p {
        font-size: 14px;
        font-weight: 300;
        color: ${primaryColors.color198C8C};
        margin: 0;
      }
    }
    padding-left: 34px;

    @media (max-width: 1199px) {
      padding-left: 20px;
    }

    @media (max-width: 599px) {
      width: 100%;
      padding: 0;
    }
    .strip {
      margin-top: 24px;
      min-width: 333px;
      background: ${primaryColors.colorEEF3F3};
      border-radius: 69px;

      padding: 6.5px 30px 6.5px 6.5px;
      position: relative;

      @media (max-width: 899px) {
        padding: 4px 20px 4px 6px;
        margin-top: 12px;
        min-width: 310px;
      }

      @media (max-width: 599px) {
        min-width: auto;
        width: auto;
        display: inline-flex;
      }
      p {
        font-size: 14px;
        font-weight: 400;
        color: ${primaryColors.color198C8C};
        margin: 0;

        @media (max-width: 599px) {
          font-size: 12px;
        }
      }
      i {
        /* position: absolute;
        left: 3px;
        top: 50%;
        transform: translatey(-50%); */
        margin-right: 15px;
        line-height: 0;
        @media (max-width: 899px) {
          margin-right: 10px;
          svg {
            width: 26px;
            height: 26px;
          }
        }

        @media (max-width: 599px) {
          margin-right: 6px;
          svg {
            width: 22px;
            height: 22px;
          }
        }
      }
    }
  }
  .pinkLeftLeaf {
    position: absolute;
    z-index: -1;
    right: -30px;
    top: -35px;
  }
  .three_dots {
    position: absolute;
    right: 30px;
    top: 30px;
    padding: 0;
    min-width: fit-content;
    :hover {
      background-color: transparent;
    }
  }
  .small_greetings {
    width: 77px;
    height: 110px;
    line-height: 0;
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
`;
