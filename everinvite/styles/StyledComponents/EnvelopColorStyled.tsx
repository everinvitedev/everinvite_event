import { primaryColors } from "@/themes/_muiPalette";
import { List, styled } from "@mui/material";

export const EnvelopColorStyled = styled(List)`
  margin: 0 -5px;
  display: flex;
  flex-wrap: wrap;
  @media (max-width: 1199px) {
    flex-wrap: nowrap;
    overflow-x: auto;
  }
  li {
    padding: 0 5px;
    margin: 5px 0;
    width: calc(100% / 5);
    @media (max-width: 1199px) {
      width: auto;
    }

    button {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      min-width: auto;
      padding: 0;
      min-width: 34px;
      max-width: 100%;
      aspect-ratio: 1/1;
      border: 1px solid transparent;
      &.active {
        border-color: ${primaryColors.black};
      }
    }
  }
`;
