import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const GreetingCardGuestWrapper = styled(Box)`
  .mainWrapper_greeting {
    position: relative;
    padding: 70px 0 50px;
    @media (max-width: 1199px) {
      padding: 60px 0 40px;
    }
    @media (max-width: 899px) {
      padding: 40px 0;
    }
    @media (max-width: 599px) {
      padding: 30px 0;
    }
    .dashFloat {
      position: absolute;
      z-index: -1;
      &.imgs1 {
        left: 4%;
        top: 17%;
        @media (max-width: 1199px) {
          left: 4px;
          width: 30px;
          top: 2%;
        }
      }
      &.imgs2 {
        bottom: 18%;
        left: 6%;
        @media (max-width: 1199px) {
          left: 4px;
          width: 30px;
        }
      }
      &.imgs3 {
        right: 20%;
        top: 3%;
        @media (max-width: 1199px) {
          right: 4px;
          width: 30px;
        }
      }
      &.imgs4 {
        right: 5%;
        bottom: 21%;
        width: 64px;
        @media (max-width: 1199px) {
          width: 30px;
        }
      }
    }
    .shapeBook_image {
      position: absolute;
      right: 0;
      top: 10%;
      filter: drop-shadow(16.08px 4.23157px 14.85px rgba(15, 60, 60, 0.3))
        drop-shadow(5.07788px 2.53894px 0.846314px rgba(0, 0, 0, 0.19));
      @media (max-width: 899px) {
        width: 60px;
      }
    }
    .topWrapper_title {
      position: relative;
      text-align: center;
      h1 {
        font-size: 40px;
        margin-bottom: 10px;
        @media (max-width: 1199px) {
          font-size: 32px;
        }
        @media (max-width: 899px) {
          font-size: 30px;
        }
        @media (max-width: 599px) {
          font-size: 24px;
          margin-bottom: 4px;
        }
      }
      p {
        max-width: 487px;
        margin: 0 auto 20px;

        @media (max-width: 899px) {
          margin-bottom: 10px;
        }
      }
      .strip {
        min-width: 333px;
        background: ${primaryColors.colorEEF3F3};
        border-radius: 69px;
        padding: 6.5px 30px 6.5px 6.5px;
        position: relative;
        display: inline-flex;
        @media (max-width: 899px) {
          padding: 4px 20px 4px 6px;
          min-width: 310px;
        }

        @media (max-width: 599px) {
          min-width: auto;
          width: auto;
          display: inline-flex;
        }
        p {
          font-size: 14px;
          font-weight: 400;
          color: ${primaryColors.color198C8C};
          margin: 0;

          @media (max-width: 599px) {
            font-size: 12px;
          }
        }
        i {
          margin-right: 15px;
          line-height: 0;
          @media (max-width: 899px) {
            margin-right: 10px;
            svg {
              width: 26px;
              height: 26px;
            }
          }

          @media (max-width: 599px) {
            margin-right: 6px;
            svg {
              width: 22px;
              height: 22px;
            }
          }
        }
      }
    }
    .mainSliderWrapper {
      position: relative;
      padding: 30px 0 0;
      @media (max-width: 599px) {
        padding: 10px 0 0;
      }

      .swiper {
        padding: 40px 0;
        @media (max-width: 599px) {
          padding: 20px 0;
        }
      }
      .slick-list {
        padding: 0 !important;
      }
      .slick-slide {
        transition: transform 0.3s ease-in-out;
      }
      .slick-slide {
        &.prev {
          -webkit-transform: perspective(200px) rotateY(10deg) scale(0.9);
          transform: perspective(200px) rotateY(10deg) scale(0.9);
          transition: transform 0.3s ease-in-out;
        }
        &.next {
          -webkit-transform: perspective(200px) rotateY(-10deg) scale(0.9);
          transform: perspective(200px) rotateY(-10deg) scale(0.9);
          transition: transform 0.3s ease-in-out;
        }
        &.slick-current {
          transform: initial;
          transition: transform 0.3s ease-in-out;
        }
      }
      .swiper-pagination {
        position: relative;
        margin-top: 40px;
        @media (max-width: 599px) {
          margin-top: 20px;
        }
        .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: rgba(25, 140, 140, 0.2);
          opacity: 1;
          &.swiper-pagination-bullet-active {
            background: rgba(25, 140, 140, 1);
          }
        }
      }
      .boxSliderBox {
        border: 1px dashed rgba(144, 187, 187, 1);
        box-shadow: 19px 19px 80px rgba(15, 60, 60, 0.14);
        @media (max-width: 1199px) {
          box-shadow: 4px 4px 20px rgba(15, 60, 60, 0.14);
        }
      }
      .swiper-slide-visible {
        opacity: 0.2;
        transition: 0.3s ease-in-out;
        &.swiper-slide-active {
          opacity: 1;
          transition: 0.3s ease-in-out;
        }
      }
      .swiper-slide-shadow-coverflow {
        background: transparent;
      }
    }
  }
  .frontcardDesign {
    line-height: 0;
    z-index: 1;
    border: 1px dashed rgba(144, 187, 187, 1);
    box-shadow: 19px 19px 80px rgba(15, 60, 60, 0.14);
    padding: 20px;
    border-radius: 12px;
    overflow: hidden;
    .frontWrappHead {
      height: 100%;
      transition: transform 0.8s;
      transform-style: preserve-3d;
      perspective: 1000px;
    }
    /* &:hover {
        .frontWrappHead {
          transform: rotateY(180deg);
        }
      } */
    .frontWrappHeadMain {
      height: 100%;
      -webkit-backface-visibility: hidden;
      backface-visibility: hidden;

      img {
        width: 100%;
        height: auto;
        object-fit: cover;
        object-position: right;
        border-radius: 12px;
        max-height: 60vh;
      }
      video {
        width: 100%;
        height: auto;
        object-fit: cover;
        object-position: right;
        border-radius: 12px;
        max-height: 60vh;
      }
    }
    .backWrappHeadMain {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: ${primaryColors?.white};
      padding: 25px;
      overflow-y: auto;
      overflow-x: hidden;
      -webkit-backface-visibility: hidden;
      backface-visibility: hidden;
      transform: rotateY(180deg);
      border-radius: 12px;
      @media (max-width: 1399px) {
        padding: 15px;
      }
    }
  }

  .customisedBackTxt {
    border: 1px dashed ${primaryColors?.color919B9B};
    border-radius: 8px;
    padding: 26px;
    min-height: 220px;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    p {
      color: ${primaryColors?.color919B9B};
      font-weight: 400;
    }
  }
  .addImgSectn {
    margin-top: 15px;
  }
  .addImgUploaders {
    padding: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 157px;
    flex-direction: column;
    background: ${primaryColors?.colorF8F8F8};
    border-radius: 8px;
    font-size: 16px;
    line-height: 1.2;
    color: ${primaryColors?.color919B9B};
    font-weight: 400;
    position: relative;
    text-transform: none;
    text-align: center;
    width: 100%;

    @media (max-width: 599px) {
      padding: 16px;
      min-height: 120px;
    }
    &.stickerUpload {
      min-height: 138px;
      height: 100%;
      @media (max-width: 599px) {
        min-height: 90px;
      }
    }
    .iconImg {
      display: inline-block;
      line-height: 0;
      margin-bottom: 12px;
    }
    .uploadIconPrt {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      cursor: pointer;
    }
  }
  .btmBoxLink_bar {
    margin: 0 auto;
    background: ${primaryColors.colorEEF3F3};
    border-radius: 69px;
    padding: 6px 6px 6px 17px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 389px;
    span {
      font-weight: 300;
      font-size: 16px;
      color: ${primaryColors.color919B9B};
      max-width: calc(100% - 40px);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    button {
      width: 37px;
      height: 37px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background: ${primaryColors.primary2};
      min-width: auto;
      &:hover {
        background: ${primaryColors.primary1};
      }
    }
  }
`;
