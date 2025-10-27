import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const AddreddBookDetailsStyled = styled(Box)`
  .address_book_details_top {
    margin: 0 0 5px;
    padding-left: 19px;

    @media (max-width: 1199px) {
      padding-left: 15px;
    }

    @media (max-width: 599px) {
      padding-left: 12px;
    }
    &.new {
      @media (max-width: 899px) {
        display: block;
      }
      .checkbox_wrap {
        @media (max-width: 899px) {
          padding: 0;
        }
      }
      .groupslct {
        margin-top: 10px;
        justify-content: flex-end;
      }
    }
  }
  .phone_td {
    a {
      text-decoration: none;
    }
  }
  .checkbox_wrap {
    padding-right: 10px;
    .MuiFormControlLabel-root {
      @media (max-width: 599px) {
        margin-right: 6px;
      }
      .MuiFormControlLabel-label {
        font-size: 16px;
        font-weight: 400;
        color: ${primaryColors.primary};
        @media (max-width: 599px) {
          font-size: 15px;
        }
      }
    }
  }
  .select_group {
    display: flex;
    align-items: center;
    .select_text {
      font-size: 16px;
      font-weight: 400;
      color: ${primaryColors.primary};
      margin-right: 18px;
      @media (max-width: 599px) {
        font-size: 14px;
        margin-right: 10px;
      }
    }
    .MuiInputBase-root {
      border-radius: 8px;
      min-height: 35px;
      padding: 5px 12.5px;

      @media (max-width: 599px) {
        min-width: 120px;
      }
      .MuiSelect-select {
        font-weight: 400;
        color: ${primaryColors.primary};
      }
    }
    &.inline {
      display: inline;
    }
  }

  .address_table_wrap {
    .MuiTableContainer-root {
      overflow-y: hidden;
      padding-bottom: 6px;
      @-moz-document url-prefix() {
        scrollbar-width: thin;
      }
      &::-webkit-scrollbar {
        width: 4px;
        height: 4px;
        background: ${primaryColors.colorF9F9F9};
        border-radius: 12px;
      }

      & ::-webkit-scrollbar-track {
      }

      &::-webkit-scrollbar-thumb {
        width: 4px;
        height: 4px;
        background: ${primaryColors.primary2};
        border-radius: 12px;
      }

      &::-webkit-scrollbar-thumb:hover {
        background-color: ${primaryColors.primary2};
      }
    }
    &.scrollableY {
      padding-bottom: 0;
      margin-right: -1px;
      .MuiTableContainer-root {
        max-height: 550px;
        padding-bottom: 0;
        overflow-y: auto;
      }
    }
    table {
      width: 100%;
      border-collapse: inherit;
      border-spacing: 0 13px;
      min-width: 840px;
      tr {
        box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);

        td {
          padding: 0;
          border: 0;
          font-size: 16px;
          line-height: 1.2;
          color: ${primaryColors?.primary};
          font-weight: 400;
          background: ${primaryColors?.white};
          border: 1px solid ${primaryColors?.colorEBEBEB};
          border-right: 0;
          border-left: 0;
          padding: 12px 18px;
          @media (max-width: 1199px) {
            padding: 10px 14px;
          }
          a {
            color: ${primaryColors?.primary};
            &:hover {
              color: ${primaryColors?.primary2};
            }
          }
          &:first-child {
            border-left: 1px solid ${primaryColors?.colorEBEBEB};
            border-radius: 12px 0 0 12px;
            text-align: left;

            @media (max-width: 1199px) {
              border-radius: 8px 0 0 8px;
            }
          }
          &:last-child {
            border-right: 1px solid ${primaryColors?.colorEBEBEB};
            border-radius: 0 12px 12px 0;
            text-align: right;
            @media (max-width: 1199px) {
              border-radius: 0 8px 8px 0;
            }
          }
          &.select_td {
            .MuiFormControlLabel-label {
              color: ${primaryColors?.primary};
              font-weight: 400;
              @media (max-width: 599px) {
                font-size: 15px;
              }
            }
          }
          &.btn_td {
            .btn_holder {
              justify-content: flex-end;
              button {
                min-width: auto;
              }
            }
          }
        }
      }
    }
    &.newtbl{
      table {
        min-width: inherit;
      }
    }
  }
`;
