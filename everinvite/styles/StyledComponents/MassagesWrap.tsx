import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const MassagesWrap = styled(Box)`
  padding: 20px;
  background: ${primaryColors.white};
  border: 1px solid ${primaryColors.colorEBEBEB};
  box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
  border-radius: 20px;
  @media (max-width: 1199px) {
    padding: 16px 14px;
    border-radius: 10px;
  }
  .heading {
    text-align: center;
    margin-bottom: 15px;
    font-weight: 500;
    color: ${primaryColors?.primary1};
  }
  .middle_box {
    padding: 30px 20px;
    background: ${primaryColors.colorF8F8F8};
    border-radius: 8px;
    @media (max-width: 1199px) {
      padding: 20px 16px;
    }

    p {
      text-align: center;
      color: ${primaryColors.primary1};
      font-weight: 400;
    }
  }
  .mainImg {
    width: 100%;
    /* height: 158px; */
    line-height: 0;
    border-radius: 8px;
    overflow: hidden;
    position: relative;
    padding-bottom: 46%;
    img {
      position: absolute;
      width: 100%;
      height: 100%;
      left: 0;
      top: 0;
      object-fit: cover;
    }
  }
  .lowr_boxes {
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${primaryColors.colorF8F8F8};
    border-radius: 8px;
    padding: 25px 40px;
    height: 100%;
    @media (max-width: 1199px) {
      padding: 20px 16px;
    }
    figure {
      width: 81px;
      height: 78px;
      border-radius: 8px;
      overflow: hidden;

      @media (max-width: 599px) {
        height: auto;
      }
    }
    p {
      font-size: 20px;
      color: ${primaryColors.primary1};
      text-align: center;
      font-weight: 400;

      @media (max-width: 1199px) {
        font-size: 18px;
      }
    }
  }
`;
