import assest from "@/json/assest";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import { InvitaionEventStyled } from "@/styles/StyledComponents/InvitaionEventStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import Datepickersection from "@/ui/Datepicker/Datepickersection";
import CustomSelect from "@/ui/Filter/CustomSelect";
import CalendarIconNew from "@/ui/Icons/CalendarIconNew";
import EditPenIcon from "@/ui/Icons/EditPenIcon";
import EmailIcon from "@/ui/Icons/EmailIcon";
import Location from "@/ui/Icons/Location";
import ManIcon from "@/ui/Icons/ManIcon";
import PhoneIcon from "@/ui/Icons/PhoneIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import {
  Box,
  Button,
  Grid,
  List,
  ListItem,
  MenuItem,
  Stack,
  Typography
} from "@mui/material";
import React, { useState } from "react";
import CardDefault from "../CardDefault/CardDefault";
import MessaesWrapperInvitation from "../MessaesWrapper/MessaesWrapperInvitation";

interface AddMessagesProps {
  // goToFirstStep?: () => void;
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

const timeList = [
  {
    value: "6:30 pm"
  },
  {
    value: "7:00 pm"
  },
  {
    value: "7:30 pm"
  }
];

const timeType = [
  {
    value: "PT"
  },
  {
    value: "GMT"
  }
];

const InvitationEventDetails: React.FC<AddMessagesProps> = ({
  buttonClickNext,
  buttonClickPrev
}) => {
  // const router = useRouter();
  const [addCoHost, setAddCoHost] = useState(false);

  const handelAddCoHostOpen = () => {
    setAddCoHost(true);
  };

  const handelAddCoHostClose = () => {
    setAddCoHost(false);
  };

  return (
    <Box className="GreeteingsEditWrp">
      <InvitaionEventStyled className="cmnOverflowGift">
        <MessaesWrapperInvitation
          leftImage={
            <CardDefault
              frontCard={assest?.cardEditorImg1}
              backCard={assest?.thankYouCardBack}
              customClass="greetingsEditors"
            />
          }
          buttonNameTxt="Event Listing"
          buttonClickNext={buttonClickNext}
          buttonClickPrev={buttonClickPrev}
          extraClass="invitationwrapEdit"
          buttonWithNext="Gifting"
          hidenext
          isArrowCustom="Gifting"
        >
          <Box className="eventDetailsWrppr">
            <Typography variant="h4" className="eventHead">
              Event Details
            </Typography>
            <Box className="eventDetailsInnr">
              <Box className="cmnBackBox eventListedBox">
                <Grid container spacing={2.2}>
                  <Grid item lg={12} xs={12}>
                    <Box className="eventlistedInput">
                      <InputFieldCommon
                        placeholder="Your event title"
                        isHeading
                        headingText="Event Name"
                      />
                    </Box>
                  </Grid>

                  <Grid item lg={12} xs={12}>
                    <Box className="eventlistedInput">
                      <Datepickersection
                        laleblName="Event Date"
                        CalendarPropsIcon={CalendarIconNew}
                        label="Your event date"
                      />
                    </Box>
                  </Grid>

                  <Grid item lg={12} xs={12}>
                    <Box className="Input_heading">
                      <Typography variant="body1">Event Time</Typography>
                    </Box>

                    <Grid container spacing={2.2}>
                      <Grid item lg={6} xs={12}>
                        <Box className="eventSelectEditr">
                          <CustomSelect initialValue="6:00 pm">
                            {timeList.map((data, index) => (
                              <MenuItem
                                value={data.value}
                                key={`timlist_${index + 1}`}
                              >
                                {data.value}
                              </MenuItem>
                            ))}
                          </CustomSelect>
                        </Box>
                      </Grid>

                      <Grid item lg={6} xs={12}>
                        <Box className="eventSelectEditr">
                          <CustomSelect initialValue="PT">
                            {timeType.map((data, index) => (
                              <MenuItem
                                value={data.value}
                                key={`timtype_${index + 1}`}
                              >
                                {data.value}
                              </MenuItem>
                            ))}
                          </CustomSelect>
                        </Box>
                      </Grid>
                    </Grid>
                  </Grid>

                  <Grid item lg={12} xs={12}>
                    <Box className="eventlistedInput">
                      <InputFieldCommon
                        placeholder="Your event location"
                        isHeading
                        headingText="Event Location"
                        adorMentIcon={<Location />}
                      />
                    </Box>
                  </Grid>

                  <Grid item lg={12} xs={12}>
                    <Box className="eventlistedInput">
                      <InputFieldCommon
                        placeholder="Enter host name"
                        isHeading
                        headingText="Host Name"
                        adorMentIcon={<Location />}
                      />
                    </Box>
                  </Grid>

                  <Grid item lg={12} xs={12}>
                    <Box className="eventlistedInput">
                      <InputFieldCommon
                        placeholder="Enter host phone number"
                        isHeading
                        headingText="Phone Number"
                        adorMentIcon={<PhoneIcon />}
                      />
                    </Box>
                  </Grid>

                  <Grid item lg={12} xs={12}>
                    <Box className="eventlistedInput textarea small">
                      <InputFieldCommon
                        placeholder="Enter additional notes"
                        multiline
                        isHeading
                        headingText="Additional Notes"
                      />
                    </Box>
                  </Grid>
                </Grid>
              </Box>

              <Box className="cmnBackBox eventCoHost">
                <Box className="eventCoHostTop">
                  <Typography variant="h4" className="eventHeadDtl">
                    Do you want to add Co-host?
                  </Typography>
                  <CustomButtonPrimary
                    variant="contained"
                    color="primary"
                    className="addCustmBtn"
                    onClick={handelAddCoHostOpen}
                  >
                    Add
                  </CustomButtonPrimary>
                </Box>

                <Box className="eventCoHostBtm">
                  <Box className="eventlistedInput boldInput">
                    <InputFieldCommon
                      placeholder="Co-host name here"
                      adorMentIcon={
                        <Box className="editDeleteBtn">
                          <List>
                            <ListItem>
                              <Button>
                                <EditPenIcon />
                              </Button>
                            </ListItem>
                            <ListItem>
                              <Button>
                                <TrashIcon />
                              </Button>
                            </ListItem>
                          </List>
                        </Box>
                      }
                    />
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </MessaesWrapperInvitation>
      </InvitaionEventStyled>
      {/* Add Co-Host */}
      <MuiModalWrapper
        open={addCoHost}
        onClose={handelAddCoHostClose}
        className="cmnModalStyled paddingBtmLow"
      >
        <BtoBModalWrap>
          <Box className="secheadingModal">
            <Typography variant="h2" className="HeadingModalHd">
              Add Co-Host
            </Typography>
            <Typography variant="body1">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
              commodo at sit mi sed gravida et imperdiet
            </Typography>
          </Box>
          <Grid container spacing={2.5} className="editProfile">
            <Grid item xs={12} className="editProfileInput">
              <InputFieldCommon
                placeholder="Enter name"
                isHeading
                headingText="Name*"
                className="cmnPadding"
                adorMentIcon={<ManIcon />}
              />
            </Grid>
            <Grid item xs={12} className="editProfileInput">
              <InputFieldCommon
                placeholder="Enter email address"
                isHeading
                headingText="Email Address *"
                className="cmnPadding"
                adorMentIcon={<EmailIcon />}
              />
            </Grid>
          </Grid>
          <Stack
            direction="column"
            alignItems="center"
            className="Btn_Stack cmnMargin"
          >
            <CustomButtonPrimary variant="contained" color="primary" fullWidth>
              Add Co-Host
            </CustomButtonPrimary>
            <CustomButtonPrimary
              variant="text"
              color="primary"
              fullWidth
              onClick={handelAddCoHostClose}
            >
              Cancel
            </CustomButtonPrimary>
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper>
    </Box>
  );
};

export default InvitationEventDetails;
