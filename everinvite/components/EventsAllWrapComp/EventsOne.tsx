import { activeEventsList } from "@/json/mock/EventDetailsAll.mock";
import { Box } from "@mui/material";
import { useRouter } from "next/router";
import EventCard from "../EventCard/EventCard";

function EventsOne() {
  const router = useRouter();

  return (
    <Box className="eventWrapperBoxs">
      {activeEventsList.map((item, index) => (
        <EventCard
          detailsClick={() => router.push("/dashboard/active-event-details/")}
          anchorLink="/dashboard/active-event-details/"
          key={`eventCardNew_${index + 1}`}
          {...item}
        />
      ))}
    </Box>
  );
}

export default EventsOne;
