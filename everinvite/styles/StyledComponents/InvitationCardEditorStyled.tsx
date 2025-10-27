import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const InvitationCardEditorStyled = styled(Box)`
  .invitation_editor_wrapper {
    display: flex;
    flex-wrap: wrap;
    min-height: calc(100vh - 110px);
    .invitation_editor_left {
      width: 395px;
      flex-basis: 395px;
      max-height: calc(100vh - 132px);
      display: flex;
      flex-wrap: wrap;
      @media (max-width: 1399px) {
        width: 375px;
        flex-basis: 375px;
      }

      .invitation_editor_tab {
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
        }
        .MuiTabs-flexContainer {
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
      .inv_ctrl_rght_part {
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
        .inv_ctrl_rght_part_inner {
          height: 100%;
          overflow: auto;
          padding-right: 5px;
        }
      }
    }

    .invitation_middle {
      width: calc(100% - 395px - 455px);
      flex-basis: calc(100% - 395px - 455px);
      max-height: calc(100vh - 202px);
      /* overflow: hidden; */
      padding: 0 25px;
      margin: 0 auto;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      @media (max-width: 1399px) {
        width: calc(100% - 750px);
        flex-basis: calc(100% - 750px);
      }
      > [role="tabpanel"] {
        width: 100%;
        > * {
          padding: 0;
        }
      }
      .canvasEaselStyld {
        margin: 0 auto;
      }
    }

    .invitation_right {
      width: 455px;
      flex-basis: 455px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      .inv_rgt_top_wrap {
        height: calc(100vh - 220px);
      }
      @media (max-width: 1399px) {
        width: 375px;
        flex-basis: 375px;
      }
    }
  }
`;
