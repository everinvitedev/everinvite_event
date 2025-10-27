/* eslint-disable react/destructuring-assignment */
import { primaryColors } from "@/themes/_muiPalette";
import styled from "@emotion/styled";
import { IconButton, MenuItem } from "@mui/material";
import OutlinedInput from "@mui/material/OutlinedInput";
import Select, { SelectProps } from "@mui/material/Select";
import { useState } from "react";
import DropDownIcon from "../Icons/DropdownIcon";

const CustomSelectWrapper = styled(Select)`
  &.MuiOutlinedInput-root {
    background-color: ${primaryColors.white};
    padding: 10px 12.5px;

    min-height: 44px;
    border: 1px solid ${primaryColors.colorE9E9E9};
    min-width: 178px;
    border-radius: 0;
    .MuiSelect-select {
      padding: 0;
      /* padding-right: 40px; */
      color: ${primaryColors.colorB3B3B3};
      font-size: 14px;
      font-weight: 400;
      text-align: left;
      padding-right: 10px;
    }
    fieldset {
      display: none;
    }
    .MuiSelect-icon {
      padding: 0;
      line-height: 0;
      top: 50%;
      transform: translateY(-50%);
    }
  }
  .menu_item {
    &.MuiMenuItem-root {
      color: ${primaryColors.black};
    }
  }
`;
interface CustomSelectProps {
  initialValue: string;
}
const CustomSelect: React.FC<CustomSelectProps & SelectProps> = ({
  initialValue,
  ...props
}) => {
  const MenuProps = {
    PaperProps: {
      style: {
        width: "auto"
        // backgroundColor:"#000"
      }
    }
  };

  const [value, setValue] = useState("");

  const handleChange = (event: any) => {
    setValue(event.target.value as string);
  };
  console.log("value===========================", value);

  return (
    <CustomSelectWrapper
      displayEmpty
      input={<OutlinedInput />}
      IconComponent={(props) => {
        return (
          <IconButton {...props}>
            <DropDownIcon />
          </IconButton>
        );
      }}
      value={value}
      onChange={handleChange}
      MenuProps={MenuProps}
      inputProps={{ "aria-label": "Without label" }}
      {...props}
    >
      <MenuItem value="" className="menu_item" sx={{ display: "none" }}>
        {initialValue}
      </MenuItem>
      {props.children}
    </CustomSelectWrapper>
  );
};

export default CustomSelect;
