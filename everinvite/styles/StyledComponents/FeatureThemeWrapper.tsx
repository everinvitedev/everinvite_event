import { primaryColors } from "@/themes/_muiPalette";
import styled from "@emotion/styled";
import { Box } from "@mui/system";

export const FeatureThemeWrapper = styled(Box)`
  .featureText {
    text-align: center;
    margin-bottom: 30px;
    @media (max-width: 599px) {
      margin-bottom: 20px;
    }
  }

  .Sliding {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .slideContent {
      max-width: 100%;
      .slidCntImg {
        border-radius: 30px;
        overflow: hidden;
        max-width: 100%;
        max-height: 212px;
        margin-bottom: 20px;
        @media (max-width: 1199px) {
          border-radius: 20px;
        }
        @media (max-width: 599px) {
          border-radius: 10px;
          margin-bottom: 10px;
        }
        img {
          display: block;
          height: 100%;
          width: 100%;
        }
      }
      .cardName {
        text-align: center;
        font-size: 20px;
        font-weight: 400;
        text-transform: capitalize;
        color: ${primaryColors.primary};
        @media (max-width: 899px) {
          font-size: 18px;
        }
        @media (max-width: 599px) {
          font-size: 16px;
        }
      }
    }
  }
  .slick-slide {
    padding: 0 9px;
    @media (max-width: 899px) {
      padding: 0 4px;
    }
  }
  .slick-list {
    margin: 0 -9px;

    @media (max-width: 899px) {
      margin: 0 -4px;
    }
  }
  .slick-dots {
    max-width: 538px;
    margin: 0 auto;
    text-align: center;
    bottom: 0;
    position: relative;
    li {
      margin: 2px 4px;
      width: 6px;
      height: 6px;
      button {
        &::before {
          display: none;
        }
        display: inline-block;
        background: rgba(25, 140, 140, 0.3);
        width: 6px;
        height: 6px;
        border-radius: 50%;
        display: inline-block;
        cursor: pointer;
        padding: 0;
      }
      &.slick-active {
        button {
          background: ${primaryColors?.primary1};
        }
      }
    }
  }
`;
