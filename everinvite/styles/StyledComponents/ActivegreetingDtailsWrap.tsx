import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const ActivegreetingDtailsWrap = styled(Box)`
  .MassGeBox {
    background: ${primaryColors.colorFAFAFA};
    box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
    border-radius: 20px;
    padding: 20px;
    margin-top: 24px;
    overflow-x: hidden;
    @media (max-width: 1199px) {
      margin-top: 16px;
      padding: 16px;
      border-radius: 10px;
    }
    .header_stack {
      margin-bottom: 12px;
      p {
        font-size: 20px;
        color: ${primaryColors.color198C8C};
        display: flex;
        align-items: center;
        font-weight: 500;
        i {
          line-height: 0;
          margin-right: 10px;
        }
      }
      .btn_stack {
        button {
          padding: 0;
          min-width: auto;
          :last-child {
            margin-left: 10px;
          }
          :hover {
            background-color: transparent;
          }
        }
      }
    }
  }
  .slick-slider {
    position: relative;
    .prev {
      position: absolute;
      right: 31px;
      top: -54px;
      :hover {
        background-color: transparent;
      }
    }
    .next {
      position: absolute;
      right: -15px;
      top: -54px;
      :hover {
        background-color: transparent;
      }
    }
    .slick-list {
      margin: 0 -12px;
      @media (max-width: 1199px) {
        margin: 0 -8px;
      }
      .slick-slide {
        padding: 0 12px;

        @media (max-width: 1199px) {
          padding: 0 8px;
        }
      }
    }
  }
`;
