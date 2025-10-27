import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const BackStyled = styled(Box)`
  &.gapBtmsc {
    margin-bottom: 22px;
  }
  button {
    color: ${primaryColors.primary2};
    font-weight: 400;
    padding: 0;
    :hover {
      background-color: transparent;
      color: ${primaryColors.primary};
      svg {
        filter: brightness(0) saturate(100%) invert(8%) sepia(43%)
          saturate(1227%) hue-rotate(136deg) brightness(93%) contrast(102%);
      }
    }
  }
`;
