import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const InvitationAuthhWrap = styled(Box)`
  position: relative;
  .form {
    .Info_holder {
      margin-top: 37px;

      .MuiFormControl-root {
        .MuiInputBase-input {
            padding: 5px 10px 5px 0;
        }
      }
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
      span {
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
`;