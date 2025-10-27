import { Box, styled } from "@mui/material";
import EnvelopColors from "../EnvelopColors/EnvelopColors";
import SealOptions from "../SealOptions/SealOptions";

const ColorSealCompStyled = styled(Box)`
  .envelop_options {
    margin: 0 0 18px;
  }
`;

const ColorSealComp = () => {
  return (
    <ColorSealCompStyled>
      <Box className="envelop_options">
        <EnvelopColors />
      </Box>
      <Box className="seal_options">
        <SealOptions />
      </Box>
    </ColorSealCompStyled>
  );
};

export default ColorSealComp;
