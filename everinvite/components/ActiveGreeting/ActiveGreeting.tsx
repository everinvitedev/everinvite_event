import assest from "@/json/assest";
import { Box, Grid, styled } from "@mui/material";
import { useRouter } from "next/router";
import ActiveGreetCard from "../ActiveGreetCard/ActiveGreetCard";

export const ActiveGreetingWrap = styled(Box)``;
const greedtgList = [
  {
    image: `${assest.Greetings1}`
  },
  {
    image: `${assest.Greetings2}`
  },
  {
    image: `${assest.Greetings3}`
  }
];
const ActiveGreeting = () => {
  const router = useRouter();
  return (
    <ActiveGreetingWrap>
      <Grid container spacing={{ lg: 2.5, xs: 1.5 }}>
        {greedtgList.map((data, index) => (
          <Grid item xs={6} sm={6} md={4} key={`greet_${index + 1}`}>
            <ActiveGreetCard
              EventDetailsAnchor="/dashboard/activegreeting-details/"
              EventDetailsClick={() =>
                router.push("/dashboard/activegreeting-details/")
              }
              image={data.image}
            />
          </Grid>
        ))}
      </Grid>
    </ActiveGreetingWrap>
  );
};

export default ActiveGreeting;
