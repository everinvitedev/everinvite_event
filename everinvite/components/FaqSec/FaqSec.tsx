import assest from "@/json/assest";
import { FaqSecWrapper } from "@/styles/StyledComponents/FaqSecWrapper";
import { Typography } from "@mui/material";
import { Box, Container } from "@mui/system";
import Image from "next/image";

const FaqSec = () => {
  return (
    <FaqSecWrapper className="cmn_gap cmn_gap_btm">
      <Image
        src={assest.faqRgtImg}
        alt="faqaimg"
        width={31}
        height={34}
        className="img2"
      />
      <Container fixed>
        <Box className="faqHead">
          <Typography variant="h2" className="faqHeadTxt">
            Frequently Asked Questions
          </Typography>
          <Typography className="faqParatxt">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
            commodo at sit mi sed gravida et imperdiet sagittis euismod tortor
            fringilla amet.
          </Typography>
        </Box>
      </Container>
    </FaqSecWrapper>
  );
};

export default FaqSec;
