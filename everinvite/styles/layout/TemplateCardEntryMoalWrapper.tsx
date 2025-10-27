import assest from "@/json/assest";
import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const TemplateCardEntryModalWrapper = styled(Box)`
  /* padding: 35px 50px;
  max-height: calc(100vh - 230px);
  overflow-y: auto; */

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
  .modalImg {
    height: 30vw;
    padding: 30px;
    position: relative;
    // width: 20vw;
    margin: 0 auto;

    @media (max-width: 1299px) {
      width: 39vw;
      height: 50vw;
    }
    @media (max-width: 899px) {
      width: 60vw;
      height: 80vw;
    }
    @media (max-width: 599px) {
      padding: 15px;
    }
    &.modalImgNew {
      width: auto;
      height: auto;
    }
  }
  .Btn_Stack {
    margin-top: 24px;
    @media (max-width: 599px) {
      margin-top: 20px;
    }
    button {
      margin-top: 10px;
      text-transform: capitalize;
      &.tryPremBtn {
        /* max-width: 175px; */
        &.free {
          color: ${primaryColors?.primary2};
        }
      }
    }
    &.fgBtn_Stack {
      margin-top: 10px;
      /* padding-bottom: 30px; */
      .fgBtn {
        padding: 0;
        min-width: 0;
        height: auto;
        width: auto;
        margin-top: 25px;
        @media (max-width: 599px) {
          margin-top: 15px;
        }
        &:first-child {
          margin-top: 0;
        }
        &:hover {
          color: ${primaryColors.primary2};
          background-color: transparent;
        }
      }
    }

    &.createPollBtn {
      margin-top: 15px;
    }

    &.greetingsSent {
      margin-top: 10px;

      .cancelBtn {
        min-width: 0;
        width: auto;
        padding: 0;
        background: transparent;
        color: ${primaryColors.primary2};
        margin-top: 30px;
        transition: all 0.3s ease-in-out 0s;
        @media (max-width: 599px) {
          margin-top: 20px;
        }
        &:hover {
          color: ${primaryColors.primary};
        }
      }
    }
    &.cmnMargin {
      margin-top: 5px;
    }
    &.gapmarginTop {
      margin-top: 15px;
    }
  }

  .copyInput {
    .MuiInputAdornment-root {
      margin: 0;
    }
    .MuiInputBase-input {
      padding: 5px 18px !important;
    }
  }

  .modalImgInside {
    position: relative;
    z-index: 1;
    /* margin-top: -35px; */
    height: 100%;

    @media (max-width: 599px) {
    }
    .frontWrappHeadMain {
      height: 100%;
      @media (max-width: 899px) {
        // height: 50vw;
      }
      &.has_envelope {
        height: 100%;
        position: relative;
        .customVideoFloat {
          /* left: 50% !important; */
          left: auto !important;
          right: 0;
          transform: scale(1) !important;
          max-width: max-content;
        }
        + .img_upAncWrprBackcard {
          transform: translateY(-50%) scale(0.9);
          transform-origin: left center;
        }
        .sample_canvasWrapper {
          transform: scale(0.75);
          transform-origin: right center;
          height: 100%;
        }

        .customVideoFloat {
          transform: scale(0.75);
          transform-origin: right center;
          height: 100%;
          position: absolute;
          height: 100%;
          top: 0;
          left: 0;
          width: auto;
          max-width: 100%;
          img {
            object-fit: contain;
            box-shadow: none;
          }
          video {
            max-height: none;
            height: 100%;
            object-fit: cover;
          }
        }
      }
      .custom_video {
        height: 100%;
      }
    }
    &.envelopselctModal,
    &.envelopselctModal.has_envelope {
      display: inline-block !important;
      padding-left: 100px;
      @media (max-width: 599px) {
        padding-left: 50px;
      }
      .frontWrappHeadMain {
        .customVideoFloat {
          position: static !important;
          transform: inherit !important;
          transform-origin: inherit !important;
          max-width: inherit !important;
          img,
          video {
            height: 100%;
          }
        }
      }
      .img_upAncWrprBackcard {
        transform: translateY(-50%) !important;
        transform-origin: inherit !important;
      }
    }
  }

  &.imgbackModalimg {
    padding-left: 95px;
    display: table;
    margin: 0 auto;
    @media (max-width: 479px) {
      padding-left: 40px;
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
      box-shadow: inherit;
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
    height: 100%;
    z-index: 3;
    // @media (max-width: 1199px) {
    //   height: 50vw;
    // }
    // @media (max-width: 899px) {
    //   height: 50vw;
    // }
    // @media (max-width: 599px) {
    //   height: 50vw;
    // }
    // @media (max-width: 479px) {
    //   height: 50vw;
    // }
    @media (max-width: 390px) {
      // height: 500px;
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
    height: 100%;
    img {
      object-fit: contain;
      box-shadow: none;
      max-width: max-content;
    }
    video {
      height: 100%;
      max-height: inherit;
      width: 100% !important;
      border-radius: 10px;
      object-fit: contain;
      overflow: hidden;
      box-shadow: none;
      max-width: max-content;
      @media (max-width: 1199px) {
        height: 580px;
      }
      @media (max-width: 899px) {
        height: 580px;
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
