import AddSec from "@/components/AddSec/AddSec";
import CommonBanner from "@/components/CommonBanner/CommonBanner";
import assest from "@/json/assest";
import Wrapper from "@/layout/wrapper/Wrapper";

import { AboutUsWrap } from "@/styles/StyledComponents/AboutUsWrap";
import { Grid, Skeleton } from "@mui/material";
import { Box, Container } from "@mui/system";
import Image from "next/image";

import styled from "@emotion/styled";

export const PopularSecWrap = styled(Box)`
  .PopularTxt {
    max-width: 551px;
    margin: 0 auto;
    margin-bottom: 17px;
    .headtxt {
      text-align: center;
      padding-bottom: 19px;
      @media (max-width: 899px) {
        padding-bottom: 10px;
      }
    }
    .paratxt {
      text-align: center;
      font-weight: 300;
    }
  }

  .popularCard {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 50px;
    @media (max-width: 1199px) {
      flex-wrap: wrap;
      margin-top: 30px;
    }
    .cardItem {
      max-width: 262px;

      @media (max-width: 1199px) {
        max-width: 48%;
        margin-bottom: 20px;
      }

      @media (max-width: 479px) {
        max-width: 100%;
        width: 100%;
      }
      .popularIcon {
        width: 70px;
        height: 70px;
        border-radius: 50%;
        background-color: rgba(25, 140, 140, 10%);
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto;
        margin-bottom: 20px;

        @media (max-width: 1199px) {
          width: 60px;
          height: 60px;
          margin-bottom: 10px;
        }
      }

      .popularCardTxt {
        .cardTitle {
          font-size: 20px;
          font-weight: 400;
          text-align: center;
          margin-bottom: 11px;
          text-transform: capitalize;

          @media (max-width: 1199px) {
            line-height: 1;
            margin-bottom: 6px;
          }
          @media (max-width: 899px) {
            font-size: 18px;
          }
        }
        .cardDetails {
          text-align: center;
          margin-bottom: 9px;
          max-width: 231px;
          font-weight: 300;
          margin: 0 auto;
          @media (max-width: 479px) {
            max-width: 100%;
            width: 100%;
          }
        }
      }
    }
  }
`;

const AboutUsSkeleton = () => {
  return (
    <Wrapper pageName="About Us">
      <CommonBanner
        bannerHeadText={""}
        bannerParaText={""}
        banImg1={assest.banimg1}
        banImg2={assest.About_rgt}
        widthSet1={380}
        widthSet2={400}
        isUp
      />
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
                <Skeleton variant="text" width="40%" height={50} />
                <Skeleton variant="text" width="100%" height={30} />
                <Skeleton variant="text" width="100%" height={30} />
                <Skeleton variant="text" width="100%" height={30} />
                <Skeleton variant="text" width="40%" height={30} />
              </Box>
            </Grid>
            <Grid item xs={12} md={6.5}>
              <Skeleton variant="rounded" width="60%" height={350} />
            </Grid>
          </Grid>
        </Container>
      </AboutUsWrap>

      <PopularSecWrap>
        <Container fixed>
          <Box
            className="PopularTxt"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column"
            }}
          >
            <Skeleton variant="text" width="90%" height={50} />
            <Skeleton variant="text" width="110%" height={30} />
            <Skeleton variant="text" width="70%" height={30} />
          </Box>
          <Box className="popularCard">
            <Box className="cardItem">
              <Box className="popularIcon">
                <Skeleton variant="circular" width={80} height={80} />
              </Box>
              <Box
                className="popularCardTxt"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column"
                }}
              >
                <Skeleton variant="text" width={200} height={40} />
                <Skeleton variant="text" width={150} height={30} />
                <Skeleton variant="text" width={150} height={30} />
                <Skeleton variant="text" width={100} height={30} />
              </Box>
            </Box>
            <Box className="cardItem">
              <Box className="popularIcon">
                <Skeleton variant="circular" width={80} height={80} />
              </Box>
              <Box
                className="popularCardTxt"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column"
                }}
              >
                <Skeleton variant="text" width={200} height={40} />
                <Skeleton variant="text" width={150} height={30} />
                <Skeleton variant="text" width={150} height={30} />
                <Skeleton variant="text" width={100} height={30} />
              </Box>
            </Box>
            <Box className="cardItem">
              <Box className="popularIcon">
                <Skeleton variant="circular" width={80} height={80} />
              </Box>
              <Box
                className="popularCardTxt"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column"
                }}
              >
                <Skeleton variant="text" width={200} height={40} />
                <Skeleton variant="text" width={150} height={30} />
                <Skeleton variant="text" width={150} height={30} />
                <Skeleton variant="text" width={100} height={30} />
              </Box>
            </Box>
            <Box className="cardItem">
              <Box className="popularIcon">
                <Skeleton variant="circular" width={80} height={80} />
              </Box>
              <Box
                className="popularCardTxt"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column"
                }}
              >
                <Skeleton variant="text" width={200} height={40} />
                <Skeleton variant="text" width={150} height={30} />
                <Skeleton variant="text" width={150} height={30} />
                <Skeleton variant="text" width={100} height={30} />
              </Box>
            </Box>
          </Box>
        </Container>
      </PopularSecWrap>
      <AddSec />
    </Wrapper>
  );
};

export default AboutUsSkeleton;
