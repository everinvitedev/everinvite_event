import { Box, styled } from "@mui/material";

export const CardFlipSecSingleStyled = styled(Box)`
  .onlycardWrapper {
    /* background: #e5f2f2; */
    .flipCardDesignOtr {
      min-height: 100vh;
      .flipCardDesign {
        .flipcardBtnWrps {
          padding-top: 50px;
        }
        .cardDesignOuter {
          padding-bottom: 50px;
        }
      }
    }
    .cardDesignOuter.OnlyBackCard {
      .frontcardDesign {
        max-height: inherit;
        min-height: 700px;
      }
      .backcardDesign {
        img {
          width: 100%;
        }
      }
    }
  }
`;
