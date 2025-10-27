import React from 'react'

import { Switch, SwitchProps, styled } from "@mui/material";
import { primaryColors } from '@/themes/_muiPalette';

const CustomSwitchStyled = styled((props: SwitchProps) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  width: 39,
  height: 25,
  padding: 0,
  margin: '0 15px',
  "& .MuiSwitch-switchBase": {
    padding: 0,
    margin: 0,
    transitionDuration: "300ms",
    color: primaryColors.primary2,
    transform: "translate(4px,2.5px)",
    "& + .MuiSwitch-track": {
        backgroundColor: 'rgba(232, 244, 244, 100%)',
    },
    "&.Mui-checked": {
      transform: "translate(16px,2.5px)",

      color: "#fff",
      "& + .MuiSwitch-track": {
        backgroundColor: primaryColors.primary,
        opacity: 1,
        border: 0
      },
      "&.Mui-disabled + .MuiSwitch-track": {
        opacity: 0.5
      }
    },
    "&.Mui-focusVisible .MuiSwitch-thumb": {
      color: "#33cf4d",
      border: "6px solid #fff"
    },
    "&.Mui-disabled .MuiSwitch-thumb": {
      color:
        theme.palette.mode === "light"
          ? theme.palette.grey[100]
          : theme.palette.grey[600]
    },
    "&.Mui-disabled + .MuiSwitch-track": {
      opacity: theme.palette.mode === "light" ? 0.7 : 0.3
    }
  },
  "& .MuiSwitch-thumb": {
    boxSizing: "border-box",
    width: 19,
    height: 19
  },
  "& .MuiSwitch-track": {
    borderRadius: 26 / 2,
    backgroundColor: theme.palette.mode === "light" ? "#E9E9EA" : "#39393D",
    opacity: 1,
    transition: theme.transitions.create(["background-color"], {
      duration: 500
    })
  }
}));

const CommonSwitch: React.FC<SwitchProps> = ({ ...others }) => {
  return <CustomSwitchStyled {...others} />;
};

export default CommonSwitch;

