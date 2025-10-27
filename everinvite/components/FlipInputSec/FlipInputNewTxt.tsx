import assest from "@/json/assest";
import EnvelopesIcon from "@/ui/Icons/EnvelopesIcon";
import EnvelopesIconTop from "@/ui/Icons/EnvelopesIconTop";
import { Box, styled } from "@mui/material";
import Image from "next/image";
import React from "react";

const FlipInputNewTxtStyled = styled(Box)`
  overflow: hidden;
  img {
    max-width: 100%;
    height: auto;
  }
  .envelopCardStyled {
    display: table;
    margin: 0 auto;
    position: relative;
    overflow: hidden;
    /* max-width: 708px; */
  }
  .envelopCardOne {
    height: calc(100vh - 127px);
    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }
  .envelopCardTwo {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    filter: brightness(100);
    transform: rotateX(180deg);
    transform-origin: bottom;
    line-height: 0;
    img {
      width: 100%;
      height: 100%;
      object-position: top;
      object-fit: contain;
    }
  }

  .envelopCardThree {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    img {
      z-index: 2;
      height: 100%;
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      max-width: 100%;
      -webkit-mask-image: url(${assest?.backCardNewTwo});
      mask-image: url(${assest?.backCardNewTwo});
      -webkit-mask-size: 100% 100%;
      mask-size: 100% 100%;
      -webkit-mask-repeat: no-repeat;
      mask-repeat: no-repeat;
      mask-type: alpha;
      object-position: top;
      object-fit: cover;
    }
  }

  .svgIconSc {
    .svgIconScInnr {
      height: calc(100vh - 126px);
      display: flex;
      align-items: flex-end;
      svg {
        width: 100%;
        height: 100%;
      }
      &.scnd {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        .pathOne {
          opacity: 0;
        }
        svg {
          z-index: 2;
          position: relative;
        }
      }
    }
  }

  .envelopCardfloatd {
    position: absolute;
    top: -1px;
    left: 0;
    right: 0;
    width: 80%;
    height: 100%;
    margin: 0 auto;
    transform: translateY(36.4%);
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .svgIconScInnrTop {
    position: absolute;
    top: -1px;
    left: 0;
    right: 0;
    width: 100%;
    transform: rotateX(180deg);
    transform-origin: bottom;
    line-height: 0;
    z-index: 2;
    svg {
      height: auto;
      width: 100%;
      /* path {
        fill: red;
      } */
    }
  }

  .cornerpath {
    fill: white;
  }
`;

function FlipInputNewTxt() {
  return (
    <FlipInputNewTxtStyled>
      <Box className="envelopCardStyled">
        <Box className="svgIconSc">
          <Box className="svgIconScInnrTop">
            <EnvelopesIconTop />
          </Box>
          <Box className="svgIconScInnr">
            <EnvelopesIcon />
          </Box>
          <Box className="svgIconScInnr scnd">
            <EnvelopesIcon />
            <Box className="envelopCardfloatd">
              <Image
                src={assest?.sendingLoveCard}
                width={1838}
                height={2200}
                alt="no image"
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </FlipInputNewTxtStyled>
  );
}

export default FlipInputNewTxt;
