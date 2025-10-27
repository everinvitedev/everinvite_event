import CustomPagination from "@/components/CustomPagination/CustomPagination";
import InvitationCardPreviewTemplate from "@/components/invitation-card-editor/components/invitation-card-preview-template";
import { useBookingInvitationCardList } from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import { pageTabMock } from "@/json/mock/page-tab-description.mock";
import DashboardWrapper from "@/layout/DashboardWrapper/DashboardWrapper";
import { encryptID } from "@/lib/functions/_helpers.lib";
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
import moment from "moment-timezone";
import { useRouter } from "next/router";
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

export const cardTabList: any = [
  {
    label: "Active Events",
    value: "Active"
  },
  {
    label: "Closed Events",
    value: "Closed"
  }
];

const InvitationList = () => {
  const router = useRouter();
  const [value, setValue] = useState("Active");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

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

  const { data: invtationCardListData, isLoading } =
    useBookingInvitationCardList(
      value,
      currentPage,
      10
    );

  // If not authenticated, render only the login modal container to avoid backend error messages
  if (!isAuthenticated) {
    return (
      <DashboardWrapper
        pageName={pageTabMock.myEvent.name}
        pageDescription={pageTabMock.myEvent.description}
        heading="My Events"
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

  const { invtationCardList, pages, total } = useMemo(
    () =>
      invtationCardListData
        ? {
            ...invtationCardListData,
            invtationCardList: invtationCardListData?.docs || []
          }
        : {},
    [invtationCardListData]
  );

  const currentPageHandler = (e: any, _value: number) => {
    setCurrentPage(_value);
  };


  const formateDateTimeRecpectToEventLocation = useCallback(
    (event_timezone: any, event_date: any, event_time: any, location: any) => {
      const [long, lat] = location?.coordinates || [];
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
      return `Showing ${start}-${end} of ${total} event${total > 1 ? "s" : ""}`;
    } else {
      return "";
    }
  }, [currentPage, total]);

  const renderGreetingcardListTypeWise = useMemo(() => {
    let renderedListingSection = <></>;
    const redirectionHandler = (_id: string, _slug: string) => {
      !!encryptID(_id) && !!_slug
        ? router.push(`/dashboard/invitation-cards/${_slug}/${encryptID(_id)}`)
        : "";
    };
    switch (value) {
      case "Closed": {
        renderedListingSection = (
          <Box className="eventWrapperBoxs">
            {!!invtationCardList && invtationCardList?.length > 0 ? (
              invtationCardList.map((item: any, index: any) => {
                const {
                  _id,
                  template_slug,
                  event_name,
                  event_timezone,
                  event_date,
                  event_time,
                  location,
                  role,
                  attend_status,
                  token_user_response,
                  attend_count,
                  not_attend_count,
                  file,
                  upload_type,
                  card_text,
                  upload_own_file,
                  upload_own_file_style,
                  isCancelled
                }: any = item || {};
                return (
                  <Box className="EventCardWrppr">
                    <Box className="EventCardFigr">
                      <InvitationCardPreviewTemplate
                        cardText={card_text}
                        uploadType={upload_type}
                        file={file}
                        upload_own_file={upload_own_file}
                        upload_own_file_style={upload_own_file_style}
                      />
                    </Box>

                    <Box className="EventCardCntnts">
                      <Box className="eventDetailsRow">
                        <Box className="eventDetailsColLf">
                          {!!event_name && (
                            <Typography variant="h5" className="eventHead">
                              {event_name || ""}
                            </Typography>
                          )}
                          {!!event_date && (
                            <Typography variant="caption" className="eventDate">
                              {formateDateTimeRecpectToEventLocation(
                                event_timezone,
                                event_date,
                                event_time,
                                location
                              )}
                            </Typography>
                          )}
                          {!!role && (
                            <Typography variant="caption" className="hostName">
                              {["Co-host", "Host"].includes(role)
                                ? `${role}ed by you`
                                : "Guest"}
                            </Typography>
                          )}
                        </Box>

                        <Box className="eventDetailsColRt">
                          <List className="eventAttendListed">
                            <ListItem className="chipBox">
                              <>
                                {role == "Guest" && (
                                  <>
                                    {token_user_response &&
                                    token_user_response?.status == "Attend" ? (
                                      <Typography
                                        variant="caption"
                                        className="attendCaption"
                                      >
                                        You attended
                                      </Typography>
                                    ) : (
                                      <Typography
                                        variant="caption"
                                        className="not_attend"
                                      >
                                        You did not attend
                                      </Typography>
                                    )}
                                  </>
                                )}
                                {["Co-host", "Host"].includes(role) && (
                                  <List className="eventAttendListed">
                                    <ListItem className="chipBox">
                                      <Typography
                                        variant="h5"
                                        className="attenHead"
                                      >
                                        Attend
                                      </Typography>
                                      <Typography variant="body1">
                                        {attend_count}
                                      </Typography>
                                    </ListItem>

                                    <ListItem className="chipBox">
                                      <Typography
                                        variant="h5"
                                        className="attenHead"
                                      >
                                        Not attend
                                      </Typography>
                                      <Typography variant="body1">
                                        {not_attend_count}
                                      </Typography>
                                    </ListItem>
                                  </List>
                                )}
                              </>
                            </ListItem>
                          </List>
                          <Box className="viewDetailsSec">
                            <List>
                              {isCancelled && (
                                <ListItem>
                                  <Button className="detailsLinkAnc">
                                    Cancelled
                                  </Button>
                                </ListItem>
                              )}
                              <ListItem>
                                <Button
                                  className="detailsLinkAnc"
                                  onClick={() =>
                                    redirectionHandler(_id, template_slug)
                                  }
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
                Currently you don't have any closed events.
              </Typography>
            )}
          </Box>
        );
        break;
      }
      case "Active": {
        renderedListingSection = (
          <Box className="eventWrapperBoxs">
            {!!invtationCardList && invtationCardList?.length > 0 ? (
              invtationCardList.map((item: any, index: any) => {
                const {
                  _id,
                  template_slug,
                  event_name,
                  event_timezone,
                  event_date,
                  event_time,
                  location,
                  role,
                  attend_status,
                  file,
                  upload_type,
                  card_text,
                  upload_own_file,
                  upload_own_file_style,
                  isCancelled
                }: any = item || {};
                return (
                  <Box className="EventCardWrppr">
                    <Box className="EventCardFigr ">
                      <InvitationCardPreviewTemplate
                        cardText={card_text}
                        uploadType={upload_type}
                        file={file}
                        upload_own_file={upload_own_file}
                        upload_own_file_style={upload_own_file_style}
                      />
                    </Box>

                    <Box className="EventCardCntnts">
                      {isCancelled && (
                        <Button className="detailsLinkAnc canceledDetails">
                          Cancelled
                        </Button>
                      )}
                      <Box className="eventDetailsRow">
                        <Box className="eventDetailsColLf">
                          {!!event_name && (
                            <Typography variant="h5" className="eventHead">
                              {event_name}
                            </Typography>
                          )}
                          {!!event_date && (
                            <Typography variant="caption" className="eventDate">
                              {formateDateTimeRecpectToEventLocation(
                                event_timezone,
                                event_date,
                                event_time,
                                location
                              )}
                            </Typography>
                          )}
                          {!!role && (
                            <Typography variant="caption" className="hostName">
                              {["Co-host", "Host"].includes(role)
                                ? `${role}ed by you`
                                : "Guest"}
                            </Typography>
                          )}
                        </Box>

                        <Box className="eventDetailsColRt">
                          <Box className="viewDetailsSec">
                            <List>
                              <ListItem>
                                <Button
                                  className="detailsLinkAnc"
                                  onClick={() =>
                                    redirectionHandler(_id, template_slug)
                                  }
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
                Currently you don't have any active events.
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
  }, [invtationCardList, isLoading, value]);

  return (
    <DashboardWrapper
      pageName={pageTabMock.myEvent.name}
      pageDescription={pageTabMock.myEvent.description}
      heading="My Events"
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
              {cardTabList.map((item: any, idx: any) => (
                <Tab label={item.label} value={item.value} key={idx} />
              ))}
            </Tabs>
            <Box className="allInfoDataNo">
              <Typography variant="body1">{renderItemsListCountPerPage}</Typography>
            </Box>
          </Stack>
          {renderGreetingcardListTypeWise}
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

export default InvitationList;
