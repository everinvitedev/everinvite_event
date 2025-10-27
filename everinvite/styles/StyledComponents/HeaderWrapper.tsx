import { primaryColors } from "@/themes/_muiPalette";
import styled from "@emotion/styled";
import Box from "@mui/material/Box";

export const HeaderWrap = styled(Box)`
  background: ${primaryColors?.white};
  &.dashboardHeader {
    @media (max-width: 899px) {
      box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
    }
  }
  .MuiPaper-root {
    background: transparent;
  }

  .headerWrapBox {
    padding: 0;
    min-height: inherit;
  }
  .headerLogo {
    @media (max-width: 1399px) {
      max-width: 150px;
      img {
        width: 100%;
      }
    }

    @media (max-width: 899px) {
      max-width: 120px;
    }
    @media (max-width: 374px) {
      max-width: 110px;
    }
  }
  .seachTemplate {
    flex-grow: 2;
    margin-left: 150px;
    position: relative;
    @media (max-width: 1199px) {
      margin-left: 50px;
    }
    .closeSearch {
      display: none;
    }
    @media (max-width: 899px) {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      background: ${primaryColors.white};
      padding: 12px 60px 12px 16px;
      margin: 0;
      z-index: 99;
      transform: translateY(-100%);
      transition: 0.3s ease-in-out;
      &.active {
        transform: translateY(0);
        transition: 0.3s ease-in-out;
      }
    }

    @media (max-width: 899px) {
      .closeSearch {
        position: absolute;
        top: 20px;
        min-width: auto;
        padding: 0;
        display: flex;
        right: 10px;
      }
    }
    @media (max-width: 599px) {
      .closeSearch {
        top: 20px;
      }
    }
    .searchFieldSctn {
      position: relative;
      .MuiFormControl-root {
        position: relative;
      }
      .MuiInputBase-root {
        position: relative;
        .MuiInputBase-input {
          padding-right: 230px;

          @media (max-width: 1399px) {
            height: 45px;
          }
          @media (max-width: 599px) {
            padding-right: 0;
          }
        }
      }
    }
  }
  .searchHolderSub {
    position: absolute;
    right: 11px;
    top: 10px;
    @media (max-width: 1399px) {
      top: 9px;
    }

    @media (max-width: 899px) {
      top: 50%;
      transform: translateY(-50%);
      right: 70px;
    }

    @media (max-width: 599px) {
      position: relative;
      top: inherit;
      transform: inherit;
      right: inherit;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 10px 0 0;
    }
    ul {
      padding: 0;
      margin: 0;
      li {
        padding: 0;
        margin: 0;
        display: inline-block;
        width: auto;
        vertical-align: middle;
        margin-right: 2px;
        &:last-child {
          margin-right: 0;
        }
        a,
        button {
          font-size: 16px;
          line-height: 1.2;
          color: ${primaryColors?.primary};
          font-weight: 300;
          padding: 5px 12px;
          border-radius: 40px;
          background: transparent;
          min-width: inherit;
          /* background: ${primaryColors?.colorEEF3F3}; */
          @media (max-width: 1399px) {
            font-size: 15px;
          }
          &.active {
            background: ${primaryColors?.colorEEF3F3};
            font-weight: 400;
          }
        }
      }
    }
  }

  .signInSec {
    padding-left: 18px;
    @media (max-width: 899px) {
      padding-left: 10px;
    }
  }
  .signInSecIcn {
    display: flex;
    align-items: center;
    font-size: 16px;
    line-height: 1.2;
    font-weight: 300;
    color: ${primaryColors?.primary};
    .iconNm {
      line-height: 0;
      margin-right: 8px;
    }
  }
  .topHeader {
    padding: 12px 0;
    border-bottom: 1px solid ${primaryColors?.colorEDEFF2};

    @media (max-width: 1399px) {
      padding: 8px 0;
    }

    @media (max-width: 899px) {
      border: 0;
    }
  }
  .btmHeader {
    ul {
      padding: 18px 0;
      display: flex;
      justify-content: space-between;
      margin: 0 -10px;

      @media (max-width: 1199px) {
        padding: 12px 0;
      }
      li {
        padding: 0 10px;
        margin: 0;
        width: auto;
        display: inline-block;
        @media (max-width: 1199px) {
          padding: 0 2px;
        }
        a {
          color: ${primaryColors?.primary};
          font-size: 18px;
          line-height: 1.2;
          font-weight: 400;
          @media (max-width: 1699px) {
            font-size: 16px;
          }
          @media (max-width: 1399px) {
            font-size: 15px;
          }
          @media (max-width: 1199px) {
            font-size: 13px;
          }
          &:hover,
          &.active {
            color: ${primaryColors?.primary2};
          }
        }
      }
    }
  }

  .headerLoggedInsec {
    padding-left: 26px;
    @media (max-width: 899px) {
      padding-left: 10px;
    }
    .profileIconSc {
      img {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        object-fit: cover;
      }
    }
    ul {
      padding: 0;
      margin: 0;
      li {
        padding: 0;
        margin: 0;
        display: inline-block;
        width: auto;
        margin-right: 23px;
        @media (max-width: 899px) {
          margin-right: 10px;
        }
        &:last-child {
          margin-right: 0;
        }
        .MuiButtonBase-root {
          min-width: inherit;
          padding: 0;
          background: transparent;
        }
      }
    }
  }
  .iconTollbrSec {
    margin: 0 0 0 10px;
    width: 26px;
    height: 26px;
    background: ${primaryColors.primary2};
    border-radius: 50%;
    align-items: center;
    justify-content: center;
    padding: 0;
    padding: 6px;
    &:hover {
      background: ${primaryColors.primary1};
    }
  }
  .searchBtnMobile {
    display: none;
    @media (max-width: 899px) {
      display: flex;
      align-items: center;
      min-width: auto;
      padding: 0;
      background: transparent;
      margin-left: auto;
      width: 26px;
      height: 26px;
      background: ${primaryColors.primary2};
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 6px;
      &:hover {
        background: ${primaryColors.primary1};
      }
      svg {
        path {
          stroke: ${primaryColors.white};
        }
      }
    }
  }
`;
