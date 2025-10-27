import BtnLoader from "@/components/BtnLoader/BtnLoader";
import ChatModal from "@/components/card-templates/common/modals/chat-modal";
import InvitationalEventActionHandler from "@/components/card-templates/common/modals/invitational-event-action-handler";
import CustomPagination from "@/components/CustomPagination/CustomPagination";
import InvitationCardPreviewTemplate from "@/components/invitation-card-editor/components/invitation-card-preview-template";
import {
  useBookingInvitationCardAttendeesList,
  useBookingInvitationCardDetials,
  useKickOffGuest
} from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import {
  GET_BOOKING_INVITATION_CARD_ATTENDEES_LIST,
  GET_BOOKING_INVITATION_CARD_DETAILS
} from "@/hooks/react-query/react-key/invitationalCard.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { pollsListCard } from "@/json/mock/pollsList.mock";
import DashboardWrapper from "@/layout/DashboardWrapper/DashboardWrapper";
import {
  decryptID,
  getRandomHexColor,
  getStatusWithTimezone
} from "@/lib/functions/_helpers.lib";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import { BackStyled } from "@/styles/StyledComponents/BackStyled";
import { CommonTabStyled } from "@/styles/StyledComponents/CommonTabStyled";
import { EventsDetailsStyled } from "@/styles/StyledComponents/EventsDetailsStyled";
import { PollListStyled } from "@/styles/StyledComponents/PollListStyled";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import ArrowLgLft from "@/ui/Icons/ArrowLgLft";
import ArrowLgRtt from "@/ui/Icons/ArrowLgRtt";
import AttendIcon from "@/ui/Icons/AttendIcon";
import BackRoundedIcon from "@/ui/Icons/BackRoundedIcon";
import CopyIcon from "@/ui/Icons/CopyIcon";
import NotAttendIcon from "@/ui/Icons/NotAttendIcon";
import NotReplyIcon from "@/ui/Icons/NotReplyIcon";
import RightArrwoIcon from "@/ui/Icons/RightArrwoIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import {
  Box,
  Button,
  Grid,
  IconButton,
  List,
  ListItem,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Tabs,
  Typography
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import moment from "moment-timezone";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useMemo, useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { toast } from "sonner";
import tz_lookup from "tz-lookup";

const CustomMap = dynamic(() => import("@/components/custom-map"), {
  ssr: false
});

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

const activeTablist = [
  "Attend",
  "Not Attend",
  "Not Yet Replied",
  "Guest Comments"
];
const closedTablist = ["Attend", "Not Attend"];
function Index() {
  const { userData }: any = useAppSelector((s) => s.userSlice);
  const router = useRouter();
  const queryClient = useQueryClient();
  const sliderRef = useRef<Slider>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFirstSlide, setIsFirstSlide] = useState(true);
  const [isLastSlide, setIsLastSlide] = useState(false);
  const [cardCardEventId, setCardEventId] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [tabValue, setTabValue] = useState("Attend");
  const [cardStatus, setCardStatus] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [deletedeContactDetails, setDeletedeContactDetails] = useState<any>({});
  // const [isAddGuestModalOpen, setIsAddGuestModalOpen] = useState(false);

  // const [isOpenEventActionMenus, setIsOpenEventActionMenus] =
  //   useState<null | HTMLElement>(null);
  // const OpenEventActionMenu = Boolean(isOpenEventActionMenus);

  const { data: invitationDetails, isLoading: invitationLoader } =
    useBookingInvitationCardDetials(cardCardEventId);
  const { data: attendeesData, isLoading: attendeesListLoader } =
    useBookingInvitationCardAttendeesList(
      cardCardEventId,
      tabValue,
      currentPage
    );

  const { mutate: kickOffClient, isPending: kickoffGuestLoader } =
    useKickOffGuest();

  const settings = {
    dots: false,
    infinite: false,
    speed: 1000,
    arrows: false,
    slidesToShow: 2,
    slidesToScroll: 1,
    afterChange: (current: number) => setCurrentSlide(current),
    responsive: [
      {
        breakpoint: 1199,
        settings: {
          arrows: false,
          slidesToShow: 2
        }
      },
      {
        breakpoint: 899,
        settings: {
          arrows: false,
          slidesToShow: 2
        }
      },
      {
        breakpoint: 599,
        settings: {
          arrows: false,
          slidesToShow: 1
        }
      }
    ]
  };

  // const openGuestModalHandler=setIsAddGuestModalOpen(!isAddGuestModalOpen)

  const chatModalHandler = () => setIsChatModalOpen(!isChatModalOpen);

  const updateSlideState = (slideIndex: number) => {
    setCurrentSlide(slideIndex);
    setIsFirstSlide(slideIndex === 0);
    setIsLastSlide(slideIndex === pollsListCard.length - settings.slidesToShow);
  };

  const goToPrevSlide = () => {
    if (!isFirstSlide) {
      const prevSlide = currentSlide - 1;
      sliderRef.current?.slickGoTo(prevSlide);
      updateSlideState(prevSlide);
    }
  };

  const goToNextSlide = () => {
    if (!isLastSlide) {
      const nextSlide = currentSlide + 1;
      sliderRef.current?.slickGoTo(nextSlide);
      updateSlideState(nextSlide);
    }
  };

  const tabValueHandler = (_value: string) => {
    setTabValue(_value);
  };

  const currentPageHandler = (e: any, _value: number) => {
    setCurrentPage(_value);
  };

  const getDeletedContactDetails = (_details: any) =>
    setDeletedeContactDetails(_details);

  const {
    host_name,
    event_name,
    event_date,
    event_time,
    event_timezone,
    event_location,
    location,
    role,
    attend_count,
    not_attend_count,
    not_replied_count,
    mergedQuestions,
    card_envelope_data,
    file,
    upload_type,
    varient,
    isChatRoomCreated,
    upload_own_file,
    upload_own_file_style,
    isResponded
  } = useMemo(
    () =>
      !!invitationDetails && Object.keys(invitationDetails || {})?.length > 0
        ? invitationDetails
        : {},
    [invitationDetails]
  );

  // const { data: recipientDetails } = useGetRecipentDetailsOfEvent(
  //   card_envelope_data?._id
  // );

  const renderUserType = useMemo(
    () =>
      !!role && ["Co-host", "Host"].includes(role)
        ? `${role}ed by you`
        : "Guest",
    [role]
  );

  // const convertDateTimeRespectToInvitationLocation = useMemo(() => {
  //   const [longitude, latitude] = location?.coordinates || [];
  //   if (
  //     !!event_timezone &&
  //     !!event_date &&
  //     !!`${event_time}` &&
  //     !!longitude &&
  //     !!latitude
  //   ) {
  //     const localTimeZone = tz_lookup(latitude, longitude);

  //     // Combine the date and time into a single datetime string
  //     const combinedDateTime = moment
  //       .tz(event_date, event_timezone)
  //       .hour(event_time)
  //       .minute(0)
  //       .second(0);

  //     // Convert to the local timezone
  //     const localDateTime = combinedDateTime.clone().tz(localTimeZone);

  //     // Format the result
  //     return `${localDateTime.format(
  //       "MMM D, YYYY [at] h:mm A"
  //     )} (${localTimeZone})`;
  //   } else {
  //     return "";
  //   }
  // }, [event_date, event_time, event_timezone, location]);

  const convertDateTimeRespectToInvitationLocation = useMemo(() => {
    const [long, lat] = location?.coordinates || [];
    if (event_date && event_time !== undefined && long && lat) {
      try {
        // Parse and format the date in the user's timezone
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
  }, [event_location, location, event_time, event_date, event_timezone]);

  const { userGivenPolQuestions, adminSelectedQuestions } = useMemo(
    () =>
      !!mergedQuestions && mergedQuestions?.length > 0
        ? Object.groupBy(mergedQuestions, (_ques: any) => {
            console.log("_ques=======", _ques);

            return _ques?.added_by == "Admin"
              ? "adminSelectedQuestions"
              : "userGivenPolQuestions";
          })
        : {},
    [mergedQuestions]
  );

  const [long, lat] = useMemo(
    () =>
      !!location?.coordinates && location?.coordinates?.length > 0
        ? location?.coordinates
        : [],
    [location?.coordinates]
  );

  const { attendeesList, pages, total } = useMemo(
    () =>
      attendeesData
        ? { ...attendeesData, attendeesList: attendeesData?.docs || [] }
        : {},
    [attendeesData]
  );

  const getUserInitials = (name: string): string => {
    if (!name.trim()) return "N/A"; // Return "N/A" for empty or whitespace input

    const words = name.trim().split(/\s+/); // Split by whitespace into words
    const firstInitial = words[0]?.[0]?.toUpperCase() || ""; // First letter of the first word
    const lastInitial = words[words.length - 1]?.[0]?.toUpperCase() || ""; // First letter of the last word

    return firstInitial + lastInitial || "N/A"; // Combine initials or return "N/A" if no valid initials
  };

  // const eventActionMenuHandlerOpen = (
  //   event: React.MouseEvent<HTMLButtonElement>
  // ) => {
  //   setIsOpenEventActionMenus(event.currentTarget);
  // };
  // const eventActionMenuHandlerClose = () => {
  //   setIsOpenEventActionMenus(null);
  // };

  const redirectAttendeedetailsHandler = (userId: string) => {
    // /dashboard/attendee-details/?card_envelope_event_id=4554545&user_id=6466465
    !!userId &&
      !!cardCardEventId &&
      router.push(
        `/dashboard/attendee-details?card_envelope_event_id=${cardCardEventId}&user_id=${userId}`
      );
  };

  const copyToClickBoard = () => {
    navigator.clipboard.writeText(
      (process.env.NEXTAUTH_URL || "") +
        `/card/invitation/6HDuTsfY6w${invitationDetails?.card_envelope_data?._id}JYBIOlqJaI-recipientId=${userData?._id}-recipientEmail=none-link-type=sharable`
    );
    toast.success("The link has been copied");
  };

  const renderItemsListCountPerPage = useMemo(() => {
    if (total) {
      const guestsPerPage = 10; // Number of guests per page
      const start = (currentPage - 1) * guestsPerPage + 1;
      const end = Math.min(currentPage * guestsPerPage, total);
      return `Showing ${start}-${end} of ${total} guest${total > 1 ? "s" : ""}`;
    } else {
      return "";
    }
  }, [currentPage, total]);

  const shouldMsgBtnShow = useMemo(() => {
    // if (role == "Host") {
    if (["Co-host", "Host"].includes(role)) {
      return cardStatus;
    } else {
      return isChatRoomCreated ? cardStatus : false;
    }
  }, [role, cardStatus, isChatRoomCreated]);

  const isShowingAttendeeList = useMemo(() => {
    if (["Co-host", "Host"].includes(role)) {
      return true;
    } else {
      return card_envelope_data?.isGuestListVisible;
    }
  }, [role, card_envelope_data]);

  const getMemberCount = (_quesData: any) => {
    console.log("_quesData-----------------------", _quesData);

    let memberCount = "Not responded yet";
    let isQuesEnable = false;
    if (_quesData && _quesData?.length > 0) {
      _quesData?.map((_ques: any) => {
        if (
          _ques?.question_data?.question ==
          "Want to add how many guest coming in the event question?"
        ) {
          memberCount = _ques?.answer
            ? `${_ques?.answer} member${
                _ques?.answer > 1 ? `s are` : ` is`
              } joining`
            : "Not responded yet";

          isQuesEnable = _ques?.question_data?.isEnabled;
        }
      });
    }
    return (
      isQuesEnable && (
        <TableCell component="td" scope="row" className="telListTd">
          {memberCount}
        </TableCell>
      )
    );
  };

  const deleteGuestFromEvent = () => {
    const { _id, card_envelope_id } = invitationDetails || {};
    if (deletedeContactDetails?.email) {
      kickOffClient(
        {
          card_envelope_event_id: _id,
          card_envelope_id,
          email: deletedeContactDetails?.email
        },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({
              queryKey: [GET_BOOKING_INVITATION_CARD_ATTENDEES_LIST]
            });
            queryClient.invalidateQueries({
              queryKey: [GET_BOOKING_INVITATION_CARD_DETAILS]
            });
            getDeletedContactDetails({});
          },
          onError: (error: any) => {
            toast.error(error?.response?.data?.message || "");
          }
        }
      );
    }
  };

  useEffect(() => {
    // Initialize slide state
    updateSlideState(0);
  }, []);

  useEffect(() => {
    const { query }: any = router;
    if (
      !!query &&
      !!query?.params &&
      query?.params?.length == 2 &&
      !!query?.params[1]
    ) {
      const card_envelope_id = decryptID(query?.params[1] || "");
      console.log("404 in", card_envelope_id);
      if (card_envelope_id) {
        // setCardEnvelopeID(getCardEnvelopeID);
        setCardEventId(card_envelope_id);
      } else {
        router.push("/404");
        console.log("404 out");
      }
    } else {
      router.push("/404");
      console.log("404 out2");
    }
  }, [router]);

  useEffect(() => {
    if (!!event_date && !!event_timezone) {
      const _status = getStatusWithTimezone(event_date, event_timezone);
      setCardStatus(_status != "closed");
    }
  }, [event_date, event_timezone]);

  return (
    <DashboardWrapper pageName="Active Event Details" heading="My Events">
      <EventsDetailsStyled>
        <BackStyled className="gapBtmsc">
          <Button
            onClick={() => router.push("/dashboard/invitation-cards")}
            startIcon={<BackRoundedIcon />}
          >
            Back
          </Button>
        </BackStyled>

        {/* DETAIL HERO SECTION */}
        <Box className="eventSecBox">
          <Box className="eventFgr canvasNotEdit">
            <InvitationCardPreviewTemplate
              cardText={card_envelope_data?.card_text}
              uploadType={upload_type}
              file={file}
              upload_own_file={upload_own_file}
              upload_own_file_style={upload_own_file_style}
            />
          </Box>
          <Box className="eventDetailsRt">
            <Box
              className={
                cardStatus ? "eventDetlsHost" : "eventDetlsHost notMessage"
              }
            >
              <Box className="eventNameLft">
                {varient == "Premium" && (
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
                  {event_name || "N/A"}
                </Typography>

                <Typography variant="caption" className="dateEvents">
                  {convertDateTimeRespectToInvitationLocation || "N/A"}
                </Typography>

                <Typography variant="caption" className="hostMember">
                  {renderUserType}
                </Typography>
              </Box>

              <Box className="eventNameRtt">
                <List>
                  {invitationDetails?.isCancelled ? (
                    <ListItem>
                      <CustomButtonPrimary
                        variant="contained"
                        color="error"
                        className="sendMsgBtn cancelled"
                      >
                        Cancelled
                      </CustomButtonPrimary>
                    </ListItem>
                  ) : (
                    <Box>
                      {shouldMsgBtnShow && (
                        <ListItem>
                          <CustomButtonPrimary
                            variant="contained"
                            color="primary"
                            className="sendMsgBtn"
                            onClick={chatModalHandler}
                          >
                            Send Message
                          </CustomButtonPrimary>
                        </ListItem>
                      )}
                    </Box>
                  )}

                  {/* <ListItem>
                      <Button
                        className="detailsInfoBtn"
                        id="basic-button"
                        aria-controls={
                          isOpenEventActionMenus ? "basic-menu" : undefined
                        }
                        aria-haspopup="true"
                        aria-expanded={
                          isOpenEventActionMenus ? "true" : undefined
                        }
                        onClick={eventActionMenuHandlerOpen}
                      >
                        <HamburgerIcon />
                      </Button>

                      <Menu
                        id="basic-menu"
                        anchorEl={isOpenEventActionMenus}
                        open={OpenEventActionMenu}
                        onClose={eventActionMenuHandlerClose}
                        MenuListProps={{
                          "aria-labelledby": "basic-button"
                        }}
                        className="menuListedEditBtn"
                      >
                        <MenuItem>
                          <i className="iconSecMn">
                            <AddGuestIcon
                              IconWidth="16"
                              IconHeight="16"
                              IconColor="#001919"
                            />
                          </i>{" "}
                          Add Guest
                        </MenuItem>
                        <MenuItem>
                          <i className="iconSecMn">
                            <CloseIcon3 />
                          </i>{" "}
                          Cancel Event
                        </MenuItem>
                      </Menu>
                    </ListItem> */}
                </List>
              </Box>
            </Box>
            <Box className="attendMettingLst">
              <List>
                <ListItem key="Attend">
                  <Box className="attendListOuter">
                    <i className="iconList">
                      <AttendIcon />
                    </i>
                    <Box className="attendListRtSc">
                      <Typography variant="h3">Attend</Typography>
                      <Typography variant="caption" className="numberAttend">
                        {attend_count}
                      </Typography>
                    </Box>
                  </Box>
                </ListItem>
                <ListItem key="Not Attend">
                  <Box className="attendListOuter">
                    <i className="iconList">
                      <NotAttendIcon />
                    </i>
                    <Box className="attendListRtSc">
                      <Typography variant="h3">Not Attend</Typography>
                      <Typography variant="caption" className="numberAttend">
                        {not_attend_count}
                      </Typography>
                    </Box>
                  </Box>
                </ListItem>
                {cardStatus && (
                  <ListItem key="Not Yet Replied">
                    <Box className="attendListOuter">
                      <i className="iconList">
                        <NotReplyIcon />
                      </i>
                      <Box className="attendListRtSc">
                        <Typography variant="h3">Not Yet Replied</Typography>
                        <Typography variant="caption" className="numberAttend">
                          {not_replied_count}
                        </Typography>
                      </Box>
                    </Box>
                  </ListItem>
                )}
              </List>
            </Box>
          </Box>
          {!invitationDetails?.isCancelled && (
            <>
              {cardStatus &&
                // role == "Host" &&
                ["Co-host", "Host"].includes(role) &&
                invitationDetails?.card_envelope_data?._id &&
                invitationDetails?._id && (
                  <Box mt={2} className="copy_heading">
                    <Typography className="copy_link_text">
                      Click to Copy Link
                    </Typography>
                    <Box className="copy_box">
                      <Typography>
                        {(process.env.NEXTAUTH_URL || "") +
                          `/card/invitation/6HDuTsfY6w${invitationDetails?.card_envelope_data?._id}JYBIOlqJaI-recipientId=${userData?._id}-recipientEmail=none-link-type=sharable`}
                      </Typography>
                      <Button
                        variant="contained"
                        color="primary"
                        className="copy_btn"
                        onClick={copyToClickBoard}
                      >
                        <CopyIcon />
                      </Button>
                    </Box>
                  </Box>
                )}
              <Box sx={{ width: "100%" }}>
                {cardStatus &&
                  // role == "Host" &&
                  invitationDetails?.card_envelope_data?._id &&
                  invitationDetails?._id && (
                    <InvitationalEventActionHandler
                      // card_envelope_id={
                      //   invitationDetails?.card_envelope_data?._id
                      // }
                      // card_envelope_event_id={invitationDetails?._id}
                      // role={role}

                      invitationDetails={invitationDetails}
                    />
                  )}
              </Box>
            </>
          )}
        </Box>

        {/* ATTENDEES LIST SECTION RESPECT TO ATTENDEES ACTION*/}
        {isShowingAttendeeList && (
          <Box className="attendListedBox">
            <Box className="attendListedBoxTp">
              <CommonTabStyled className="eventDtlsTabs" sx={{ width: "100%" }}>
                <Stack
                  direction="row"
                  alignItems="center"
                  flexWrap="wrap"
                  justifyContent="space-between"
                  className="ettendClassShow"
                  sx={{
                    width: "auto"
                  }}
                >
                  <Tabs
                    value={tabValue}
                    onChange={(e: any, _tabValue: any) =>
                      tabValueHandler(_tabValue)
                    }
                    variant="scrollable"
                  >
                    {[...(cardStatus ? activeTablist : closedTablist)].map(
                      (item, idx) => (
                        <Tab label={item} key={idx} value={item} />
                      )
                    )}
                  </Tabs>

                  <Typography variant="caption" className="showTxt">
                    {/* Showing {currentPage == 1 ? currentPage : currentPage * 10}-{" "}
                  {currentPage == 1
                    ? total > 10
                      ? 10
                      : total
                    : total > currentPage * 20
                    ? currentPage * 20
                    : total}{" "}
                  of {total} guest */}
                    {renderItemsListCountPerPage}
                  </Typography>
                </Stack>
                {/* <Box className="alltablListBtm">
                {AttendedTabList.map(
                  (item, idx) =>
                    //   <CustomTabPanel value={value} index={idx} key={idx}>
                    //     {item.children}
                    //   </CustomTabPanel>
                    item.children
                )}
              </Box> */}
                <Box className="alltablListBtm">
                  <EventsDetailsStyled>
                    {!!attendeesList && attendeesList?.length > 0 ? (
                      <Box className="eventDetailsCmnt">
                        {tabValue != "Guest Comments" ? (
                          <TableContainer>
                            <Table aria-label="simple table">
                              <TableBody>
                                {attendeesList.map(
                                  (_attendee: any, index: number) => (
                                    <TableRow key={index}>
                                      <TableCell
                                        component="td"
                                        scope="row"
                                        className="nameListTd"
                                      >
                                        {_attendee?.user}
                                        {/* <Chip label="co-host" color="error" variant="outlined" /> */}
                                      </TableCell>
                                      <TableCell
                                        component="td"
                                        scope="row"
                                        className="emailListTd"
                                      >
                                        <Link
                                          href={`mailto: ${_attendee?.email}`}
                                        >
                                          {_attendee?.email}
                                        </Link>
                                      </TableCell>
                                      <TableCell
                                        component="td"
                                        scope="row"
                                        className="telListTd"
                                      >
                                        <Link href={`tel:+${_attendee?.phone}`}>
                                          {_attendee?.phone}
                                        </Link>
                                      </TableCell>

                                      {tabValue == "Attend" &&
                                        getMemberCount(
                                          _attendee?.question_responses || {}
                                        )}

                                      {["Co-host", "Host"].includes(role) && (
                                        <TableCell
                                          component="td"
                                          scope="row"
                                          // className="buttonListTd"
                                        >
                                          <IconButton
                                            onClick={() =>
                                              getDeletedContactDetails(
                                                _attendee
                                              )
                                            }
                                          >
                                            <TrashIcon />
                                          </IconButton>
                                        </TableCell>
                                      )}

                                      {tabValue != "Not Yet Replied" && (
                                        <TableCell
                                          component="td"
                                          scope="row"
                                          className="buttonListTd"
                                        >
                                          <Button
                                            className="viewDetailsBtn"
                                            variant="text"
                                            color="primary"
                                            endIcon={<RightArrwoIcon />}
                                            onClick={() =>
                                              redirectAttendeedetailsHandler(
                                                _attendee?.user_id
                                              )
                                            }
                                          >
                                            View Details
                                          </Button>
                                        </TableCell>
                                      )}
                                    </TableRow>
                                  )
                                )}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        ) : (
                          <EventsDetailsStyled>
                            <Box className="eventGuestDtls">
                              {attendeesList.map((item: any, index: any) => (
                                <Box
                                  className="eventGuestDtlsInr"
                                  key={`guestCommentList_${index + 1}`}
                                >
                                  <figure className="main_img">
                                    {/* <Image
                                    src={item?.image}
                                    width={48}
                                    height={48}
                                    alt="no image"
                                  /> */}
                                    <span
                                      style={{
                                        backgroundColor: getRandomHexColor(),
                                        position: "absolute",
                                        width: "100%",
                                        height: "100%",
                                        left: 0,
                                        top: 0,
                                        display: "flex", // Use flexbox
                                        justifyContent: "center", // Center horizontally
                                        alignItems: "center", // Center vertically
                                        fontSize: "16px",
                                        lineHeight: 1.2,
                                        color: "#001919",
                                        fontWeight: 600
                                      }}
                                    >
                                      {getUserInitials(item?.user)}
                                    </span>
                                  </figure>
                                  <Box className="eventGuestRights">
                                    <Typography
                                      variant="h5"
                                      className="gusetName"
                                    >
                                      {item?.user}
                                    </Typography>
                                    <Box className="eventDetailsPara">
                                      <Typography variant="body1">
                                        {item?.user_comment}
                                      </Typography>
                                    </Box>
                                  </Box>
                                </Box>
                              ))}
                            </Box>
                          </EventsDetailsStyled>
                        )}
                        {total > 10 && (
                          <CustomPagination
                            count={pages}
                            color="primary"
                            variant="outlined"
                            page={currentPage}
                            onChange={currentPageHandler}
                          />
                        )}
                      </Box>
                    ) : (
                      <Typography variant="caption" className="showTxt">
                        There is no {tabValue.toLowerCase()} attendees
                      </Typography>
                    )}
                  </EventsDetailsStyled>
                </Box>
              </CommonTabStyled>
            </Box>
          </Box>
        )}

        {/* ATTENDEES RESPONDED POLL SECTIONS*/}
        <Box className="pollsSecAttend">
          <Box className="pollsSecAttendHead">
            <Box className="pollsSecAttendLft">
              <Typography variant="h5" className="cmnHdSecHd">
                Polls
              </Typography>
            </Box>

            {!!userGivenPolQuestions && userGivenPolQuestions?.length > 2 && (
              <Box className="pollsSecAttendRtt">
                <Stack
                  direction="row"
                  spacing={1.2}
                  className="customArrowSlide"
                >
                  <Button
                    className={`customArrowButton lft ${
                      isFirstSlide ? "disabled" : ""
                    }`}
                    onClick={goToPrevSlide}
                    disabled={isFirstSlide}
                  >
                    <ArrowLgLft />
                  </Button>

                  <Button
                    className={`customArrowButton rtt ${
                      isLastSlide ? "disabled" : ""
                    }`}
                    onClick={goToNextSlide}
                    disabled={isLastSlide}
                  >
                    <ArrowLgRtt />
                  </Button>
                </Stack>
              </Box>
            )}
          </Box>

          {!!userGivenPolQuestions && userGivenPolQuestions?.length > 0 ? (
            <PollListStyled>
              <Box className="pollsOptionSlider">
                <Slider ref={sliderRef} {...settings}>
                  {userGivenPolQuestions.map((item, index) => (
                    //   <PollsCard key={`slide_${index + 1}`} {...item} />

                    <Box className="pollListMenu">
                      {!!item?.question && (
                        <Typography variant="h4" className="pollHead">
                          {item?.question}
                        </Typography>
                      )}
                      {item?.answerCounts?.length > 0 && (
                        <Box className="pollListMenuUl">
                          <List>
                            {!!item?.answerCounts &&
                              item?.answerCounts?.length > 0 &&
                              item?.answerCounts.map(
                                (_option: any, index: any) => (
                                  <ListItem key={`pollOptions_${index + 1}`}>
                                    <Button className="pollListInnrSc">
                                      {!!_option?.answer && (
                                        <Typography
                                          variant="caption"
                                          className="optionNameList"
                                        >
                                          <Typography variant="caption">
                                            {_option?.answer}
                                          </Typography>
                                        </Typography>
                                      )}

                                      <Typography
                                        variant="caption"
                                        className="optionVote"
                                      >
                                        {_option?.count}
                                      </Typography>
                                    </Button>
                                  </ListItem>
                                )
                              )}
                          </List>
                        </Box>
                      )}
                    </Box>
                  ))}
                </Slider>
              </Box>
            </PollListStyled>
          ) : (
            <>
              The event host{host_name ? `, ${host_name}, ` : " "}has not yet
              added any polls for guests for this initiation event.{" "}
            </>
          )}
        </Box>

        {/* ATTENDEES RESPONDED POLL SECTIONS BY PRESET BY ADMIN*/}
        {!!adminSelectedQuestions &&
          adminSelectedQuestions?.length > 0 &&
          adminSelectedQuestions.map(
            (_ques) =>
              !!_ques &&
              _ques?.added_by == "Admin" &&
              _ques?.isEnabled &&
              _ques?.question !=
                "Want to add how many guest coming in the event question?" && (
                // _ques?.answerCounts?.length > 0 &&
                <Box className="foodPreference">
                  {!!_ques?.question && (
                    <Box className="HeadSectionStyl">
                      <Typography variant="h5" className="cmnHdSecHd">
                        {_ques?.question ==
                        "Want to add how many guest coming in the event question?"
                          ? _ques?.responses?.length > 0
                            ? _ques?.responses?.length > 1
                              ? `A total of ${
                                  _ques?.responses?.length
                                } users have responded, and together they’re bringing ${_ques?.responses.reduce(
                                  (sum: any, curr: any) =>
                                    sum + parseInt(curr.answer, 10),
                                  0
                                )} members to the party.`
                              : `${
                                  _ques?.responses?.length
                                } user has responded, confirming ${_ques?.responses.reduce(
                                  (sum: any, curr: any) =>
                                    sum + parseInt(curr.answer, 10),
                                  0
                                )} member(s) coming to the party.`
                            : "No guests have responded about the number of members coming yet."
                          : _ques?.question}
                      </Typography>
                    </Box>
                  )}

                  {_ques?.answerCounts?.length > 0 && (
                    <Grid
                      container
                      rowSpacing={2}
                      columnSpacing={{ lg: 2, xs: 1.2 }}
                      justifyContent="center"
                    >
                      {!!_ques?.answerCounts &&
                        _ques?.answerCounts?.length > 0 &&
                        _ques?.answerCounts.map(
                          (_option: any, index: number) => (
                            <Grid item lg={4} md={4} sm={6} xs={12}>
                              {/* <FoodPreferCard key={`food_${index + 1}`} {...item} /> */}
                              <Box className="foodPreferStyled">
                                <Typography variant="h3" className="foodHdDfn">
                                  {_option?.answer}
                                </Typography>
                                <Typography variant="body1">
                                  {_option?.count}
                                </Typography>
                              </Box>
                            </Grid>
                          )
                        )}
                    </Grid>
                  )}
                </Box>
              )
          )}

        {/* EVENT MAP SECTION*/}
        <Box className="eventLocation">
          <Box className="HeadSectionStyl">
            <Typography variant="h5" className="cmnHdSecHd">
              Event Location
            </Typography>
          </Box>
          <Box className="eventMapLocate">
            {/* <Image src={assest?.map_img} width={1155} height={504} alt="" /> */}
            {!!lat && !!long && (
              <CustomMap coordinates={[lat, long]} location={event_location} />
            )}
          </Box>
        </Box>

        {/* MODALS */}
        <ChatModal
          modalOpen={isChatModalOpen && shouldMsgBtnShow}
          modalOpenHandler={chatModalHandler}
          role={role}
          cardCardEventId={cardCardEventId}
          event_name={event_name}
          attend_count={attend_count}
        />
        {/* <CreatePollModal
          createPollModalOpen={false}
          modalOpenHandler={() => {}}
        /> */}

        {/* DELETE CONTACT ALERT */}
        <MuiModalWrapper
          open={!!deletedeContactDetails?.email}
          noHeader
          className="cmnModalStyled greetingsSendModal"
        >
          <BtoBModalWrap className="greetingSent top">
            <Box className="greetingsSentIcon">
              <Image
                src={assest?.crossIconRed}
                width={80}
                height={80}
                alt="no image"
              />
            </Box>
            <Box className="greetingsSentTxt">
              <Typography variant="h2" className="greetingsSentHead">
                Delete Alert!
              </Typography>
              <Typography className="greetingsSentPara">
                Are you sure to delete {deletedeContactDetails?.user}?
              </Typography>
            </Box>
            <Stack
              direction="column"
              alignItems="center"
              className="Btn_Stack gapmarginTop"
            >
              {!kickoffGuestLoader ? (
                <CustomButtonPrimary
                  variant="contained"
                  color="primary"
                  onClick={deleteGuestFromEvent}
                  fullWidth
                  type="submit"
                  disableRipple
                >
                  Yes
                </CustomButtonPrimary>
              ) : (
                <CustomButtonPrimary
                  variant="contained"
                  color="primary"
                  fullWidth
                  disableRipple
                >
                  <BtnLoader btnText="Deleting..." />
                </CustomButtonPrimary>
              )}
              <CustomButtonPrimary
                variant="text"
                color="primary"
                fullWidth
                onClick={() => getDeletedContactDetails({})}
                disableRipple
              >
                No
              </CustomButtonPrimary>
            </Stack>
          </BtoBModalWrap>
        </MuiModalWrapper>
        <MuiModalWrapper
          open={isResponded == "Removed"}
          noHeader
          className="cmnModalStyled greetingsSendModal"
        >
          <BtoBModalWrap className="greetingSent top">
            <Box className="greetingsSentIcon">
              <Image
                src={assest?.crossIconRed}
                width={80}
                height={80}
                alt="no image"
              />
            </Box>
            <Box className="greetingsSentTxt">
              <Typography variant="h2" className="greetingsSentHead">
                Access Restricted!
              </Typography>
              <Typography className="greetingsSentPara">
                You are not on the guest list for {event_name} event.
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
                fullWidth
                disableRipple
                onClick={() => router.push("/dashboard/invitation-cards/")}
              >
                Back To My Events
              </CustomButtonPrimary>
            </Stack>
          </BtoBModalWrap>
        </MuiModalWrapper>
      </EventsDetailsStyled>
    </DashboardWrapper>
  );
}

export default Index;
