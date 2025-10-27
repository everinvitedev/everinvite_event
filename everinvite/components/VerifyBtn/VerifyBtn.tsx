import { primaryColors } from "@/themes/_muiPalette";
import styled from "@emotion/styled";
import { Button } from "@mui/material";
import { Box } from "@mui/system";

export const VerifyBtnWrapper = styled(Box)`
  .verifyBtn {
    text-transform: none;
    font-size: 16px;
    font-weight: 500;
    min-width: auto;
    padding: 0;
    color: ${primaryColors.primary2} !important;
  }
`;

const VerifyBtn = () => {
  return (
    <VerifyBtnWrapper>
      <Button className="verifyBtn" disableRipple>Verify</Button>
    </VerifyBtnWrapper>
  );
};

export default VerifyBtn;
