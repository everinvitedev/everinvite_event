import assest from "@/json/assest";
import { chatData } from "@/json/mock/chat.Mock";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CrossIcon2 from "@/ui/Icons/CrossIcon2";
import CrossIconWhite from "@/ui/Icons/CrossIconWhite";
import EditPenIcon from "@/ui/Icons/EditPenIcon";
import EmailIcon from "@/ui/Icons/EmailIcon";
import EyeOpen from "@/ui/Icons/EyeOpen";
import GalleryIcon from "@/ui/Icons/GalleryIcon";
import HamburgerIcon from "@/ui/Icons/HamburgerIcon";
import MsgUserIcon from "@/ui/Icons/MsgUserIcon";
import PlusIcon2 from "@/ui/Icons/PlusIcon2";
import ShareIcon from "@/ui/Icons/ShareIcon";
import SmileIcon from "@/ui/Icons/SmileIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  Link,
  List,
  ListItem,
  Menu,
  MenuItem,
  Radio,
  RadioGroup,
  Stack,
  Typography
} from "@mui/material";
import Image from "next/image";
import React, { useState } from "react";

type AttendListItem = {
  icon: React.ReactNode;
  name: string;
  count: string | number;
};

interface EventNameInterface {
  image: string;
  Premium?: boolean;
  eventName: string;
  eventNameLink?: string;
  eventDate: string;
  hostName: string;
  sendMessage?: boolean;
  attendList: AttendListItem[];
}
function EventNameHeading({
  image,
  Premium,
  eventName,
  eventNameLink,
  eventDate,
  hostName,
  sendMessage,
  attendList
}: EventNameInterface) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const [openChatModal, setOpenChatModal] = useState(false);
  const [createPoll, setCreatePoll] = useState(false);
  const [value, setValue] = React.useState("female");
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleOpenChatModal = () => {
    setOpenChatModal(true);
  };

  const handleCloseChatModal = () => {
    setOpenChatModal(false);
  };
  const handelCreatePollOpen = () => {
    setCreatePoll(true);
  };

  const handelCreatePollClose = () => {
    setCreatePoll(false);
  };

  const handleCreatePollOpenCustom = () => {
    handelCreatePollOpen();
    handleCloseChatModal();
  };

  const handleCreatePollCloseCustom = () => {
    handelCreatePollClose();
    handleOpenChatModal();
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue((event.target as HTMLInputElement).value);
  };

  return (
    <Box className="eventSecBox">
      <Box className="eventFgr">
        <figure>
          <Image src={image} width={124} height={174} alt="no image" />
        </figure>
      </Box>
      <Box className="eventDetailsRt">
        <Box
          className={
            sendMessage ? "eventDetlsHost" : "eventDetlsHost notMessage"
          }
        >
          <Box className="eventNameLft">
            {Premium && (
              <Typography variant="caption" className="premiumSpan">
                <i>
                  <Image
                    src={assest?.premiumLogo}
                    width={23}
                    height={23}
                    alt="no image"
                  />
                </i>
                Premium
              </Typography>
            )}

            <Typography variant="h3" className="eventNameSec">
              <Link href={eventNameLink || ""}>{eventName}</Link>
            </Typography>

            <Typography variant="caption" className="dateEvents">
              {eventDate}
            </Typography>

            <Typography variant="caption" className="hostMember">
              {hostName}
            </Typography>
          </Box>

          {sendMessage && (
            <Box className="eventNameRtt">
              <List>
                <ListItem>
                  <CustomButtonPrimary
                    variant="contained"
                    color="primary"
                    className="sendMsgBtn"
                    onClick={handleOpenChatModal}
                  >
                    Send Message
                  </CustomButtonPrimary>
                </ListItem>

                <ListItem>
                  <Button
                    className="detailsInfoBtn"
                    id="basic-button"
                    aria-controls={open ? "basic-menu" : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? "true" : undefined}
                    onClick={handleClick}
                  >
                    <HamburgerIcon />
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
                        <EditPenIcon IconWidth="15" IconHeight="15" />
                      </i>{" "}
                      Edit
                    </MenuItem>
                    <MenuItem>
                      <i className="iconSecMn">
                        <TrashIcon IconWidth="16" IconHeight="16" />
                      </i>{" "}
                      Delete
                    </MenuItem>

                    <MenuItem>
                      <i className="iconSecMn">
                        <ShareIcon />
                      </i>{" "}
                      Share
                    </MenuItem>

                    <MenuItem>
                      <i className="iconSecMn">
                        <EyeOpen />
                      </i>{" "}
                      View Questions
                    </MenuItem>
                  </Menu>
                </ListItem>
              </List>
            </Box>
          )}
        </Box>

        <Box className="attendMettingLst">
          <List>
            {attendList.map((item, index) => (
              <ListItem key={`attendList_${index + 1}`}>
                <Box className="attendListOuter">
                  <i className="iconList">{item.icon}</i>
                  <Box className="attendListRtSc">
                    <Typography variant="h3">{item.name}</Typography>
                    <Typography variant="caption" className="numberAttend">
                      {item.count}
                    </Typography>
                  </Box>
                </Box>
              </ListItem>
            ))}
          </List>
        </Box>
      </Box>

      {/* Chat Modal */}
      <MuiModalWrapper
        open={openChatModal}
        onClose={handleCloseChatModal}
        className="msgModal"
        noHeader
      >
        <BtoBModalWrap>
          <Box className="chatBox">
            <Box className="msgTop">
              <Box className="msgTopLeft">
                <Box className="userImg">
                  <Image
                    src={assest.msgChatUser}
                    alt="img"
                    width={48}
                    height={48}
                  />
                </Box>
                <Box className="userName">
                  <Typography>Event Name</Typography>
                  <Typography>All guest</Typography>
                </Box>
              </Box>
              <Box className="msgTopRgt">
                <Button
                  className="chatCrossBtn"
                  disableRipple
                  onClick={handleCloseChatModal}
                >
                  <CrossIconWhite />
                </Button>
              </Box>
            </Box>
            <Box className="chatList">
              <Box className="msgBtm">
                {chatData.map((item) => (
                  <>
                    {item.role === "sender" && (
                      <Stack spacing={2} direction="row" className="senderMsg">
                        <Box className="msgBtmLeft">
                          <MsgUserIcon />
                        </Box>
                        <Box className="msgBtmRgt">
                          <Typography className="name">
                            {item.fullName}
                          </Typography>
                          <Box>
                            {item.msg.map((msgItem) => (
                              <Typography className="textMsg">
                                {msgItem.text}
                              </Typography>
                            ))}
                          </Box>
                        </Box>
                      </Stack>
                    )}
                    {item.role === "self" && (
                      <Stack spacing={2} direction="row" className="selfMsg">
                        <Box className="msgSelft">
                          <Typography className="time">{item.time}</Typography>
                          <Box className="textContent">
                            {item.msg.map((msgItem) => (
                              <>
                                {"text" in msgItem && (
                                  <Typography className="slefTextMsg">
                                    {msgItem.text}
                                  </Typography>
                                )}
                                {"photo" in msgItem && (
                                  <figure className="imgText">
                                    <img
                                      src={msgItem.photo}
                                      alt="img"
                                      width={148}
                                      height={148}
                                    />
                                  </figure>
                                )}
                              </>
                            ))}
                          </Box>
                        </Box>
                      </Stack>
                    )}
                  </>
                ))}

                <Box className="pollSec">
                  <Typography variant="h5" className="pollCnt">
                    Poll Name Here
                  </Typography>
                  <Button className="option">
                    <Typography className="optionSec">Option 1</Typography>
                    <Box className="numSec">
                      <Typography className="num">80</Typography>
                    </Box>
                  </Button>
                  <Button className="option">
                    <Typography className="optionSec">Option 2</Typography>
                    <Box className="numSec numSec1">
                      <Typography className="num">45</Typography>
                    </Box>
                  </Button>
                  <Button className="option">
                    <Typography className="optionSec">Option 3</Typography>
                    <Box className="numSec numSec2">
                      <Typography className="num">65</Typography>
                    </Box>
                  </Button>
                  <Link href="#url" className="viewDetails">
                    View Details
                  </Link>
                </Box>
              </Box>
            </Box>
            <Box className="inputPart">
              <Box className="inputBox">
                <Button disableRipple>
                  <SmileIcon />
                </Button>
                <InputFieldCommon
                  placeholder="Type a message"
                  className="msgInput"
                />
              </Box>
              <Box className="galleryIcon">
                <Button disableRipple className="galleryBtn">
                  <GalleryIcon />
                  <input type="file" className="gallaryFile" />
                </Button>
              </Box>
              <Box className="plusIcon">
                <Button
                  disableRipple
                  className="plusBtn"
                  onClick={handleCreatePollOpenCustom}
                >
                  <PlusIcon2 />
                </Button>
              </Box>
            </Box>
          </Box>
        </BtoBModalWrap>
      </MuiModalWrapper>

      {/* Create Poll */}
      <MuiModalWrapper
        open={createPoll}
        onClose={handleCreatePollCloseCustom}
        noHeader
        className="createPollModal cmnModalStyled"
      >
        <Box className="modalHead">
          <Typography variant="h2">Create Poll</Typography>
          <Button
            className="crossBtn"
            disableRipple
            onClick={handleCreatePollCloseCustom}
          >
            <CrossIcon2 />
          </Button>
        </Box>
        <BtoBModalWrap className="createPollWrapper">
          <Grid container spacing={2.5} className="createPoll">
            <Grid item xs={12} className="createPollInput eventlistedInput">
              <InputFieldCommon
                placeholder="Enter poll subject"
                isHeading
                headingText="Subject"
                adorMentIcon={<EmailIcon />}
                className="cmnPadding"
              />
            </Grid>
            <Grid item xs={12} className="createPollInput">
              <FormControl className="optionSec">
                <FormLabel id="demo-controlled-radio-buttons-group">
                  Option
                </FormLabel>
                <RadioGroup
                  aria-labelledby="demo-controlled-radio-buttons-group"
                  name="controlled-radio-buttons-group"
                  value={value}
                  onChange={handleChange}
                  className="radioGrpCustom"
                >
                  <FormControlLabel
                    value="Option1"
                    control={<Radio />}
                    label="Option 1"
                  />
                  <FormControlLabel
                    value="Option2"
                    control={<Radio />}
                    label="Option 2"
                  />
                </RadioGroup>
              </FormControl>
            </Grid>
          </Grid>
          <Link href="#url" className="addNew">
            Add New Option
          </Link>
          <Stack
            direction="column"
            alignItems="center"
            className="Btn_Stack createPollBtn"
          >
            <CustomButtonPrimary variant="contained" color="primary" fullWidth>
              Create Poll
            </CustomButtonPrimary>
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper>
    </Box>
  );
}

export default EventNameHeading;
