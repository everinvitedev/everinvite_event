import { CommonOptionStyled } from "@/styles/StyledComponents/CommonOptionStyled";
import { Box, Typography } from "@mui/material";
import React from "react";

interface CommonOptionProps {
  title: string;
  children: React.ReactNode;
}

const CommonOpton: React.FC<CommonOptionProps> = ({ title, children }) => {
  return (
    <CommonOptionStyled>
      <Typography className="title">{title}</Typography>
      <Box className="option_wrapper">{children}</Box>
    </CommonOptionStyled>
  );
};

export default CommonOpton;
