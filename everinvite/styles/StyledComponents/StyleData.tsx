import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const StyleData = styled(Box)`
  margin-top: 45px;
  @media (max-width: 599px) {
    margin-top: 30px;
  }
  .MuiPagination-root {
    display: flex;
    align-items: center;
    justify-content: center;

    ul {
      li {
        :not(:last-child, :first-child) {
          button {
            min-width: fit-content;
            padding: 0 5px;
          }
        }

        button {
          color: ${primaryColors.colorAEAEAE};
          font-size: 14px;
          padding: 0;

          :hover {
            background-color: transparent;
            color: ${primaryColors.primary};
          }
          &.Mui-selected {
            background-color: transparent;
            color: ${primaryColors.primary};
          }
        }
      }
    }
  }
`;
