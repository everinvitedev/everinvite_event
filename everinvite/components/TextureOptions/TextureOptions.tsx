import assest from "@/json/assest";
import { LinerOptionsStyled } from "@/styles/StyledComponents/LinerOptionsStyled";
import { Box, Button, ListItem } from "@mui/material";
import Image from "next/image";
import React from "react";
import CommonOpton from "../CommonOption/CommonOptoon";

interface TextureOPtionsProps {
  isUpload?: boolean;
  options: any[];
}

const TextureOptions: React.FC<TextureOPtionsProps> = ({
  isUpload,
  options
}) => {
  return (
    <CommonOpton title="Textures">
      <LinerOptionsStyled disablePadding>
        {isUpload && (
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
        )}
        {options.map((item, index) => (
          <ListItem disablePadding key={`texture_${index + 1}`}>
            <Button type="button">
              <Image src={item.img} alt="" width={39} height={39} />
            </Button>
          </ListItem>
        ))}
      </LinerOptionsStyled>
    </CommonOpton>
  );
};

export default TextureOptions;
