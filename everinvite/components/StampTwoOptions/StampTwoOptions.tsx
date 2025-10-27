import assest from "@/json/assest";
import { LinerOptionsStyled } from "@/styles/StyledComponents/LinerOptionsStyled";
import { Box, Button, ListItem } from "@mui/material";
import Image from "next/image";
import CommonOpton from "../CommonOption/CommonOptoon";

const stampsTwo = [
  {
    img: assest.stamp_two_1
  },
  {
    img: assest.stamp_two_2
  },
  {
    img: assest.stamp_two_3
  },
  {
    img: assest.stamp_two_4
  },
  {
    img: assest.stamp_two_5
  },
  {
    img: assest.stamp_two_6
  },
  {
    img: assest.stamp_two_7
  },
  {
    img: assest.stamp_two_8
  },
  {
    img: assest.stamp_two_9
  },
  {
    img: assest.stamp_two_10
  },
  {
    img: assest.stamp_two_11
  },
  {
    img: assest.stamp_two_12
  },

  {
    img: assest.stamp_two_14
  },
  {
    img: assest.stamp_two_15
  },
  {
    img: assest.stamp_two_16
  },
  {
    img: assest.stamp_two_17
  },
  {
    img: assest.stamp_two_18
  },
  {
    img: assest.stamp_two_19
  },
  {
    img: assest.stamp_two_20
  }
];

const StampTwoOptions = () => {
  return (
    <CommonOpton title="Stickers">
      <LinerOptionsStyled
        disablePadding
        className="stamp_group stamp_group_two"
      >
        <ListItem disablePadding>
          <Box className="upload_div">
            <input type="file" />
            <Image
              src={assest.gallery_upload_img}
              alt=""
              width={18}
              height={18}
            />
          </Box>
        </ListItem>
        {stampsTwo.map((item, index) => (
          <ListItem disablePadding key={`stampsWrap_${index + 1}`}>
            <Button type="button">
              <img src={item.img} alt="" />
            </Button>
          </ListItem>
        ))}
      </LinerOptionsStyled>
    </CommonOpton>
  );
};

export default StampTwoOptions;
