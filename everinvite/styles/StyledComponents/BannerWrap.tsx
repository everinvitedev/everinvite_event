import assest from "@/json/assest";
import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const BannerWrap = styled(Box)`
  position: relative;
  z-index: 2;
  min-height: 600px;
  padding: 145px 0;
  background-color: rgb(229, 242, 242);
  overflow: hidden;
  @media (max-width: 1199px) {
    padding: 120px 0;
    min-height: 500px;
  }
  @media (max-width: 599px) {
    padding: 60px 0;
    min-height: 450px;
  }
  :before {
    content: "";
    position: absolute;
    background: url(${assest.Grid_big}) no-repeat;
    background-size: 100% auto;
    width: 100%;
    height: 100%;
    left: 0;
    top: 0;
    opacity: 0.07;
    z-index: -1;
  }
  .suhuttel {
    position: absolute;
    right: 30%;
    top: 18%;
    transform: rotate(80deg);
    z-index: -1;
    @media (max-width: 899px) {
      display: none;
    }
  }
  .DeepLove {
    position: absolute;
    left: 28%;
    top: 15%;
    z-index: -1;
    @media (max-width: 899px) {
      top: 2%;
    }
  }
  .smallLove {
    position: absolute;
    bottom: 35%;
    right: 38%;
    z-index: -1;
  }
  .banner_book1 {
    position: absolute;
    right: 0;
    bottom: 0;
    height: 90%;
    z-index: -1;
    object-fit: cover;
    object-position: left;
    @media (max-width: 1399px) {
      max-width: 430px;
    }
    @media (max-width: 1199px) {
      max-width: 320px;
    }
    @media (max-width: 899px) {
      max-width: 200px;
    }
    @media (max-width: 599px) {
      max-width: 120px;
    }
  }
  .pinkDots {
    position: absolute;
    top: 18%;
    left: 50%;
    transform: translatex(-50%);
    z-index: -1;
  }
  .pinkDots1 {
    position: absolute;
    bottom: 8%;
    right: 40%;
    z-index: -1;
  }
  .pinkDots2 {
    position: absolute;
    bottom: 16%;
    right: 58%;
    z-index: -1;
  }
  .banner_book2 {
    position: absolute;
    left: 0;
    bottom: 0;
    height: 100%;
    object-fit: cover;
    object-position: top right;
    @media (max-width: 1399px) {
      max-width: 470px;
    }
    @media (max-width: 1199px) {
      max-width: 360px;
    }
    @media (max-width: 899px) {
      max-width: 220px;
    }
    @media (max-width: 599px) {
      max-width: 120px;
    }
  }

  .main_content {
    position: relative;
    z-index: 3;
    max-width: 538px;
    margin: 0 auto;
    text-align: center;
    .sub_text {
      max-width: 455px;
      margin: 0 auto;
      margin-top: 12px;
    }
    .MuiStack-root {
      margin-top: 22px;
    }
  }
  .custom-dots-wrapper {
    position: absolute;
    bottom: 40px;
    left: 0;
    right: 0;
    margin: 0 auto;
  }

  .custom-dots {
    max-width: 538px;
    margin: 0 auto;
    text-align: center;
    .custom-dot {
      display: inline-block;
      background: rgba(25, 140, 140, 0.3);
      width: 6px;
      height: 6px;
      border-radius: 50%;
      display: inline-block;
      margin: 2px 4px;
      cursor: pointer;
      &.slick-active {
        background: ${primaryColors?.primary1};
      }
    }
  }
`;
