import { CustomPaginationStyled } from "@/styles/StyledComponents/CustomPaginationStyled";
import Pagination, { PaginationProps } from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import React from "react";

type CustomPaginationProps = PaginationProps & {
  // You can add any additional props here if needed
};

const CustomPagination: React.FC<CustomPaginationProps> = (props) => {
  return (
    <CustomPaginationStyled>
      <Stack spacing={1.1} className="customPaginate">
        <Pagination {...props} />
      </Stack>
    </CustomPaginationStyled>
  );
};

export default CustomPagination;
