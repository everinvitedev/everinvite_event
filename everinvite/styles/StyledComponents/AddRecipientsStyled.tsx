import { primaryColors } from "@/themes/_muiPalette";
import { Box, Paper, Stack, styled } from "@mui/material";
import { ButtonSize } from "typescript/enums";

export const AddRecipientStack = styled(Stack)`
  .shadow-primary {
    box-shadow: 0px 12px 78px 0px #95c0c00f;
  }
  &.reciepntscroll {
    @media (max-width: 1199px) {
      overflow: auto;
    }
  }
`;

//RecipientSidebar CSS Start

export const RecipientSidebarBox = styled(Box)`
  background-color: ${primaryColors.whiteFade};
  border-radius: 12px;
  padding: 21px 19px 41px 20px;
  flex-basis: 310px;
  flex-grow: 0;
  max-width: 310px;
  height: calc(100vh - 110px);
  overflow: auto;

  h2 {
    font-size: 16px;
    font-weight: 500;
    margin-bottom: 16px;
    color: ${primaryColors.primary};
  }

  .paste-list {
    margin: 16px 0 12px;
    font-size: 12px;
    font-weight: 500;
    text-transform: none;
    color: ${primaryColors.primary};
    padding: 15px 14px;
    border-radius: 8px;
    @media (max-width: 1199px) {
      border: 1px solid ${primaryColors?.borderprimary};
    }
  }
`;

export const CardPaper = styled(Paper)`
  padding: 17px 17px 22px 18px;
  border-radius: 8px;
  @media (max-width: 1199px) {
    border: 1px solid ${primaryColors?.borderprimary};
  }

  .cmn-control {
    margin-bottom: 16px;

    .MuiInputLabel-root {
      font-size: 16px;
      font-weight: 500;
      margin-bottom: 12px;
    }

    .MuiInputBase-root {
      .MuiInputBase-input {
        padding: 0;
        font-size: 16px;
        font-weight: 300;
        color: ${primaryColors.primary};

        &::placeholder {
          color: ${primaryColors.color919B9B} !important;
          opacity: 1;
          -webkit-text-fill-color: ${primaryColors.color919B9B} !important;
        }

        &::-ms-input-placeholder {
          color: ${primaryColors.color919B9B} !important;
          opacity: 1;
          -webkit-text-fill-color: ${primaryColors.color919B9B} !important;
        }
      }
    }
  }

  .primaryadd-btn {
    text-transform: capitalize;
  }
`;

export const GridColBox = styled(Box)`
  .square-paper {
    padding: 11px 9px 11px 10px;
    border-radius: 8px;
    text-align: center;
    min-height: 82px;
    @media (max-width: 1199px) {
      border: 1px solid ${primaryColors?.borderprimary};
    }
    &.sqrBtnStyld {
      display: flex;
      flex-direction: column;
      background-color: ${primaryColors?.white};
      color: #dbe0e8;
      width: 100%;
      text-transform: none;
      @media (max-width: 1199px) {
        border: 1px solid ${primaryColors?.borderprimary};
      }
    }

    i {
      line-height: 0;
      margin-bottom: 6px;
    }

    p {
      font-size: 12px;
      font-weight: 500;
      line-height: 15px;
    }

    .upload-label {
      margin: -11px -9px -11px -10px;
      padding: 11px 9px 11px 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-direction: column;
      cursor: pointer;
    }
  }
`;

//RecipientSidebar CSS End

export const RecipientRight = styled(Box)`
  flex-basis: calc(100% - 310px);
  flex-grow: 0;
  max-width: calc(100% - 310px);
  padding-left: 30px;

  .right-paper-section {
    border-radius: 12px;
    height: calc(100vh - 190px);
    margin-bottom: 25px;
    @media (max-width: 1599px) {
      height: calc(100vh - 181px);
    }
    @media (max-width: 1199px) {
      min-height: calc(100vh - 185px);
      margin-bottom: 0;
      height: auto;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .send-gift-content {
      overflow: hidden auto;
      padding: 30px;
      height: 100%;
      .address_table_wrap.scrollableY {
        .MuiTableContainer-root {
          max-height: inherit;
        }
      }
      @media (max-width: 1199px) {
        width: 100%;
      }

      i {
        line-height: 0;
        display: inline-block;
      }

      h1 {
        font-size: 28px;
        font-weight: 400;
        margin: 18px 0 15px;
        @media (max-width: 599px) {
          font-size: 23px;
          margin-bottom: 12px;
        }
      }

      .utr_img_blk {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .inner-mid-box {
        max-width: 439px;
        width: 100%;
        text-align: center;
      }
    }

    .recipient-list-wrapper {
      padding: 37px 40px 37px 42px;
      @media (max-width: 1199px) {
        width: 100%;
      }
      @media (max-width: 899px) {
        padding: 30px 25px;
      }
      @media (max-width: 599px) {
        padding: 30px 15px;
      }

      h3 {
        font-size: 16px;
        font-weight: 500;
        color: ${primaryColors.primary};
        margin-bottom: 20px;
      }

      ul {
        max-height: calc(100vh - 325px);
        overflow: auto;

        li {
          &:not(:last-child) {
            margin-bottom: 12px;
          }
        }
      }
    }
  }
  .outlineCardUpdate {
    display: table;
    margin-left: auto;
    padding: 11px 23px;
    min-width: inherit;
    font-size: 13px;
  }
  .recipentRownw {
    align-items: center;
    margin-bottom: 20px;
    h3 {
      margin-bottom: 0 !important;
    }
  }
`;

export const RecipientListTable = styled(Box)`
  border: 1px solid ${primaryColors.colorEBEBEB};
  width: 100%;
  padding: 11px 26px;
  border-radius: 12px;
  @media (max-width: 599px) {
    padding: 11px 15px;
  }

  p {
    font-weight: 400;
    &.linkedAnc {
      a {
        color: ${primaryColors?.primary};
        text-decoration: none !important;
        &:hover {
          color: ${primaryColors?.primary2};
        }
      }
    }
  }

  .iconbtn-group {
    button {
      min-height: 40px;
      min-width: 40px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      border-radius: 50%;
      gap: 8px;

      &:hover {
        background-color: ${primaryColors.primary2};

        svg {
          path {
            fill: ${primaryColors.white};
          }
        }
      }
    }
  }
`;

export const ButtonStack = styled(Stack, {
  shouldForwardProp: (data) => data !== "ButtonSize"
})<{ ButtonSize?: ButtonSize }>`
  gap: 9px;

  .outline-backBtn {
    min-height: 55px;
    min-width: 55px;
    border-radius: 50%;
    background-color: transparent;
    border: 1px solid ${primaryColors.color292D32};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    &.front {
      transform: rotate(180deg);
    }
    @media (max-width: 1599px) {
      min-height: 45px;
      min-width: 45px;
    }

    &:hover {
      background-color: ${primaryColors.color292D32};

      svg {
        path {
          stroke: ${primaryColors.white};
        }
      }
    }
  }

  .contained-btn {
    min-width: ${({ ButtonSize }) =>
      `${ButtonSize === "Large" ? "344px" : ButtonSize === "Small" ? "" : ""}`};
    background-color: ${primaryColors.color292D32};
    color: ${primaryColors.color8D9299};
    text-transform: none;
    font-size: 16px;
    font-weight: 500;
    gap: 3px;
    display: inline-flex;
    border-radius: 46px;
    min-height: 55px;
    padding: 5px 45px;
    @media (max-width: 1599px) {
      padding: 5px 30px;
      min-height: 45px;
      min-width: 300px;
    }
    @media (max-width: 1199px) {
      min-width: inherit;
    }

    &:hover {
      background-color: ${primaryColors.primary2};
      color: ${primaryColors.white};
    }

    span.nxtarrow {
      color: ${primaryColors.white};
    }
    .normalTxtSpn {
      color: ${primaryColors.white};
    }
  }
`;
