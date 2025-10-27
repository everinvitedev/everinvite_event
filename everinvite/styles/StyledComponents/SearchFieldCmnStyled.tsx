import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const SearchFieldCmnStyled = styled(Box)`
  .searchFieldSctn {
    .MuiFormControl-root {
      width: 100%;
    }
    .MuiInputBase-root {
      padding: 0 15px;
      border: 1px solid ${primaryColors?.colorEDEFF2};
      border-radius: 8px;
      .MuiInputAdornment-root {
        height: auto;
        max-height: inherit;
      }
      .MuiInputBase-input {
        border: 0;
        padding: 5px 0;
        height: 50px;
        box-sizing: border-box;
        font-size: 14px;
        line-height: 1.2;
        color: ${primaryColors?.primary};
        &::-webkit-input-placeholder {
          /* Chrome/Opera/Safari */
          color: ${primaryColors?.color949494};
          opacity: 1;
        }
        &::-moz-placeholder {
          /* Firefox 19+ */
          color: ${primaryColors?.color949494};
          opacity: 1;
        }
        &:-ms-input-placeholder {
          /* IE 10+ */
          color: ${primaryColors?.color949494};
          opacity: 1;
        }
        &:-moz-placeholder {
          /* Firefox 18- */
          color: ${primaryColors?.color949494};
          opacity: 1;
        }
      }
      .MuiOutlinedInput-notchedOutline {
        display: none;
      }
    }
  }

  .seachFieldBoxs {
    background: ${primaryColors?.white};
    box-shadow: 0px 0px 20px -10px ${primaryColors?.black};
    border-radius: 10px;
    padding: 15px 0 25px 0;
    max-height: 80vh;
    overflow-y: auto;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 100;
    @media (max-width: 899px) {
      width: calc(100% + 44px);
    }
  }

  .seachFieldBoxsTop {
    ul {
      padding: 0;
      margin: 0;
      li {
        padding: 0;
        margin: 0;
        margin-bottom: 5px;
        text-transform: capitalize;
        &:last-child {
          margin-bottom: 0;
        }
        .searchSec {
          display: flex;
          justify-content: space-between;
          width: 100%;
        }
        .searchFldLink {
          display: flex;
          color: ${primaryColors?.primary};
          width: 100%;
          padding: 4px 15px;
          text-transform: capitalize;
          cursor: pointer;
          .iconSc {
            line-height: 0;
            margin-right: 10px;
            min-width: 20px;
            svg {
              font-size: 25px;
            }
          }
          &:hover {
            background: #f5f5f5;
          }
        }
        .searchFldRemove {
          padding: 0 15px;
        }
        .removeTxt {
          cursor: pointer;
          color: ${primaryColors?.color198C8C};
        }
      }
    }
  }

  .seachFieldBoxsBtm {
    padding: 0 15px;
    margin-top: 20px;
    .searchFldHd {
      font-size: 16px;
      line-height: 1.3;
      font-weight: 400;
      color: ${primaryColors?.primary1};
      margin-bottom: 10px;
      text-transform: uppercase;
    }
  }

  .invitationRow {
    display: flex;
    flex-wrap: wrap;
    margin: 0 -10px;
    margin-bottom: -20px;
    @media (max-width: 1199px) {
      margin: 0 -5px;
      margin-bottom: -10px;
    }
    .invitationCol {
      width: 16.66%;
      flex-basis: 16.66%;
      padding: 0 10px;
      margin-bottom: 20px;
      @media (max-width: 1199px) {
        width: 20%;
        flex-basis: 20%;
        padding: 0 5px;
        margin-bottom: 10px;
      }
      @media (max-width: 599px) {
        width: 33.33%;
        flex-basis: 33.33%;
      }
      @media (max-width: 479px) {
        width: 50%;
        flex-basis: 50%;
      }
      .main_img {
        width: 100%;
        position: relative;
        padding-bottom: 100%;
        margin-bottom: 10px;
        img {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          object-fit: cover;
        }
      }
      .invitationSubHd {
        font-size: 15px;
        line-height: 1.3;
        font-weight: 400;
        color: ${primaryColors?.primary1};
        text-align: center;
        text-transform: capitalize;
        a {
          color: ${primaryColors?.primary1};
          &:hover {
            color: ${primaryColors?.primary};
          }
        }
      }
    }
  }
`;
