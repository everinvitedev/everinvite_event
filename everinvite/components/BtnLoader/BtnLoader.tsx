import { Box, Typography } from "@mui/material";

interface btnProps {
  btnText?: string;
}
const BtnLoader = ({ btnText = "" }: btnProps) => {
  return (
    <Box className="customBtn_loader">
      <Box className="customBtn_load"/>
      <Typography variant="body1">{btnText}</Typography>
    </Box>
  );
};

export default BtnLoader;
