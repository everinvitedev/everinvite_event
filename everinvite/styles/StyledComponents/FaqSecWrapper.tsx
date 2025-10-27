import styled from "@emotion/styled";
import { Box } from "@mui/system";

export const FaqSecWrapper = styled(Box)`
  position: relative;
  .img2 {
    position: absolute;
    top: 55%;
    right: 21%;
    z-index: -1;
    @media (max-width: 1199px) {
      top: 10%;
      right: 10px;
    }
  }

  .faqHead {
    margin-bottom: 35px;
    text-align: center;
    .faqHeadTxt {
      text-align: center;
      margin-bottom: 12px;
    }
    .faqParatxt {
      text-align: center;
      max-width: 551px;
      margin: 0 auto;
      font-weight: 300;
    }
  }
`;
