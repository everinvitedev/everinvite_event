import { Stack, styled } from "@mui/material";

export const InvitationCardOverviewUploadOwnWrapper = styled(Stack)`
  position: relative;
  flex-grow: 1;
  @media (max-width: 1349px) {
    flex-direction: column;
  }
  .toolBox {
    margin: 30px 0 80px;
    padding: 30px;
    border: 1px solid #00191980;
    border-radius: 15px;
    min-width: 420px;
    width: 35vw;
    margin-left: 20px;
    height: fit-content;
    .cancel_btn {
      border-radius: 120px;
      height: 100%
    }
    @media (max-width: 1349px) {
      width: 85vw;
    }
    @media (max-width: 1199px) {
      margin: 130px 0 80px 30px;
      width: 85vw;
    }
    @media (max-width: 599px) {
      margin: 140px 10px 80px;
      min-width: 300px;
    }
    .MuiButton-icon {
      margin-right: 0 !important;
      margin-left: 0 !important;
    }
  }
`;
