import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const UploadWrapper = styled(Box)`
  border: 1px dashed ${primaryColors.color919B9B};
  padding: 20px 15px;
  min-height: 130px !important;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  position: relative;
  &.textarea_wrap_small {
    min-height: auto !important;
  }

  @media (max-width: 599px) {
    padding: 10px;
  }

  .uploaded {
    position: absolute;
    width: 100%;
    z-index: 10;
    height: 100%;
    top: 0;
    left: 0;

    + .upload_btn {
      display: none;
    }

    &.sticker {
      width: 90px;
      height: 70px;
      border-radius: 8px;

      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 8px;
    }
  }
  .inner_textarea {
    textarea {
      width: 100%;
    }
    p {
      color: ${primaryColors.color919B9B};
      text-align: center;
      font-size: 30px;
    }

    .textarea_div {
      textarea {
        background-color: transparent;
        border: none;
        outline: none;
        text-align: center;
        resize: none;
        font-size: 24px;
      }
    }
  }
  &.full {
    width: 100%;
    margin: 0 0 15px;
  }
  &.half {
    width: 48%;
  }
  .upload_btn {
    text-align: center;
    flex-direction: column;
    &:hover {
      background-color: transparent;
    }
    p {
      text-transform: none;
      color: ${primaryColors.color919B9B};
      @media (max-width: 599px) {
        font-size: 13px;
      }
    }
    input {
      opacity: 0;
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      cursor: pointer;
    }
  }
`;
