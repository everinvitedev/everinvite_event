import assest from "@/json/assest";
import { FeatureThemeWrapper } from "@/styles/StyledComponents/FeatureThemeWrapper";
import { Typography } from "@mui/material";
import { Box, Container } from "@mui/system";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

export const featureCardData = [
  {
    img: assest.baby,
    name: "Baby shower"
  },
  {
    img: assest.birthday,
    name: "Kids birthday themes"
  },
  {
    img: assest.woman,
    name: "Party themes"
  },
  {
    img: assest.navRatri,
    name: "Wedding themes"
  },
  {
    img: assest.deliciusFood,
    name: "Lunch/Dinner parties"
  }
];

const settings = {
  dots: false,
  infinite: false,
  speed: 1000,
  arrows: false,
  slidesToShow: 5,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1199,
      settings: {
        arrows: false,
        slidesToShow: 4,
        dots: true
      }
    },
    {
      breakpoint: 899,
      settings: {
        arrows: false,
        slidesToShow: 3,
        dots: true
      }
    },
    {
      breakpoint: 599,
      settings: {
        arrows: false,
        slidesToShow: 2,
        dots: true
      }
    },
    {
      breakpoint: 374,
      settings: {
        arrows: false,
        slidesToShow: 1,
        dots: true
      }
    }
  ]
};

const FeatureTheme = () => {
  return (
    <FeatureThemeWrapper>
      <Container fixed>
        <Typography variant="h2" className="featureText">
          Featured Theme
        </Typography>
        <Slider {...settings}>
          {featureCardData.map((item, index) => (
            <Box className="Sliding" key={`sliding_${index + 1}`}>
              <Box className="slideContent">
                <figure className="slidCntImg">
                  <Image src={item.img} alt="baby" width={212} height={212} />
                </figure>
                <Typography className="cardName">{item.name}</Typography>
              </Box>
            </Box>
          ))}
        </Slider>
      </Container>
    </FeatureThemeWrapper>
  );
};

export default FeatureTheme;
