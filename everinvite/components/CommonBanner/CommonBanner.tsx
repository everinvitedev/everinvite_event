import assest from "@/json/assest";
import { CommonBannerWrapper } from "@/styles/StyledComponents/CommonBannerWrapper";
import { Typography } from "@mui/material";
import { Box, Container } from "@mui/system";
import Image from "next/image";

interface commonBannerProps {
  bannerHeadText: string;
  bannerParaText: string;
  isDown?: boolean;
  isUp?: boolean;
  banImg1: string;
  banImg2: string;
  widthSet1?: number;
  widthSet2?: number;
  // imgWidth1 : number;
  // imgWidth2 : number;
}

const CommonBanner = ({
  bannerHeadText,
  bannerParaText,
  isUp,
  isDown,
  banImg1,
  banImg2,
  widthSet1,
  widthSet2
}: commonBannerProps) => {
  return (
    <CommonBannerWrapper isUp={isUp} isDown={isDown}>
      <Image
        src={banImg1}
        alt="bann"
        width={widthSet1 || 218}
        height={308}
        className="banImg1"
      />
      <Image
        src={banImg2}
        alt="bann"
        width={widthSet2 || 205}
        height={308}
        className="banImg2"
      />
      <Image
        src={assest.banSmallImg}
        alt="small"
        width={17}
        height={20}
        className="banSmallImg"
      />
      <Image
        src={assest.banSmallImg2}
        alt="small2"
        width={9}
        height={7}
        className="banSmallImg2"
      />
      <Container fixed>
        <Box className="banText">
          <Typography variant="h1" className="banHead">
            {bannerHeadText}
          </Typography>
          {/* <Typography className="bannerText">{bannerParaText}</Typography> */}
          <Typography
            className="bannerText"
            dangerouslySetInnerHTML={{ __html: bannerParaText }}
          />
        </Box>
      </Container>
    </CommonBannerWrapper>
  );
};

export default CommonBanner;
