import { useEventRegistrationDetails } from "@/hooks/react-query/react-hooks/eventRegistration.hooks";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { pageTabMock } from "@/json/mock/page-tab-description.mock";
import DashboardWrapper from "@/layout/DashboardWrapper/DashboardWrapper";
import { getCookie } from "@/lib/functions/storage.lib";
import { DashboardEventsStyled } from "@/styles/StyledComponents/DashboardEventsStyled";
import { EventsDetailsStyled } from "@/styles/StyledComponents/EventsDetailsStyled";
import { BackStyled } from "@/styles/StyledComponents/BackStyled";
import CustomImagePreviewer from "@/components/custom-image-previewer";
import BackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CopyIcon from "@/ui/Icons/CopyIcon";
import {
  Box,
  Button,
  List,
  ListItem,
  Stack,
  Typography,
  Card,
  CardContent,
  Chip,
  Divider
} from "@mui/material";
import moment from "moment";
import { useRouter } from "next/router";
import React, { useMemo, useState, useEffect } from "react";
import { toast } from "sonner";

const RegistrationDetails = () => {
  const router = useRouter();
  const { id } = router.query;
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  
  const { userData } = useAppSelector((state) => state.userSlice);

  // Open login modal if not authenticated
  useEffect(() => {
    const token = getCookie("everInvite_token");
    if (!token) setIsLoginModalOpen(true);
  }, []);

  const loginModalCloseHandler = () => setIsLoginModalOpen(false);
  const loginModalRedirectionalHandler = () => {
    setIsLoginModalOpen(false);
    router.push("/auth/login");
  };
  
  const isAuthenticated = !!getCookie("everInvite_token");

  const copyToClickBoard = () => {
    const registrationLink = `${window.location.origin}/dashboard/registrations/${id}`;
    navigator.clipboard.writeText(registrationLink);
    toast.success("The link has been copied");
  };

  const { data: registrationDetails, isLoading } = useEventRegistrationDetails(
    id as string
  );

  const registrationData = useMemo(
    () => (registrationDetails?.data?.data || registrationDetails?.data || {}),
    [registrationDetails]
  );
  console.log(registrationDetails,"dataa");
  

  // If not authenticated, render only the login modal container
  if (!isAuthenticated) {
    return (
      <DashboardWrapper
        pageName={pageTabMock.myEvent.name}
        pageDescription={pageTabMock.myEvent.description}
        heading="Registration Details"
      >
        <DashboardEventsStyled>
          {/* Content suppressed while showing login modal */}
        </DashboardEventsStyled>

        <MuiModalWrapper
          open={isLoginModalOpen}
          onClose={loginModalCloseHandler}
          noHeader
          className="cmnModalStyled greetingsSendModal"
        >
          <BtoBModalWrap className="greetingSent top">
            <Box className="greetingsSentTxt">
              <Typography variant="h2" className="greetingsSentHead">
                Log In to Continue
              </Typography>
              <Typography className="greetingsSentPara">
                Access your personalized experience by logging in. Your next step
                is just a click away!
              </Typography>
            </Box>
            <Stack
              direction="column"
              alignItems="center"
              className="Btn_Stack gapmarginTop"
            >
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                onClick={loginModalRedirectionalHandler}
                fullWidth
                type="submit"
                disableRipple
              >
                Login
              </CustomButtonPrimary>
            </Stack>
          </BtoBModalWrap>
        </MuiModalWrapper>
      </DashboardWrapper>
    );
  }

  if (isLoading) {
    return (
      <DashboardWrapper
        pageName={pageTabMock.myEvent.name}
        pageDescription={pageTabMock.myEvent.description}
        heading="Registration Details"
      >
        <DashboardEventsStyled>
          <Typography variant="body1">Loading...</Typography>
        </DashboardEventsStyled>
      </DashboardWrapper>
    );
  }

  const {
    event_title,
    event_summary,
    event_date,
    event_startTime,
    endTime,
    event_location,
    ticketType,
    ticketName,
    ticketPrice,
    ticketAvailable,
    ticketDescription,
    organizerName,
    organizerEmail,
    customQuestions,
    createdAt,
    updatedAt
  } = registrationData;

  const displayImage = registrationData?.imageUrl || (registrationData?.event_imageUrl ? `uploads/event_registration/${registrationData?.event_imageUrl}` : "");

  return (
    <DashboardWrapper
      pageName={pageTabMock.myEvent.name}
      pageDescription={pageTabMock.myEvent.description}
      heading="Registration Details"
    >
      <EventsDetailsStyled>
        <BackStyled className="gapBtmsc">
          <Button onClick={() => router.push("/dashboard/registrations")} startIcon={<BackRoundedIcon />}>
            Back
          </Button>
        </BackStyled>

        <Box className="eventSecBox">
          <Box className="eventFgr">
            <figure className="main_img">
              {!!displayImage && (
                <CustomImagePreviewer src={displayImage} width={124} height={178} alt="no image" page="" />
              )}
            </figure>
          </Box>
          <Box className="eventDetailsRt">
            <Box className="eventNameLft">
              <Typography variant="h4" className="eventHead">
                {event_title}
              </Typography>
              <Typography variant="caption" className="event_date">
                {moment(event_date).format("MMM D, YYYY")} at {event_startTime} - {endTime}
              </Typography>
              <Typography variant="caption" className="hostName">
                Organized by You
              </Typography>
              
              {/* Copy Link Section */}
              <Box mt={2} className="copy_heading">
                <Typography className="copy_link_text">
                  Click to Copy Link
                </Typography>
                <Box className="copy_box" onClick={copyToClickBoard}>
                  <Typography>
                    {`${window.location.origin}/dashboard/registrations/${id}`}
                  </Typography>
                  <Button
                    variant="contained"
                    color="primary"
                    className="copy_btn"
                  >
                    <CopyIcon />
                  </Button>
                </Box>
              </Box>

              {event_summary && (
                <Typography variant="body1" sx={{ mt: 2 }}>
                  {event_summary}
                </Typography>
              )}

              <Box className="eventevent_location">
                <Typography variant="h6" className="cmnHdSecHd">
                  location
                </Typography>
                <Typography variant="body2">{event_location}</Typography>
              </Box>

              <Box className="foodPreference">
                <Typography variant="h6" className="cmnHdSecHd">
                  Ticket Information
                </Typography>
                <List>
                  {ticketName && (
                    <ListItem>
                      <Typography variant="body2">
                        Ticket: {ticketName}
                      </Typography>
                    </ListItem>
                  )}
                  <ListItem>
                    <Typography variant="body2">Type: {ticketType}</Typography>
                  </ListItem>
                  {ticketPrice && (
                    <ListItem>
                      <Typography variant="body2">Price: ${ticketPrice}</Typography>
                    </ListItem>
                  )}
                  {ticketAvailable !== undefined && (
                    <ListItem>
                      <Typography variant="body2">Available: {ticketAvailable}</Typography>
                    </ListItem>
                  )}
                  {ticketDescription && (
                    <ListItem>
                      <Typography variant="body2">{ticketDescription}</Typography>
                    </ListItem>
                  )}
                </List>
              </Box>
{/* 
              {customQuestions && customQuestions.length > 0 && (
                <Box className="pollsSecAttend">
                  <Typography variant="h6" className="cmnHdSecHd">
                    Custom Questions
                  </Typography>
                  <List>
                    {customQuestions.map((question: any, idx: number) => (
                      <ListItem key={idx}>
                        <Typography variant="body2">
                          {question.question} ({question.type})
                        </Typography>
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )} */}
            </Box>
          </Box>
        </Box>
      </EventsDetailsStyled>

      {/* LOGIN MODAL */}
      <MuiModalWrapper
        open={isLoginModalOpen}
        onClose={loginModalCloseHandler}
        noHeader
        className="cmnModalStyled greetingsSendModal"
      >
        <BtoBModalWrap className="greetingSent top">
          <Box className="greetingsSentTxt">
            <Typography variant="h2" className="greetingsSentHead">
              Log In to Continue
            </Typography>
            <Typography className="greetingsSentPara">
              Access your personalized experience by logging in. Your next step
              is just a click away!
            </Typography>
          </Box>
          <Stack
            direction="column"
            alignItems="center"
            className="Btn_Stack gapmarginTop"
          >
            <CustomButtonPrimary
              variant="contained"
              color="primary"
              onClick={loginModalRedirectionalHandler}
              fullWidth
              type="submit"
              disableRipple
            >
              Login
            </CustomButtonPrimary>
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper>
    </DashboardWrapper>
  );
};

export default RegistrationDetails;
