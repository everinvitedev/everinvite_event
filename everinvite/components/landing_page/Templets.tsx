import assest from "@/json/assest";
import { TempletsWrap } from "@/styles/StyledComponents/TempletsWrap";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import TickRightArrow from "@/ui/Icons/TickRightArrow";
import UploadIcon from "@/ui/Icons/UploadIcon";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import Image from "next/image";
import { useCategoryList } from "@/hooks/react-query/react-hooks/landingPage.hook";
import { useCallback } from "react";
import { useRouter } from "next/router";
import { useAppDispatch } from "@/hooks/redux/useAppDispatch";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { setUserSelectedCategoryData } from "@/reduxtoolkit/slices/userSlice";

const Templates = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { type } = useAppSelector((state) => state.userSlice);

  const { data: categoryList, isLoading } = useCategoryList(9);
  const redirectionHandler = useCallback(() => {
    const uploadYourOwnData =
      !!categoryList && categoryList?.pages && categoryList?.pages?.length > 0
        ? categoryList?.pages[0]?.data?.data?.docs?.filter(
            (_i: any) => _i?.slug == "upload_your_own"
          )
        : [];
    const { _id, slug, title, link } =
      !!uploadYourOwnData && uploadYourOwnData?.length > 0
        ? uploadYourOwnData[0]
        : {};
    if (!!_id && !!slug && !!title && !!link) {
      dispatch(setUserSelectedCategoryData({ _id, slug, title }));

      console.log(
        "showw----------------",
        `/${
          !!type && type == "Invitations" ? "invitation-card" : "greeting-card"
        }/${link}`
      );

      router.push(
        `/${
          !!type && type == "Invitations" ? "invitation-card" : "greeting-card"
        }/${link}`
      );
    }
  }, [categoryList, type]);

  return (
    <TempletsWrap>
      <Box className="recommendPrchsSec cmn_gap">
        <Image
          className="rcmndRtImg1"
          src={assest?.rcmndImgs1}
          width={80}
          height={105}
          alt="no image"
        />
        <Image
          className="lftcmndRtImg2"
          src={assest?.rcmndImgs2}
          width={18}
          height={21}
          alt="no image"
        />
        <Box className="rcmndItmTopSec">
          <Container fixed>
            <Box className="recommendPurchase">
              <Box className="recommendPurchaseLf">
                <Box className="Sec_lft">
                  <Typography variant="h2">
                    Recommend Purchase Gift Card Option
                  </Typography>
                  <Typography variant="body1">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry.
                  </Typography>
                  <CustomButtonPrimary variant="contained" color="primary">
                    Send Gift Card
                  </CustomButtonPrimary>
                </Box>
              </Box>

              <Box className="recommendPurchaseRt">
                <Box className="cmBackImgs baclImgsOne">
                  <Image
                    src={assest?.rotateLogo1}
                    width={36}
                    height={18}
                    alt="no image"
                  />
                </Box>
                <Box className="rtEclOne eclCm">
                  <Box className="cmBackImgs baclImgsTwo">
                    <Image
                      src={assest?.rotateLogo2}
                      width={33}
                      height={34}
                      alt="no image"
                    />
                  </Box>
                </Box>
                <Box className="rtEclTwo eclCm">
                  <Box className="cmBackImgs baclImgsThree">
                    <Image
                      src={assest?.rotateLogo3}
                      width={47}
                      height={15}
                      alt="no image"
                    />
                  </Box>
                  <Box className="cmBackImgs baclImgsFour">
                    <Image
                      src={assest?.rotateLogo4}
                      width={54}
                      height={31}
                      alt="no image"
                    />
                  </Box>

                  <Box className="cmBackImgs baclImgsFive">
                    <Image
                      src={assest?.rotateLogo5}
                      width={35}
                      height={28}
                      alt="no image"
                    />
                  </Box>
                </Box>
                <Box className="rtEclThree eclCm">
                  <Image
                    src={assest?.brdImgs}
                    width={61}
                    height={70}
                    alt="no image"
                  />
                </Box>
              </Box>
            </Box>
          </Container>
        </Box>
        <Box className="rcmndItmBtmSec">
          <Container fixed>
            <Box className="rcmndItmBtmSecInr">
              <Image
                src={assest.Bushes}
                width={162}
                height={212}
                alt=""
                className="Bush"
              />
              <Image
                src={assest.snow}
                width={33}
                height={32}
                alt=""
                className="snow"
              />
              <Grid container spacing={{ lg: 1.5, xs: 3 }}>
                <Grid item xs={12} md={4.5}>
                  <Box className="Sec_lft">
                    <Typography variant="h2">
                      Upload Your Own Templates
                    </Typography>
                    <Typography variant="body1">
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry.
                    </Typography>
                    <CustomButtonPrimary
                      variant="contained"
                      color="primary"
                      onClick={redirectionHandler}
                    >
                      Explore now
                    </CustomButtonPrimary>
                  </Box>
                </Grid>
                <Grid item xs={12} md={7.5}>
                  <Box className="rgt_box">
                    <Box className="tempPlates_up">
                      <figure>
                        <Image
                          src={assest.templtUpldImg1}
                          width={174}
                          height={249}
                          alt=""
                        />
                        <i className="ticIcon_image">
                          <TickRightArrow />
                        </i>
                      </figure>
                      <figure>
                        <Image
                          src={assest.templtUpldImg2}
                          width={174}
                          height={249}
                          alt=""
                        />

                        <i className="ticIcon_image">
                          <TickRightArrow />
                        </i>
                      </figure>
                      <figure>
                        <Image
                          src={assest.templtUpldImg3}
                          width={174}
                          height={249}
                          alt=""
                        />

                        <i className="ticIcon_image">
                          <TickRightArrow />
                        </i>
                      </figure>
                    </Box>

                    <Stack
                      direction="row"
                      alignItems="center"
                      className="tempPlates_down"
                    >
                      <Typography variant="body1">
                        3 templates selected
                      </Typography>
                      <Button>
                        <UploadIcon />
                        Upload
                        {/* <input type="file" /> */}
                      </Button>
                    </Stack>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Container>
        </Box>
      </Box>
    </TempletsWrap>
  );
};

export default Templates;
