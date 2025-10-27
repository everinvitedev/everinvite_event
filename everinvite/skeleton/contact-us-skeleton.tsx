import CommonBanner from "@/components/CommonBanner/CommonBanner";
import assest from "@/json/assest";
import Wrapper from "@/layout/wrapper/Wrapper";
import { ContactUsWrapper } from "@/styles/StyledComponents/ContactUsWrapper";
import { Grid, List, ListItem, Skeleton, Typography } from "@mui/material";
import { Box, Container } from "@mui/system";
import Image from "next/image";

const ContactUsSkeleton = () => {
  return (
    <Wrapper pageName="Contact Us">
      <CommonBanner
        bannerHeadText=""
        bannerParaText=""
        banImg1={assest.contactUsLeftImg}
        banImg2={assest.contactUsRightImg}
        isDown
        widthSet1={320}
        widthSet2={300}
      />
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
                    <Skeleton variant="rounded" width="100%" height={50} />
                  </Grid>
                  <Grid item xs={12} md={6} lg={6}>
                    <Skeleton variant="rounded" width="100%" height={50} />
                  </Grid>
                  <Grid item xs={12} md={12} lg={12}>
                    <Skeleton variant="rounded" width="100%" height={50} />
                  </Grid>
                  <Grid item xs={12} md={12} lg={12}>
                    <Skeleton variant="rounded" width="100%" height={200} />
                  </Grid>{" "}
                  <Grid item xs={12} md={6} lg={6}>
                    <Skeleton variant="rounded" width="100%" height={50} />
                  </Grid>
                </Grid>
              </Box>
            </Grid>
            <Grid item xs={12} md={5.2}>
              <Box className="cntRgt">
                <Skeleton variant="text" width="100%" height={50} />
                <Skeleton variant="text" width="100%" height={25} />
                <Skeleton variant="text" width="60%" height={25} />
                <Box className="follow">
                  <Typography className="flwtxt">
                    <Skeleton
                      variant="text"
                      sx={{ fontSize: "1rem" }}
                      width="30%"
                    />
                  </Typography>
                  <List className="icon">
                    <ListItem>
                      <Skeleton variant="circular" width={40} height={40} />
                    </ListItem>
                    <ListItem>
                      <Skeleton variant="circular" width={40} height={40} />
                    </ListItem>
                    <ListItem>
                      <Skeleton variant="circular" width={40} height={40} />
                    </ListItem>
                  </List>
                </Box>
                <Box className="contactBy">
                  <Skeleton variant="circular" width={60} height={60} />
                  <Box className="contentPart">
                    <Skeleton variant="text" width={250} />
                    <Skeleton variant="text" width={250} />
                  </Box>
                </Box>
                <Box className="contactBy">
                  <Skeleton variant="circular" width={60} height={60} />
                  <Box className="contentPart">
                    <Skeleton variant="text" width={250} />
                    <Skeleton variant="text" width={250} />
                  </Box>
                </Box>
                <Box className="contactBy">
                  <Skeleton variant="circular" width={60} height={60} />
                  <Box className="contentPart">
                    <Skeleton variant="text" width={250} />
                    <Skeleton variant="text" width={250} />
                  </Box>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </ContactUsWrapper>
    </Wrapper>
  );
};

export default ContactUsSkeleton;
