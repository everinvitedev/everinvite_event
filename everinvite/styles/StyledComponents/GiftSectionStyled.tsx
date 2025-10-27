import { Box, styled } from "@mui/material";

export const GiftSectionStyled = styled(Box)`
  padding: 95px 0;
  &.gift_section{
    padding: 20px 0;
  }
  @media (max-width: 1199px) {
    padding: 60px 0;
  }
  @media (max-width: 899px) {
    padding: 40px 0;
  }
  @media (max-width: 599px) {
    padding: 30px 0;
  }
  &.cmn_gap_btm {
    padding-bottom: 0 !important;
  }
  &.cmn_gap_top {
    padding-top: 0 !important;
  }

  .gift_pref_wrap {
    margin: 0 0 40px;
    @media (max-width: 599px) {
      margin: 0 0 24px;
    }
  }
  .event_location_wrap {
    margin: 0 0 40px;
    @media (max-width: 599px) {
      margin: 0 0 24px;
    }
  }
`;
