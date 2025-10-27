import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const InputWithCounterStyled = styled(Box)`
  border-radius: 8px;
  padding: 0 5px;
  border: 1px solid ${primaryColors.colorDFE5EE};
  display: flex;
  align-items: center;
  justify-content: space-between;
  .count_btn {
    min-width: auto;
    padding: 0 15px;
    @media (max-width: 899px) {
      padding: 0 10px;
    }
  }
  .MuiFormControl-root {
    .MuiInputBase-input {
      text-align: center;
      font-size: 20px;
      font-weight: 400;
      -moz-appearance: textfield;
      color: ${primaryColors?.color919B9B};

      @media (max-width: 899px) {
        font-size: 16px;
        padding: 10px;
      }
      &::-webkit-outer-spin-button,
      &::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }
      &::-webkit-input-placeholder {
        /* Chrome/Opera/Safari */
        color: ${primaryColors?.color919B9B};
        opacity: 1 !important;
      }
      &::-moz-placeholder {
        /* Firefox 19+ */
        color: ${primaryColors?.color919B9B};
        opacity: 1 !important;
      }
      &:-ms-input-placeholder {
        /* IE 10+ */
        color: ${primaryColors?.color919B9B};
        opacity: 1 !important;
      }
      &:-moz-placeholder {
        /* Firefox 18- */
        color: ${primaryColors?.color919B9B};
        opacity: 1 !important;
      }
    }
    fieldset {
      opacity: 0;
    }
  }
`;
