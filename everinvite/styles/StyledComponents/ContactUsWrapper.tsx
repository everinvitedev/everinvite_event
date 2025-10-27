import { primaryColors } from "@/themes/_muiPalette";
import styled from "@emotion/styled";
import { Box } from "@mui/system";

export const ContactUsWrapper = styled(Box)`
  position: relative;
  .cntSmallImg {
    position: absolute;
    right: 0;
    top: 36%;
    z-index: -1;
    @media (max-width: 1199px) {
      width: 60px;
    }
  }
  .MuiFormControl-root {
    .MuiInputBase-root {
      min-width: auto;
      textarea {
        padding: 0;
        min-height: 144px;
      }
    }
  }
  .cntLft {
    background-color: ${primaryColors.white};
    padding: 45px 41px;
    border: 1px solid ${primaryColors?.colorEBEBEB};
    border-radius: 18px;
    box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.11);
    @media (max-width: 899px) {
      padding: 24px 16px;
    }
    @media (max-width: 599px) {
      padding: 20px 10px;
      border-radius: 10px;
    }
    .contactBtn {
      margin-top: 26px;
      min-width: 170px;
    }
  }
  .cntRgt {
    position: relative;
    z-index: 9;
    .cntheadTxt {
      font-size: 40px;
      margin-bottom: 10px;
      @media (max-width: 1199px) {
        font-size: 36px;
      }
      @media (max-width: 899px) {
        font-size: 30px;
      }
      @media (max-width: 599px) {
        font-size: 24px;
      }
    }
    .cntTxt {
      font-weight: 300;
      max-width: 457px;
      margin-bottom: 12px;
    }

    .follow {
      @media (max-width: 599px) {
        margin-bottom: 16px;
      }
      .flwtxt {
        font-weight: 400;
        padding-bottom: 10px;
      }
      .icon {
        display: flex;
        align-items: center;
        li {
          width: auto;
          padding-right: 22px;
          &:last-child {
            padding-right: 0;
          }
          a {
            line-height: 1;
            transition: 0.5s ease-in-out;
            /* svg {
              &:hover {
                scale: 1.1;
              }
            } */
            &:hover {
              transform: rotate(360deg);
            }
          }
        }
      }
    }

    .contactBy {
      display: flex;
      align-items: center;
      border: 1px solid rgba(223, 229, 238, 1);
      border-radius: 18px;
      padding: 16px 18px;
      margin: 20px 0;
      background: ${primaryColors.white};
      @media (max-width: 1199px) {
        margin: 16px 0;
        padding: 14px 12px;
      }
      @media (max-width: 1199px) {
        margin: 10px 0;
        padding: 10px;
        border-radius: 10px;
      }
      .iconPart {
        width: 70px;
        height: 70px;
        border-radius: 50%;
        background-color: rgba(232, 244, 244, 100%);
        display: flex;
        align-items: center;
        justify-content: center;

        @media (max-width: 599px) {
          width: 50px;
          height: 50px;
          padding: 10px;
        }
      }
      .contentPart {
        margin-left: 26px;

        @media (max-width: 599px) {
          margin-left: 10px;
        }
        .send {
          font-weight: 300;
          padding-bottom: 5px;

          @media (max-width: 599px) {
            line-height: 1;
            font-size: 14px;
          }
        }
        a {
          &:hover {
            color: ${primaryColors.color198C8C};
          }
        }

        .cnt {
          display: inline-block;
          color: ${primaryColors.primary};
          font-weight: 600;
          @media (max-width: 599px) {
            line-height: 1;
            font-size: 14px;
          }
        }
      }
    }
  }
`;
