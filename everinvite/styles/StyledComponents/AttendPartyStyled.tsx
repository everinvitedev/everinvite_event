import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const AttendPartyStyled = styled(Box)`
  padding: 95px 0;
  position: relative;
  &.preview_section {
    padding: 20px 0;
    .attend_inner_card {
      padding: 60px 0 0;
    }
  }
  @media (max-width: 1199px) {
    padding: 60px 0;
  }
  @media (max-width: 899px) {
    padding: 40px 0;
  }
  @media (max-width: 599px) {
    padding: 32px 0;
  }
  &.cmn_gap_btm {
    padding-bottom: 0 !important;
  }
  &.cmn_gap_top {
    padding-top: 0 !important;
  }
  .flower_abs_outer {
    position: absolute;
    left: 0;
    bottom: 120px;
    img {
      height: auto;
    }
  }
  .responseUpdateBox {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    .title_text {
      color: ${primaryColors.color198C8C};
      font-weight: 600;
      font-size: 28px;
      line-height: 1.1;
      margin-bottom: 15px;
      @media (max-width: 1199px) {
        font-size: 22px;
      }
      @media (max-width: 599px) {
        font-size: 18px;
      }
    }
  }
  .copy_box {
    display: flex;
    align-items: center;
    background-color: ${({ theme }) => theme.palette.common.white};
    border-radius: 20px;
    padding: 14px 20px;
    justify-content: space-between;
    p {
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 1;
      line-clamp: 1;
      -webkit-box-orient: vertical;
      margin-right: 10px;
    }
    .copy_btn {
      border-radius: 12px;
      padding: 8px;
      min-width: auto;
    }
  }
  .copy_heading {
    margin-bottom: 20px;
    .copy_link_text {
      font-weight: 600;
      font-size: 16px;
      margin-bottom: 15px;
    }
  }
  .attend_inner_card {
    padding: 80px 100px;
    border-radius: 30px;
    background-color: ${primaryColors.colorE5F2F2};
    position: relative;

    @media (max-width: 1299px) {
      padding: 60px 80px;
    }
    @media (max-width: 1199px) {
      padding: 30px 24px;
      border-radius: 20px;
    }
    @media (max-width: 599px) {
      padding: 40px 16px 20px;
      border-radius: 10px;
    }
    .abs_flower_img {
      position: absolute;
      &.flower_1 {
        top: 80px;
        left: 80px;

        @media (max-width: 1199px) {
          top: 10px;
          left: 10px;
        }
        @media (max-width: 599px) {
          width: 24px;
          img {
            width: 100%;
            height: auto;
          }
        }
      }
      &.flower_2 {
        right: 80px;
        top: 110px;
        @media (max-width: 1199px) {
          top: 10px;
          right: 10px;
        }
        @media (max-width: 599px) {
          width: 24px;
          img {
            width: 100%;
            height: auto;
          }
        }
      }
    }
    .heading_wrap {
      text-align: center;
      max-width: 550px;
      margin: 0 auto 30px;
    }
    .event_info {
      margin: 0 0 40px;

      @media (max-width: 599px) {
        margin: 0 0 20px;
      }
      .detail_card {
        border-radius: 12px;
        background-color: ${primaryColors.colorF4FCFC};
        text-align: center;
        padding: 24px;
        height: 100%;
        @media (max-width: 1199px) {
          padding: 20px;
          border-radius: 10px;
        }
        @media (max-width: 599px) {
          padding: 16px 12px;
          border-radius: 8px;
        }
        .sub_text {
          font-weight: 300;
          font-size: 20px;
          color: ${primaryColors.primary};
          margin: 0 0 5px;

          @media (max-width: 1199px) {
            font-size: 18px;
          }
          @media (max-width: 599px) {
            font-size: 16px;
          }
        }
        .title_text {
          color: ${primaryColors.color198C8C};
          font-weight: 600;
          font-size: 28px;
          line-height: 1.1;
          margin-bottom: 5px;
          @media (max-width: 1199px) {
            font-size: 22px;
          }
          @media (max-width: 599px) {
            font-size: 18px;
          }
        }
        .btm_text {
          font-size: 20px;
          font-weight: 300;
          color: ${primaryColors.primary};
          @media (max-width: 1199px) {
            font-size: 18px;
          }
          @media (max-width: 599px) {
            font-size: 16px;
          }
        }
      }
    }
    .btn_wrap {
      @media (max-width: 479px) {
        flex-wrap: wrap;
      }
      button {
        text-transform: none;
        @media (max-width: 899px) {
          min-width: auto;
          padding: 14px 32px;
          height: 50px;
        }

        @media (max-width: 479px) {
          width: 100%;
          margin: 4px 0;
        }
      }
    }
  }
`;
