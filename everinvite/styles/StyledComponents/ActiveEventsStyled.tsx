import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const ActiveEventsStyled = styled(Box)`
  .eventsDetailsSingle {
    .MuiTableContainer-root {
      overflow-y: hidden;
      padding-bottom: 6px;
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
      tr {
        box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
        td {
          border: 0;
          padding: 0;
          font-size: 16px;
          line-height: 1.2;
          font-weight: 400;
          color: ${primaryColors?.primary};
          padding: 25px 15px;
          border: 1px solid ${primaryColors?.colorEBEBEB};
          border-left: 0;
          border-right: 0;
          @media (max-width: 1199px) {
            padding: 12px 10px;
          }
          &.nameEvntTd {
            min-width: 237px;
          }
          &.emailEvntTd {
            min-width: 257px;
          }
          &.telEvntTd {
            min-width: 180px;
          }
          &:first-child {
            padding-left: 28px;
            border-left: 1px solid ${primaryColors?.colorEBEBEB};
            border-radius: 12px 0 0 12px;

            @media (max-width: 1199px) {
              padding-left: 12px;
              border-radius: 8px 0 0 8px;
            }
          }
          &:last-child {
            padding-right: 28px;
            border-right: 1px solid ${primaryColors?.colorEBEBEB};
            border-radius: 0 12px 12px 0;
            @media (max-width: 1199px) {
              padding-right: 12px;
              border-radius: 0 8px 8px 0;
            }
          }
          .clntNames {
            font-size: 20px;
            line-height: 1.2;
            font-weight: 500;
            color: ${primaryColors?.primary};

            @media (max-width: 899px) {
              font-size: 16px;
            }
          }
          p {
            color: ${primaryColors?.primary};
            font-weight: 400;
            a {
              color: ${primaryColors?.primary};
              &:hover {
                color: ${primaryColors?.primary2};
              }
            }
          }
        }
      }
    }
  }

  .eventsFoodLike {
    margin-top: 33px;
    padding: 0 28px;
    @media (max-width: 1199px) {
      padding: 0;
      margin-top: 20px;
    }
  }

  .eventsFdLkInnr {
    margin-bottom: 32px;
    &:last-child {
      margin-bottom: 0;
    }
    .eventHeadLstngs {
      font-size: 16px;
      line-height: 1.2;
      font-weight: 600;
      margin-bottom: 18px;
    }
    .answerDtls {
      display: inline-block;
      vertical-align: middle;
      font-size: 16px;
      line-height: 1.2;
      font-weight: 400;
      color: ${primaryColors?.primary2};
      .iconName {
        line-height: 0;
        display: inline-block;
        vertical-align: middle;
        margin-top: -4px;
        margin-right: 13px;
      }
    }
  }
`;
