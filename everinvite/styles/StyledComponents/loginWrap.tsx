import assest from "@/json/assest";
import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const AuthWrap = styled(Box)`
  /* padding: 80px 0 100px; */
  position: relative;
  .timerStyles {
    text-align: center;
    color: ${primaryColors.primary2};
    font-size: 18px;
    font-weight: 600;
    margin-top: 5px;
  }
  .form {
    max-width: 515px;
    margin: 0 auto;
    padding: 45px;
    background: ${primaryColors.white};
    border: 1px solid ${primaryColors.colorEBEBEB};
    box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.11);
    border-radius: 30px;
    position: relative;
    @media (max-width: 899px) {
      padding: 30px 24px;
      border-radius: 20px;
    }
    @media (max-width: 599px) {
      padding: 20px 16px;
      border-radius: 12px;
    }
    &:after {
      content: "";
      position: absolute;
      right: -50px;
      bottom: 20%;
      width: 64px;
      height: 84px;
      background: url(${assest.smallLeaf}) no-repeat;
      z-index: -1;
    }
    h2 {
      text-align: center;
      margin-bottom: 10px;
    }
    .light_font {
      text-align: center;
      font-weight: 300;
    }
    .Info_holder {
      margin-top: 37px;
    }

    .forgot_pass {
      margin-top: 16px;
      Button {
        padding: 0;
        min-width: fit-content;
        color: ${primaryColors.color198C8C};
        text-decoration: underline;
        :hover {
          background: transparent;
          color: ${primaryColors.primary};
          text-decoration: underline;
        }
      }
    }
    .sing_in_butt {
      margin-top: 16px;
    }
    .or {
      margin-top: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      position: relative;
      ::before {
        content: "";
        background: ${primaryColors.colorDFE5EE};
        width: 100%;
        height: 1px;
        left: 0;
        top: 50%;
        transform: translatey(-50%);

        position: absolute;
      }
      span {
        position: relative;
        display: block;
        background-color: white;
        padding: 0 10px;
        font-size: 16px;
        color: ${primaryColors?.color919B9B};
        font-weight: 300;
      }
    }
    .lower_btn_grp {
      margin-top: 20px;
      .social_btn {
        border: 1px solid ${primaryColors.colorDFE5EE};
        font-weight: 400;
        @media (max-width: 599px) {
          width: 100%;
          padding: 10px 16px;
        }
        :last-child {
          margin-top: 16px;
        }
        :hover {
          background-color: ${primaryColors.color198C8C};
          color: ${primaryColors?.white};
        }
      }
    }
    .singUp {
      text-align: center;
      margin-top: 25px;
      p {
        font-weight: 400;
      }
      a {
        padding-left: 5px;
        color: ${primaryColors.color198C8C};
        font-weight: 500;
        text-decoration: underline;
        :hover {
          color: ${primaryColors.primary};
          text-decoration: underline;
        }
      }
    }
  }
  .save_butt {
    margin-top: 24px;
  }
  .select_Box {
    margin-top: 20px;
    display: flex;
    align-items: center;
    @media (max-width: 599px) {
      align-items: flex-start;
    }
    .MuiButtonBase-root {
      padding: 0;
    }
    p {
      padding-left: 10px;
      font-size: 14px;
      a {
        color: ${primaryColors.color198C8C};
        text-decoration: underline;
        :hover {
          color: ${primaryColors.primary};
          text-decoration: underline;
        }
      }
    }
  }
  .auth_lft_bbok {
    position: absolute;
    left: 0;
    bottom: 15%;
    z-index: -1;
    @media (max-width: 1199px) {
      width: 20%;
    }
    @media (max-width: 899px) {
      width: 15%;
    }
    @media (max-width: 599px) {
      width: 10%;
    }
  }
  .auth_rgt_book {
    position: absolute;
    right: 0;
    top: 18%;
    z-index: -1;
    @media (max-width: 1199px) {
      width: 20%;
    }
    @media (max-width: 899px) {
      width: 15%;
    }
    @media (max-width: 599px) {
      width: 10%;
    }
  }
  .shuttle {
    position: absolute;
    right: 20%;
    top: 10%;
    @media (max-width: 899px) {
      right: 6px;
    }
  }
  .smallLove {
    position: absolute;
    left: 25%;
    bottom: 30%;
    @media (max-width: 899px) {
      left: 6px;
    }
  }
  .pinkFlower {
    position: absolute;
    left: 15%;
    top: 20%;
    @media (max-width: 899px) {
      left: 6px;
    }
  }

  .wrapperOtp_wrapper {
    display: flex;
    margin: 16px 0;
    gap: 10px;
    .MuiInputBase-root {
      text-align: center;
      input {
        text-align: center;
        padding: 0;
      }
    }
    .MuiInputAdornment-root {
      display: none;
    }
  }
`;
