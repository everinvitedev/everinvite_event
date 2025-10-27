import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const CustomPaginationStyled = styled(Box)`
  .customPaginate {
    .MuiPagination-ul {
      justify-content: center;
      margin-top: 20px;
      li {
        .MuiButtonBase-root {
          background: ${primaryColors?.colorECFBFF};
          color: ${primaryColors?.primary2};
          border: 0;
          font-size: 12px;
          line-height: 1.2;
          font-weight: 600;
          &.MuiPaginationItem-previousNext,
          &.Mui-selected {
            background: ${primaryColors?.primary2};
            color: ${primaryColors?.white};
          }
        }
      }
    }
  }
`;
