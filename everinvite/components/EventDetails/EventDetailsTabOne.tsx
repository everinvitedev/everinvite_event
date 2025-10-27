import { eventDetailsAttendList } from "@/json/mock/EventDetailsAll.mock";
import { EventsDetailsStyled } from "@/styles/StyledComponents/EventsDetailsStyled";
import { Box, Table, TableBody, TableContainer } from "@mui/material";
import { useRouter } from "next/router";
import CustomPagination from "../CustomPagination/CustomPagination";
import EventDetailsCard from "../EventDetailsCard/EventDetailsCard";

function EventDetailsTabOne() {
  const router = useRouter();

  return (
    <EventsDetailsStyled>
      <Box className="eventDetailsCmnt">
        <TableContainer>
          <Table aria-label="simple table">
            <TableBody>
              {eventDetailsAttendList.map((item, index) => (
                <EventDetailsCard
                  ViewDetailsClick={() =>
                    router.push("/dashboard/active-event-details-QA/")
                  }
                  key={`eventDetailsCard_${index + 1}`}
                  {...item}
                />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomPagination count={3} color="primary" variant="outlined" />
      </Box>
    </EventsDetailsStyled>
  );
}

export default EventDetailsTabOne;
