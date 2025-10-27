import assest from "@/json/assest";
import { primaryColors } from "@/themes/_muiPalette";
import styled from "@emotion/styled";
import { Box } from "@mui/system";

export const CommonBannerWrapper = styled(Box, {
  shouldForwardProp: (props) => props !== "isUp" && props !== "isDown"
})<{ isUp: boolean | undefined; isDown: boolean | undefined }>`
  background: ${primaryColors.colorE5F2F2};
  text-align: center;
  overflow: hidden;
  position: relative;
  padding: 79px 0;
  @media (max-width: 899px) {
    padding: 60px 0;
  }
  @media (max-width: 599px) {
    padding: 50px 0;
  }
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    background-image: url(${assest.BannerGrid});
    opacity: 0.07;
    width: 100%;
    height: 100%;
    z-index: 1;
  }
  .banImg1 {
    position: absolute;
    top: ${({ isUp }) => (isUp ? 0 : "auto")};
    bottom: ${({ isDown }) => (isDown ? 0 : "auto")};
    left: 0%;
    z-index: 2;
    height: auto;

    @media (max-width: 1199px) {
      width: 30%;
    }
  }
  .banImg2 {
    position: absolute;
    top: ${({ isUp }) => (isUp ? 0 : "auto")};
    bottom: ${({ isDown }) => (isDown ? 0 : "auto")};
    right: 0%;
    z-index: 2;
    height: auto;
    @media (max-width: 1199px) {
      width: 30%;
    }
  }
  .banSmallImg {
    position: absolute;
    top: 18%;
    left: 22%;
    z-index: 2;

    @media (max-width: 1199px) {
      top: 10px;
    }
  }

  .banSmallImg2 {
    position: absolute;
    top: 69px;
    top: 20%;
    right: 24%;
    z-index: 2;
  }
  .banText {
    position: relative;
    z-index: 3;
    .banHead {
      padding-bottom: 4px;
      text-align: center;
    }
    .bannerText {
      max-width: 455px;
      color: ${primaryColors.primary};
      margin: 0 auto;
      text-align: center;
    }
  }
`;
