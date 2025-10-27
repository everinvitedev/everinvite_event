import assest from "@/json/assest";
import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const PreviewQuestionaryStyled = styled(Box)`
  padding: 95px 0;
  position: relative;
  &.question_section {
    padding: 0 0 30px;
  }
  @media (max-width: 1199px) {
    padding: 60px 0;
  }
  @media (max-width: 899px) {
    padding: 40px 0;
  }
  @media (max-width: 599px) {
    padding: 30px 0;
  }
 
  .flower_img {
    position: absolute;
    &.img3 {
      top: 40%;
      right: 0;
      @media (max-width: 1199px) {
        top: 0px;
      }
    }
    &.img1 {
      top: 0;
      left: 0;
      @media (max-width: 1199px) {
        top: -30px;
      }
    }
    &.img2 {
      top: 36%;
      left: -100px;
      @media (max-width: 1199px) {
        top: 24%;
        left: -10px;
      }
    }
  }
  &.cmn_gap_btm {
    padding-bottom: 0 !important;
  }
  &.cmn_gap_top {
    padding-top: 0 !important;
  }

  .preview_quest_inner {
    position: relative;
    .heading_wrap {
      text-align: center;
      max-width: 550px;
      margin: 0 auto 30px;
    }

    .form_wrap {
      .form_group {
        margin: 0 0 45px;

        @media (max-width: 1199px) {
          margin: 0 0 30px;
        }
        @media (max-width: 599px) {
          margin: 0 0 20px;
        }
        .label_title {
          font-weight: 600;
          font-size: 28px;
          color: ${primaryColors.primary1};
          margin: 0 0 25px;
          @media (max-width: 899px) {
            font-size: 24px;
          }
          @media (max-width: 599px) {
            font-size: 20px;
            margin: 0 0 16px;
          }
        }

        .food_type_radio_group {
          flex-direction: row;
          margin: 0 -8px;
          @media (max-width: 1199px) {
            margin: 0 -4px;
            flex-wrap: wrap;
          }
          .form_label_wrap {
            padding: 0 8px;
            width: calc(100% / 3);
            margin: 10px 0;

            @media (max-width: 1199px) {
              padding: 0 4px;
            }

            @media (max-width: 899px) {
              width: 100%;
              margin: 0 0 8px;
            }
            .MuiFormControlLabel-root {
              width: 100%;
              border-radius: 12px;
              background-color: ${primaryColors.colorF4FCFC};
              padding: 28px 20px;
              position: relative;
              @media (max-width: 1199px) {
                padding: 16px 12px;
                border-radius: 10px;
              }
              .MuiFormControlLabel-label {
                font-size: 20px;
                font-weight: 400;
                color: ${primaryColors.primary};
                padding-left: 35px;
                position: relative;

                @media (max-width: 1199px) {
                  font-size: 14px;
                  padding-left: 30px;
                }
                &:before {
                  content: "";
                  left: 0;
                  top: 50%;
                  transform: translateY(-50%);
                  position: absolute;
                  width: 22px;
                  height: 22px;
                  border-radius: 50%;
                  border: 1px solid ${primaryColors.color919B9B};
                }
              }
              .MuiRadio-root {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                opacity: 0;
                z-index: 1;
                &.Mui-checked {
                  + .MuiFormControlLabel-label {
                    &::before {
                      border-color: transparent;
                      background: url(${assest.radioCheckedIcon}) no-repeat 0 0;
                      background-size: 100%;
                    }
                  }
                }
              }
            }
          }
        }
        .member_count_wrap {
        }

        .textarea_group {
          textarea {
            padding-left: 10px;
          }
        }
      }
      .gift_ref_box {
        margin: 0 0 45px;
        @media (max-width: 599px) {
          margin: 0 0 24px;
        }
      }
      .submit_btn {
        text-transform: none;
      }
    }
  }
`;
