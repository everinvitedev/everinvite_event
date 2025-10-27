import assest from "@/json/assest";
import { LinerOptionsStyled } from "@/styles/StyledComponents/LinerOptionsStyled";
import { Box, Button, ListItem } from "@mui/material";
import Image from "next/image";
import CommonOpton from "../CommonOption/CommonOptoon";

const stampOptions = [
  {
    img: assest.stamp1
  },
  {
    img: assest.stamp2
  },
  {
    img: assest.stamp3
  },
  {
    img: assest.stamp4
  },
  {
    img: assest.stamp5
  },
  {
    img: assest.stamp6
  },
  {
    img: assest.stamp7
  },
  {
    img: assest.stamp8
  },
  {
    img: assest.stamp9
  },
  {
    img: assest.stamp10
  },
  {
    img: assest.stamp11
  },
  {
    img: assest.stamp12
  },
  {
    img: assest.stamp13
  },
  {
    img: assest.stamp14
  },
  {
    img: assest.stamp15
  },
  {
    img: assest.stamp16
  },
  {
    img: assest.stamp17
  },
  {
    img: assest.stamp18
  },
  {
    img: assest.stamp19
  },
  {
    img: assest.stamp20
  },
  {
    img: assest.stamp21
  },
  {
    img: assest.stamp22
  },
  {
    img: assest.stamp23
  },
  {
    img: assest.stamp24
  },
  {
    img: assest.stamp25
  },
  {
    img: assest.stamp26
  },
  {
    img: assest.stamp27
  }
];

const StampOptions = () => {
  return (
    <CommonOpton title="Stamps">
      <LinerOptionsStyled disablePadding className="stamp_group">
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
        {stampOptions.map((item, index) => (
          <ListItem disablePadding key={`stampOptions_${index + 1}`}>
            <Button type="button">
              <Image src={item.img} alt="" width={51} height={51} />
            </Button>
          </ListItem>
        ))}
      </LinerOptionsStyled>
    </CommonOpton>
  );
};

export default StampOptions;
