import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const GreetingsEditorStyled = styled(Box)`
  .GreeteingsEditBgSc {
    min-height: 100svh;
  }
  .flipCardSec {
    display: flex;
    flex-wrap: wrap;
    min-height: calc(100svh - 111px);
    /* @media (max-width: 1199px) {
      min-height: calc(100vh - 117px);
    } */
    @media (max-width: 1199px) {
      height: auto;
      padding: 20px 0;
      min-height: calc(100svh - 182px);
      max-height: calc(100svh - 182px);
    }
    .flipCardSecLft {
      width: 395px;
      flex-basis: 395px;
      max-height: calc(100vh - 111px);
      display: flex;
      flex-wrap: wrap;
      @media (max-width: 1399px) {
        width: 375px;
        flex-basis: 375px;
      }
      @media (max-width: 1199px) {
        width: 100%;
        flex-basis: 100%;
        order: 4;
        max-height: inherit;
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background: ${primaryColors?.white};
      }
      .flipCardSecLftTab {
        width: 95px;
        flex-basis: 95px;
        background: ${primaryColors?.white};
        padding: 13px 0;
        border-radius: 12px;
        height: 100%;
        @media (max-width: 1399px) {
          width: 85px;
          flex-basis: 85px;
        }
        @media (max-width: 1199px) {
          width: 100%;
          flex-basis: 100%;
          height: auto;
          padding: 5px 0;
          z-index: 2;
        }
      }
      .envelopClrRtPrt {
        width: calc(100% - 95px);
        flex-basis: calc(100% - 95px);
        background: rgba(255, 255, 255, 0.7);
        margin-left: -20px;
        padding: 20px 15px 20px 40px;
        border-radius: 0 12px 12px 0;
        height: 100%;
        @media (max-width: 1399px) {
          width: calc(100% - 85px);
          flex-basis: calc(100% - 85px);
        }
        @media (max-width: 1199px) {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          margin: 0;
          height: auto;
          z-index: 10;
          background: ${primaryColors?.white};
          border-radius: 0;
          padding: 15px 15px;
          min-height: 160px;
        }
        .envelopClrRtPrt_inner {
          height: 100%;
          overflow: auto;
          padding-right: 5px;
        }
        .closeSec {
          text-transform: none;
          background: #fff;
          position: absolute;
          right: 0;
          top: -30px;
          border-radius: 0;
          min-width: inherit;
          padding: 2px 20px;
        }
      }
      .MuiTabs-root {
        min-height: inherit;
        overflow: inherit;
        height: 100%;
      }
      .MuiTabs-scroller {
        overflow: inherit !important;
        overflow-y: auto !important;
        max-height: calc(100vh - 156px);
        padding: 0 8px;
        @media (max-width: 1399px) {
          padding: 0 4px;
        }
        @media (max-width: 1199px) {
          max-height: inherit;
          overflow-y: inherit !important;
          overflow-x: auto !important;
          padding: 0 15px;
        }
      }
      .MuiTabs-flexContainer {
        @media (max-width: 1199px) {
          flex-direction: inherit;
        }
        .MuiButtonBase-root {
          padding: 14px 3px;
          margin: 0;
          min-width: inherit;
          font-size: 12px;
          line-height: 1.2;
          font-weight: 500;
          color: ${primaryColors?.primary};
          text-transform: none;
          max-width: 100%;
          min-height: inherit;
          border-radius: 8px;
          margin-bottom: 18px;
          @media (max-width: 1399px) {
            font-size: 11px;
            padding: 14px 2px;
          }
          @media (max-width: 1199px) {
            flex: 1;
            margin: 0;
            min-width: inherit;
            padding: 10px 6px;
            font-size: 0;
          }
          &:last-child {
            margin-bottom: 0;
          }
          .iconDsn {
            line-height: 0;
            margin-bottom: 5px;
          }
          &.Mui-selected {
            background: ${primaryColors?.color292D32};
            color: ${primaryColors?.white};
            box-shadow: 0px 4px 8px rgba(63, 85, 113, 0.28);
            font-weight: 600;
            .iconDsn {
              svg {
                path {
                  stroke: ${primaryColors?.white};
                }
              }
            }
          }
        }
      }
      .MuiTabs-indicator {
        display: none;
      }
    }
    .flipCardSecRtt {
      width: calc(100% - 790px);
      flex-basis: calc(100% - 790px);
      max-height: calc(100vh - 202px);
      /* overflow: hidden; */
      padding: 0;
      margin: 0 auto;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      @media (max-width: 1399px) {
        width: calc(100% - 750px);
        flex-basis: calc(100% - 750px);
      }
      @media (max-width: 1199px) {
        width: 100%;
        flex-basis: 100%;
        padding: 0 15px;
        max-height: 100%;
        overflow-y: auto;
      }
      > [role="tabpanel"] {
        width: 100%;
        @media (max-width: 1199px) {
          max-height: 100%;
        }
        > * {
          padding: 0;
        }
      }
      .canvasEaselStyld {
        margin: 0 auto;
      }
    }

    .flipCardSecRttNoCnt {
      width: 395px;
      flex-basis: 395px;
      display: flex;
      align-items: flex-end;

      &.invitation_right {
        width: 455px;
        flex-basis: 455px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        .inv_rgt_top_wrap {
          height: calc(100vh - 220px);
          &.invitation {
            @media (max-width: 1199px) {
              height: 100%;
              position: fixed;
              left: 0;
              top: 0;
              width: 100%;
              transform: translateX(-100%);
              background: ${primaryColors?.white};
              z-index: 9999;
            }
            > * {
              @media (max-width: 1199px) {
                height: 100%;
              }
            }
          }
        }
        @media (max-width: 1399px) {
          width: 375px;
          flex-basis: 375px;
        }
        @media (max-width: 1199px) {
          width: 100%;
          flex-basis: 100%;
          width: 100%;
        }
        &.active {
          @media (max-width: 1199px) {
            z-index: 10;
          }
          .inv_rgt_top_wrap {
            &.invitation {
              @media (max-width: 1199px) {
                transform: inherit;
              }
            }
          }
        }
      }
      @media (max-width: 1399px) {
        width: 375px;
        flex-basis: 375px;
      }
      @media (max-width: 1199px) {
        width: 100%;
        flex-basis: 100%;
        background: ${primaryColors?.white};
        position: fixed;
        bottom: 58px;
        left: 0;
        right: 0;
        padding: 10px 15px 3px 10px;
        text-align: right;
        z-index: 2;
      }
      .thankYoubtnDwn {
        @media (max-width: 1199px) {
          margin-left: auto;
        }
      }
    }
    .flipCardSecRttInr {
      width: 100%;
      @media (max-width: 1199px) {
        max-height: 100%;
      }
      > [role="tabpanel"] {
        width: 100%;
        @media (max-width: 1199px) {
          max-height: 100%;
        }
        > * {
          padding: 0;
        }
      }
    }
    &.empty {
      .flipCardSecLft {
        width: 95px;
        flex-basis: 95px;
        @media (max-width: 1199px) {
          width: 100%;
          flex-basis: 100%;
        }
      }
      &.emptyInvite {
        .flipCardSecRtt {
          width: calc(100% - 95px) !important;
          flex-basis: calc(100% - 95px) !important;
          padding: 0 20px;
          @media (max-width: 1199px) {
            width: 100% !important;
            flex-basis: 100% !important;
          }
        }
      }
    }
    &.invitationEdit {
      .flipCardSecRtt {
        max-height: calc(100vh - 220px);
      }
    }

    /* &.emptyGreetings {
      .flipCardSecLft {
        width: 95px;
        flex-basis: 95px;
        @media (max-width: 1199px) {
          width: 100%;
          flex-basis: 100%;
        }
      }
      .flipCardSecRtt {
        width: calc(100% - 490px);
        flex-basis: calc(100% - 490px);
        @media (max-width: 1199px) {
          width: 100%;
          flex-basis: 100%;
        }
      }
    } */
    &.full {
      &.empty {
        .flipCardSecRtt {
          width: calc(100% - 95px);
          flex-basis: calc(100% - 95px);
          @media (max-width: 1199px) {
            width: 100%;
            flex-basis: 100%;
          }
        }
      }
      .flipCardSecRtt {
        display: flex;
        flex-direction: row;
        position: relative;
        max-height: inherit;
        width: calc(100% - 395px);
        flex-basis: calc(100% - 395px);
        padding-right: 0;
        @media (max-width: 1199px) {
          padding: 0 15px;
          width: 100%;
          flex-basis: 100%;
        }
        .flipCardSecRttInr {
          height: calc(100svh - 172px);
          display: flex;
          justify-content: center;
          align-items: center;
          @media (max-width: 1199px) {
            height: calc(100svh - 226px);
          }
        }
        .filcardBtn {
          position: absolute;
          bottom: 0;
          right: 25px;
          @media (max-width: 1199px) {
            position: fixed;
            bottom: 62px;
            right: 15px;
            margin-bottom: 0px;
            z-index: 2;
          }
        }
      }
    }
  }

  &.invitation_editor {
    .flipCardSecRtt {
      width: calc(100% - 395px - 455px);
      flex-basis: calc(100% - 395px - 455px);
      @media (max-width: 1399px) {
        width: calc(100% - 700px);
        flex-basis: calc(100% - 700px);
      }
      @media (max-width: 1199px) {
        width: 100%;
        flex-basis: 100%;
      }
    }
  }
`;
