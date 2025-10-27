import { Box, styled } from "@mui/material";

export const InvitationCardPreviewWrapper = styled(Box)`
  .sample_canvasWrapper {
    canvas {
      border-radius: 10px;
    }
  }
  .customVideoFloat {
    &.video-can-float {
      position: absolute;
      width: 100%;
      height: 100%;
      bottom: 0;
      top: 0;
      filter: drop-shadow(9.8195px 2.58408px 20.6726px rgba(15, 60, 60, 0.3))
        drop-shadow(3.1009px 1.55045px 0.516816px rgba(0, 0, 0, 0.19));
      > div {
        height: 100%;
        video {
          height: 100%;
          width: 100%;
          object-fit: cover;
          border-radius: 10px;
        }
      }
    }
  }
`;
