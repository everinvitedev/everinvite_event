import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const TempletsWrap = styled(Box)`
  .rcmndItmBtmSecInr {
    background: ${primaryColors?.color99cccc};
    border-radius: 30px;
    padding: 85px 25px 85px 68px;
    position: relative;
    z-index: 1;
    @media (max-width: 1199px) {
      padding: 60px 24px;
    }
    @media (max-width: 899px) {
      padding: 30px 16px;
      border-radius: 20px;
    }
    @media (max-width: 599px) {
      padding: 20px 12px;
      border-radius: 16px;
    }
  }
  .recommendPrchsSec {
    position: relative;
    .rcmndRtImg1 {
      position: absolute;
      right: 0;
      top: 53%;
      z-index: -1;
    }
    .lftcmndRtImg2 {
      position: absolute;
      left: 4%;
      top: 16%;
      z-index: -1;
      @media (max-width: 1199px) {
        left: 6px;
      }
    }
  }

  .Bush {
    position: absolute;
    left: 350px;
    top: 0px;
    z-index: -1;
    @media (max-width: 899px) {
      left: inherit;
      right: 0;
      width: 90px;
    }
  }
  .snow {
    position: absolute;
    left: 343px;
    bottom: 97px;
    z-index: -1;
  }
  .Sec_lft {
    h2 {
      color: ${primaryColors.primary1};
    }
    p {
      color: ${primaryColors.primary};
      padding-top: 15px;
      font-weight: 300;
    }
    button {
      margin-top: 22px;
    }
  }
  .rgt_box {
    text-align: center;
    .tempPlates_up {
      display: flex;
      align-items: center;
      max-width: 600px;
      margin: 0 auto;
      padding: 0 15px;
      justify-content: center;

      @media (max-width: 479px) {
        flex-wrap: wrap;
        padding: 0;
      }
      figure {
        width: calc(100% / 3);
        filter: drop-shadow(19px 5px 40px rgba(15, 60, 60, 0.3))
          drop-shadow(6px 3px 1px rgba(0, 0, 0, 0.19));
        /* height: 250px; */
        position: relative;
        z-index: 1;
        padding: 0 5px;
        @media (max-width: 1199px) {
          filter: drop-shadow(6px 3px 1px rgba(0, 0, 0, 0.19));
        }
        .ticIcon_image {
          position: absolute;
          right: 15px;
          top: 9px;

          @media (max-width: 1199px) {
            right: 10px;
          }
        }
        /* @media (max-width: 1199px) {
          height: 180px;
        }
        @media (max-width: 599px) {
          height: 140px;
        } */
        @media (max-width: 479px) {
          width: 100%;
          height: auto;
          padding: 0;
        }

        :not(:last-child) {
          margin-right: 10px;

          @media (max-width: 479px) {
            margin: 0 0 10px;
          }
        }
        img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
      }
    }
    .tempPlates_down {
      margin-top: -30px;
      padding: 4px 4px 4px 22px;
      background: rgba(255, 255, 255, 0.8);
      box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
      backdrop-filter: blur(22px);
      border-radius: 29px;
      position: relative;
      z-index: 1;
      @media (max-width: 479px) {
        margin-top: 20px;
        flex-wrap: wrap;
        padding: 4px;
        text-align: center;
        border-radius: 20px;
      }
      p {
        color: ${primaryColors.black};
        font-weight: 300;
        padding-right: 18px;
        @media (max-width: 479px) {
          width: 100%;
          padding: 0;
        }
      }
      button {
        margin-left: auto;
        background-color: ${primaryColors.primary1};
        color: ${primaryColors.white};
        border-radius: 46px;
        min-width: 167px;
        padding: 10px 18px;
        position: relative;

        @media (max-width: 479px) {
          min-width: 140px;
          padding: 8px 16px;
          width: 100%;
          margin-top: 10px;
        }

        svg {
          margin-right: 5px;
        }
        input {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          opacity: 0;
          cursor: pointer;
        }
      }
    }
  }

  .recommendPurchase {
    background: ${primaryColors?.colorE5F2F2};
    border-radius: 30px;
    padding: 95px 26px 95px 66px;
    display: flex;
    flex-wrap: wrap;
    overflow: hidden;
    position: relative;
    @media (max-width: 1199px) {
      padding: 40px 24px;
    }
    @media (max-width: 899px) {
      padding: 20px 16px;
      border-radius: 20px;
    }
    .recommendPurchaseLf {
      width: calc(100% - 556px);
      padding-right: 40px;

      @media (max-width: 1199px) {
        width: calc(100% - 400px);
        padding-right: 20px;
      }
      @media (max-width: 899px) {
        width: 100%;
        padding: 0 0 20px;
      }
    }
    .recommendPurchaseRt {
      width: 556px;
      position: absolute;
      right: 26px;
      top: 50%;
      height: 556px;
      transform: translateY(-50%);
      border: 1px solid ${primaryColors?.colorceebeb};
      border-radius: 50%;
      @media (max-width: 1199px) {
        width: 400px;
        height: 400px;
      }
      @media (max-width: 899px) {
        width: 400px;
        height: 400px;
        position: relative;
        transform: inherit;
        top: inherit;
        right: 0;
        margin: 0 auto;
      }

      @media (max-width: 599px) {
        width: 300px;
        height: 300px;
      }
      @media (max-width: 390px) {
        width: 240px;
        height: 240px;
      }
      .eclCm {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        border: 1px solid ${primaryColors?.colorceebeb};
        border-radius: 50%;
      }
      .rtEclOne {
        width: 80%;
        height: 80%;
      }
      .rtEclTwo {
        width: 60%;
        height: 60%;
      }
      .rtEclThree {
        border: 0;
        background: linear-gradient(180deg, #d5eded 0%, #e5f2f2 100%);
        width: 40%;
        height: 40%;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      .cmBackImgs {
        width: 55px;
        height: 55px;
        background: ${primaryColors?.white};
        filter: drop-shadow(0px 24px 24px rgba(172, 207, 215, 0.25));
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 50%;
        position: absolute;
        z-index: 1;
        @media (max-width: 1199px) {
          width: 45px;
          height: 45px;
          padding: 8px;
        }
        @media (max-width: 390px) {
          width: 36px;
          height: 36px;
          padding: 4px;
        }
      }
      .baclImgsOne {
        bottom: 30%;
        left: -2%;

        @media (max-width: 599px) {
          z-index: 9;
          bottom: 28%;
          left: -6%;
        }
      }
      .baclImgsTwo {
        right: 13%;
        top: 5%;
        @media (max-width: 599px) {
          z-index: 9;
          right: 7%;
          top: 1%;
        }
      }
      .baclImgsThree {
        width: 59px;
        height: 59px;
        left: -6%;
        top: 25%;
        @media (max-width: 1199px) {
          width: 45px;
          height: 45px;
          padding: 8px;
        }
        @media (max-width: 390px) {
          width: 36px;
          height: 36px;
          padding: 4px;
        }
        @media (max-width: 599px) {
          z-index: 9;
          left: -12%;
          top: 17%;
        }
      }
      .baclImgsFour {
        left: 50%;
        bottom: -7%;
        transform: translateX(-50%);
        @media (max-width: 599px) {
          z-index: 9;
          bottom: -11%;
        }
      }
      .baclImgsFive {
        right: -8%;
        top: 50%;
        transform: translateY(-50%);
        @media (max-width: 599px) {
          z-index: 9;
          right: -12%;
        }
      }
    }
  }
  .rcmndItmTopSec {
    margin-bottom: 50px;
    @media (max-width: 599px) {
      margin-bottom: 30px;
    }
  }
`;
