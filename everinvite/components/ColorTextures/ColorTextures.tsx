import {
  textureOptions,
  textureOptionsTwo
} from "@/json/mock/textureOptions.mock";
import { Box, styled } from "@mui/material";
import React from "react";
import SolidColors from "../SolidColors/SolidColors";
import TextureOptions from "../TextureOptions/TextureOptions";

const ColorTexturesStyled = styled(Box)`
  .solid_colors {
    margin: 0 0 18px;
  }
`;

interface ColorTexturesProps {
  typeTwo?: boolean;
}

const ColorTextures: React.FC<ColorTexturesProps> = ({ typeTwo }) => {
  return (
    <ColorTexturesStyled>
      <Box className="solid_colors">
        <SolidColors />
      </Box>
      <Box className="textures_div">
        {typeTwo ? (
          <TextureOptions options={textureOptionsTwo} />
        ) : (
          <TextureOptions options={textureOptions} isUpload />
        )}
      </Box>
    </ColorTexturesStyled>
  );
};

export default ColorTextures;
