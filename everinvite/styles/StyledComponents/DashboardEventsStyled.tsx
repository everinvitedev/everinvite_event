import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const DashboardEventsStyled = styled(Box)`
  .EventCardWrppr {
    background: ${primaryColors?.white};
    border: 1px solid ${primaryColors?.colorEBEBEB};
    box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
    border-radius: 20px;
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 17px;
    overflow: hidden;
    position: relative;
    .EventCardFigr {
      position: relative;
      &:after {
        content: "";
        position: absolute;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0);
        top: 0;
        left: 0;
        z-index: 1;
      }
    }

    @media (max-width: 1199px) {
      border-radius: 10px;
    }
    &:last-child {
      margin-bottom: 0;
    }
    .EventCardFigr {
      width: 147px;
      flex-basis: 147px;
      background: ${primaryColors?.colorEDEDF3};
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 15px 20px;
      position: relative;

      @media (max-width: 1199px) {
        padding: 12px;
        width: 120px;
        flex-basis: 120px;
      }
      @media (max-width: 899px) {
        padding: 10px;
        width: 100%;
        flex-basis: 100%;
      }

      .customVideoFloat {
        video {
          border-radius: 5px;
          box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
        }
      }
      .sample_canvasWrapper {
        position: static;
        z-index: 1;
        &.videoCanvas {
          position: relative;

          video {
          }
        }
        .canvas-container {
          width: 65px !important;
          height: auto !important;

          filter: drop-shadow(19px 5px 40px rgba(15, 60, 60, 0.3))
            drop-shadow(3px 3px 1px rgba(0, 0, 0, 0.19));
          .lower-canvas {
            position: static !important;
            width: 100% !important;
            height: auto !important;
          }
        }
      }
      .main_img {
        line-height: 0;
        border: 1px solid ${primaryColors?.colorebceba};
        filter: drop-shadow(9.8195px 2.58408px 20.6726px rgba(15, 60, 60, 0.3))
          drop-shadow(3.1009px 1.55045px 0.516816px rgba(0, 0, 0, 0.19))
          drop-shadow(19px 5px 40px rgba(15, 60, 60, 0.12));
      }

      .video-can-float {
        position: absolute;
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        width: 65px;
        height: 103px;
        border-radius: 5px;
        overflow: hidden;
        > div {
          height: 100%;
        }

        video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }
    }
    .EventCardCntnts {
      width: calc(100% - 147px);
      flex-basis: calc(100% - 147px);
      padding: 28px;
      .canceledDetails {
        padding: 0;
        margin: 0;
        display: table;
        margin-left: auto;
        margin-top: -10px;
        color: #eb4444;
        @media (max-width: 599px) {
          font-size: 14px;
          margin-top: 0;
          margin-bottom: 3px;
        }
      }
      @media (max-width: 1199px) {
        padding: 16px;
        width: calc(100% - 120px);
        flex-basis: calc(100% - 120px);
      }

      @media (max-width: 899px) {
        padding: 12px;
        width: 100%;
        flex-basis: 100%;
      }
      .MuiChip-root {
        height: auto;
        background: ${primaryColors.primary2};
        margin-bottom: 15px;
        span {
          color: ${primaryColors.white};
        }
      }
      .priceText {
        font-size: 22px;
        font-weight: 600;
        color: ${primaryColors.primary2};
      }
    }
  }

  .eventDetailsRow {
    display: flex;
    justify-content: space-between;
    align-items: center;

    @media (max-width: 599px) {
      flex-wrap: wrap;
    }
    .eventDetailsColLf {
      max-width: 220px;

      @media (max-width: 599px) {
        max-width: 100%;
        width: 100%;
      }
      .eventHead {
        font-weight: 500;
        color: ${primaryColors?.primary};
        margin-bottom: 3px;
        a {
          color: ${primaryColors?.primary};
          &:hover {
            color: ${primaryColors?.primary2};
          }
        }
      }
      .eventDate,
      .hostName {
        font-size: 14px;
        line-height: 1.2;
        display: table;
        font-weight: 300;
      }
      .eventDate {
        margin-bottom: 13px;
        color: ${primaryColors?.primary2};

        @media (max-width: 599px) {
          margin-bottom: 4px;
        }
      }
      .hostName {
        color: ${primaryColors?.color919B9B};
      }
    }
    .eventDetailsColRt {
      padding-left: 30px;
      display: flex;
      align-items: center;

      @media (max-width: 599px) {
        width: 100%;
        padding-left: 0;
        flex-wrap: wrap;
        justify-content: space-between;
        margin-top: 10px;
      }
    }
  }

  .viewDetailsSec {
    @media (max-width: 599px) {
      width: 100%;
    }
    ul {
      padding: 0;
      margin: 0;
      display: flex;
      align-items: center;

      @media (max-width: 599px) {
        justify-content: space-between;
      }
      li {
        padding: 0;
        margin: 0;
        width: auto;
        margin-right: 20px;
        @media (max-width: 479px) {
          margin-right: 10px;
        }
        &:last-child {
          margin-right: 0;
        }
        .MuiButtonBase-root {
          min-width: inherit;
          padding: 0;
          @media (max-width: 359px) {
            font-size: 14px;
          }
        }
      }
    }
  }

  .detailsLinkAnc {
    font-size: 16px;
    line-height: 1.2;
    font-weight: 400;
    color: ${primaryColors?.color198C8C};
    display: flex;
    align-items: center;
    background: transparent !important;
    .arrRt {
      padding-left: 7px;
      @media (max-width: 359px) {
        padding-left: 4px;
      }
    }
    &:hover {
      color: ${primaryColors?.primary};
      .arrRt {
        svg {
          path {
            fill: ${primaryColors?.primary};
          }
        }
      }
    }
  }
  .detailsInfoBtn {
    background: transparent !important;
    :hover {
      background-color: transparent;
      svg {
        circle {
          fill: ${primaryColors?.primary2};
        }
      }
    }
  }

  .eventAttendListed {
    display: flex;
    padding-right: 24px;
    @media (max-width: 1199px) {
      padding-right: 12px;
    }
    @media (max-width: 599px) {
      padding: 0;
      margin: 0;
      width: 100%;
      display: block;
      margin-bottom: 10px;
    }
    li {
      width: auto;
      margin-right: 30px;
      display: inline-block;
      text-align: right;
      @media (max-width: 1199px) {
        margin-right: 12px;
      }

      @media (max-width: 599px) {
        width: 100%;
        margin: 0;
        text-align: left;
        &.chipBox {
          width: 100%;
        }
      }

      &:last-child {
        margin-right: 0;
      }
      .attenHead {
        display: table;
        color: ${primaryColors?.color919B9B};
        font-size: 16px;
        line-height: 1.2;
        font-weight: 300;
        margin-bottom: 3px;
        @media (max-width: 599px) {
          display: inline;
          margin: 0;
          margin-right: 5px;
        }
      }
      p {
        font-size: 14px;
        line-height: 1.2;
        font-weight: 500;
        color: ${primaryColors?.primary2};
        @media (max-width: 599px) {
          display: inline;
        }
      }
    }
  }
  .event_list {
    display: flex;
    padding-right: 80px;
    @media (max-width: 599px) {
      margin-bottom: 12px;
      padding-right: 0;
    }
    li {
      width: auto;
      margin-right: 30px;
      display: inline-block;
      text-align: right;

      &:last-child {
        margin-right: 0;
      }

      .attenHead {
        display: table;
        color: ${primaryColors?.color919B9B};
        font-size: 16px;
        line-height: 1.2;
        font-weight: 300;
        margin-bottom: 3px;
        @media (max-width: 599px) {
          display: inline;
          margin-right: 10px;
        }
      }
      p {
        font-size: 14px;
        line-height: 1.2;
        font-weight: 500;
        color: ${primaryColors?.primary2};
        @media (max-width: 599px) {
          display: inline;
        }
      }
    }
  }

  .not_attend,
  .attendCaption {
    display: inline-block;
    border: 1px solid ${primaryColors?.colorD3F1F1};
    font-size: 16px;
    line-height: 1.2;
    font-weight: 300;
    border-radius: 4px;
    padding: 6px 10px;
    @media (max-width: 599px) {
      width: 100%;
      text-align: center;
    }
    @media (max-width: 479px) {
      font-size: 14px;
    }
  }

  .attendCaption {
    border-color: ${primaryColors?.colorB6F3F3};
    color: ${primaryColors?.primary2};
  }

  .eventWrapperBoxs {
    @media (max-width: 599px) {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
    }
    .EventCardWrppr {
      @media (max-width: 599px) {
        flex-basis: 49%;
        max-width: 49%;
      }
    }
  }

  .allInfoDataNo {
    @media (max-width: 479px) {
      width: 100%;
      text-align: right;
      margin-top: 10px;
    }
    p {
      color: rgba(145, 155, 155, 1);

      @media (max-width: 479px) {
        font-size: 14px;
      }
    }
  }
`;
