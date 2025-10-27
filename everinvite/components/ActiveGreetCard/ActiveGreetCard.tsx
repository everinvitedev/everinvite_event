import { primaryColors } from "@/themes/_muiPalette";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import DotsIcon from "@/ui/Icons/DotsIcon";
import RightArrwoIcon from "@/ui/Icons/RightArrwoIcon";
import TimeIcon from "@/ui/Icons/TimeIcon";
import { Box, Button, Stack, Typography, styled } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

export const ActiveGreetCardWrap = styled(Box)`
  background: ${primaryColors.white};
  border: 1px solid ${primaryColors.colorEBEBEB};
  box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  @media (max-width: 1199px) {
    border-radius: 10px;
  }
  .img_up {
    background: ${primaryColors.colorEDEDF3};
    box-shadow: 0px 12px 78px rgba(149, 192, 192, 0.06);
    padding: 23px 10px 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 220px;
    position: relative;
    &:before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0);
      z-index: 1;
    }

    .sample_canvasWrapper {
      height: 100px;
      width: 80px;
      filter: drop-shadow(9.8195px 2.58408px 20.6726px rgba(15, 60, 60, 0.3))
        drop-shadow(3.1009px 1.55045px 0.516816px rgba(0, 0, 0, 0.19));
      .canvas-container {
        width: 100% !important;
        height: 100px !important;
        canvas {
          width: 100% !important;
          height: 100px !important;
        }
      }
    }
    figure {
      /* width: 117px;
      height: 171px; */

      line-height: 0;
      filter: drop-shadow(9.8195px 2.58408px 20.6726px rgba(15, 60, 60, 0.3))
        drop-shadow(3.1009px 1.55045px 0.516816px rgba(0, 0, 0, 0.19));
      img {
        /* width: 100%;
        height: 100%; */
        max-height: 166px;
        object-fit: contain;
      }
    }
  }
  .lower_sec {
    display: flex;
    flex-wrap: wrap;
    padding: 20px;
    @media (max-width: 1199px) {
      padding: 12px;
    }
    .lft_txt {
      width: calc(100% - 4px);
      padding-right: 15px;
      @media (max-width: 479px) {
        padding-right: 5px;
      }
      .lftCardHead {
        font-weight: 500;
        color: ${primaryColors?.primary};
        margin-bottom: 5px;
        a {
          color: ${primaryColors?.primary};
          &:hover {
            color: ${primaryColors?.primary2};
          }
        }
      }
      p {
        font-weight: 500;
        padding-bottom: 5px;
      }
      .date {
        font-weight: 300;
        font-size: 14px;
        padding-bottom: 5px;
      }
      span {
        color: ${primaryColors.color919B9B};
        display: block;
        font-weight: 300;
      }
      button {
        min-width: fit-content;
        padding: 0;
        font-weight: 400;
        color: ${primaryColors.color198C8C};
        display: flex;
        align-items: center;
        margin-top: 15px;
        transition: all 0.3s ease-in-out;
        @media (max-width: 359px) {
          font-size: 15px;
        }
        span {
          line-height: 0;
          transition: all 0.3s ease-in-out;
          @media (max-width: 359px) {
            margin-left: 2px;
          }
        }
        :hover {
          background-color: transparent;
          color: ${primaryColors.primary};
          svg {
            filter: brightness(0) saturate(100%) invert(7%) sepia(59%)
              saturate(1035%) hue-rotate(139deg) brightness(98%) contrast(102%);
          }
        }
      }
    }
    .button_dots {
      width: 4px;
      padding: 0;
      min-width: fit-content;
      height: fit-content;
      :hover {
        background-color: transparent;
        svg {
          circle {
            fill: ${primaryColors?.primary2};
          }
        }
      }
    }
  }
  .strip {
    position: absolute;
    top: 10px;
    width: 90%;
    left: 50%;
    transform: translatex(-50%);
    background: ${primaryColors.white};
    opacity: 0.85;
    border-radius: 44.1671px;
    padding: 6.5px;
    @media (max-width: 479px) {
      padding-left: 24px;
    }
    p {
      font-size: 12px;
      font-weight: 400;
      color: ${primaryColors.color198C8C};
      @media (max-width: 359px) {
        font-size: 10px;
      }
    }
    i {
      position: absolute;
      left: 2px;
      top: 50%;
      transform: translatey(-50%);
      line-height: 0;
      svg {
        @media (max-width: 479px) {
          width: 22px;
          height: 22px;
        }
      }
    }
  }
`;
interface cardProps {
  image?: any;
  EventDetailsAnchor?: string;
  EventDetailsClick?: () => void;
}
const ActiveGreetCard = ({
  image,
  EventDetailsClick,
  EventDetailsAnchor
}: cardProps) => {
  // const router = useRouter();
  return (
    <ActiveGreetCardWrap>
      <Link href={EventDetailsAnchor || "#"} className="img_up">
        <figure>
          <Image width={117} height={171} src={image} alt="" />
        </figure>
      </Link>
      <Box className="lower_sec">
        <Box className="lft_txt">
          <Typography variant="h6" className="lftCardHead">
            <Link href={EventDetailsAnchor || ""}>Greetings Card Title</Link>
          </Typography>
          <Typography variant="body1" className="date">
            Tue Jul 16, 2024
          </Typography>
          <Typography variant="caption">Hosted by you</Typography>
          <CustomButtonPrimary
            variant="text"
            color="primary"
            endIcon={<RightArrwoIcon />}
            onClick={EventDetailsClick}
          >
            View Details
          </CustomButtonPrimary>
        </Box>
        <Button className="button_dots">
          <DotsIcon />
        </Button>
      </Box>
      <Stack
        direction="row"
        alignItems="center"
        className="strip"
        justifyContent="center"
      >
        <i>
          <TimeIcon />
        </i>
        <Typography variant="body1">8D : 15H : 30M : 45S</Typography>
      </Stack>
    </ActiveGreetCardWrap>
  );
};

export default ActiveGreetCard;
