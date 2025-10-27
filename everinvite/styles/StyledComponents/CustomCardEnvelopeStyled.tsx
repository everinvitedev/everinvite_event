import assest from "@/json/assest";
import { Box, styled } from "@mui/material";

export const CustomEnvelopeCardStyled = styled(Box)`
  /* width: 100%;
  max-width: 34vw; */
  display: table;
  margin: 0 auto;
  position: relative;
  @media (max-width: 1199px) {
    max-width: 350px;
    line-height: 0;
  }
  .custom_card_main {
    /* height: 66vh; */
    position: relative;
    z-index: 2;
    line-height: 0;
    @media (max-width: 1199px) {
      height: auto;
    }
    img {
      width: auto;
      height: auto;
      object-fit: contain;
      max-height: calc(100vh - 220px);
      max-width: 100%;
      &.custom_cardBack {
        z-index: 2;
        height: 100%;
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        max-width: 100%;
        -webkit-mask-image: url(${assest?.custom_bgNewImg});
        mask-image: url(${assest?.custom_bgNewImg});
        -webkit-mask-size: 100% 100%;
        mask-size: 100% 100%;
        -webkit-mask-repeat: no-repeat;
        mask-repeat: no-repeat;
        mask-type: alpha;
        object-position: top;
        object-fit: cover;
        mask-position: 1px 0px;
      }
    }
  }
  .custom_card_bg {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    max-height: 98%;
    z-index: 1;
    height: 100%;

    /* display: table; */

    .sample_canvasWrapper {
      height: 100%;
      .canvas-container {
        height: 100% !important;
        box-shadow: 19px 5px 40px 0 rgba(15, 60, 60, 0.3);
        border-radius: 12px;
        overflow: hidden;
        width: 100% !important;
        canvas {
          width: 100% !important;
          height: 100% !important;
        }
      }
    }
    @media (max-width: 1199px) {
      width: 80%;
      max-height: 90%;
    }
    img {
      border-radius: 12px;
      width: 100%;
      height: 100%;
      object-fit: cover;
      box-shadow: 19px 5px 40px 0 rgba(15, 60, 60, 0.3);
    }
    video {
      border-radius: 12px;
      width: 100%;
      height: 100%;
      object-fit: cover;
      box-shadow: 19px 5px 40px 0 rgba(15, 60, 60, 0.3);
    }
  }
  .custom_badge {
    position: absolute;
    /* bottom: 20vh; */
    left: 50%;
    transform: translateX(-50%);
    z-index: 3;
    /* width: 12vh;
    height: auto;
    bottom: 20%; */

    width: auto;
    height: auto;
    bottom: 24%;
    display: flex;
    align-items: center;
    justify-content: center;
    @media (max-width: 599px) {
      /* width: 8vh; */
      /* transform: translateX(-50%); */
    }
    img {
      /* width: 100%;
      height: 100%; */
      width: auto;
      height: auto;
      max-height: 8vh;
      object-fit: contain;
    }
  }
`;
