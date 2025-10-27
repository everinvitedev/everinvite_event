import CommonBanner from "@/components/CommonBanner/CommonBanner";
import assest from "@/json/assest";
import Wrapper from "@/layout/wrapper/Wrapper";

import { FaqSecWrapper } from "@/styles/StyledComponents/FaqSecWrapper";
import { Skeleton } from "@mui/material";
import { Box, Container } from "@mui/system";
import Image from "next/image";

import { CommonAccordianWrapper } from "@/styles/StyledComponents/CommonAccordianWrapper";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";

const FaqSkeleton = () => {
  return (
    <Wrapper pageName="FAQ">
      <CommonBanner
        bannerHeadText=""
        bannerParaText=""
        banImg1={assest.banimg1}
        banImg2={assest.banImg2}
        widthSet1={320}
        widthSet2={340}
        isUp
      />

      <FaqSecWrapper className="cmn_gap cmn_gap_btm">
        <Image
          src={assest.faqRgtImg}
          alt="faqaimg"
          width={31}
          height={34}
          className="img2"
        />
        <Container fixed>
          <Box
            className="faqHead"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column"
            }}
          >
            <Skeleton variant="text" width="40%" height={50} />
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="50%" />
          </Box>
        </Container>
      </FaqSecWrapper>
      <CommonAccordianWrapper className="cmn_gap cmn_gap_top">
        <Image
          src={assest.ftrImg1}
          alt="img1"
          width={27}
          height={25}
          className="img1"
        />
        <Image
          src={assest.faqImg3}
          alt="img1"
          width={90}
          height={140}
          className="img2"
        />
        <Container fixed>
          <Accordion expanded={false}>
            <AccordionSummary>
              <Skeleton variant="text" width="60%" />
            </AccordionSummary>
          </Accordion>
          <Accordion expanded={false}>
            <AccordionSummary>
              <Skeleton variant="text" width="60%" />
            </AccordionSummary>
          </Accordion>
          <Accordion expanded={false}>
            <AccordionSummary>
              <Skeleton variant="text" width="60%" />
            </AccordionSummary>
          </Accordion>
        </Container>
      </CommonAccordianWrapper>
    </Wrapper>
  );
};

export default FaqSkeleton;
