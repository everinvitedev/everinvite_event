import assest from "@/json/assest";
import { primaryColors } from "@/themes/_muiPalette";
import styled from "@emotion/styled";
import { Box, Container } from "@mui/system";
import Image from "next/image";

export const AddSecWrapper = styled(Box)`
  position: relative;
  .btmImg1 {
    position: absolute;
    left: 0;
    z-index: -1;

    @media (max-width: 899px) {
      width: 60px;
      bottom: 0;
    }
  }

  .btmImg2 {
    position: absolute;
    right: 0;
    right: 2%;
    top: 40%;
    z-index: -1;
    @media (max-width: 899px) {
      width: 30px;
      bottom: 0;
      top: 0;
    }
  }
  .backColor {
    background-color: ${primaryColors.colorEDEDF3};
    border-radius: 30px;

    @media (max-width: 899px) {
      border-radius: 20px;
    }
    @media (max-width: 599px) {
      border-radius: 12px;
    }
    .addImg {
      max-width: 664px;
      margin: 0 auto;
      padding: 32px 0;
      @media (max-width: 899px) {
        padding: 20px 0;
      }

      @media (max-width: 599px) {
        padding: 16px 0;
      }
    }
  }
`;
const AddSec = () => {
  return (
    <AddSecWrapper className="cmn_gap">
      <Image
        src={assest.aboutBtmImg1}
        alt="btmImg"
        width={106}
        height={139}
        className="btmImg1"
      />
      <Image
        src={assest.aboutUsBtmImg2}
        alt="btmImg"
        width={60}
        height={62}
        className="btmImg2"
      />
      <Container fixed>
        <Box className="backColor">
          <figure className="addImg">
            <Image src={assest.addImg} alt="addImg" width={664} height={170} />
          </figure>
        </Box>
      </Container>
    </AddSecWrapper>
  );
};

export default AddSec;
