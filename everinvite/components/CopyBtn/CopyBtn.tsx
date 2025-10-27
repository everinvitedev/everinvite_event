import { primaryColors } from "@/themes/_muiPalette";
import CopyIcon from "@/ui/Icons/CopyIcon";
import styled from "@emotion/styled";
import { Box, Button } from "@mui/material";

export const CopyBtnWrapper = styled(Box)`
  button {
    width: 56px;
    height: 55px;
    min-width: 0;
    background-color: ${primaryColors.primary2};
    border-radius: 8px;
    &:hover {
      background-color: ${primaryColors.primary};
    }
  }
`;

const CopyBtn = () => {
  return (
    <CopyBtnWrapper>
      <Button>
        <CopyIcon />
      </Button>
    </CopyBtnWrapper>
  );
};

export default CopyBtn;
