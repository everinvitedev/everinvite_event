import { guestCommentList } from "@/json/mock/EventDetailsAll.mock";
import { EventsDetailsStyled } from "@/styles/StyledComponents/EventsDetailsStyled";
import { Box, Typography } from "@mui/material";
import Image from "next/image";

function EventDetailsTabThree() {
  return (
    <EventsDetailsStyled>
      <Box className="eventGuestDtls">
        {guestCommentList.map((item, index) => (
          <Box
            className="eventGuestDtlsInr"
            key={`guestCommentList_${index + 1}`}
          >
            <figure className="main_img">
              <Image src={item?.image} width={48} height={48} alt="no image" />
            </figure>
            <Box className="eventGuestRights">
              <Typography variant="h5" className="gusetName">
                {item?.name}
              </Typography>
              <Box className="eventDetailsPara">
                <Typography variant="body1">{item?.text}</Typography>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </EventsDetailsStyled>
  );
}

export default EventDetailsTabThree;
