import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const AddressBookStyled = styled(Box)`
  .search_section {
    margin: 0 0 20px;

    @media (max-width: 899px) {
      justify-content: space-between;
      margin: 0 0 12px;
    }
    button {
      padding: 7px 35px;
      min-width: 37px;

      @media (max-width: 899px) {
        width: 32%;
        margin: 0 0 8px;
        padding: 7px 20px;
      }

      @media (max-width: 479px) {
        width: 100%;
      }
      &.MuiButton-containedPrimary {
        padding: 8px 35px;
        @media (max-width: 899px) {
          padding: 7px 20px;
        }
      }
      &.importCustomIco {
        &:hover {
          .MuiButton-startIcon {
            svg {
              path {
                fill: ${primaryColors?.white};
              }
            }
          }
        }
      }
    }

    .search_group {
      flex-grow: 1;
      @media (max-width: 899px) {
        width: 100%;
        margin-bottom: 12px;
      }
      .MuiInputBase-root {
        min-height: auto;
        padding: 2px 16px;
        border-radius: 32px;
        min-height: 37px;
        .MuiInputBase-input {
          padding-left: 5px;
          font-weight: 300;
          font-size: 14px;
        }
      }
    }
  }
`;
