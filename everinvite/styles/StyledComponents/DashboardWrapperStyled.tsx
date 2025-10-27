import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const DashboardWrapperStyled = styled(Box)`
  .dashboardRow {
    display: flex;
    flex-wrap: wrap;
    .dashboardClmnLft {
      width: 261px;
      flex-basis: 261px;
      background: ${primaryColors?.white};

      @media (max-width: 1199px) {
        position: fixed;
        left: 0;
        top: 0;
        height: 100vh;
        z-index: 999;
        transform: translateX(-100%);
        transition: 0.3s ease-in-out;
        &.active {
          transform: translateX(0);
        }
      }
    }
    .dashboardClmnRtt {
      width: calc(100% - 261px);
      flex-basis: calc(100% - 261px);
      padding-left: 30px;
      @media (max-width: 1299px) {
        padding-left: 20px;
      }

      @media (max-width: 1199px) {
        width: 100%;
        flex-basis: 100%;
        padding-left: 0;
      }
    }
  }

  .dashCmnHd {
    margin-bottom: 25px;

    @media (max-width: 1199px) {
      margin-bottom: 12px;
    }
  }
  .dashboardWrapper {
    padding-top: 40px;
    padding-bottom: 90px;
    position: relative;

    @media (max-width: 1199px) {
      padding-top: 30px;
      padding-bottom: 60px;
    }
    @media (max-width: 599px) {
      padding-top: 30px;
      padding-bottom: 32px;
    }
  }
  .dashFloat {
    position: absolute;
    z-index: -1;
    &.imgs1 {
      left: 4%;
      top: 17%;
      @media (max-width: 1199px) {
        left: 4px;
        width: 30px;
        top: 2%;
      }
    }
    &.imgs2 {
      bottom: 18%;
      left: 6%;
      @media (max-width: 1199px) {
        left: 4px;
        width: 30px;
      }
    }
    &.imgs3 {
      right: 20%;
      top: 3%;
      @media (max-width: 1199px) {
        right: 4px;
        width: 30px;
      }
    }
    &.imgs4 {
      right: 0%;
      bottom: 21%;
      @media (max-width: 1199px) {
        width: 30px;
      }
    }
  }
  .dashBoardMenu_closeBtn {
    display: none;
    @media (max-width: 1199px) {
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: auto;
      padding: 0;
      background: transparent;
      position: absolute;
      right: 10px;
      top: 10px;
      z-index: 9;
      &:hover {
        opacity: 0.7;
        background: transparent;
      }
    }
  }
  .mobileSidebar_btn {
    display: none;

    @media (max-width: 1199px) {
      display: inline-flex;
      align-items: center;
      background: ${primaryColors.primary2};
      padding: 6px 16px;
      color: ${primaryColors.white};
      margin-bottom: 16px;
      &:hover {
        background: ${primaryColors.primary1};
      }
      svg {
        margin-right: 8px;
      }
    }
  }
  .overlayDashboard {
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    height: 100vh;
    background: rgba(0, 0, 0, 0.6);
    z-index: 99;
    display: none;
    &.active {
      display: block;
    }
  }
`;
