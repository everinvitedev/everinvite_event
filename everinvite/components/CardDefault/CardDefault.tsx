import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { Box } from "@mui/material";
import Image from "next/image";
import { useMemo } from "react";

interface CardDefaultInterface {
  frontCard: string;
  backCard: string;
  customClass?: string | boolean;
}
function CardDefault({
  frontCard,
  backCard,
  customClass
}: CardDefaultInterface) {
  const { greetingCard }: any = useAppSelector((s) => s.cardsSlice);
  const {
    envelope_stamp,
    envelope_img,
    envelope_color,
    envelope_liner,
    background
  } = useMemo(() => {
    if (
      !!greetingCard &&
      !!greetingCard?.cardDetails &&
      !!greetingCard?.cardDetails.initial
    ) {
      const {
        envelope_stamp,
        envelope_img,
        envelope_color,
        envelope_liner,
        background
      } = greetingCard?.cardDetails.initial || {};
      return {
        envelope_stamp,
        envelope_img,
        envelope_color,
        envelope_liner,
        background
      };
    } else {
      return {
        envelope_stamp: "",
        envelope_img: "",
        envelope_color: "",
        envelope_liner: "",
        background: ""
      };
    }
  }, [greetingCard]);
  console.log("background===========================", background);

  return (
    <CardDesignStyled>
      <Box
        className={
          customClass ? `flipCardDesignOtr ${customClass}` : "flipCardDesignOtr"
        }
      >
        <Box className="flipCardDesign">
          <Box className="cardDesignOuter">
            <Box className="frontcardDesign">
              <Box className="frontWrappHead">
                <Box className="frontWrappHeadMain">
                  <Image
                    src={frontCard}
                    width={2423}
                    height={2600}
                    alt="no image"
                  />
                </Box>
              </Box>
            </Box>

            <Box className="backcardDesign">
              {/* <Image src={backCard} width={2403} height={2484} alt="no image" /> */}
              <Image
                src={process.env.NEXT_APP_BASE_URL + "/uploads/envelope/" + envelope_img}
                width={2403}
                height={2484}
                alt="no image"
              />
              <Image
                className="custom_cardBack"
                src={process.env.NEXT_APP_BASE_URL + "/uploads/liner/" + envelope_liner?.liner_image}
                alt=""
                width={1521}
                height={1604}
              />
            </Box>
          </Box>
        </Box>
        {/* <FlowCommonButton
          btnText="Greeting Card (Optional)"
          ButtonSize={ButtonSize.LARGE}
          customClass="thankYoubtnDwn"
        /> */}
      </Box>
    </CardDesignStyled>
  );
}

export default CardDefault;
