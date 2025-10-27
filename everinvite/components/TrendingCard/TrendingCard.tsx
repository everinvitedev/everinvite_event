import assest from "@/json/assest";
import { TrendingCardWrap } from "@/ui/Icons/TrendingCardWrap";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import Image from "next/image";

const TrendingCard = () => {
  return (
    <TrendingCardWrap>
      <Image
        width={34}
        height={32}
        src={assest.flower_small}
        alt=""
        className="small_flowr"
      />
      <Container fixed>
        <Box className="cmn_gap">
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            flexWrap="wrap"
            className="topStackWrap"
          >
            <Typography variant="h2">Trending Card Templates</Typography>
            <Button className="btn_ex">Explore all</Button>
          </Stack>
          <Box className="down_wrap">
            <Grid container spacing={{ lg: 3.8, xs: 2 }}>
              <Grid item md={8} xs={12}>
                <Box className="party_theme">
                  <Image
                    alt=""
                    src={assest.BookGrid}
                    width={802}
                    height={364}
                    className="BookGrid"
                  />
                  <Image
                    alt=""
                    src={assest.confeti1}
                    width={455}
                    height={262}
                    className="confetiOne"
                  />
                  <Image
                    alt=""
                    src={assest.confeti1}
                    width={455}
                    height={262}
                    className="confetiTwo"
                  />
                  <Image
                    alt=""
                    src={assest.confeti2}
                    width={455}
                    height={261}
                    className="confetiUp"
                  />
                  <Box className="heading_bx">
                    <Typography variant="h3">Party Theme</Typography>
                    <Typography variant="body1">
                      Lorem Ipsum is simply dummy text of the printing and{" "}
                      <br /> typesetting industry.
                    </Typography>
                  </Box>
                  <Box className="book">
                    <figure>
                      <Image
                        alt=""
                        width={338}
                        height={477}
                        src={assest.lft_book_grd}
                      />
                    </figure>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Grid container spacing={{ lg: 3.8, xs: 2 }}>
                  <Grid item xs={12}>
                    <Box className="up_comp">
                      <Image
                        src={assest.rgt_book1}
                        width={320}
                        height={378}
                        alt=""
                        className="rgtbook"
                      />
                      <Image
                        src={assest.craker1}
                        width={72}
                        height={72}
                        alt=""
                        className="crakerone"
                      />
                      <Image
                        src={assest.craker2}
                        width={53}
                        height={54}
                        alt=""
                        className="crakerTwo"
                      />
                      <Box className="side_text_box">
                        <Typography variant="body1">
                          1st birthday <br /> party
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Box className="down_box">
                      <Image
                        src={assest.rgt_down_book1}
                        width={359}
                        height={347}
                        alt=""
                        className="rgt_book"
                      />
                      <Image
                        src={assest.showerbook}
                        width={301}
                        height={354}
                        alt=""
                        className="rgt_bookFloat"
                      />

                      <Box className="side_text_box">
                        <Typography variant="body1">
                          Baby shower <br /> celebration
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Container>
    </TrendingCardWrap>
  );
};

export default TrendingCard;
