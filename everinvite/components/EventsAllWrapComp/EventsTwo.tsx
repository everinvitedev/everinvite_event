import { closeEventsList } from "@/json/mock/EventDetailsAll.mock";
import { Box } from "@mui/material";
import { useRouter } from "next/router";
import EventCard from "../EventCard/EventCard";

function EventsTwo() {
  const router = useRouter();

  return (
    <Box className="eventWrapperBoxs">
      {closeEventsList.map((item, index) => (
        <EventCard
          detailsClick={() => router.push("/dashboard/close-event-details/")}
          anchorLink="/dashboard/close-event-details/"
          attendListed
          key={`eventCard_${index + 1}`}
          {...item}
        />
      ))}
    </Box>
  );
}

export default EventsTwo;
