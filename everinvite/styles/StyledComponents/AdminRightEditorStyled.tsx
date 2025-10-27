import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const AdminRightEditorStyled = styled(Box)`
  background-color: ${primaryColors.white};
  box-shadow: 0 12px 78px 0 rgba(149, 192, 192, 0.06);
  border-radius: 12px;
  padding: 40px 0;
  /* height: calc(100vh - 170px); */
  height: calc(100vh - 240px);
  @media (max-width: 1199px) {
    padding: 20px 0;
    /* height: calc(100vh - 172px); */
    border-radius: 0;
  }

  .invitation_right_editor_wrap {
    padding: 0 30px;
    height: 100%;
    overflow: auto;
    @media (max-width: 1199px) {
      padding: 0 20px;
    }
    .invitation_inner_wrap {
      .form_group {
        margin: 0 0 15px;
        .top_label {
          margin: 0 0 10px;
          .label_text {
            color: ${primaryColors.primary};
            font-size: 16px;
            font-weight: 500;
          }
          .clear_btn {
            padding: 0;
            min-width: auto;
            font-size: 12px;
            font-weight: 500;
            color: ${primaryColors.color198C8C};
            text-transform: none;
            background: transparent !important;
            &:hover {
              color: ${primaryColors.primary};
            }
          }
        }

        .input_single {
          &.select_single {
            .MuiInputBase-root {
              padding: 15px 12.5px;
            }
            .MuiSelect-select {
              color: ${primaryColors.color919B9B};
              font-size: 16px;
              font-weight: 300;
            }
          }
          &.text_size_single {
            border-radius: 8px;
            padding: 13px 15px;
            border: 1px solid ${primaryColors.colorDFE5EE};
          }

          &.text_color_single {
            border-radius: 8px;
            padding: 20px 15px;
            border: 1px solid ${primaryColors.colorDFE5EE};
            .color_pick_btn {
              padding: 0;
              width: auto;
              min-width: auto;
              background: transparent !important;
            }
            .text_color_input_div {
              margin: 0 0 20px;
              .MuiFormControl-root {
                .MuiInputBase-root {
                  min-height: 35px;
                }
                .MuiInputBase-input {
                  padding: 0;
                  text-align: center;
                  color: ${primaryColors.primary};
                  font-size: 12px;
                  font-weight: 400;
                }
              }
            }

            .color_pallete {
              margin: 0 -5px;
              display: flex;
              flex-wrap: wrap;
              max-height: 150px;
              overflow: auto;
              padding-right: 12px;
              li {
                padding: 0 5px;
                margin: 5px 0;
                width: calc(100% / 7);
                justify-content: center;

                button {
                  width: 32px;
                  height: 32px;
                  border-radius: 50%;
                  min-width: auto;
                  padding: 0;
                  min-width: 32px;
                  max-width: 100%;
                  aspect-ratio: 1/1;
                  border: 1px solid transparent;

                  &.active {
                    border-color: ${primaryColors.black};
                  }
                }
              }
            }
          }

          &.txt_format_single {
            border-radius: 8px;
            padding: 20px 15px;
            border: 1px solid ${primaryColors.colorDFE5EE};
            .text_size__rad_group {
              margin: 0 0 15px;
              &.text_align__rad_group {
                margin: 0;
                .MuiRadioGroup-root {
                  .MuiFormControlLabel-root {
                    .MuiFormControlLabel-label {
                      width: 39px;
                      height: 39px;
                      border-radius: 50%;
                      padding: 0;
                    }
                  }
                }
              }
              .MuiRadioGroup-root {
                flex-direction: row;
                justify-content: center;
                .MuiFormControlLabel-root {
                  position: relative;
                  margin: 0 5px;
                  .MuiRadio-root {
                    position: absolute;
                    top: 0;
                    left: 0;
                    bottom: 0;
                    right: 0;
                    opacity: 0;
                    z-index: 1;
                    &.Mui-checked {
                      + .MuiFormControlLabel-label {
                        color: ${primaryColors.color198C8C};
                        border-color: ${primaryColors.color198C8C};
                      }
                    }
                  }
                  .MuiFormControlLabel-label {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 32px;
                    padding: 0 20px;
                    border-radius: 35px;
                    border: 1px solid ${primaryColors.primary};
                    font-size: 12px;
                    font-weight: 400;
                    color: ${primaryColors.primary};
                  }
                }
              }
            }
          }
          &.text_for_two_single {
            border-radius: 8px;
            padding: 20px 15px;
            border: 1px solid ${primaryColors.colorDFE5EE};
            .slider_wrap {
              + .MuiChip-root {
                min-width: 55px;
              }
            }
            .lt_spacing_box {
              margin: 0 0 20px;
            }
            .text_for_label {
              font-weight: 300;
              font-size: 15px;
              color: ${primaryColors.color919B9B};
              margin: 0 0 10px;
            }
          }
          .MuiInputBase-root {
            width: 100%;
            border-radius: 8px;
          }
          textarea {
            padding: 10px 0;
            font-weight: 300;
            font-size: 16px;
            &::-webkit-input-placeholder {
              /* Chrome/Opera/Safari */
              color: ${primaryColors.color919B9B};
            }

            &::-moz-placeholder {
              /* Firefox 19+ */
              color: ${primaryColors.color919B9B};
            }

            &:-ms-input-placeholder {
              /* IE 10+ */
              color: ${primaryColors.color919B9B};
            }

            &:-moz-placeholder {
              /* Firefox 18- */
              color: ${primaryColors.color919B9B};
            }
          }
          &.disable {
            input,
            .MuiSelect-select,
            .slider_wrap,
            textarea {
              cursor: not-allowed;
            }
          }
        }
      }
    }
  }
`;
