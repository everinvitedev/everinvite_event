import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const GiftPreferenceStlyed = styled(Box)`
  .title {
    font-weight: 600;
    font-size: 28px;
    margin: 0 0 25px;
    color: ${primaryColors.primary1};
    @media (max-width: 899px) {
      font-size: 24px;
    }
    @media (max-width: 599px) {
      font-size: 20px;
      margin: 0 0 16px;
    }
  }
  .gift_wrap {
    @media (max-width: 599px) {
      flex-wrap: wrap;
      gap: 10px;
    }
    .gift_link {
      width: 145px;
      height: 145px;
      border-radius: 50%;
      border: 1px solid ${primaryColors.colorD4D4D4};
      justify-content: center;
      align-items: center;
      display: flex;
      flex-direction: column;
      text-decoration: none;

      @media (max-width: 1199px) {
        width: 120px;
        height: 120px;
      }

      .gift_ico {
        font-size: 0;
        line-height: 0;
        width: 70%;
        height: 65px;
        margin: 0 0 5px;

        @media (max-width: 1199px) {
          width: 60%;
          height: 40px;
        }
        img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
      }
      .link_text {
        font-weight: 600;
        font-size: 16px;
        color: ${primaryColors.color198C8C};

        @media (max-width: 1199px) {
          font-size: 14px;
        }
      }
    }
  }
`;
