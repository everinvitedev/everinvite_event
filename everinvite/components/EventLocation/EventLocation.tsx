import assest from "@/json/assest";
import { EventLocationStyled } from "@/styles/StyledComponents/EventLocationStyled";
import { Box, Typography } from "@mui/material";
import Image from "next/image";

const EventLocation = () => {
  return (
    <EventLocationStyled>
      <Typography variant="h2" className="title">
        Event Location
      </Typography>
      <Box className="map_box">
        <Image src={assest.map_img} alt="" width={1155} height={504} />
      </Box>
    </EventLocationStyled>
  );
};

export default EventLocation;
