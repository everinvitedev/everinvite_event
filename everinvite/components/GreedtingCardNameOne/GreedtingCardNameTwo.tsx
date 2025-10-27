import assest from "@/json/assest";
import { GreedtingCardNameOneWrap } from "@/styles/StyledComponents/GreedtingCardNameOneWrap";
import DotsIcon from "@/ui/Icons/DotsIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
import { Box, Button, Menu, MenuItem, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";

const GreedtingCardNameTwo = () => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <GreedtingCardNameOneWrap>
      <Image
        width={64}
        height={85}
        alt=""
        src={assest.pinkLeftLeaf}
        className="pinkLeftLeaf"
      />
      <figure className="small_greetings">
        <Image width={77} height={109} src={assest.ThankYou1} alt="" />
      </figure>
      <Box className="rgt_cont">
        <Typography variant="body1">Greetings Card Name</Typography>
        <Box className="span_txt">
          <Typography variant="body1">Event Date:</Typography>
          <Typography variant="caption">Tue Jul 16, 2024</Typography>
        </Box>
        <Box className="span_txt">
          <Typography variant="body1">Event Create:</Typography>
          <Typography variant="caption">Tue Jul 16, 2024</Typography>
        </Box>
      </Box>
      <Button
        className="three_dots"
        id="basic-button"
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
      >
        <DotsIcon />
      </Button>

      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button"
        }}
        className="menuListedEditBtn"
      >
        <MenuItem>
          <i className="iconSecMn">
            <TrashIcon IconWidth="16" IconHeight="16" />
          </i>{" "}
          Delete
        </MenuItem>
      </Menu>
    </GreedtingCardNameOneWrap>
  );
};

export default GreedtingCardNameTwo;
