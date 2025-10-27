import { primaryColors } from "@/themes/_muiPalette";
import styled from "@emotion/styled";
import { Box } from "@mui/system";

export const SendGreetingCardWrap = styled(Box)`
  .cmnGreet {
    .cmnGreetCol {
      .sendGreeting {
        background: ${primaryColors.colorE4ECFF};
        height: 100%;
        border-radius: 30px;
        padding: 44px 49px 28px 49px;
        border-radius: 30px;
        overflow: hidden;
        @media (max-width: 1199px) {
          padding: 30px 24px;
        }
        @media (max-width: 599px) {
          padding: 16px 12px;
          border-radius: 20px;
        }
        .top {
          max-width: 384px;
          margin-bottom: 26px;
          .gHead {
            font-weight: 400;
            color: ${primaryColors.primary1};
            padding-bottom: 14px;
          }
          .gPara {
            font-weight: 300;
            color: ${primaryColors.primary};
          }
        }
        &.sendGreeting2 {
          background: ${primaryColors.colorEFF9F9};
        }
      }
    }
  }
`;
