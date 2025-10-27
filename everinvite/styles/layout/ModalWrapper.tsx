import assest from "@/json/assest";
import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";
import Dialog from "@mui/material/Dialog";

export const ModalWrapper = styled(Dialog)``;
export const BtoBModalWrap = styled(Box)`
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
        + .img_upAncWrprBackcard {
          transform: translateY(-50%) scale(0.6);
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
    video {
      height: 100%;
      max-height: inherit;
      width: 100% !important;
      border-radius: 10px;
      object-fit: cover;
      overflow: hidden;
      box-shadow: 0 0 18px -6px ${primaryColors?.black};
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

  .eventCoHost {
    margin-top: 20px;
  }
`;

export const TrackingModal = styled(Box)``;

export const ViewDataModal = styled(Box)`
  .data_blk {
    margin-top: 15px;
  }
  .dataPaste {
    .MuiInputBase-root {
      padding: 15px;
    }
    textarea {
      padding: 0;
    }
  }

  .varifyBtn_wrap {
    margin-top: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .dragDown_blk {
    margin-top: 15px;
  }

  .uploadFileSec {
    border: 1px solid #dfe5ee;
    border-radius: 8px;
    position: relative;
    transition: 0.3s ease-in-out;
    &:hover {
      .uploadFileInner {
        button {
          background: ${primaryColors.primary2};
          color: ${primaryColors.white};
        }
      }
    }
    input {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      appearance: none;
      font-size: 0;
      opacity: 0;
      cursor: pointer;
      z-index: 1;
    }
    .uploadFileInner {
      padding: 31px 0;
      max-width: 189px;
      margin: 0 auto;
      i {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 12px;
      }
      .dragTxt {
        text-align: center;
        font-weight: 300;
        color: ${primaryColors.color919B9B};
        margin-bottom: 12px;
      }
      .or {
        text-align: center;
        font-size: 14px;
        font-weight: 300;
        color: ${primaryColors.color919B9B};
        margin-bottom: 12px;
        position: relative;
        z-index: 10;
        &::before {
          content: "";
          content: "";
          position: absolute;
          border-bottom: 1px solid #dfe5ee;
          width: 100%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: -1;
        }
        &::after {
          content: "";
          position: absolute;
          width: 30px;
          height: 30px;
          background-color: ${primaryColors.white};
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: -1;
        }
      }
      button {
        width: 100%;
        text-transform: none;
        border: 1px solid #198c8c;
        border-radius: 46px;
        min-width: 0;
        padding: 3px 49.5px;

        color: ${primaryColors.primary2};
        &:hover {
          background: ${primaryColors.primary2};
          color: ${primaryColors.white};
        }
      }
    }
  }

  .table_blk {
    margin-top: 15px;

    .MuiTable-root {
      .MuiTableHead-root {
        .MuiTableCell-root {
          background: ${primaryColors.primary};
          font-size: 16px;
          :first-child {
            border-radius: 10px 0 0 0;
          }
          :last-child {
            border-radius: 0 10px 0 0;
          }
        }
      }

      tbody {
        tr {
          transition: all 0.3s ease-in;
          :hover {
            background: ${primaryColors.colorEDEDF3};
          }
          td {
            color: ${primaryColors.primary};
            font-size: 14px;
          }
        }
      }
    }
  }

  .error_blk {
    margin-top: 15px;
    border-radius: 10px;
    padding: 15px;
    background: ${primaryColors.errorLight};

    ul {
      li {
        position: relative;
        padding-left: 15px;
        color: ${primaryColors.errorMain};

        &::before {
          content: "";
          position: absolute;
          top: 10px;
          left: 0;

          width: 6px;
          height: 6px;
          background: red;
          border-radius: 50%;
        }
      }
    }
  }

  .btn_wrap {
    display: flex;
    align-items: center;
    margin-top: 15px;
    justify-content: space-between;

    button {
    }

    .cancelBtn {
      min-width: 225px;
      border-radius: 50px;
      padding: 15px;
      height: 54px;
    }
  }

  .wrapper_srchListInfo {
    position: relative;
    .wrapperListTxtInfo {
      background: ${primaryColors.white};
      margin: 20px 0;
      padding: 16px;
      border-radius: 16px;
      box-shadow: 0 0 8px rgba(0, 0, 0, 0.4);
      ul {
        max-height: 130px;
        overflow-y: auto;
        li {
          &:not(:last-child) {
            margin-bottom: 10px;
          }
          button {
            padding: 0;
            width: 100%;
            text-transform: capitalize;
            font-size: 16px;
            text-align: left;
            justify-content: space-between;
            padding: 8px 10px;
            span {
              font-size: 14px;
              color: ${primaryColors.black};
            }
            &:hover {
              background: ${primaryColors.info};
              span {
                color: ${primaryColors.white};
              }
            }
          }
        }
      }
    }
    .table_blk {
      background: ${primaryColors.white};
      margin: 20px 0;
      padding: 0;
      border-radius: 16px;
      box-shadow: 0 0 8px rgba(0, 0, 0, 0.4);
      @media (max-width: 899px) {
        overflow-x: auto;
        table {
          width: 600px;
        }
      }
    }
    .btnWrapperLis {
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 480px;
      margin: 0 auto;
      button {
        width: 49%;
        border-radius: 60px;
        height: 48px;
      }
      .otherBtn {
        background: ${primaryColors.textDisabled};
        color: ${primaryColors.white};
        &:hover {
          background: ${primaryColors.black};
          color: ${primaryColors.white};
        }
      }
    }
  }

  .pastedLink {
    margin: 16px 0 12px;
    font-size: 12px;
    font-weight: 500;
    text-transform: none;
    color: #001919;
    padding: 15px 14px;
    border-radius: 8px;
    box-shadow: 0px 15px 30px 0px rgba(149, 192, 192, 0.2);
    &:hover {
      background-color: rgba(0, 25, 25, 0.04);
    }
  }
  .paperSecAddress {
    box-shadow: 0px 15px 30px 0px rgba(149, 192, 192, 0.2);
    &:hover {
      background-color: rgba(0, 25, 25, 0.04);
    }
  }
`;
