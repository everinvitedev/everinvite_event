import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const ReviewSendStyled = styled(Box)`
  .sendNameHead {
    font-size: 16px;
    line-height: 1.2;
    color: ${primaryColors?.color919B9B};
    font-weight: 300;
    margin-bottom: 4px;
    &.extrGap {
      margin-bottom: 8px;
    }
  }
  .senderNamereviw {
    display: flex;
    justify-content: space-between;
    .sndNameRowLft {
      padding-right: 15px;
      p {
        font-weight: 500;
      }
    }
    .sndNameRowRtt {
      .MuiButtonBase-root {
        padding: 0;
        min-width: 22px;
        background: transparent !important;
      }
    }
  }

  .senderDatereviw {
    .RadionListBox {
      background: transparent !important;
      padding: 0 !important;
      margin: 0 !important;
      border: 0 !important;
      border-radius: 0 !important;
      margin-bottom: 13px !important;
      box-shadow: inherit !important;
      .MuiFormGroup-root {
        display: block;
        margin: 0;
        margin-bottom: 0 !important;
        .MuiFormControlLabel-root {
          margin: 0 !important;
          display: flex;
          margin-bottom: 10px !important;
          &:last-child {
            margin-bottom: 0 !important;
          }
          .MuiRadio-root {
            padding: 0;
            padding-right: 6px;
            & + .MuiFormControlLabel-label {
              color: ${primaryColors?.color919B9B};
            }
            &.Mui-checked {
              & + .MuiFormControlLabel-label {
                color: ${primaryColors?.primary};
              }
            }
          }
        }
      }
    }
  }

  .senderRecipent {
    padding-top: 32px;
    padding-bottom: 32px;
  }

  .rcpntsAmount {
    font-size: 16px;
    line-height: 1.2;
    color: ${primaryColors?.primary2};
    font-weight: 500;
    background: ${primaryColors?.colorECFBFB};
    border-radius: 8px;
    padding: 13px 13px;
    display: inline-block;
  }

  .senderRecipentTop {
    display: flex;
    justify-content: space-between;
    margin-bottom: 17px;
    .sendRcpntLft {
      padding-right: 15px;
      p {
        font-weight: 500;
      }
    }
    .sendRcpntRtt {
      min-width: 48px;
    }
  }

  .senderRecipentBtm {
    margin-top: 17px;
    p {
      font-size: 12px;
      line-height: 1.4;
      color: ${primaryColors?.color919B9B};
      a {
        color: ${primaryColors?.primary2};
        text-decoration: underline !important;
        font-weight: 500;
        &:hover {
          color: ${primaryColors?.primary};
        }
      }
    }
  }

  .totalOrderItem {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
    .orderTotls {
      font-size: 16px;
      line-height: 1.2;
      color: ${primaryColors?.color919B9B};
      font-weight: 500;
    }
    .ordrPrc {
      font-size: 16px;
      line-height: 1.2;
      color: ${primaryColors?.primary};
      font-weight: 500;
    }
  }

  .inputsecCustomise {
    ul {
      padding: 0;
      margin: 0;
      display: flex;
      li {
        padding: 0;
        margin: 0;
        margin-right: 5px;
        &:last-child {
          margin-right: 0;
        }
        .btnInputInr {
          min-width: inherit;
          padding: 0;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: ${primaryColors?.deepGreen};
          @media (max-width: 599px) {
            width: 25px;
            height: 25px;
          }
          svg {
            color: ${primaryColors?.white};
            font-size: 21px;
            @media (max-width: 599px) {
              font-size: 18px;
            }
          }
          &.cross {
            background: ${primaryColors?.errorMain};
          }
          &:hover {
            background: ${primaryColors?.black};
          }
        }
      }
    }
  }
`;
