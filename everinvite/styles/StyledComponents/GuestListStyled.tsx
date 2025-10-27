import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const GuestListStyled = styled(Box)`
  .title {
    font-weight: 600;
    font-size: 28px;
    margin: 0 0 25px;
    color: ${primaryColors.primary1};
    @media (max-width: 899px) {
      font-size: 24px;
    }
    @media (max-width: 599px) {
      font-size: 20px;
      margin: 0 0 16px;
    }
  }

  .guest_list_outer {
    border: 1px solid ${primaryColors.colorEBEBEB};
    border-radius: 20px;
    padding: 60px 20px 60px 80px;
    @media (max-width: 1199px) {
      padding: 40px 20px;
      border-radius: 10px;
    }
    @media (max-width: 899px) {
      padding: 20px 12px;
    }
  }
  .guests_list {
    max-height: 540px;
    overflow: auto;
    @-moz-document url-prefix() {
      scrollbar-width: thin;
      scrollbar-color: ${primaryColors.color198C8C} ${primaryColors.colorF9F9F9};
    }
    &::-webkit-scrollbar {
      width: 4px;
      background: ${primaryColors.colorF9F9F9};
      border-radius: 12px;
    }

    & ::-webkit-scrollbar-track {
    }

    &::-webkit-scrollbar-thumb {
      width: 4px;
      background: ${primaryColors.color198C8C};
      border-radius: 12px;
    }

    &::-webkit-scrollbar-thumb:hover {
      background-color: #329691;
    }
    .guest_name {
      width: 25%;
      padding-right: 8px;
      margin: 0 0 20px;
      font-weight: 400;
      font-size: 16px;
      color: ${primaryColors.primary};

      @media (max-width: 899px) {
        font-size: 14px;
        width: 33.33%;
      }
      @media (max-width: 599px) {
        width: 50%;
      }
      @media (max-width: 479px) {
        width: 100%;
      }
    }
  }
`;
