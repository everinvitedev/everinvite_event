import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const CommonTabStyled = styled(Box)`
  .btnTabs-wrap {
    border-bottom: 1px solid #edeff2;
  }
  .MuiTabs-root {
    min-height: inherit;
  }

  .MuiTabs-flexContainer {
    .MuiButtonBase-root {
      color: ${primaryColors.primary};
      font-weight: 400;
      padding: 0 6px 15px 6px;
      font-size: 16px;
      min-height: inherit;
      margin-right: 28px;

      @media (max-width: 1199px) {
        margin-right: 20px;
      }
      @media (max-width: 899px) {
        margin-right: 16px;
        padding: 0 4px 10px 4px;
        font-size: 14px;
      }
      @media (max-width: 599px) {
        margin-right: 10px;
      }
      &:after {
        position: absolute;
        content: "";
        left: 0;
        bottom: 0;
        background: ${primaryColors?.primary2};
        height: 1px;
        width: 100%;
        opacity: 0;
      }
      &:last-child {
        margin-right: 0;
      }
      &:hover {
        background-color: transparent;
      }
      &.Mui-selected {
        color: ${primaryColors.color198C8C};
        &:after {
          opacity: 1;
        }
      }
    }
  }
  /* .MuiTabs-indicator {
    background-color: ${primaryColors.color198C8C};
  } */
  .alltablListBtm {
    margin-top: 27px;
  }
  .MuiTabs-scroller {
    .MuiTabs-indicator {
      display: none;
    }
  }
  .ettendClassShow {
    flex-wrap: nowrap;

    @media (max-width: 899px) {
      flex-wrap: wrap;
      .MuiTabs-root {
        width: 100%;
        flex: inherit !important;
        order: 2;
      }
    }
    .MuiTabs-flexContainer {
      .MuiButtonBase-root {
        padding: 0 26px 16px 26px;
        @media (max-width: 1199px) {
          padding: 0 12px 16px;
          min-width: auto;
        }

        @media (max-width: 1199px) {
          padding: 0 6px 16px;
        }
      }
    }
    .MuiTabs-root {
      flex: 1;
    }
  }

  .showTxt {
    font-size: 16px;
    line-height: 1.2;
    font-weight: 300;
    padding-bottom: 16px;
    color: ${primaryColors?.color919B9B};
    max-width: 380px;
    text-align: right;
    @media (max-width: 899px) {
      max-width: 100%;
      width: 100%;
      display: block;
      order: 1;
    }
  }

  .allInfoDataNo {
    @media (max-width: 479px) {
      width: 100%;
      text-align: right;
      margin-top: 10px;
    }
    p {
      color: rgba(145, 155, 155, 1);

      @media (max-width: 479px) {
        font-size: 14px;
      }
    }
  }
`;
