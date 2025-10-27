import assest from "@/json/assest";
import { AboutUsWrap } from "@/styles/StyledComponents/AboutUsWrap";
import { Grid, Typography } from "@mui/material";
import { Box, Container } from "@mui/system";
import Image from "next/image";

const AboutUsSec = () => {
  return (
    <AboutUsWrap className="cmn_gap">
      <Image
        src={assest.banSmallImg}
        alt="smallImg"
        width={17}
        height={20}
        className="smallImg"
      />
      <Image
        src={assest.ftrImg2}
        alt="smallImg2"
        width={34}
        height={32}
        className="smallImg2"
      />

      <Container fixed>
        <Grid
          container
          spacing={{ lg: 0, xs: 2 }}
          justifyContent="center"
          alignItems="center"
        >
          <Grid item xs={12} md={5.5}>
            <Box className="textPart">
              <Typography variant="h2" className="headtxt">
                Lorem Ipsum is simply dummy of the printing
              </Typography>
              <Typography>
                {`Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.`}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6.5}>
            <figure>
              <Image
                src={assest.babyShower}
                alt="babyShower"
                width={612}
                height={499}
              />
            </figure>
          </Grid>
        </Grid>
      </Container>
    </AboutUsWrap>
  );
};

export default AboutUsSec;
