import assest from "@/json/assest";
import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const CategoriesWrap = styled(Box)`
  position: relative;

  z-index: 2;
  position: relative;
  background-color: rgb(229, 242, 242);
  padding-top: 1px;
  :before {
    content: "";
    position: absolute;
    background: url(${assest.Grid_big}) no-repeat;
    width: 100%;
    height: 100%;
    background-size: 100% auto;
    left: 0;
    top: 0;
    opacity: 0.07;
    z-index: -1;
  }

  .small_dot1 {
    position: absolute;
    top: 50%;
    transform: translatey(-50%);
    left: 5%;
    z-index: 2;
    @media (max-width: 1199px) {
      left: 3px;
    }
  }
  .small_dot2 {
    position: absolute;
    top: 40%;
    transform: translatey(-50%);
    right: 10%;
    z-index: 2;
    @media (max-width: 1199px) {
      right: 3px;
    }
  }
  .suhuttel {
    position: absolute;
    right: 30px;
    bottom: -20px;
    @media (max-width: 1199px) {
      right: 3px;
    }
  }
  .leaf {
    position: absolute;
    left: 0;
    top: -79px;
    @media (max-width: 899px) {
      width: 60px;
      top: -30px;
    }
  }

  h2 {
    color: ${primaryColors.primary1};
    text-align: center;
  }
  .lower_wrap {
    margin-top: 35px;
    @media (max-width: 899px) {
      margin-top: 20px;
    }
    .inner_box_icon {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      background: ${primaryColors.white};
      padding: 9px;
      border-radius: 20px;
      @media (max-width: 899px) {
        padding: 6px;
        border-radius: 10px;
      }

      img {
        width: 69px;
        height: 69px;
        border: 0px;
        border-radius: 25%;
        @media (max-width: 1199px) {
          width: 60px;
          height: 60px;
          border: 0px;
        border-radius: 25%;
          /* svg {
            width: 60px;
            height: 60px;
          } */
        }
        @media (max-width: 599px) {
          width: 40px;
          height: 40px;
          border: 0px;
        border-radius: 25%;
          /* svg {
            width: 40px;
            height: 40px;
          } */
        }
      }
      p {
        font-size: 20px;
        color: ${primaryColors.primary};
        padding-left: 14px;
        font-weight: 400;

        @media (max-width: 899px) {
          font-size: 18px;
        }
        @media (max-width: 599px) {
          font-size: 16px;
          padding-left: 10px;
        }
      }
    }
  }
`;
