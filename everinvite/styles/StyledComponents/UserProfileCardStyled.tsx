import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const UserProfileCardStyled = styled(Box)`
  border-radius: 12px;
  border: 1px solid ${primaryColors.colorEBEBEB};
  box-shadow: 0 12px 78px 0 rgba(149, 192, 192, 0.06);
  background-color: ${primaryColors.white};
  padding: 25px;

  @media (max-width: 1199px) {
    padding: 16px;
  }
  @media (max-width: 899px) {
    padding: 10px;
    border-radius: 10px;
  }
`;

export const UserProfileStyled = styled(Box)`
  .details_one {
    margin: 0 0 18px;
    @media (max-width: 1199px) {
      margin: 0 0 12px;
    }
  }
  .details_two {
    padding: 13px 25px;

    @media (max-width: 1199px) {
      padding: 10px 16px;
    }
    @media (max-width: 599px) {
      padding: 8px;
    }
  }
  .profile_details {
    .edit_btn {
      padding: 0;
      min-width: auto;
      font-weight: 400;
      font-size: 16px;
      color: ${primaryColors.color198C8C};
      &:hover {
        opacity: 0.8;
        background-color: transparent;
      }
    }
    .pr_block {
      @media (max-width: 479px) {
        width: 100%;
        margin-bottom: 8px;
      }
      .title_text {
        font-weight: 400;
        font-size: 16px;
        margin: 0 0 4px;
        color: ${primaryColors.primary};

        @media (max-width: 1199px) {
          font-size: 14px;
        }
        @media (max-width: 599px) {
          font-size: 13px;
          margin: 0;
        }
      }
      a {
        &:hover {
          color: ${primaryColors.primary1};
        }
      }
      .sub_text {
        font-weight: 400;
        font-size: 16px;
        color: ${primaryColors.primary};

        @media (max-width: 1199px) {
          font-size: 14px;
        }
        @media (max-width: 599px) {
          font-size: 13px;
        }
      }
    }
    .pr_person {
      @media (max-width: 479px) {
        width: 100%;
        margin-bottom: 12px;
      }
      .pr_block {
        padding-left: 20px;
        width: calc(100% - 49px);
        @media (max-width: 1199px) {
          padding-left: 16px;
        }
        @media (max-width: 599px) {
          padding-left: 10px;
          margin-bottom: 0;
        }
      }
      .profile_image {
        font-size: 0;
        line-height: 0;
        img {
          width: 49px;
          height: 49px;
          border-radius: 50%;
          object-fit: cover;
        }
        .userNameTxt {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 49px;
          height: 49px;
          border-radius: 50%;
          background: ${primaryColors.primary2};
          font-weight: 700;
          color: ${primaryColors.white};
        }
      }
    }
  }
`;
