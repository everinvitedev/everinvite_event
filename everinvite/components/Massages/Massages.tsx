import assest from "@/json/assest";
import { MassagesWrap } from "@/styles/StyledComponents/MassagesWrap";
import { Box, Grid, Typography } from "@mui/material";
import Image from "next/image";

interface msgProps {
  image?: any;
  title?: string;
}
const Massages = ({ image, title }: msgProps) => {
  return (
    <MassagesWrap className="boxSliderBox">
      <Typography variant="body1" className="heading">
        {title}
      </Typography>
      <Grid container spacing={{ lg: 2, xs: 1.2 }}>
        <Grid item xs={12}>
          <Box className="middle_box">
            <Typography variant="body1">
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout. The
              point of using Lorem Ipsum is that it has a more-or-less normal
              distribution of letters, as opposed to using 'Content here,
              content here', making it look like readable English. Many desktop
              publishing packages and web page
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12}>
          <figure className="mainImg">
            <Image width={366} height={157} alt="" src={image} />
          </figure>
        </Grid>
        <Grid item sm={6} xs={12}>
          <Box className="lowr_boxes">
            <figure>
              <Image width={81} height={78} alt="" src={assest.fire} />
            </figure>
          </Box>
        </Grid>
        <Grid item sm={6} xs={12}>
          <Box className="lowr_boxes">
            <Typography variant="body1">Micheal Josep</Typography>
          </Box>
        </Grid>
      </Grid>
    </MassagesWrap>
  );
};

export default Massages;
