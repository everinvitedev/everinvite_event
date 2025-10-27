import { primaryColors } from "@/themes/_muiPalette";
import { List, styled } from "@mui/material";

export const SealOptionsStyled = styled(List)`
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
      background-color: ${primaryColors.colorDFDFDF};
      align-items: center;
      justify-content: center;
      min-width: 34px;
      padding: 0;

      &.active {
        border: 1px solid ${primaryColors.black};
      }
      img {
        width: 90%;
        height: 90%;
        object-fit: contain;
      }
    }
  }
`;
