import assest from "@/json/assest";
import { AttendPartyStyled } from "@/styles/StyledComponents/AttendPartyStyled";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";

const AttendParty = () => {
  const router = useRouter();
  return (
    <AttendPartyStyled>
      <i className="flower_abs_outer">
        <Image src={assest.party_flower_abs} alt="" width={44} height={48} />
      </i>
      <Container fixed>
        <Box className="attend_inner_card">
          <i className="abs_flower_img flower_1">
            <Image
              src={assest.party_flower_img_2}
              alt=""
              width={34}
              height={32}
            />
          </i>
          <i className="abs_flower_img flower_2">
            <Image
              src={assest.party_flower_img3}
              alt=""
              width={18}
              height={20}
            />
          </i>
          <Box className="heading_wrap">
            <Typography variant="h2" className="title">
              Let’s Do The Summer Party
            </Typography>
            <Typography>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
              commodo at sit mi sed gravida et imperdiet sagittis euismod tortor
              fringilla amet.
            </Typography>
          </Box>
          <Box className="event_info">
            <Grid container spacing={3}>
              <Grid item lg={6} md={6} xs={12}>
                <Box className="detail_card">
                  <Typography className="sub_text">Hosted by</Typography>
                  <Typography className="title_text">John Doe</Typography>
                </Box>
              </Grid>
              <Grid item lg={6} md={6} xs={12}>
                <Box className="detail_card">
                  <Typography className="sub_text">Date & Location</Typography>
                  <Typography className="title_text">
                    City main park, street 1233, <br />
                    city name
                  </Typography>
                  <Typography className="btm_text">
                    Oct 16, 2024 at 21:00 PM
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
          <Stack
            spacing={2}
            direction="row"
            className="btn_wrap"
            justifyContent="center"
          >
            <CustomButtonPrimary
              variant="contained"
              color="primary"
              onClick={() =>
                router.push("/guest-user-event-preview-questionary")
              }
            >
              Will Attend
            </CustomButtonPrimary>
            <CustomButtonPrimary variant="outlined" color="info">
              Will NotAttend
            </CustomButtonPrimary>
          </Stack>
        </Box>
      </Container>
    </AttendPartyStyled>
  );
};

export default AttendParty;
