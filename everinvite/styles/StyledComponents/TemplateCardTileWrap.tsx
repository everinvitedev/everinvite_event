import assest from "@/json/assest";
import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const TemplateCardTileWrap = styled(Box)`
  position: relative;
  a {
    text-decoration: none;
    display: inline-block;
    width: 100%;
  }
  .img_up {
    /* background: ${primaryColors.colorEDEDF3}; */
    border-radius: 30px;
    position: relative;
    /* padding: 20px;
    position: relative;
    min-height: 318px;
    display: flex;  
    justify-content: center;
    align-items: center; */
    @media (max-width: 899px) {
      border-radius: 12px;
    }
    .img_upAnc {
      padding: 20px;
      position: relative;
      min-height: 318px;
      display: flex;
      justify-content: center;
      align-items: center;

      @media (max-width: 899px) {
        padding: 10px;
        border-radius: 12px;
        min-height: 200px;
      }
      @media (max-width: 479px) {
        min-height: 130px;
      }
    }
    figure {
      /* width: 100%;
    height: 251px; */
      text-align: center;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 0 18px -6px ${primaryColors?.black};

      @media (max-width: 899px) {
        width: 100%;
      }
      img,
      video {
        /* width: 100%;
        height: 100%;
        object-fit: cover; */
        max-height: 278px;
        object-fit: contain;
        width: auto;
        height: auto;
        max-width: 100%;

        @media (max-width: 899px) {
          width: 100%;
          max-height: 220px;
        }
        @media (max-width: 479px) {
          max-height: 170px;
        }
      }
    }
    i {
      background-color: ${primaryColors.white};
      border-radius: 50%;
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: absolute;
      top: 15px;
      left: 15px;
    }
    button {
      padding: 0;
      min-width: fit-content;
      position: absolute;
      right: 15px;
      top: 15px;
      z-index: 2;
      &:hover {
        background: transparent;
        path {
          fill: ${primaryColors?.primary2};
          stroke: ${primaryColors?.primary2};
        }
      }
    }
  }

  .lowr_txt {
    margin-top: 20px;
    text-align: center;
    @media (max-width: 1199px) {
      margin-top: 2px;
      font-size: 18px;
    }
    p {
      font-size: 20px;
      font-weight: 400;
      display: inline-block;
      /* line-clamp-3 */
      overflow: hidden;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;

      @media (max-width: 1199px) {
        font-size: 18px;
      }
      a {
        color: ${primaryColors?.primary};
        &:hover {
          color: ${primaryColors?.primary2};
        }
      }
    }
    span {
      display: block;
      margin-top: 5px;
      font-size: 16px;
      color: ${primaryColors.primary};
      /* line-clamp-3 */
      overflow: hidden;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
      @media (max-width: 1199px) {
        margin-top: 2px;
      }
      &.lowr_txtSpn {
        p {
          display: block;
          font-size: 16px;
          line-height: 1.8;
          color: ${primaryColors.primary};
          /* line-clamp-3 */
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 3;
        }
      }
    }
  }

  .activeFavIcon {
    svg {
      path {
        fill: #198c8c;
        stroke: #198c8c;
      }
    }
  }
  .img_upAncWrpr {
    line-height: 0;
    position: relative;
    z-index: 1;
    width: 100%;

    &.has_overlay {
      &:after {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(255, 255, 255, 0.2);
        border-radius: 10px;
        z-index: 9;
      }
    }

    .frontWrappHeadMain {
      &.has_envelope {
        + .img_upAncWrprBackcard {
          transform: translateY(-50%) scale(0.6);
          transform-origin: left center;
        }
        .sample_canvasWrapper {
          transform: scale(0.75);
          transform-origin: right center;
        }

        .customVideoFloat {
          transform: scale(0.75);
          transform-origin: right center;
        }
      }
    }
  }

  &.imgbacks {
    /* padding-left: 65px; */
    @media (max-width: 479px) {
      /* padding-left: 30px; */
    }
  }
  .img_upAncWrprBackcard {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    left: 0;
    max-height: 80%;
    height: 100%;
    z-index: -1;
    img {
      max-height: 100%;
      object-fit: contain;
      object-position: left;
      width: auto;
    }
    .custom_cardBack {
      z-index: 1;
      height: 100%;
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      max-width: 100%;
      -webkit-mask-image: url(${assest?.backCardNewThree});
      mask-image: url(${assest?.backCardNewThree});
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

  /* for canvas */
  .sample_canvasWrapper {
    position: relative;
    width: 100%;
    height: 318px;
    z-index: 3;
    @media (max-width: 1199px) {
      height: 340px;
    }
    @media (max-width: 899px) {
      height: 350px;
    }
    @media (max-width: 599px) {
      height: 680px;
    }
    @media (max-width: 479px) {
      height: 600px;
    }
    @media (max-width: 390px) {
      height: 500px;
    }
    &.videoCanvas {
      position: absolute;
      left: 0;
      top: 0;
    }
    .canvas-container {
      width: 100% !important;
      height: 100% !important;
    }
    canvas {
      width: 100% !important;
      height: 100% !important;
      border-radius: 10px;
      object-fit: cover;
      overflow: hidden;
      box-shadow: 0 0 18px -6px ${primaryColors?.black};
    }
  }

  /* for video */
  .customVideoFloat {
    img {
      height: 318px;
      width: 100% !important;
      border-radius: 10px;
      object-fit: cover;
      overflow: hidden;
      box-shadow: 0 0 18px -6px ${primaryColors?.black};
      @media (max-width: 1199px) {
        height: 340px;
      }
      @media (max-width: 899px) {
        height: 350px;
      }
      @media (max-width: 599px) {
        height: 680px;
      }
      @media (max-width: 479px) {
        height: 600px;
      }
      @media (max-width: 390px) {
        height: 500px;
      }
    }
    video {
      height: 318px;
      width: 100% !important;
      border-radius: 10px;
      object-fit: cover;
      overflow: hidden;
      box-shadow: 0 0 18px -6px ${primaryColors?.black};
      @media (max-width: 1199px) {
        height: 340px;
      }
      @media (max-width: 899px) {
        height: 350px;
      }
      @media (max-width: 599px) {
        height: 680px;
      }
      @media (max-width: 479px) {
        height: 600px;
      }
      @media (max-width: 390px) {
        height: 500px;
      }
    }
  }
`;
