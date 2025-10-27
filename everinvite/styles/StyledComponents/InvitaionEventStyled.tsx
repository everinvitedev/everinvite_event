import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const InvitaionEventStyled = styled(Box)`
  .eventHead {
    font-size: 16px;
    line-height: 1.2;
    color: ${primaryColors?.primary};
    font-weight: 500;
    margin-bottom: 18px;
  }
  .eventCoHostTop {
    display: flex;
    align-items: center;
    .eventHeadDtl {
      font-size: 16px;
      line-height: 1.2;
      font-weight: 500;
      color: ${primaryColors?.primary};
      padding-right: 20px;
    }
    .addCustmBtn {
      min-width: inherit;
      font-size: 16px;
      line-height: 1.2;
      padding: 9px 20px;
      text-transform: none;
      min-width: 68px;
      margin-left: auto;
    }
  }
  .editDeleteBtn {
    ul {
      padding: 0;
      margin: 0;
      display: flex;
      li {
        padding: 0;
        margin: 0;
        margin-right: 13px;
        &:last-child {
          margin-right: 0;
        }
        .MuiButtonBase-root {
          min-width: inherit;
        }
      }
    }
  }
  .eventCoHostBtm {
    margin-top: 18px;
  }

  .foodpreferncSlct {
    .MuiFormGroup-root {
      .MuiFormControlLabel-root {
        margin: 0;
        margin-bottom: 12px;
        &:last-child {
          margin-bottom: 0;
        }
        .MuiRadio-root {
          display: none;
          & + .MuiFormControlLabel-label {
            font-size: 14px;
            line-height: 1.2;
            font-weight: 400;
            color: ${primaryColors?.primary};
            border: 1px solid ${primaryColors?.colorDFE5EE};
            display: inline-block;
            width: 100%;
            padding: 8px 15px;
            border-radius: 8px;
          }
          &.Mui-checked {
            & + .MuiFormControlLabel-label {
              background: ${primaryColors?.primary2};
              border-color: ${primaryColors?.primary2};
              color: ${primaryColors?.white};
            }
          }
        }
      }
    }
  }

  .questionEditTop {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
    &:last-child {
      margin-bottom: 0;
    }
    .questionEditTopLft {
      padding-right: 15px;
      h6 {
        font-size: 14px;
        line-height: 1.2;
        font-weight: 600;
        color: ${primaryColors?.primary};
      }
    }
    .questionEditTopRtt {
      ul {
        margin: 0;
        padding: 0;
        display: flex;
        li {
          margin: 0;
          padding: 0;
          margin-right: 15px;
          &:last-child {
            margin-right: 0;
          }
          .MuiButtonBase-root {
            min-width: inherit;
            padding: 0;
          }
        }
      }
    }
  }
  .sendingGuest {
    display: flex;
    justify-content: space-between;
    align-items: center;
    .sendingGuestLf {
      p {
        font-weight: 500;
        color: ${primaryColors?.primary};
      }
    }
    .sendingGuestRt {
      .editSecSnd {
        min-width: inherit;
        text-transform: none;
        font-size: 16px;
        line-height: 1.2;
        font-weight: 500;
        color: ${primaryColors?.primary2};
        background: transparent !important;
        padding: 0;
        &:hover {
          color: ${primaryColors?.primary};
        }
      }
    }
  }
`;
