import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const AddgiftRightCardStyled = styled(Box)`
  background: rgba(255, 255, 255, 0.7);
  box-shadow: 0 12px 78px 0 rgba(149, 192, 192, 0.06);
  border-radius: 12px;
  height: calc(100vh - 110px);

  padding: 20px 10px 20px 20px;
  padding-bottom: 90px;
  position: relative;
  @media (max-width: 1199px) {
    /* padding: 20px 20px;
    padding-top: 50px;
    height: calc(100vh - 123px); */
    padding: 0;
    height: 100%;
    border-radius: 0;
    background: transparent;
  }
  > * {
    @media (max-width: 1199px) {
      pointer-events: all;
    }
  }
  .gift_card_inner_top {
    padding-right: 5px;
    overflow: auto;
    height: 100%;
    @media (max-width: 1199px) {
      position: relative;
      padding: 20px 20px;
      height: 100%;
      background: ${primaryColors?.white};
      z-index: 10;
      transform: translateX(-100%);
    }
    &.active {
      @media (max-width: 1199px) {
        transform: inherit;
      }
    }
    @-moz-document url-prefix() {
      scrollbar-width: thin;
      scrollbar-color: ${primaryColors.color198C8C} ${primaryColors.colorF9F9F9};
    }
    &::-webkit-scrollbar {
      width: 4px;
      background: ${primaryColors.colorF9F9F9};
      border-radius: 12px;
    }

    & ::-webkit-scrollbar-track {
    }

    &::-webkit-scrollbar-thumb {
      width: 4px;
      background: ${primaryColors.color198C8C};
      border-radius: 12px;
    }

    &::-webkit-scrollbar-thumb:hover {
      background-color: #329691;
    }
  }
  .cmn_box_wrap {
    padding: 15px;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.7);
    box-shadow: 0 12px 78px 0 rgba(149, 192, 192, 0.06);
    @media (max-width: 1199px) {
      border: 1px solid ${primaryColors?.borderprimary};
    }
  }
  .switch_wrap {
    display: flex;
    justify-content: space-between;
    align-items: center;

    margin: 0 0 15px;
    .switch_text {
      padding-right: 10px;
      color: ${primaryColors.primary1};
      font-weight: 500;
      font-size: 16px;
    }
    .switch_div {
      .MuiFormControlLabel-root {
        margin-right: 0;
      }
    }
  }
  .retailer_info {
    margin: 0 0 15px;
    .retailer_img {
      box-shadow: 0 12px 78px 0 rgba(149, 192, 192, 0.06);
      margin: 0 0 8px;
      img {
        width: 100%;
        height: auto;
        display: block;
      }
    }
    .change_btn {
      margin: 0 auto;
      font-weight: 500;
      font-size: 12px;
      color: ${primaryColors.primary1};
      text-transform: none;
      &:hover {
        background-color: transparent;
        color: ${primaryColors.primary};
      }
    }
  }

  .gift_voucher_wrap {
    .voucher_head {
      font-weight: 500;
      font-size: 16px;
      color: ${primaryColors.primary};
      margin: 0 0 15px;
    }

    .gift_amount {
      margin: 0 0 15px;
      .incr_dcr_btn {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 1px solid ${primaryColors.colorDFE5EE};
        justify-content: center;
        align-items: center;
        padding: 0;
        min-width: auto;
      }
      .input_wrap {
        max-width: 80px;
      }
      .MuiTextField-root {
        width: 100%;
        min-width: auto;
        .MuiInputBase-root {
          padding: 0;
          width: 100%;
          min-width: auto;
          justify-content: center;
          .MuiInputAdornment-root {
            .MuiTypography-root {
              color: ${primaryColors.primary};
              font-weight: 300;
              font-size: 40px;
            }
          }
          .MuiInputBase-input {
            padding: 0;
            min-width: auto;
            width: 100%;
            color: ${primaryColors.primary};
            font-weight: 300;
            font-size: 40px;
            text-align: center;
          }
        }
        fieldset {
          display: none;
        }
      }
    }

    .amt_radio_group {
      .MuiRadioGroup-root {
        flex-direction: row;
        justify-content: center;
        margin-bottom: -10px;
        .form_label_wrap {
          padding: 0 7px;
          margin-bottom: 10px;
          .MuiFormControlLabel-root {
            position: relative;
            margin: 0;
            .MuiRadio-root {
              position: absolute;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              opacity: 0;
              &.Mui-checked {
                + .MuiFormControlLabel-label {
                  border-color: transparent;
                  background-color: ${primaryColors.primary};
                  color: ${primaryColors.white};
                }
              }
            }
            .MuiFormControlLabel-label {
              padding: 10px 24px;
              border-radius: 35px;
              border: 1px solid ${primaryColors.colorDFE5EE};
              font-weight: 400;
              font-size: 12px;
              color: ${primaryColors.primary};
            }
          }
        }
      }
    }
  }

  .btm_nav_one {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    padding: 0 20px 20px;
    @media (max-width: 1199px) {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      background: ${primaryColors?.white};
      z-index: 2;
      padding: 10px 15px;
      display: flex;
      justify-content: flex-end;
      border-top: 1px solid ${primaryColors?.borderprimary};
    }
    .leftNavSec {
      display: none;
      @media (max-width: 1199px) {
        display: table;
      }
      .MuiButtonBase-root {
        @media (max-width: 1199px) {
          min-width: inherit;
          width: 45px;
          height: 45px;
          background: ${primaryColors?.primary};
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 50%;
          color: #fff;
        }
      }
    }
  }
`;
