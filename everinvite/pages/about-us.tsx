import AddSec from "@/components/AddSec/AddSec";
import CommonBanner from "@/components/CommonBanner/CommonBanner";
import CustomImagePreviewer from "@/components/custom-image-previewer";
import { useGetAboutUsDetails } from "@/hooks/react-query/react-hooks/aboutUs.hook";
import assest from "@/json/assest";
import Wrapper from "@/layout/wrapper/Wrapper";

import { AboutUsWrap } from "@/styles/StyledComponents/AboutUsWrap";
import { Grid, Typography } from "@mui/material";
import { Box, Container } from "@mui/system";
import Image from "next/image";

import { getAboutUsDetails } from "@/api/functions/user.api";
import styled from "@emotion/styled";
import AboutUsSkeleton from "skeleton/about-us-skeleton";
import { pageTabMock } from "@/json/mock/page-tab-description.mock";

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
        img {
          width: auto;
          height: auto;
          max-width: 28px;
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

function AboutUs() {
  const {
    data: {
      header_description,
      // header_image,
      header_title,
      section_1_description,
      section_1_image,
      section_1_title,
      section_2_description,
      section_2_title,
      // slug,
      // status,
      // updatedAt,
      // _id,
      features
    } = {},
    isLoading
  } = useGetAboutUsDetails();
  return !isLoading ? (
    <Wrapper
      pageName={pageTabMock.aboutUs.name}
      pageDescription={pageTabMock.aboutUs.description}
    >
      <CommonBanner
        bannerHeadText={header_title}
        bannerParaText={header_description || ""}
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
                <Typography variant="h2" className="headtxt">
                  {section_1_title || ""}
                </Typography>
                <Typography
                  dangerouslySetInnerHTML={{ __html: section_1_description }}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={6.5}>
              <figure>
                <CustomImagePreviewer
                  src={section_1_image || assest.babyShower}
                  alt="babyShower"
                  width={612}
                  height={499}
                  page="about_us"
                />
              </figure>
            </Grid>
          </Grid>
        </Container>
      </AboutUsWrap>

      <PopularSecWrap>
        <Container fixed>
          <Box className="PopularTxt">
            <Typography variant="h2" className="headtxt">
              {section_2_title || ""}
            </Typography>
            <Typography
              className="paratxt"
              dangerouslySetInnerHTML={{ __html: section_2_description }}
            />
          </Box>
          <Box className="popularCard">
            {features?.map((item: any) => (
              <Box className="cardItem">
                <Box className="popularIcon">
                  {/* <AmazingProductIcon /> */}
                  <CustomImagePreviewer
                    src={item?.image || assest.babyShower}
                    alt="babyShower"
                    width={612}
                    height={499}
                    page="about_us"
                  />
                </Box>
                <Box className="popularCardTxt">
                  <Typography className="cardTitle">{item.title}</Typography>
                  <Typography
                    className="cardDetails"
                    dangerouslySetInnerHTML={{ __html: item.description || "" }}
                  />
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </PopularSecWrap>
      <AddSec />
    </Wrapper>
  ) : (
    <AboutUsSkeleton />
  );
}

export default AboutUs;

export const getServerSideProps = async () => {
  try {
    const response = await getAboutUsDetails();
    const data = response?.data?.data || {};

    console.log(
      "About us getServerSideProps===============================>",
      data
    );

    return {
      props: {
        data: { seo_details: data }
      }
    };
  } catch (error) {
    console.log(error);

    return {
      props: {
        data: null,
        error: "Failed to load about us."
      }
    };
  }
};
