import assest from "@/json/assest";
import { GuestUserEventBannerStyled } from "@/styles/StyledComponents/GuestUserEventBannerStyled";
import { Box, Container, Typography } from "@mui/material";
import Image from "next/image";

const GuestUserEventBanner = () => {
  return (
    <GuestUserEventBannerStyled>
      <i className="feather_image">
        <Image src={assest.feather_img} alt="" width={80} height={104} />
      </i>
      <Box className="banner_main_wrap">
        <Container fixed>
          <figure className="grid_shape">
            <Image
              src={assest.ban_grid_shape}
              alt=""
              width={1950}
              height={886}
            />
          </figure>
          <Box className="banner_text">
            <Typography className="banner_text_one">EverInvite</Typography>
            <Typography className="banner_text_two">EverInvite</Typography>
          </Box>
          <Box className="banner_main_inner">
            <Box className="banner_card_one">
              <Image
                src={assest.banner_party_image_two}
                alt=""
                width={1920}
                height={2407}
              />
            </Box>
            <Box className="banner_card_two">
              <Image
                src={assest.banner_envelope_card_img_two}
                alt=""
                width={1945}
                height={2623}
              />
            </Box>
          </Box>
        </Container>
      </Box>
    </GuestUserEventBannerStyled>
  );
};

export default GuestUserEventBanner;
