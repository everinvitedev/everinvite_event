import styled from "@emotion/styled";
import { Box } from "@mui/system";

export const AboutUsWrap = styled(Box)`
  position: relative;

  .textPart {
    .headtxt {
      text-transform: capitalize;
      margin-bottom: 20px;
    }
  }
  .smallImg {
    position: absolute;
    left: 45%;
    top: 15%;
    z-index: -1;
    @media (max-width: 1199px) {
      top: 20px;
    }
  }

  .smallImg2 {
    position: absolute;
    left: 5%;
    top: 80%;
    z-index: -1;
    @media (max-width: 1199px) {
      left: 6px;
      top: 56%;
    }
  }

  .textPart {
    max-width: 488px;
  }
  figure {
    width: 100%;
    img {
      width: 100%;
      height: auto;
    }
  }
`;
