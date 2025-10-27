import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const EventsDetailsStyled = styled(Box)`
  .eventSecBox {
    border: 1px solid ${primaryColors?.colorEBEBEB};
    box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
    border-radius: 20px;
    padding: 23px 27px 40px 24px;
    display: flex;
    flex-wrap: wrap;
    @media (max-width: 1199px) {
      padding: 20px 16px;
      border-radius: 16px;
    }
    @media (max-width: 899px) {
      padding: 16px 12px;
      border-radius: 10px;
      background: ${primaryColors.white};
    }
    .eventFgr {
      width: 124px;
      flex-basis: 124px;
      position: relative;

      @media (max-width: 899px) {
        width: 100%;
        flex-basis: 100%;
        margin-bottom: 20px;
      }
      .sample_canvasWrapper {
        position: static;
        height: auto;
        &.videoCanvas {
          position: relative;
        }
        .canvas-container {
          width: 100% !important;
          height: auto !important;

          filter: drop-shadow(19px 5px 40px rgba(15, 60, 60, 0.3))
            drop-shadow(3px 3px 1px rgba(0, 0, 0, 0.19));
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
      figure {
        line-height: 0;
        filter: drop-shadow(13.9319px 3.6663px 13.3304px rgba(15, 60, 60, 0.2))
          drop-shadow(4.39956px 2.19978px 0.73326px rgba(0, 0, 0, 0.19));

        @media (max-width: 899px) {
          justify-content: center;
          align-items: center;
          display: flex;
          margin-bottom: 10px;
          img {
            width: 100%;
            max-width: 200px;
          }
        }
      }
    }
    .eventDetailsRt {
      width: calc(100% - 124px);
      flex-basis: calc(100% - 124px);
      padding-left: 30px;

      @media (max-width: 1199px) {
        padding-left: 20px;
      }
      @media (max-width: 899px) {
        width: 100%;
        flex-basis: 100%;
        padding-left: 0;
      }
    }
  }

  .eventDetlsHost {
    display: flex;
    flex-wrap: wrap;
    &.notMessage {
      .eventNameLft {
        width: 100%;
        flex-basis: 100%;
        padding: 0;
      }
    }
  }

  .eventNameLft {
    width: 60%;
    flex-basis: 60%;
    padding-right: 10px;
    @media (max-width: 599px) {
      width: 100%;
      flex-basis: 100%;
      padding: 0 0 10px;
    }
    .premiumSpan {
      background: ${primaryColors?.colorFFF9EE};
      border-radius: 79.8947px;
      display: inline-block;
      vertical-align: middle;
      font-size: 14px;
      line-height: 1.3;
      color: ${primaryColors?.colorE0A024};
      padding: 4px 18px 4px 5px;
      margin-bottom: 15px;
      i {
        display: inline-block;
        vertical-align: middle;
        line-height: 0;
        margin-right: 5px;
        margin-top: -3px;
      }
    }
    .eventNameSec {
      font-size: 20px;
      line-height: 1.2;
      color: ${primaryColors?.primary};
      font-weight: 500;
      margin-bottom: 3px;
      a {
        color: ${primaryColors?.primary};
        &:hover {
          color: ${primaryColors?.primary2};
        }
      }
    }
    .dateEvents,
    .hostMember {
      display: table;
      font-size: 14px;
      line-height: 1.2;
      font-weight: 300;
      color: ${primaryColors?.primary};
    }
    .hostMember {
      display: table;
      color: ${primaryColors?.color919B9B};
    }
  }

  .eventNameRtt {
    width: 40%;
    flex-basis: 40%;
    padding-left: 10px;
    text-align: right;
    @media (max-width: 599px) {
      width: 100%;
      flex-basis: 100%;
      padding: 0;
    }
    ul {
      padding: 0;
      margin: 0;
      @media (max-width: 599px) {
        display: flex;
        justify-content: space-between;
      }

      li {
        padding: 0;
        margin: 0;
        width: auto;
        display: inline-block;
        vertical-align: middle;
        margin-right: 17px;
        &:last-child {
          margin-right: 0;
        }
        .sendMsgBtn {
          min-width: inherit;
          padding: 13px 34px;

          @media (max-width: 899px) {
            padding: 10px 20px;
          }
        }
        .detailsInfoBtn {
          min-width: inherit;
          padding: 0;
          background: transparent;
          :hover {
            svg {
              circle {
                fill: ${primaryColors?.primary2};
              }
            }
          }
        }
      }
    }
  }

  .copy_box {
    display: flex;
    align-items: center;
    background-color: ${primaryColors.colorE5F2F2};
    border-radius: 20px;
    padding: 14px 20px;
    justify-content: space-between;
    p {
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 1;
      line-clamp: 1;
      -webkit-box-orient: vertical;
      margin-right: 10px;
    }
    .copy_btn {
      border-radius: 12px;
      padding: 8px;
      min-width: auto;
    }
  }

  .copy_heading {
    margin-bottom: 20px;
    width: 100%;
    .copy_link_text {
      font-weight: 600;
      font-size: 16px;
      margin-bottom: 15px;
    }
  }

  .attendMettingLst {
    margin-top: 26px;
    @media (max-width: 1199px) {
      margin-top: 16px;
    }
    ul {
      padding: 0;
      margin: 0;
      display: flex;
      justify-content: space-between;
      margin: 0 -9px;
      margin-bottom: -15px;

      @media (max-width: 899px) {
        margin: 0 -6px;
        margin-bottom: -10px;
      }

      @media (max-width: 599px) {
        flex-wrap: wrap;
      }
      li {
        padding: 0;
        margin: 0;
        flex: 1;
        padding: 0 9px;
        margin-bottom: 15px;
        width: auto;
        @media (max-width: 899px) {
          padding: 0 6px;
          margin-bottom: 10px;
        }

        @media (max-width: 599px) {
          width: 100%;
          flex: inherit;
        }
      }
    }
  }

  .attendListOuter {
    background: ${primaryColors?.white};
    border: 1px solid ${primaryColors?.colorEBEBEB};
    box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
    border-radius: 12px;
    display: flex;
    width: 100%;
    padding: 14px 12px;
    @media (max-width: 1199px) {
      padding: 8px;
      border-radius: 8px;
    }
    .iconList {
      width: 46px;
      height: 46px;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 12px;
      background: ${primaryColors?.colorEEF3F3};

      @media (max-width: 1199px) {
        width: 40px;
        height: 40px;
        border-radius: 8px;
      }
    }
    .attendListRtSc {
      width: calc(100% - 46px);
      padding-left: 15px;
      align-self: center;

      @media (max-width: 1199px) {
        width: calc(100% - 40px);
        padding-left: 8px;
      }
      h3 {
        font-size: 16px;
        line-height: 1.2;
        font-weight: 300;
        color: ${primaryColors?.color919B9B};
        @media (max-width: 1199px) {
          font-size: 14px;
        }
      }
      .numberAttend {
        font-size: 30px;
        line-height: 1.2;
        color: ${primaryColors?.primary2};
        font-weight: 500;

        @media (max-width: 1199px) {
          font-size: 22px;
          line-height: 1;
        }
      }
    }
  }

  .attendListedBox {
    margin-top: 26px;
  }

  .eventsDetailsbutton {
    @media (max-width: 599px) {
      display: block;
    }
    .MuiButtonBase-root {
      @media (max-width: 599px) {
        width: 100%;
        margin-bottom: 10px;
        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }

  .eventDetailsCmnt {
    margin-top: -13px;
    .MuiTableContainer-root {
      &::-webkit-scrollbar {
        width: 4px;
        height: 4px;
        background: ${primaryColors.colorF9F9F9};
        border-radius: 12px;
      }

      & ::-webkit-scrollbar-track {
      }

      &::-webkit-scrollbar-thumb {
        width: 4px;
        height: 4px;
        background: ${primaryColors.primary2};
        border-radius: 12px;
      }

      &::-webkit-scrollbar-thumb:hover {
        background-color: ${primaryColors.primary2};
      }
    }
    table {
      width: 100%;
      border-collapse: inherit;
      border-spacing: 0 13px;
      tr {
        box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);

        td {
          padding: 0;
          border: 0;
          font-size: 16px;
          line-height: 1.2;
          color: ${primaryColors?.primary};
          font-weight: 400;
          background: ${primaryColors?.white};
          border: 1px solid ${primaryColors?.colorEBEBEB};
          border-right: 0;
          border-left: 0;
          padding: 18px;
          a {
            color: ${primaryColors?.primary};
            &:hover {
              color: ${primaryColors?.primary2};
            }
          }
          &:first-child {
            border-left: 1px solid ${primaryColors?.colorEBEBEB};
            border-radius: 12px 0 0 12px;
            text-align: left;
          }
          &:last-child {
            border-right: 1px solid ${primaryColors?.colorEBEBEB};
            border-radius: 0 12px 12px 0;
            text-align: right;
          }
          &.nameListTd {
            width: 28%;
            min-width: 170px;
            .MuiChip-root {
              margin-left: 6px;
              height: 24px;
            }
          }
          &.emailListTd {
            width: 25%;
            min-width: 270px;
          }
          &.telListTd {
            width: 25%;
            min-width: 150px;
          }
          &.buttonListTd {
            min-width: 155px;
          }
        }
      }
    }
  }

  .eventGuestDtlsInr {
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 24px;
    &:last-child {
      margin-bottom: 0;
    }
    .main_img {
      width: 48px;
      height: 48px;
      line-height: 0;
      position: relative;
      border-radius: 50%;
      overflow: hidden;

      @media (max-width: 899px) {
        width: 36px;
        height: 36px;
      }
      img {
        position: absolute;
        width: 100%;
        height: 100%;
        left: 0;
        top: 0;
      }
    }
    .eventGuestRights {
      width: calc(100% - 48px);
      padding-left: 15px;
      @media (max-width: 899px) {
        width: calc(100% - 36px);
        padding-left: 10px;
        padding-top: 6px;
      }
      .gusetName {
        font-size: 16px;
        line-height: 1.2;
        color: ${primaryColors?.primary};
        font-weight: 600;
        margin-bottom: 13px;
      }
      .eventDetailsPara {
        background: ${primaryColors?.white};
        border: 1px solid ${primaryColors?.colorEBEBEB};
        box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
        border-radius: 0px 12px 12px 12px;
        padding: 21px 22px;

        @media (max-width: 599px) {
          border-radius: 0px 10px 10px 10px;
          padding: 16px 12px;
        }
      }
    }
  }

  .pollsSecAttend {
    margin-top: 32px;
  }

  .pollsSecAttendHead {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 18px;
  }

  .cmnHdSecHd {
    color: ${primaryColors?.primary};
    font-weight: 500;
  }

  .foodPreference {
    margin-top: 28px;
  }
  .HeadSectionStyl {
    margin-bottom: 16px;
  }
  .foodPreferStyled {
    background: ${primaryColors?.primary2};
    border-radius: 12px;
    padding: 30px 23px;
    height: 100%;
    color: ${primaryColors?.white};
    @media (max-width: 1199px) {
      padding: 20px 16px;
      border-radius: 10px;
    }
    .foodHdDfn {
      font-size: 20px;
      line-height: 1.2;
      font-weight: 400;
      color: ${primaryColors?.white};
      margin-bottom: 7px;

      @media (max-width: 1199px) {
        font-size: 16px;
      }
    }
    p {
      font-size: 28px;
      line-height: 1.2;
      font-weight: 400;
      color: ${primaryColors?.white};
      @media (max-width: 1199px) {
        font-size: 20px;
      }
    }
  }
  .eventLocation {
    margin-top: 28px;
    @media (max-width: 1199px) {
      margin-top: 16px;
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
  .newWrapperStyleQuestn_itemAll {
    padding-left: 29px;
    @media (max-width: 899px) {
      padding-left: 0;
    }
    .pollsSecAttendLft {
      h5 {
        font-weight: 600;
        font-size: 16px;
        color: rgba(0, 64, 64, 1);
        margin-bottom: 10px;
      }
      p {
        position: relative;
        display: flex;
        align-items: center;
        font-weight: 400;
        font-size: 16px;
        color: ${primaryColors.primary2};
        i {
          line-height: 0;
          display: inline-flex;
          margin-right: 13px;
        }
      }
      &:not(:last-child) {
        margin-bottom: 20px;
      }
    }
  }
`;
