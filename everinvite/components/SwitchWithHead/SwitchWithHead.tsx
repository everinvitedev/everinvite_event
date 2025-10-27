import { SwitchWithHeadStyled } from "@/styles/StyledComponents/SwitchWithHeadStyled";
import CustomSwitch from "@/ui/CustomSwitch/CustomSwitch";
import { Box } from "@mui/material";
import React from "react";

interface SwitchHeadInterface {
  children: React.ReactNode;
  customClass?: string;
}
function SwitchWithHead({ customClass, children }: SwitchHeadInterface) {
  return (
    <SwitchWithHeadStyled className={customClass && customClass}>
      <Box className="enableSwitchGift">
        <Box className="enableSwitchGiftLf">{children}</Box>
        <Box className="enableSwitchGiftRt">
          <CustomSwitch />
        </Box>
      </Box>
    </SwitchWithHeadStyled>
  );
}

export default SwitchWithHead;
