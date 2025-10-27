import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { CustomEnvelopeCardStyled } from "@/styles/StyledComponents/CustomCardEnvelopeStyled";
import { Box } from "@mui/material";
import Image from "next/image";
import { useMemo } from "react";

const CustomCardEnvelope = () => {
  const { greetingCard }: any = useAppSelector((s) => s.cardsSlice);
  const {
    envelope_img,
    envelope_liner,
    envelope_seal
  } = useMemo(() => {
    if (
      !!greetingCard &&
      !!greetingCard?.cardDetails &&
      !!greetingCard?.cardDetails.initial
    ) {
      const {
        envelope_img,
        envelope_liner,
        envelope_seal
      } = greetingCard?.cardDetails.initial || {};
      return {
        envelope_img,
        envelope_liner,
        envelope_seal
      };
    } else {
      return {
        envelope_img: "",
        envelope_liner: "",
        envelope_seal: ""
      };
    }
  }, [greetingCard]);
  console.log("greetingCard-------------------------------", greetingCard);

  return (
    <CustomEnvelopeCardStyled>
      <Box className="custom_card_main">
        <Image src={envelope_img} alt="" width={1521} height={1604} />
        <Image
          className="custom_cardBack"
          src={envelope_liner}
          alt=""
          width={1521}
          height={1604}
        />
      </Box>
      <Box className="custom_card_bg">
        <Image
          src={assest.custom_card_bg_img}
          alt=""
          width={1375}
          height={1532}
        />
      </Box>
      <Box className="custom_badge">
        <Image src={envelope_seal} alt="" width={111} height={112} />
      </Box>
    </CustomEnvelopeCardStyled>
  );
};

export default CustomCardEnvelope;
