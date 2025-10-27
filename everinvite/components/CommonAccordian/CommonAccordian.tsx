import assest from "@/json/assest";
import { CommonAccordianWrapper } from "@/styles/StyledComponents/CommonAccordianWrapper";
import MinusIconRef from "@/ui/Icons/MinusIconRef";
import PlusIcon from "@/ui/Icons/PlusIcon";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import { Container } from "@mui/system";
import Image from "next/image";
import * as React from "react";

const AccordianList = [
  {
    title: "What are the benefits of joining the Workplace network?",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
  },
  {
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit?",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
  },
  {
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit?",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
  },
  {
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit?",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
  }
];

export default function CommonAccordian() {
  const [expanded, setExpanded] = React.useState<string | false>(false);

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  return (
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
        {AccordianList.map((data, index) => (
          <Accordion
            expanded={expanded === `panel${index + 1}`}
            onChange={handleChange(`panel${index + 1}`)}
            key={`acc_${index + 1}`}
          >
            <AccordionSummary
              expandIcon={
                expanded === `panel${index + 1}` ? (
                  <MinusIconRef />
                ) : (
                  <PlusIcon />
                )
              }
              aria-controls={`panel${index + 1}a-content`}
              id={`panel${index + 1}a-header`}
            >
              <Typography variant="h5">{data.title}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>{data.content}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </CommonAccordianWrapper>
  );
}
