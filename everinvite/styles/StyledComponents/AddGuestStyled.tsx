import { Box, styled } from "@mui/material";

export const AddGuestStyled = styled(Box)`
  &.invitationGuestStyld {
    .invitationWrapEdit {
      .lftpanel {
        flex-basis: 457px;
        max-width: 457px;
        @media (max-width: 1199px) {
          flex-basis: 100%;
          max-width: 100%;
        }
      }
      .rttPanel {
        flex-basis: calc(100% - 457px);
        max-width: calc(100% - 457px);
        @media (max-width: 1199px) {
          flex-basis: 100%;
          max-width: 100%;
          padding: 0;
        }
      }
    }
    .paste-list {
      font-size: 14px;
    }
    .square-paper {
      padding: 14px 30px;
      height: 100%;
      @media (max-width: 1199px) {
        padding: 14px 25px;
      }
      p {
        font-size: 14px;
        @media (max-width: 1199px) {
          font-size: 12px;
        }
      }
    }
  }
  &.addInviteGuest {
    @media (max-width: 1199px) {
      overflow: auto;
    }
  }
  .sqrPaperInner {
    max-width: 101px;
    width: 100%;
  }
`;
