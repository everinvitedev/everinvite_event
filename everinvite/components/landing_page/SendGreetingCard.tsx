import assest from "@/json/assest";
import { SendGreetingCardWrap } from "@/styles/StyledComponents/SendGreetingCardWrap";
import { Grid, Typography } from "@mui/material";
import { Box, Container } from "@mui/system";
import Image from "next/image";

const SendGreetingCard = () => {
  return (
    <SendGreetingCardWrap className="cmn_gap">
      <Container fixed>
        <Grid
          container
          rowSpacing={{ lg: 3, xs: 1.5 }}
          columnSpacing={{ xs: 1.5, sm: 2, md: 2, lg: 4 }}
          className="cmnGreet"
        >
          <Grid item xs={12} md={6} className="cmnGreetCol">
            <Box className="sendGreeting">
              <Box className="top">
                <Typography variant="h3" className="gHead">
                  Send Greetings One to One or Many
                </Typography>
                <Typography className="gPara">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry.
                </Typography>
              </Box>
              <Box className="btm">
                <Image src={assest.Group1} alt="grp" width={455} height={244} />
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={6} className="cmnGreetCol">
            <Box className="sendGreeting sendGreeting2">
              <Box className="top">
                <Typography variant="h3" className="gHead">
                  Send Greetings Group to The Recipient
                </Typography>
                <Typography className="gPara">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry.
                </Typography>
              </Box>
              <Box className="btm">
                <Image src={assest.Group2} alt="grp" width={455} height={244} />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </SendGreetingCardWrap>
  );
};

export default SendGreetingCard;
