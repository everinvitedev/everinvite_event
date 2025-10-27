import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const InvitationWrapperStyled = styled(Box)`
  .invitation_card_wrapper {
    min-height: 100vh;

    overflow: hidden;
  }

  .invitation_wrap_top {
    background: ${primaryColors?.white};
    box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
    padding: 23px 30px 23px 70px;
    position: relative;
    .crossIcon {
      padding: 0;
      min-width: inherit;
      background: ${primaryColors?.color292D32};
      color: ${primaryColors?.white};
      width: 30px;
      height: 30px;
      display: flex;
      justify-content: center;
      align-items: center;
      position: absolute;
      left: 30px;
      top: 50%;
      transform: translateY(-50%);
      svg {
        font-size: 21px;
      }
      &:hover {
        background: ${primaryColors?.primary2};
      }
    }
  }

  .invitation_wrap_head_menu {
    .MuiStepper-root {
      justify-content: center;
      .MuiStep-root {
        flex: inherit;
        padding: 0 42px;
        @media (max-width: 599px) {
          padding: 0 23px;
        }
        &:first-child {
          padding-left: 0;
        }
        &:last-child {
          padding-right: 0;
        }
        .MuiStepLabel-root {
          flex-direction: row;
          align-items: center;
          cursor: pointer;
        }
        .MuiStepLabel-iconContainer {
          &.Mui-active,
          &.Mui-completed {
            svg {
              path {
                stroke: ${primaryColors?.primary};
              }
            }
          }
        }
        .MuiStepLabel-labelContainer {
          padding-left: 10px;
          .MuiStepLabel-label {
            margin-top: 0;
            font-size: 16px;
            line-height: 1.3;
            color: ${primaryColors?.color919B9B};
            font-weight: 400;
            &.Mui-active,
            &.Mui-completed {
              color: ${primaryColors?.primary};
              font-weight: 600;
            }
          }
        }
      }
    }
  }

  .invitation_outer_sec {
    background: linear-gradient(
        106.56deg,
        #b5cef5 7.26%,
        #9d9cef 57.15%,
        #8fccf0 91.83%
      ),
      linear-gradient(108.42deg, #007991 -22.21%, #78ffd6 98.92%);
    padding: 30px 30px;
    min-height: calc(100vh - 70px);
    &.greyBack {
      background: ${primaryColors?.colorE5F2F2};
    }
  }
`;
