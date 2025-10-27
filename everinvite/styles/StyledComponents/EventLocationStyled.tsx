import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const EventLocationStyled = styled(Box)`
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
  .map_box {
    img {
      width: 100%;
      height: auto;
    }
  }
`;
