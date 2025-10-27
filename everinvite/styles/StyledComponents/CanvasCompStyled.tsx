import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const CanvasCompStyled = styled(Box)`
  /* max-height: 520px; */
  /* height: 65vh;
  max-width: 65vh; */
  height: 72vh;
  max-width: 70vh;
  /* padding: 50px 0; */
  padding: 10.5vh 0;
  width: 100%;
  position: relative;
  /* @media (max-width: 1399px) {
    padding: 40px 0;
  } */
  @media (max-width: 1199px) {
    padding: 5.5vh 0;
    height: 54vh;
    max-width: 60vh;
  }
  .canvas_bg {
    position: absolute;
    width: calc(100% - 18vh);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    height: 100%;
    border-radius: 12px;
    z-index: 1;
    overflow: hidden;
    box-shadow: 19px 5px 40px 0 rgba(15, 60, 60, 0.3);
    @media (max-width: 1399px) {
      width: calc(100% - 100px);
    }
    img,
    video {
      height: 100%;
      width: 100%;
      object-fit: cover;
    }
  }
  .cab_sub_box {
    position: absolute;
    right: 16px;
    top: 60px;
    z-index: 3;
    width: 80px;
    height: 60px;
    &.stampsc {
      top: 16px;
      @media (max-width: 599px) {
        right: 10px;
        top: 10px;
        width: 70px;
        height: 50px;
      }
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 10px;
    }
  }
  .canvas_easel {
    height: 100%;
    /* background-color: ${primaryColors.colorE5E6A0}; */
    border-radius: 12px;
    box-shadow: 19px 5px 40px 0 rgba(15, 60, 60, 0.3);
    position: relative;
    z-index: 2;
    .sample-canvas {
      height: 100%;
      .canvas-container {
        width: 100% !important;
        height: 100% !important;
        canvas {
          width: 100% !important;
          height: 100% !important;
          border-radius: 12px;
        }
      }
    }
  }
`;
