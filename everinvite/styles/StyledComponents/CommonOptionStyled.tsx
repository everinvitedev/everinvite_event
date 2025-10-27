import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const CommonOptionStyled = styled(Box)`
  .title {
    font-size: 12px;
    color: ${primaryColors.primary};
    font-weight: 500;
    margin: 0 0 10px;
  }
  .option_wrapper {
    padding: 20px;
    border-radius: 8px;
    background-color: rgba(255, 255, 255, 0.7);
    box-shadow: 0 12px 78px 0 rgba(149, 192, 192, 0.06);
    @media (max-width: 1399px) {
      padding: 10px;
    }
    @media (max-width: 1199px) {
      padding: 0;
    }
  }
`;
