import { Box, Typography } from "@mui/material";
import React from "react";

interface FoodPreferCardInterface {
  name: string;
  total: string;
}

function FoodPreferCard({ name, total }: FoodPreferCardInterface) {
  return (
    <Box className="foodPreferStyled">
      <Typography variant="h3" className="foodHdDfn">
        {name}
      </Typography>
      <Typography variant="body1">{total}</Typography>
    </Box>
  );
}

export default FoodPreferCard;
