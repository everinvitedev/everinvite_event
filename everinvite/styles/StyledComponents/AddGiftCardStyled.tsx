import { Box, styled } from "@mui/material";

export const AddGiftCardStyled = styled(Box)`
  .add_gift_wrapper {
    display: flex;
  }
  .add_gift_left_part {
    padding-right: 30px;
    padding-left: 30px;
    width: calc(100% - 460px);
    display: flex;
    align-items: center;
    justify-content: center;
    @media (max-width: 1199px) {
      width: 100%;
      padding: 0;
    }
  }
  .add_gift_right_part {
    width: 460px;
    @media (max-width: 1199px) {
      position: fixed;
      z-index: 4;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
    &.newMobile {
      @media (max-width: 1199px) {
        top: 58px;
      }
    }
  }
`;
