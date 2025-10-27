import { primaryColors } from "@/themes/_muiPalette";
import styled from "@emotion/styled";
import { Box } from "@mui/system";

export const CommonAccordianWrapper = styled(Box)`
  position: relative;
  .img1 {
    position: absolute;
    left: 5%;
    top: -6%;
    z-index: -1;
    @media (max-width: 1199px) {
      top: -10%;
      left: 0;
    }
  }
  .img2 {
    position: absolute;
    right: 0;
    bottom: 5%;
    @media (max-width: 1199px) {
      width: 60px;
    }
  }

  .MuiPaper-root {
    border: 1px solid #dfe5ee;
    border-radius: 18px !important;
    overflow: hidden;
    margin: 20px 0;
    box-shadow: none;

    @media (max-width: 899px) {
      border-radius: 10px !important;
    }
    .MuiButtonBase-root {
      padding: 31px 27px;
      @media (max-width: 1199px) {
        padding: 20px 16px;
      }

      @media (max-width: 899px) {
        padding: 12px;
      }
      .MuiAccordionSummary-content {
        margin: 0;
        .MuiTypography-root {
          font-size: 20px;
          font-weight: 600;
          color: ${primaryColors?.primary};
          @media (max-width: 899px) {
            font-size: 18px;
          }
          @media (max-width: 599px) {
            font-size: 16px;
          }
        }
      }
    }
    .MuiCollapse-root {
      .MuiAccordionDetails-root {
        padding: 30px;
        border-top: 1px solid #dfe5ee;
        @media (max-width: 1199px) {
          padding: 16px;
        }
        @media (max-width: 899px) {
          padding: 12px;
        }
        .MuiTypography-body1 {
          font-size: 16px;
          font-weight: 300;
          @media (max-width: 899px) {
            font-size: 14px;
          }
        }
      }
    }
  }
`;
