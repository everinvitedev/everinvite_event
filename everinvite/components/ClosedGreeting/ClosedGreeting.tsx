import { Box, Grid, styled } from "@mui/material";
import React from "react";
import { closeGreetingList } from "@/json/mock/EventDetailsAll.mock";
import { DashboardEventsStyled } from "@/styles/StyledComponents/DashboardEventsStyled";
import { useRouter } from "next/router";
import EventCard from "../EventCard/EventCard";

export const ClosedGreetingWrap = styled(Box)``;
const ClosedGreeting = () => {
  const router = useRouter();
  return (
    <ClosedGreetingWrap>
      <DashboardEventsStyled>
        <Grid container spacing={1.8}>
          {closeGreetingList.map((item, index) => (
            <Grid item xs={6} sm={12}>
              <EventCard
                anchorLink="/dashboard/closedgreeting-details"
                attendListed
                isRight
                key={`event_${index + 1}`}
                {...item}
                detailsClick={() =>
                  router.push("/dashboard/closedgreeting-details")
                }
              />
            </Grid>
          ))}
        </Grid>
      </DashboardEventsStyled>
    </ClosedGreetingWrap>
  );
};

export default ClosedGreeting;
