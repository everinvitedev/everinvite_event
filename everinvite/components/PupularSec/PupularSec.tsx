import AmazingProductIcon from "@/ui/Icons/AmazingProductIcon";
import BatterExprienceIcon from "@/ui/Icons/BatterExprienceIcon";
import LatestDesignIcon from "@/ui/Icons/LatestDesignIcon";
import QualityIcon from "@/ui/Icons/QualityIcon";
import styled from "@emotion/styled";
import { Typography } from "@mui/material";
import { Box, Container } from "@mui/system";

export const popularCardData = [
  {
    icon: <AmazingProductIcon />,
    cardTitle: "Amazing Products",
    cardPara:
      "Lorem ipsum dolor sit amet conse ctetur adipiscing elit  sagittis euismod tortor "
  },
  {
    icon: <QualityIcon />,
    cardTitle: "Quality First",
    cardPara:
      "Lorem ipsum dolor sit amet conse ctetur adipiscing elit  sagittis euismod tortor "
  },
  {
    icon: <BatterExprienceIcon />,
    cardTitle: "Better Experience",
    cardPara:
      "Lorem ipsum dolor sit amet conse ctetur adipiscing elit  sagittis euismod tortor "
  },
  {
    icon: <LatestDesignIcon />,
    cardTitle: "Latest design",
    cardPara:
      "Lorem ipsum dolor sit amet conse ctetur adipiscing elit  sagittis euismod tortor "
  }
];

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
const PupularSec = () => {
  return (
    <PopularSecWrap>
      <Container fixed>
        <Box className="PopularTxt">
          <Typography variant="h2" className="headtxt">
            Our Most Popular Features
          </Typography>
          <Typography className="paratxt">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
            commodo at sit mi sed gravida et imperdiet sagittis euismod tortor
            fringilla amet.
          </Typography>
        </Box>
        <Box className="popularCard">
          {popularCardData.map((item, key) => (
            <Box className="cardItem" key={`popularCard_${key + 1}`}>
              <Box className="popularIcon">{item.icon}</Box>
              <Box className="popularCardTxt">
                <Typography className="cardTitle">{item.cardTitle}</Typography>
                <Typography className="cardDetails">{item.cardPara}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </PopularSecWrap>
  );
};

export default PupularSec;
