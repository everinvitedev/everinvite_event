import { primaryColors } from "@/themes/_muiPalette";
import { outfit } from "@/themes/_muiTheme";
import { Box, styled } from "@mui/material";

export const GuestUserEventBannerStyled = styled(Box)`
  position: relative;
  // background: rgb(17, 153, 142);
  // background: linear-gradient(
  //   180deg,
  //   rgba(17, 153, 142, 1) 0%,
  //   rgba(56, 239, 125, 1) 100%
  // );

  .banner_main_wrap {
    position: relative;
    padding: 80px 0;
    overflow: hidden;
    @media (max-width: 1199px) {
      padding: 60px 0;
    }
    @media (max-width: 599px) {
      padding: 30px 0;
    }
    .grid_shape {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
    .banner_main_inner {
      position: relative;
      .banner_card_one {
        max-width: 575px;
        margin-left: auto;
        margin-right: 200px;
        position: relative;
        z-index: 2;
        @media (max-width: 1199px) {
          max-width: 440px;
          margin-right: 100px;
        }
        @media (max-width: 899px) {
          max-width: 280px;
          margin-right: 60px;
        }
        @media (max-width: 599px) {
          max-width: 70%;
          margin-right: 0;
        }
        img {
          width: 100%;
          height: auto;
        }
      }

      .banner_card_two {
        position: absolute;
        top: 8%;
        left: 15%;
        width: 42%;

        @media (max-width: 1199px) {
          top: 4%;
          width: 38%;
          left: 20%;
        }

        @media (max-width: 599px) {
          left: 5%;
          width: 60%;
        }
        &:after {
          content: "";
          position: absolute;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          bottom: 0;
          left: 20px;
          background-color: rgba(16, 23, 47, 0.44);
          filter: blur(44px);
        }
        img {
          width: 100%;
          position: relative;
          position: relative;
          z-index: 1;
          height: auto;
        }
      }
    }

    .banner_text {
      position: relative;
      .banner_text_one {
        position: absolute;
        writing-mode: vertical-lr;
        transform: rotate(180deg);
        font-family: ${outfit?.style?.fontFamily};
        color: ${primaryColors.white};
        font-size: 250px;
        opacity: 0.1;
        left: -30px;
        top: -530px;
        font-weight: 400;
        @media (max-width: 1199px) {
          font-size: 120px;
          left: 0;
          top: 60px;
        }
        @media (max-width: 599px) {
          font-size: 80px;
          left: -40px;
          top: 20px;
        }

        @media (max-width: 479px) {
          font-size: 50px;
          left: -20px;
          top: 0;
        }
      }
      .banner_text_two {
        position: absolute;
        writing-mode: vertical-lr;
        transform: rotate(180deg);
        font-family: ${outfit?.style?.fontFamily};
        color: ${primaryColors.white};
        font-size: 250px;
        opacity: 0.1;
        right: 60px;
        top: 100px;
        font-weight: 400;
        @media (max-width: 1199px) {
          font-size: 120px;
          right: 0;
          top: 60px;
        }
        @media (max-width: 599px) {
          font-size: 80px;
          right: -40px;
          top: 20px;
        }

        @media (max-width: 479px) {
          font-size: 50px;
          right: -20px;
          top: 0;
        }
      }
    }
  }

  .feather_image {
    position: absolute;
    bottom: -50px;
    right: 10%;
    @media (max-width: 899px) {
      width: 40px;
      right: 10px;
      bottom: -20px;
      img {
        width: 100%;
        height: auto;
      }
    }
  }
`;
