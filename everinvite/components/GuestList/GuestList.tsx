import { guestListdata } from "@/json/mock/guestList.mock";
import { GuestListStyled } from "@/styles/StyledComponents/GuestListStyled";
import { Box, Stack, Typography } from "@mui/material";

const GuestList = () => {
  return (
    <GuestListStyled>
      <Typography className="title">Guest List</Typography>
      <Box className="guest_list_outer">
        <Stack direction="row" flexWrap="wrap" className="guests_list">
          {guestListdata.map((item, index) => (
            <Typography
              className="guest_name"
              key={`guestListdata_${index + 1}`}
            >
              {item.name}
            </Typography>
          ))}
        </Stack>
      </Box>
    </GuestListStyled>
  );
};

export default GuestList;
