import assest from "@/json/assest";
import { SealOptionsStyled } from "@/styles/StyledComponents/SealOptionsStyled";
import { Button, ListItem } from "@mui/material";
import Image from "next/image";
import CommonOpton from "../CommonOption/CommonOptoon";

const sealOptions = [
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  },
  {
    img: assest.seal_img
  }
];

const SealOptions = () => {
  return (
    <CommonOpton title="Seal">
      <SealOptionsStyled disablePadding>
        {sealOptions.map((item, index) => (
          <ListItem disablePadding key={`sealOption_${index + 1}`}>
            <Button type="button">
              <Image src={item.img} alt="" width={33} height={32} />
            </Button>
          </ListItem>
        ))}
      </SealOptionsStyled>
    </CommonOpton>
  );
};

export default SealOptions;
