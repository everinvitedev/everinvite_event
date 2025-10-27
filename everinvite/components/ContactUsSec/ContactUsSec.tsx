import assest from "@/json/assest";
import { ContactUsWrapper } from "@/styles/StyledComponents/ContactUsWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import FaceBookIcon2 from "@/ui/Icons/FaceBookIcon2";
import InstaIcon2 from "@/ui/Icons/InstaIcon2";
import LocationIcon from "@/ui/Icons/LocationIcon";
import MailIcon2 from "@/ui/Icons/MailIcon2";
import PhoneIcon2 from "@/ui/Icons/PhoneIcon2";
import TwitterIcon2 from "@/ui/Icons/TwitterIcon2";
import { Grid, List, ListItem, Typography } from "@mui/material";
import { Box, Container } from "@mui/system";
import Image from "next/image";
import Link from "next/link";

const ContactUsSec = () => {
  return (
    <ContactUsWrapper className="cmn_gap">
      <Image
        src={assest.contactUsSmallImg}
        alt="btmImg"
        width={90}
        height={140}
        className="cntSmallImg"
      />
      <Container fixed>
        <Grid
          container
          rowSpacing={3}
          columnSpacing={{ xs: 2, md: 3, lg: 6 }}
          alignItems="baseline"
        >
          <Grid item xs={12} md={6.8}>
            <Box className="cntLft">
              <Grid container spacing={2}>
                <Grid item xs={12} md={6} lg={6}>
                  <InputFieldCommon isHeading headingText="Full name" />
                </Grid>
                <Grid item xs={12} md={6} lg={6}>
                  <InputFieldCommon isHeading headingText="Email address" />
                </Grid>
                <Grid item xs={12} md={12} lg={12}>
                  <InputFieldCommon isHeading headingText="Email address" />
                </Grid>
                <Grid item xs={12} md={12} lg={12}>
                  <InputFieldCommon isHeading headingText="Message" multiline />
                </Grid>
              </Grid>
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                className="contactBtn"
              >
                Send Message
              </CustomButtonPrimary>
            </Box>
          </Grid>
          <Grid item xs={12} md={5.2}>
            <Box className="cntRgt">
              <Typography variant="h2" className="cntheadTxt">
                Contact Us Today
              </Typography>
              <Typography className="cntTxt">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit non
                lorem morbi suscipit interdum cras vulputate amet arcu.
              </Typography>
              <Box className="follow">
                <Typography className="flwtxt">Follow us on</Typography>
                <List className="icon">
                  <ListItem>
                    <Link href="#url">
                      <FaceBookIcon2 />
                    </Link>
                  </ListItem>
                  <ListItem>
                    <Link href="#url">
                      <InstaIcon2 />
                    </Link>
                  </ListItem>
                  <ListItem>
                    <Link href="#url">
                      <TwitterIcon2 />
                    </Link>
                  </ListItem>
                </List>
              </Box>
              <Box className="contactBy">
                <Box className="iconPart">
                  <MailIcon2 />
                </Box>
                <Box className="contentPart">
                  <Typography className="send">Send us an email</Typography>
                  <Link href="mailto:demomail@gmail.com" className="cnt">
                    demomail@gmail.com
                  </Link>
                </Box>
              </Box>
              <Box className="contactBy">
                <Box className="iconPart">
                  <PhoneIcon2 />
                </Box>
                <Box className="contentPart">
                  <Typography className="send">Mobile</Typography>
                  <Link href="tel:1234564790" className="cnt">
                    1234564790
                  </Link>
                </Box>
              </Box>
              <Box className="contactBy">
                <Box className="iconPart">
                  <LocationIcon />
                </Box>
                <Box className="contentPart">
                  <Typography className="send">Location</Typography>
                  <Typography className="cnt">
                    abc demo street, city, country, zip
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </ContactUsWrapper>
  );
};

export default ContactUsSec;
