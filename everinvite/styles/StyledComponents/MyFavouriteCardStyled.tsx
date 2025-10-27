import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const MyFavouriteCardStyled = styled(Box)`
  .card_top {
    position: relative;
    /* height: 306px; */
    /* min-height: 306px;
    padding: 25px 10px;
    border-radius: 30px;
    background-color: ${primaryColors.colorEDEDF3}; */
    margin: 0 0 14px;
    line-height: 0;
    @media (max-width: 899px) {
      margin: 0 0 4px;
    }
    .prImageWrappranc {
      display: inline-block;
      width: 100%;
      min-height: 306px;
      padding: 25px 10px;
      border-radius: 30px;
      background-color: ${primaryColors.colorEDEDF3};
      cursor: pointer;
      video {
        display: table;
        margin: 0 auto;
        width: auto;
        height: auto;
        max-width: 100%;
      }
      img,
      video {
        /* box-shadow: 0 0 18px -6px #000; */
        filter: drop-shadow(0 0 6px #000);
        object-fit: contain;
        border-radius: 8px;
        max-height: 244px;
        overflow: hidden;
        width: auto;
        margin: 0 auto;
        display: table;
        @media (max-width: 599px) {
          max-height: 200px;
        }
      }
      @media (max-width: 1199px) {
        padding: 28px 10px 16px 10px;
        border-radius: 20px;
        min-height: 280px;
      }
      @media (max-width: 899px) {
        padding: 30px 8px 12px 8px;
        border-radius: 10px;
        min-height: 250px;
      }
      @media (max-width: 359px) {
        min-height: 200px;
      }
    }
    .spc_icon {
      position: absolute;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      align-items: center;
      justify-content: center;
      padding: 0;
      min-width: auto;
      top: 15px;
      left: 15px;
      background-color: rgba(255, 255, 255, 0.7);
      display: flex;
      z-index: 2;
    }
    .add_to_fav_btn {
      position: absolute;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      align-items: center;
      justify-content: center;
      padding: 0;
      min-width: auto;
      top: 15px;
      right: 15px;
      background-color: rgba(255, 255, 255, 0.7);
    }
    .pr_image {
      max-height: 306px;
      object-fit: contain;
      margin: 0 auto;
      display: table;

      @media (max-width: 899px) {
        max-height: 200px;
      }
      @media (max-width: 359px) {
        max-height: 150px;
      }
    }
  }

  .card_btm {
    text-align: center;
    .pr_title {
      line-height: 1;
      margin-bottom: 2px;
      a {
        font-size: 20px;
        line-height: 1.3;
        font-weight: 400;
        color: ${primaryColors.primary};

        @media (max-width: 899px) {
          font-size: 18px;
        }
        &:hover {
          color: ${primaryColors.primary2};
        }
      }
    }
    p {
      font-weight: 400;
      /* line-clamp-3 */
      overflow: hidden;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
    }
  }
`;
