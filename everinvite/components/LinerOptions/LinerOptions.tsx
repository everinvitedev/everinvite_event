import assest from "@/json/assest";
import { LinerOptionsStyled } from "@/styles/StyledComponents/LinerOptionsStyled";
import { Box, Button, ListItem } from "@mui/material";
import Image from "next/image";
import CommonOpton from "../CommonOption/CommonOptoon";

const linerOptions = [
  {
    img: assest.liner1
  },
  {
    img: assest.liner2
  },
  {
    img: assest.liner3
  },
  {
    img: assest.liner4
  },
  {
    img: assest.liner5
  },
  {
    img: assest.liner6
  },
  {
    img: assest.liner7
  },
  {
    img: assest.liner8
  },
  {
    img: assest.liner9
  },
  {
    img: assest.liner10
  },
  {
    img: assest.liner11
  },
  {
    img: assest.liner12
  },
  {
    img: assest.liner13
  },
  {
    img: assest.liner14
  },
  {
    img: assest.liner15
  },
  {
    img: assest.liner16
  },
  {
    img: assest.liner17
  },
  {
    img: assest.liner18
  },
  {
    img: assest.liner19
  },
  {
    img: assest.liner20
  },
  {
    img: assest.liner21
  },
  {
    img: assest.liner22
  },
  {
    img: assest.liner23
  },
  {
    img: assest.liner24
  },
  {
    img: assest.liner25
  },
  {
    img: assest.liner26
  },
  {
    img: assest.liner27
  },
  {
    img: assest.liner28
  },
  {
    img: assest.liner29
  },

  {
    img: assest.liner30
  },
  {
    img: assest.liner31
  },
  {
    img: assest.liner32
  },
  {
    img: assest.liner33
  },
  {
    img: assest.liner34
  }
];

const LinerOptions = () => {
  return (
    <CommonOpton title="Liners">
      <LinerOptionsStyled disablePadding>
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
        {linerOptions.map((item, index) => (
          <ListItem disablePadding key={`linerOptions_${index + 1}`}>
            <Button type="button">
              <Image src={item.img} alt="" width={39} height={39} />
            </Button>
          </ListItem>
        ))}
      </LinerOptionsStyled>
    </CommonOpton>
  );
};

export default LinerOptions;
