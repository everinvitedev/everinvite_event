/* eslint-disable no-unused-vars */
/* eslint-disable unused-imports/no-unused-vars */
import { primaryColors } from "@/themes/_muiPalette";
import styled from "@emotion/styled";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch, { SwitchProps } from "@mui/material/Switch";

export const IOSSwitch = styled((props: SwitchProps) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  width: 57,
  height: 30,
  padding: 0,
  borderRadius: 40,
  "& .MuiSwitch-switchBase": {
    padding: 0,
    margin: 3,
    transitionDuration: "300ms",
    transform: "translateX(1px)",
    "&.Mui-checked": {
      transform: "translateX(28px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        backgroundColor: primaryColors.primary2,
        opacity: 1,
        border: 0
      },
      "&.Mui-disabled + .MuiSwitch-track": {
        opacity: 0.5
      }
    },
    "&.Mui-focusVisible .MuiSwitch-thumb": {
      color: primaryColors.info,
      border: "6px solid #fff"
    }
  },
  "& .MuiSwitch-thumb": {
    boxSizing: "border-box",
    width: 23,
    height: 23
  },
  "& .MuiSwitch-track": {
    borderRadius: 40,
    backgroundColor: "rgba(0,64,64,.20)",
    opacity: 1
    // transition: theme.transitions.create(['background-color'], {
    //   duration: 500,
    // }),
  }
}));

interface props extends SwitchProps {
  label?: string;
}

export default function CustomSwitch({ label, ...others }: props) {
  return (
    <FormControlLabel
      control={<IOSSwitch sx={{ m: 1 }} {...others} />}
      label={label}
    />
  );
}
