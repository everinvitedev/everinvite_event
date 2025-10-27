import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const PollListStyled = styled(Box)`
  .pollListMenu {
    background: ${primaryColors?.colorFAFBFB};
    border-radius: 12px;
    padding: 28px;
    @media (max-width: 1199px) {
      padding: 20px 16px;
      border-radius: 10px;
    }
    @media (max-width: 599px) {
      padding: 16px 12px;
    }
    .pollHead {
      font-size: 16px;
      line-height: 1.2;
      color: ${primaryColors?.primary};
      font-weight: 500;
      margin-bottom: 13px;
    }
  }
  .pollListMenuUl {
    ul {
      margin: 0;
      padding: 0;
      li {
        margin: 0;
        padding: 0;
        margin-bottom: 8px;
        &:last-child {
          margin-bottom: 0;
        }
        .MuiButtonBase-root {
          padding: 6px 8px 6px 18px;
          display: inline-block;
          width: 100%;
          text-align: left;
          background: ${primaryColors?.white};
          border: 1px solid ${primaryColors?.colorEBEBEB};
          box-shadow: 0px 11.5227px 74.8977px rgba(149, 192, 192, 0.06);
          border-radius: 12px;
          display: flex;
          flex-wrap: wrap;
          @media (max-width: 1199px) {
            padding: 4px 6px 4px 10px;
            border-radius: 6px;
          }
          .optionNameList {
            width: calc(100% - 45px);
            padding-right: 15px;

            @media (max-width: 1199px) {
              width: calc(100% - 36px);
              padding-right: 10px;
            }
            span {
              font-size: 16px;
              line-height: 1.2;
              font-weight: 400;
              color: ${primaryColors?.primary};

              @media (max-width: 1199px) {
                font-size: 14px;
              }
            }
          }
          .optionVote {
            width: 45px;
            height: 45px;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 12px;
            background: ${primaryColors?.primary2};
            font-size: 16px;
            line-height: 1.2;
            font-weight: 400;
            color: ${primaryColors?.white};

            @media (max-width: 1199px) {
              width: 36px;
              height: 36px;
              border-radius: 6px;
              font-size: 14px;
            }
          }
        }
        &:nth-child(3n + 2) {
          .MuiButtonBase-root {
            .optionVote {
              background: ${primaryColors?.colorEEF3F3};
              color: ${primaryColors?.primary2};
            }
          }
        }
        &:nth-child(3n + 3) {
          .MuiButtonBase-root {
            .optionVote {
              background: ${primaryColors?.color8ACFCF};
              color: ${primaryColors?.primary};
            }
          }
        }
      }
    }
  }

  .pollsOptionSlider {
    .slick-list {
      margin: 0 -12px;
      @media (max-width: 1199px) {
        margin: 0 -8px;
      }
    }
    .slick-slide {
      padding: 0 12px;
      @media (max-width: 1199px) {
        padding: 0 8px;
      }
    }
  }
`;
