/* eslint-disable no-nested-ternary */
/* eslint-disable react/no-array-index-key */
import ArrowRightIcon from "@/ui/Icons/ArrowRightIcon";
import HamburgerIcon from "@/ui/Icons/HamburgerIcon";
import { Box, Button, List, ListItem, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import React from "react";

type attendListCard = {
  nameHead: string | boolean;
  nameList: string | boolean;
};

interface EventCardInterface {
  image: string;
  name: string;
  date: string;
  host: string;
  attendListed?: boolean;
  attendList?: attendListCard[] | any;
  isRight?: boolean;
  detailsClick?: () => void;
  anchorLink?: string;
}

function EventCard({
  image,
  name,
  date,
  host,
  attendList,
  attendListed,
  isRight,
  detailsClick,
  anchorLink
}: EventCardInterface) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  // const handleClose = () => {
  //   setAnchorEl(null);
  // };

  return (
    <Box className="EventCardWrppr">
      <Box className="EventCardFigr">
        <figure className="main_img">
          <Image src={image} width={66} height={95} alt="no image" />
        </figure>
      </Box>

      <Box className="EventCardCntnts">
        <Box className="eventDetailsRow">
          <Box className="eventDetailsColLf">
            <Typography variant="h5" className="eventHead">
              <Link href={anchorLink ? anchorLink : ""}>{name}</Link>
            </Typography>
            <Typography variant="caption" className="eventDate">
              {date}
            </Typography>
            <Typography variant="caption" className="hostName">
              {host}
            </Typography>
          </Box>

          <Box className="eventDetailsColRt">
            {attendListed && (
              <List className={isRight ? "event_list" : "eventAttendListed"}>
                {attendList.map((item2: any, index2: number) => (
                  <ListItem
                    key={index2}
                    className={
                      item2?.nameList === "in" || item2?.nameList === "out"
                        ? "chipBox"
                        : ""
                    }
                  >
                    <>
                      {" "}
                      <Typography variant="h5" className="attenHead">
                        {item2?.nameHead && item2?.nameHead}
                      </Typography>
                      {item2?.nameList === "out" ? (
                        <Typography variant="caption" className="not_attend">
                          You did not attend
                        </Typography>
                      ) : item2?.nameList === "in" ? (
                        <Typography variant="caption" className="attendCaption">
                          You attended
                        </Typography>
                      ) : (
                        <Typography variant="body1">
                          {item2.nameList}
                        </Typography>
                      )}
                    </>
                  </ListItem>
                ))}
              </List>
            )}
            <Box className="viewDetailsSec">
              <List>
                <ListItem>
                  <Button className="detailsLinkAnc" onClick={detailsClick}>
                    View Details{" "}
                    <i className="arrRt">
                      <ArrowRightIcon />
                    </i>
                  </Button>
                </ListItem>

                <ListItem>
                  <Button
                    id="basic-button"
                    aria-controls={open ? "basic-menu" : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? "true" : undefined}
                    onClick={handleClick}
                    className="detailsInfoBtn"
                  >
                    <HamburgerIcon />
                  </Button>
                  {/* <Menu
                    id="basic-menu"
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    MenuListProps={{
                      "aria-labelledby": "basic-button"
                    }}
                    className="menuDropdownGlbl"
                  >
                    <MenuItem onClick={handleClose}>Menu1</MenuItem>
                    <MenuItem onClick={handleClose}>Menu2</MenuItem>
                  </Menu> */}
                </ListItem>
              </List>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default EventCard;
