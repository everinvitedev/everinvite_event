/* eslint-disable react/jsx-no-undef */
import assest from "@/json/assest";
import { DashboardEventsStyled } from "@/styles/StyledComponents/DashboardEventsStyled";
import { Box, Chip, Stack, Typography } from "@mui/material";
import Image from "next/image";

export interface OrderHistoryCardProp {
    chipText?:string;
}

const OrderHistoryCard = ({chipText}:OrderHistoryCardProp) => {
  return (
    <DashboardEventsStyled>
      <Box className="EventCardWrppr">
        <Box className="EventCardFigr">
          <figure className="main_img">
            <Image
              src={assest?.eventActiveImg1}
              width={66}
              height={95}
              alt="no image"
            />
          </figure>
        </Box>
        <Box className="EventCardCntnts">
          <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Chip label={chipText} />
          <Typography className="priceText">
            $20
          </Typography>
          </Stack>
          <Typography variant="h5" className="eventHead">
            Weddings
          </Typography>
          <Typography>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt,
            dignissimos est illo distinctio ab quaerat.
          </Typography>
        </Box>
      </Box>
    </DashboardEventsStyled>
  );
};

export default OrderHistoryCard;
