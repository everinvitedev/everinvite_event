/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable react/no-array-index-key */

import { CommonTabStyled } from "@/styles/StyledComponents/CommonTabStyled";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import { Typography } from "@mui/material";
import Box, { BoxProps } from "@mui/material/Box";

import Stack from "@mui/material/Stack";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import React, { useState } from "react";

export interface TabPanelProps {
  children?: React.ReactNode;
  index?: number;
  value?: number | string;
  label?: string | React.ReactNode;
}
export function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <Box
      role="tabpanel"
      hidden={value !== index}
      {...other}
      className="tab_panel"
    >
      {value === index && <>{children}</>}
    </Box>
  );
}

const CommonTab = ({
  tablist,
  buttonText,
  boxprops,
  showText,
  stackClass,
  customClassName,
  onButtonClick
}: {
  tablist: TabPanelProps[];
  buttonText?: string;
  boxprops?: BoxProps;
  stackClass?: boolean | string;
  showText?: boolean | string | React.ReactNode;
  customClassName?: boolean | string | React.ReactNode;
  onButtonClick?: () => void;
}) => {
  const [value, setValue] = useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <CommonTabStyled
      className={`${customClassName && customClassName}`}
      sx={{ width: "100%" }}
      {...boxprops}
    >
      <Stack
        direction="row"
        alignItems="center"
        flexWrap="wrap"
        justifyContent="space-between"
        className={`btnTabs-wrap ${stackClass && stackClass}`}
        sx={{
          width: "auto"
        }}
      >
        <Tabs value={value} onChange={handleChange} variant="scrollable">
          {tablist.map((item, idx) => (
            <Tab label={item.label} key={idx} />
          ))}
        </Tabs>

        {showText && (
          <Typography variant="caption" className="showTxt">
            {showText}
          </Typography>
        )}

        {buttonText ? (
          <CustomButtonPrimary
            variant="contained"
            color="primary"
            className="rgt-btn"
            onClick={onButtonClick}
          >
            {buttonText}
          </CustomButtonPrimary>
        ) : null}
      </Stack>
      <Box className="alltablListBtm">
        {tablist.map((item, idx) => (
          <CustomTabPanel value={value} index={idx} key={idx}>
            {item.children}
          </CustomTabPanel>
        ))}
      </Box>
    </CommonTabStyled>
  );
};

export default CommonTab;
