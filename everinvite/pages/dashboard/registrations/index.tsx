import CustomPagination from "@/components/CustomPagination/CustomPagination";
import { useEventRegistrationsList } from "@/hooks/react-query/react-hooks/eventRegistration.hooks";
import { pageTabMock } from "@/json/mock/page-tab-description.mock";
import DashboardWrapper from "@/layout/DashboardWrapper/DashboardWrapper";
import { getCookie } from "@/lib/functions/storage.lib";
import { CommonTabStyled } from "@/styles/StyledComponents/CommonTabStyled";
import { DashboardEventsStyled } from "@/styles/StyledComponents/DashboardEventsStyled";
import ArrowRightIcon from "@/ui/Icons/ArrowRightIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import {
  Box,
  Button,
  List,
  ListItem,
  Stack,
  Tab,
  Tabs,
  Typography
} from "@mui/material";
import CustomImagePreviewer from "@/components/custom-image-previewer";
import moment from "moment-timezone";
import { useRouter } from "next/router";
import Link from "next/link";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import React, { useCallback, useMemo, useState, useEffect } from "react";
import tz_lookup from "tz-lookup";

export interface TabPanelProps {
  children?: React.ReactNode;
  index?: number;
  value?: number | string;
  label?: string | React.ReactNode;
}

const timeList = [
  { label: "12:00 am", value: 0 },
  { label: "1:00 am", value: 1 },
  { label: "2:00 am", value: 2 },
  { label: "3:00 am", value: 3 },
  { label: "4:00 am", value: 4 },
  { label: "5:00 am", value: 5 },
  { label: "6:00 am", value: 6 },
  { label: "7:00 am", value: 7 },
  { label: "8:00 am", value: 8 },
  { label: "9:00 am", value: 9 },
  { label: "10:00 am", value: 10 },
  { label: "11:00 am", value: 11 },
  { label: "12:00 pm", value: 12 },
  { label: "1:00 pm", value: 13 },
  { label: "2:00 pm", value: 14 },
  { label: "3:00 pm", value: 15 },
  { label: "4:00 pm", value: 16 },
  { label: "5:00 pm", value: 17 },
  { label: "6:00 pm", value: 18 },
  { label: "7:00 pm", value: 19 },
  { label: "8:00 pm", value: 20 },
  { label: "9:00 pm", value: 21 },
  { label: "10:00 pm", value: 22 },
  { label: "11:00 pm", value: 23 }
];

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <Box
      role="tabpanel"
      hidden={value !== index}
      {...other}
      className="tab_panel"
    >
      {value === index && <>{children}</>}
    </Box>
  );
}

export const registrationTabList: any = [
  {
    label: "All Registrations",
    value: "Active"
  }
];

const RegistrationsList = () => {
  const router = useRouter();
  const [value, setValue] = useState("Active");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const { userData } = useAppSelector((s) => s.userSlice);

  // Open login modal if not authenticated
  useEffect(() => {
    const token = getCookie("everInvite_token");
    if (!token) setIsLoginModalOpen(true);
  }, []);

  const handleChange = (event: React.SyntheticEvent, newValue: any) => {
    setValue(newValue);
  };

  const loginModalCloseHandler = () => setIsLoginModalOpen(false);
  const loginModalRedirectionalHandler = () => {
    setIsLoginModalOpen(false);
    router.push("/auth/login");
  };
  
  const isAuthenticated = !!getCookie("everInvite_token");

  const { data: registrationsListData, isLoading } =
    useEventRegistrationsList(userData?._id || "");

    console.log(registrationsListData,"data reg");
    

  // If not authenticated, render only the login modal container to avoid backend error messages
  if (!isAuthenticated) {
    return (
      <DashboardWrapper
        pageName={pageTabMock.myEvent.name}
        pageDescription={pageTabMock.myEvent.description}
        heading="Registrations"
      >
        <DashboardEventsStyled>
          <CommonTabStyled sx={{ width: "100%" }}>
            {/* Content suppressed while showing login modal */}
          </CommonTabStyled>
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

  const { registrationsList, pages, total } = useMemo(
    () =>
      registrationsListData
        ? {
            ...registrationsListData,
            registrationsList: registrationsListData || []
          }
        : {},
    [registrationsListData]
  );

  const currentPageHandler = (e: any, _value: number) => {
    setCurrentPage(_value);
  };

  const formateDateTimeRecpectToEventLocation = useCallback(
    (event_timezone: any, event_date: any, event_time: any, event_location: any) => {
      const [long, lat] = event_location?.coordinates || [];
      if (event_date && event_time !== undefined && long && lat) {
        try {
          const formattedDate = moment(event_date.split("T")[0]).format(
            "MMM D, YYYY"
          );
          const formattedTime = timeList[event_time].label;
          const localTimeZone = tz_lookup(lat, long);
          return `${formattedDate} at ${formattedTime} (${localTimeZone}) `;
        } catch (error) {
          console.error("Date conversion error:", error);
          return "";
        }
      }

      return "";
    },
    []
  );

  const renderItemsListCountPerPage = useMemo(() => {
    if (total) {
      const guestsPerPage = 10;
      const start = (currentPage - 1) * guestsPerPage + 1;
      const end = Math.min(currentPage * guestsPerPage, total);
      return `Showing ${start}-${end} of ${total} registration${total > 1 ? "s" : ""}`;
    } else {
      return "";
    }
  }, [currentPage, total]);

  const renderRegistrationsListTypeWise = useMemo(() => {
    let renderedListingSection = <></>;
    const redirectionHandler = (_id: string) => {
      router.push(`/dashboard/registrations/${_id}`);
    };
    
    switch (value) {
      case "Active": {
        renderedListingSection = (
          <Box className="eventWrapperBoxs">
            {!!registrationsList && registrationsList?.length > 0 ? (
              registrationsList.map((item: any, index: any) => {
                const {
                  _id,
                  // Support both API shapes: legacy event_* and new registration fields
                  event_title,
                  event_date,
                  event_startTime,
                  event_endTime,
                  event_location,
                  event_summary,
                  imageUrl,
                  event_imageUrl,
                  eventDate,
                  startTime,
                  endTime,
                  location,
                  ticketType,
                  ticketPrice,
                  ticketAvailable,
                  organizerName,
                  isCancelled
                }: any = item || {};
                const displayTitle =  event_title;
                const displayDate = eventDate || event_date;
                const displayStart = startTime || event_startTime;
                const displayEnd = endTime || event_endTime;
                const displayLocation = location || event_location;
                const displayImage = imageUrl ||"uploads/event_registration/"+ event_imageUrl;
                return (
                  <Box className="EventCardWrppr" key={index}>
                    <Box className="EventCardFigr">
                      <figure className="main_img">
                        {!!displayImage && (
                          <CustomImagePreviewer
                            src={displayImage}
                            width={66}
                            height={95}
                            alt="no image"
                            page=""
                          />
                        )}
                      </figure>
                    </Box>

                    <Box className="EventCardCntnts">
                      {isCancelled && (
                        <Button className="detailsLinkAnc canceledDetails">
                          Cancelled
                        </Button>
                      )}
                      <Box className="eventDetailsRow">
                        <Box className="eventDetailsColLf">
                          {!!displayTitle && (
                            <Typography variant="h5" className="eventHead">
                              <Link href={`/dashboard/registrations/${_id}`}>{displayTitle}</Link>
                            </Typography>
                          )}
                          {!!displayDate && (
                            <Typography 
                              variant="caption" 
                              className="event_date" 
                              sx={{ 
                                color: '#00A693',
                                fontSize: '14px',
                                lineHeight: 1.2,
                                display: 'table',
                                fontWeight: 300,
                                mb: 0.5
                              }}
                            >
                              {moment(displayDate).format("MMM D, YYYY")} at {displayStart}
                            </Typography>
                          )}
                          {!!displayLocation && (
                            <Typography 
                              variant="caption" 
                              className="event_location" 
                              sx={{ 
                                color: '#00A693',
                                fontSize: '14px',
                                lineHeight: 1.2,
                                display: 'table',
                                fontWeight: 300,
                                mb: 1
                              }}
                            >
                              {displayLocation?.address || displayLocation}
                            </Typography>
                          )}
                          <Typography 
                            variant="caption" 
                            className="hostName"
                            sx={{
                              fontWeight: 400,
                              display: 'block',
                              mt: 1
                            }}
                          >
                            Organized by you
                          </Typography>
                        </Box>

                        <Box className="eventDetailsColRt">
                          <Box className="viewDetailsSec">
                            <List>
                              <ListItem>
                                <Button
                                  className="detailsLinkAnc"
                                  onClick={() => redirectionHandler(_id)}
                                >
                                  View Details
                                  <i className="arrRt">
                                    <ArrowRightIcon />
                                  </i>
                                </Button>
                              </ListItem>
                            </List>
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                );
              })
            ) : (
              <Typography variant="body1">
                Currently you don't have any active registrations.
              </Typography>
            )}
          </Box>
        );
        break;
      }
      default: {
        renderedListingSection = <></>;
        break;
      }
    }
    return <Box className="alltablListBtm">{renderedListingSection}</Box>;
  }, [registrationsList, isLoading, value]);

  return (
    <DashboardWrapper
      pageName={pageTabMock.myEvent.name}
      pageDescription={pageTabMock.myEvent.description}
      heading="Registrations"
    >
      <DashboardEventsStyled>
        <CommonTabStyled sx={{ width: "100%" }}>
          <Stack
            direction="row"
            alignItems="center"
            flexWrap="wrap"
            justifyContent="space-between"
            className="btnTabs-wrap"
            sx={{
              width: "auto"
            }}
          >
            <Tabs value={value} onChange={handleChange} variant="scrollable">
              {registrationTabList.map((item: any, idx: any) => (
                <Tab label={item.label} value={item.value} key={idx} />
              ))}
            </Tabs>
            <Box className="allInfoDataNo">
              <Typography variant="body1">{renderItemsListCountPerPage}</Typography>
            </Box>
          </Stack>
          {renderRegistrationsListTypeWise}
          {total > 10 && (
            <CustomPagination
              count={pages}
              color="primary"
              variant="outlined"
              page={currentPage}
              onChange={currentPageHandler}
            />
          )}
        </CommonTabStyled>
      </DashboardEventsStyled>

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

export default RegistrationsList;
