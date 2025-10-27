import CommonBanner from "@/components/CommonBanner/CommonBanner";
import { useGetFaqList } from "@/hooks/react-query/react-hooks/faq.hook";
import assest from "@/json/assest";
import Wrapper from "@/layout/wrapper/Wrapper";

import { FaqSecWrapper } from "@/styles/StyledComponents/FaqSecWrapper";
import { Typography } from "@mui/material";
import { Box, Container } from "@mui/system";
import Image from "next/image";
import { useMemo, useState } from "react";

import { CommonAccordianWrapper } from "@/styles/StyledComponents/CommonAccordianWrapper";
import MinusIconRef from "@/ui/Icons/MinusIconRef";
import PlusIcon from "@/ui/Icons/PlusIcon";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import FaqSkeleton from "skeleton/faq-skeleton";
import { pageTabMock } from "@/json/mock/page-tab-description.mock";
import { getFaqList } from "@/api/functions/user.api";

const Faq = () => {
  const [expanded, setExpanded] = useState<string | false>("panel1");

  const {
    data: {
      // header_description,
      // // header_image,
      // header_title,
      // section_1_description,
      // // section_1_image,
      // section_1_title,
      // // section_2_description,
      // // section_2_title,
      // // slug,
      // // status,
      // // updatedAt,
      // // _id,
      // features,
      faqList,
      faqDetails
    } = {},
    isLoading
  } = useGetFaqList();

  const selectedRaqHandler = (_accordian: string) =>
    setExpanded((prev) => (prev == _accordian ? "" : _accordian || ""));

  const faqListRender = useMemo(
    () =>
      !!faqList &&
      faqList?.docs?.length > 0 &&
      faqList?.docs?.map((data: any, index: number) => (
        <Accordion
          expanded={expanded === (data?.question?.trim()?.toLowerCase() || "")}
          onChange={() => {
            selectedRaqHandler(
              data?.question ? data?.question?.trim()?.toLowerCase() : ""
            );
          }}
          key={`faq_${index + 1}`}
        >
          <AccordionSummary
            expandIcon={
              expanded === (data?.question?.trim()?.toLowerCase() || "") ? (
                <MinusIconRef />
              ) : (
                <PlusIcon />
              )
            }
            aria-controls={`${
              data?.question?.trim()?.toLowerCase() || ""
            }a-content`}
            id={`${data?.question?.trim()?.toLowerCase() || ""}a-header`}
          >
            <Typography variant="h5">{data?.question || ""}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography
              dangerouslySetInnerHTML={{ __html: data?.answer || "" }}
            />
          </AccordionDetails>
        </Accordion>
      )),
    [faqList, expanded]
  );
  const {
    // header_image,
    header_title,
    header_description,
    title,
    description
  }: any = useMemo(
    () =>
      !!faqDetails && Object.keys(faqDetails || {}).length > 0
        ? { ...faqDetails }
        : {},
    [faqDetails]
  );
  console.log(isLoading);

  return !isLoading ? (
    <Wrapper
      pageName={pageTabMock.faq.name}
      pageDescription={pageTabMock.faq.description}
    >
      <CommonBanner
        bannerHeadText={header_title || "FAQ"}
        bannerParaText={
          header_description ||
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. "
        }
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
          <Box className="faqHead">
            {!!title && (
              <Typography variant="h2" className="faqHeadTxt">
                {title}
              </Typography>
            )}
            {!!description && (
              <Typography
                className="faqParatxt"
                dangerouslySetInnerHTML={{
                  __html: description || ""
                }}
              />
            )}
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
        <Container fixed>{faqListRender}</Container>
      </CommonAccordianWrapper>
    </Wrapper>
  ) : (
    <FaqSkeleton />
  );
};

export default Faq;


export const getServerSideProps = async () => {
  try {
    const response = await getFaqList();
    const data = response?.data?.data?.faqDetails || {};

    console.log(
      "FAQ getServerSideProps===============================>",
      data
    );

    return {
      props: {
        data: { seo_details: data }
      }
    };
  } catch (error) {
    console.log(error);

    return {
      props: {
        data: null,
        error: "Failed to load about us."
      }
    };
  }
};