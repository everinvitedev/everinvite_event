import { cardTabList } from "@/json/mock/greetingsCardEvent";
import DashboardWrapper from "@/layout/DashboardWrapper/DashboardWrapper";

import { useBookingGreetingsCardList } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { CommonTabStyled } from "@/styles/StyledComponents/CommonTabStyled";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import {
  Button,
  Grid,
  List,
  ListItem,
  Skeleton,
  Typography
} from "@mui/material";
import Box from "@mui/material/Box";

import { ClosedGreetingWrap } from "@/components/ClosedGreeting/ClosedGreeting";
import Stack from "@mui/material/Stack";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import React, { useEffect, useMemo, useState } from "react";

import { ActiveGreetCardWrap } from "@/components/ActiveGreetCard/ActiveGreetCard";
import { ActiveGreetingWrap } from "@/components/ActiveGreeting/ActiveGreeting";
import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import CustomPagination from "@/components/CustomPagination/CustomPagination";
import FreezedCardCanvas from "@/components/greeting-card-editor/components/freezed-card-canvas";
import { decryptID, encryptID } from "@/lib/functions/_helpers.lib";
import { DashboardEventsStyled } from "@/styles/StyledComponents/DashboardEventsStyled";
import ArrowRightIcon from "@/ui/Icons/ArrowRightIcon";
import RightArrwoIcon from "@/ui/Icons/RightArrwoIcon";
import TimeIcon from "@/ui/Icons/TimeIcon";
import moment from "moment-timezone";
import Link from "next/link";
import { useRouter } from "next/router";
import { pageTabMock } from "@/json/mock/page-tab-description.mock";
import { getCookie } from "@/lib/functions/storage.lib";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";

export interface TabPanelProps {
  children?: React.ReactNode;
  index?: number;
  value?: number | string;
  label?: string | React.ReactNode;
}

const GreetingCards = () => {
  const router = useRouter();
  const [value, setValue] = useState("Active");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Open login modal if not authenticated
  useEffect(() => {
    const token = getCookie("everInvite_token");
    if (!token) setIsLoginModalOpen(true);
  }, []);

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };
  const loginModalCloseHandler = () => setIsLoginModalOpen(false);
  const loginModalRedirectionalHandler = () => {
    setIsLoginModalOpen(false);
    router.push("/auth/login");
  };
  const isAuthenticated = !!getCookie("everInvite_token");

  const { data: greetingCardListData, isLoading } = useBookingGreetingsCardList(
    value,
    currentPage,
    10
  );

  // If not authenticated, render only the login modal container to avoid backend error messages
  if (!isAuthenticated) {
    return (
      <DashboardWrapper
        pageName={pageTabMock.greetingCards.name}
        pageDescription={pageTabMock.greetingCards.description}
        heading="Greetings Cards"
      >
        <CommonTabStyled sx={{ width: "100%" }}>
          {/* Content suppressed while showing login modal */}
        </CommonTabStyled>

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

  const { greetingCardList, pages, total } = useMemo(
    () =>
      greetingCardListData
        ? {
            ...greetingCardListData,
            greetingCardList: greetingCardListData?.docs || []
          }
        : {},
    [greetingCardListData]
  );

  const currentPageHandler = (e: any, _value: number) => {
    setCurrentPage(_value);
  };

  const renderItemsListCountPerPage = useMemo(() => {
    if (total) {
      const guestsPerPage = 10; // Number of guests per page
      const start = (currentPage - 1) * guestsPerPage + 1;
      const end = Math.min(currentPage * guestsPerPage, total);
      return `Showing ${start}-${end} of ${total} greeting${
        total > 1 ? "s" : ""
      }`;
    } else {
      return "";
    }
  }, [currentPage, total]);

 

  const renderGreetingcardListTypeWise = useMemo(() => {
    let renderedListingSection = <></>;
    const dateFormatter = (_date: string) => {
      // Check if the date is valid
      const isValidDate = moment(_date).isValid();

      if (!isValidDate) {
        return "";
      } else {
        // Get the system's timezone
        const systemTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

        const onlyDate = _date ? _date.split("T")[0] : "";

        // Format the date using the system's timezone
        const formattedDate = moment(onlyDate)
          // .tz(systemTimezone)
          .format("ddd MMM DD, YYYY");

        return formattedDate;
      }
    };

    const redirectionHandler = (_id: string, _slug: string) => {
      !!encryptID(_id) && !!_slug
        ? router.push(`/dashboard/greeting-cards/${_slug}/${encryptID(_id)}`)
        : "";
    };
    switch (value) {
      case "Closed": {
        renderedListingSection = (
          <ClosedGreetingWrap>
            <DashboardEventsStyled>
              <Grid container spacing={1.8}>
                {!isLoading ? (
                  !!greetingCardList && greetingCardList?.length > 0 ? (
                    greetingCardList.map(
                      (_closedGreetingCard: any, index: number) => (
                        <Grid
                          item
                          xs={6}
                          sm={12}
                          key={_closedGreetingCard?._id}
                        >
                          <Box className="EventCardWrppr">
                            <Box className="EventCardFigr">
                              {_closedGreetingCard?.your_own_file &&
                              _closedGreetingCard?.your_own_file_style ? (
                                <FreezedCardCanvas
                                  file={
                                    _closedGreetingCard?.your_own_file || ""
                                  }
                                  fileStyle={
                                    _closedGreetingCard?.your_own_file_style ||
                                    ""
                                  }
                                />
                              ) : _closedGreetingCard?.template_upload_type ==
                                "image" ? (
                                <figure className="main_img">
                                  {/* <Image
                                    src={assest?.Greetings1}
                                    width={66}
                                    height={95}
                                    alt="no image"
                                  /> */}

                                  <CustomImagePreviewer
                                    src={
                                      _closedGreetingCard?.template_file || ""
                                    }
                                    width={66}
                                    height={95}
                                    page="card_template"
                                  />
                                </figure>
                              ) : (
                                <CustomVideoPreviewer
                                  src={_closedGreetingCard?.template_file || ""}
                                  width={66}
                                  height={95}
                                  page="card_template"
                                />
                              )}
                            </Box>

                            <Box className="EventCardCntnts">
                              <Box className="eventDetailsRow">
                                <Box className="eventDetailsColLf">
                                  {!!_closedGreetingCard?.template_title && (
                                    <Typography
                                      variant="h5"
                                      className="eventHead"
                                    >
                                      <Link href="javascript:void(0)">
                                        {_closedGreetingCard?.template_title ||
                                          ""}
                                      </Link>
                                    </Typography>
                                  )}
                                  {!!dateFormatter(
                                    _closedGreetingCard?.sending_date || ""
                                  ) && (
                                    <Typography
                                      variant="caption"
                                      className="eventDate"
                                    >
                                      {/* {_closedGreetingCard?.sending_date || ""} */}
                                      {dateFormatter(
                                        _closedGreetingCard?.sending_date || ""
                                      )}
                                    </Typography>
                                  )}
                                  <Typography
                                    variant="caption"
                                    className="hostName"
                                  >
                                    Hosted by you
                                  </Typography>
                                </Box>

                                <Box className="eventDetailsColRt">
                                  <List className="event_list">
                                    <ListItem>
                                      <>
                                        <Typography
                                          variant="h5"
                                          className="attenHead"
                                        >
                                          Recipients
                                        </Typography>
                                        <Typography variant="body1">
                                          {
                                            _closedGreetingCard?.recipients
                                              ?.length
                                          }
                                        </Typography>
                                      </>
                                    </ListItem>
                                  </List>
                                  <Box className="viewDetailsSec">
                                    <List>
                                      <ListItem>
                                        <Button
                                          className="detailsLinkAnc"
                                          onClick={() =>
                                            redirectionHandler(
                                              _closedGreetingCard?.card_envelope_id ||
                                                "",
                                              _closedGreetingCard?.template_slug ||
                                                ""
                                            )
                                          }
                                        >
                                          View Details {" "}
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
                        </Grid>
                      )
                    )
                  ) : (
                    <Grid item xs={12}>
                      <Typography variant="body1">
                        Currently you don't have any close greetings.
                      </Typography>
                    </Grid>
                  )
                ) : (
                  [1, 2, 3, 4].map((_sk) => (
                    <Grid item xs={6} sm={12} key={_sk}>
                      <Box className="EventCardWrppr">
                        <Box className="EventCardFigr">
                          <Skeleton variant="rounded" />
                        </Box>

                        <Box className="EventCardCntnts">
                          <Box className="eventDetailsRow">
                            <Box className="eventDetailsColLf">
                              <Skeleton variant="text" width={200} />
                              <Typography
                                variant="caption"
                                className="eventDate"
                              >
                                <Skeleton variant="text" width={100} />
                              </Typography>
                              <Typography
                                variant="caption"
                                className="hostName"
                              >
                                <Skeleton variant="text" width={100} />
                              </Typography>
                            </Box>

                            <Box className="eventDetailsColRt">
                              <List className="event_list">
                                <ListItem>
                                  <>
                                    <Typography
                                      variant="h5"
                                      className="attenHead"
                                    >
                                      <Skeleton variant="text" width={100} />
                                    </Typography>
                                    <Typography variant="body1">
                                      <Skeleton variant="text" width={10} />
                                    </Typography>
                                  </>
                                </ListItem>
                              </List>
                              <Box className="viewDetailsSec">
                                <List>
                                  <ListItem>
                                    <Skeleton variant="rounded" />
                                  </ListItem>
                                </List>
                              </Box>
                            </Box>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                  ))
                )}
              </Grid>
            </DashboardEventsStyled>
          </ClosedGreetingWrap>
        );
        break;
      }
      case "Active": {
        renderedListingSection = (
          <ActiveGreetingWrap>
            <Grid container spacing={{ lg: 2.5, xs: 1.5 }}>
              {!isLoading ? (
                !!greetingCardList && greetingCardList?.length > 0 ? (
                  greetingCardList.map((_activeGreetingsCard: any) => (
                    <Grid
                      item
                      xs={12}
                      sm={6}
                      md={4}
                      key={_activeGreetingsCard?._id || ""}
                    >
                      <ActiveGreetCardWrap>
                        <Link
                          // href={!!card_envelope_id`/dashboard/greetings-card//${}`}
                          href="javascript:void(0)"
                          className="img_up"
                        >
                          {/* <figure>
                              <Image
                                width={117}
                                height={171}
                                src={assest.Greetings1}
                                alt=""
                              /> */}

                          {_activeGreetingsCard?.your_own_file &&
                          _activeGreetingsCard?.your_own_file_style ? (
                            <FreezedCardCanvas
                              file={
                                _activeGreetingsCard?.your_own_file || "nooo"
                              }
                              fileStyle={
                                _activeGreetingsCard?.your_own_file_style ||
                                "nooo"
                              }
                            />
                          ) : (
                            <figure>
                              {_activeGreetingsCard?.template_upload_type ==
                              "image" ? (
                                <CustomImagePreviewer
                                  src={
                                    _activeGreetingsCard?.template_file || ""
                                  }
                                  width={66}
                                  height={95}
                                  page="card_template"
                                />
                              ) : (
                                <CustomVideoPreviewer
                                  src={
                                    _activeGreetingsCard?.template_file || ""
                                  }
                                  width={66}
                                  height={95}
                                  page="card_template"
                                />
                              )}
                            </figure>
                          )}
                        </Link>
                        <Box className="lower_sec">
                          <Box className="lft_txt">
                            {!!_activeGreetingsCard?.template_title && (
                              <Typography variant="h6" className="lftCardHead">
                                <Link href="javascript:void(0)">
                                  {_activeGreetingsCard?.template_title}
                                </Link>
                              </Typography>
                            )}
                            {!!dateFormatter(
                              _activeGreetingsCard?.booking_date
                            ) && (
                              <Typography variant="body1" className="date">
                                {dateFormatter(
                                  _activeGreetingsCard?.booking_date || ""
                                )}
                              </Typography>
                            )}
                            <Typography variant="caption">
                              Hosted by you
                            </Typography>
                            <CustomButtonPrimary
                              variant="text"
                              color="primary"
                              endIcon={<RightArrwoIcon />}
                              onClick={() =>
                                redirectionHandler(
                                  _activeGreetingsCard?.card_envelope_id || "",
                                  _activeGreetingsCard?.template_slug || ""
                                )
                              }
                            >
                              View Details
                            </CustomButtonPrimary>
                          </Box>
                        </Box>

                        <CountdownTimerHandler
                          targetDate={_activeGreetingsCard?.sending_date || ""}
                        />
                      </ActiveGreetCardWrap>
                    </Grid>
                  ))
                ) : (
                  <Grid item xs={12}>
                    <Typography variant="body1">
                      Currently you don't have any active greetings.
                    </Typography>
                  </Grid>
                )
              ) : (
                [1, 2, 3, 4].map((_sk) => (
                  <ActiveGreetCardWrap>
                    <Link href="javascript:void(0)" className="img_up">
                      <Skeleton variant="text" height={50} />
                    </Link>
                    <Box className="lower_sec">
                      <Box className="lft_txt">
                        <Typography variant="h6" className="lftCardHead">
                          <Skeleton variant="text" width={200} />
                        </Typography>
                        <Typography variant="body1" className="date">
                          <Skeleton variant="text" />
                        </Typography>
                        <Typography variant="caption">
                          <Skeleton variant="text" width={100} />
                        </Typography>
                        <CustomButtonPrimary variant="text" color="primary">
                          <Skeleton variant="text" width={50} />
                        </CustomButtonPrimary>
                      </Box>
                    </Box>
                    <Stack
                      direction="row"
                      alignItems="center"
                      className="strip"
                      justifyContent="center"
                    >
                      <i>
                        <TimeIcon />
                      </i>
                      <Typography variant="body1">
                        <Skeleton variant="text" width={100} />
                      </Typography>
                    </Stack>
                  </ActiveGreetCardWrap>
                ))
              )}
            </Grid>
          </ActiveGreetingWrap>
        );
        break;
      }
      default: {
        renderedListingSection = <></>;
        break;
      }
    }
    return <Box className="alltablListBtm">{renderedListingSection}</Box>;
  }, [greetingCardList, isLoading, value]);

  console.log("greetingCardList===========", greetingCardList);

  return (
    <DashboardWrapper
      pageName={pageTabMock.greetingCards.name}
      pageDescription={pageTabMock.greetingCards.description}
      heading="Greetings Cards"
    >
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
            {cardTabList.map((item, idx) => (
              <Tab label={item.label} value={item.value} key={idx} />
            ))}
          </Tabs>
          <Box className="allInfoDataNo">
            <Typography variant="body1">
              {/* Showing 1- 2 of 2 guest */}
              {renderItemsListCountPerPage}
            </Typography>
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

export default GreetingCards;

export const CountdownTimerHandler = ({
  targetDate
}: {
  targetDate: string;
}) => {
  const [timeLeft, setTimeLeft] = useState<string>("");

  useEffect(() => {
    // Function to calculate time difference
    const calculateTimeLeft = () => {
      // Validate the target date
      if (!moment(targetDate).isValid()) {
        setTimeLeft("");
        return;
      }

      const systemTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

      // Parse the target date using the system's timezone
      const target = moment.tz(targetDate, systemTimezone);
      const now = moment.tz(systemTimezone);

      // Calculate the difference in seconds
      const diffInSeconds = target.diff(now, "seconds");

      if (diffInSeconds <= 0) {
        setTimeLeft("sent");
        return;
      }

      // Calculate days, hours, minutes, and seconds from the difference
      const days = Math.floor(diffInSeconds / (24 * 60 * 60));
      const hours = Math.floor((diffInSeconds % (24 * 60 * 60)) / (60 * 60));
      const minutes = Math.floor((diffInSeconds % (60 * 60)) / 60);
      const seconds = diffInSeconds % 60;

      // Update the formatted time
      setTimeLeft(`${days}D : ${hours}H : ${minutes}M : ${seconds}S`);
    };

    // Run the calculation immediately and then every second
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(timer);
  }, [targetDate]);

  // return timeLeft || "";
  return (
    !!timeLeft && (
      <Stack
        direction="row"
        alignItems="center"
        className="strip"
        justifyContent="center"
      >
        <i>
          <TimeIcon />
        </i>
        <Typography variant="body1">
          {/* 8D : 15H : 30M : 45S */}
          {timeLeft}
        </Typography>
      </Stack>
    )
  );
};
