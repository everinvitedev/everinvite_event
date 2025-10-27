import { useBannerSliderList } from "@/hooks/react-query/react-hooks/landingPage.hook";
import { useAppDispatch } from "@/hooks/redux/useAppDispatch";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { setUserSelectedCategoryData } from "@/reduxtoolkit/slices/userSlice";
import { BannerWrap } from "@/styles/StyledComponents/BannerWrap";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import { Box, Container, Stack, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import { memo, useRef, useState } from "react";
import Slider from "react-slick";

const settings = {
  dots: false,
  infinite: true,
  speed: 500,
  arrows: false,
  autoplay: true,
  autoplaySpeed: 3000,
  slidesToShow: 1,
  slidesToScroll: 1,
  fade: true,
  cssEase: "linear"
};

const Banner = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { type } = useAppSelector((state) => state.userSlice);
  const sliderRef = useRef<Slider>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const { data: bannerSliderList, isLoading } = useBannerSliderList();

  const handleDotClick = (index: number) => {
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(index);
    }
  };

  // Define handleBeforeChange function
  const handleBeforeChange = (oldIndex: number, newIndex: number) => {
    setActiveSlide(newIndex);
  };

  const getCategoryId = (_item: any) => {
    const { _id, slug, title } = _item || {};
    if (!!_id && !!slug && !!title) {
      dispatch(setUserSelectedCategoryData({ _id, slug, title }));
      router.push(
        `/${
          !!type && type == "Invitations" ? "invitation-card" : "greeting-card"
        }/trending`
      );
    }
  };

  console.log("dataaaaaaaaaaaaaaaaaaaaaaaaaa", bannerSliderList);

  return (
    !isLoading &&
    bannerSliderList &&
    bannerSliderList?.length > 0 && (
      <BannerWrap>
        <Image
          alt=""
          src={assest.banner_book1}
          width={608}
          height={600}
          className="banner_book1"
        />
        <Image
          alt=""
          src={assest.banner_book2}
          width={616}
          height={815}
          className="banner_book2"
        />
        <Image
          src={assest.Shuttel}
          width={60}
          height={64}
          alt=""
          className="suhuttel"
        />
        <Image
          src={assest.DeepLove}
          width={18}
          height={20}
          alt=""
          className="DeepLove"
        />
        <Image
          src={assest.smallLove}
          width={26}
          height={30}
          alt=""
          className="smallLove"
        />
        <Image
          src={assest.pinkDots}
          width={9}
          height={7}
          alt=""
          className="pinkDots"
        />
        <Image
          src={assest.pinkDots}
          width={9}
          height={7}
          alt=""
          className="pinkDots1"
        />
        <Image
          src={assest.pinkDots}
          width={9}
          height={7}
          alt=""
          className="pinkDots2"
        />
        <Container fixed>
          <Box className="main_content">
            <Slider
              ref={sliderRef}
              {...settings}
              beforeChange={handleBeforeChange}
            >
              {bannerSliderList?.map((item: any, index: number) => (
                <Box className="item" key={`banner_${index + 1}`}>
                  <Typography variant="h1">{item?.title || ""}</Typography>
                  <Box className="sub_text">
                    <Typography variant="body1">
                      {item?.description || ""}
                    </Typography>
                  </Box>
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <CustomButtonPrimary
                      variant="contained"
                      color="primary"
                      onClick={() =>
                        getCategoryId({
                          _id: "trending",
                          slug: "trending",
                          title: "Trending"
                        })
                      }
                    >
                      Explore now
                    </CustomButtonPrimary>
                  </Stack>
                </Box>
              ))}
            </Slider>
          </Box>
        </Container>

        <Box className="custom-dots-wrapper">
          <Container fixed>
            <Box className="custom-dots">
              {bannerSliderList?.map((_: any, index: number) => (
                <Box
                  key={`bnnrDate_${index + 1}`}
                  className={`custom-dot ${
                    activeSlide === index ? "slick-active" : ""
                  }`}
                  onClick={() => handleDotClick(index)}
                />
              ))}
            </Box>
          </Container>
        </Box>
      </BannerWrap>
    )
  );
};

export default memo(Banner);
