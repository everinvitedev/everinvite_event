/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-no-undef */
import { ActiveGreetCardWrap } from "@/components/ActiveGreetCard/ActiveGreetCard";
import { ClosedGreetingWrap } from "@/components/ClosedGreeting/ClosedGreeting";
import { CustomTabPanel } from "@/components/CommonTab/CommonTab";
import FreezedCardCanvas from "@/components/greeting-card-editor/components/freezed-card-canvas";
import DashboardWrapper from "@/layout/DashboardWrapper/DashboardWrapper";
import { CommonTabStyled } from "@/styles/StyledComponents/CommonTabStyled";
import { DashboardEventsStyled } from "@/styles/StyledComponents/DashboardEventsStyled";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import ArrowRightIcon from "@/ui/Icons/ArrowRightIcon";
import RightArrwoIcon from "@/ui/Icons/RightArrwoIcon";
import {
  Box,
  Button,
  Grid,
  List,
  ListItem,
  Stack,
  Tab,
  Tabs,
  Typography
} from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useMemo, useState } from "react";
import {
  useBookingGreetingsCardList,
  useBookingGroupGreetingsCardList
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import moment from "moment-timezone";
import { encryptID } from "@/lib/functions/_helpers.lib";
import CustomPagination from "@/components/CustomPagination/CustomPagination";
import { cardTabList } from "@/json/mock/greetingsCardEvent";
import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import TimeIcon from "@/ui/Icons/TimeIcon";
import { pageTabMock } from "@/json/mock/page-tab-description.mock";

const Index = () => {
  const router = useRouter();
  const [value, setValue] = useState("Active");
  const [currentPage, setCurrentPage] = useState(1);

  const { data: groupGreetingCardListData, isLoading } =
    useBookingGroupGreetingsCardList(value, currentPage, 10);

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
    setCurrentPage(1);
  };

  const { groupGreetingCardList, pages, total } = useMemo(
    () =>
      groupGreetingCardListData
        ? {
            ...groupGreetingCardListData,
            groupGreetingCardList: groupGreetingCardListData?.docs || []
          }
        : {},
    [groupGreetingCardListData]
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
  }, [currentPage, total, value]);

  const renderGreetingcardListTypeWise = useMemo(() => {
    let renderedListingSection = <></>;
    const systemTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const formattedDateForClosedCards = (_date: string) => {
      const onlyDate = _date ? _date.split("T")[0] : "";
      return onlyDate
        ? moment
            .tz(onlyDate, systemTimezone)
            // .subtract(2, "months")
            .format("Do MMM YYYY")
        : "";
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
              <Grid container spacing={2.5}>
                {!!groupGreetingCardList &&
                groupGreetingCardList?.length > 0 ? (
                  groupGreetingCardList.map((_cards: any) => (
                    <Grid item xs={6} sm={12} key={_cards?._id}>
                      <Box className="EventCardWrppr">
                        <Box className="EventCardFigr">
                          {_cards?.your_own_file &&
                          _cards?.your_own_file_style ? (
                            <FreezedCardCanvas
                              file={_cards?.your_own_file || ""}
                              fileStyle={_cards?.your_own_file_style || ""}
                            />
                          ) : _cards?.template_upload_type == "image" ? (
                            <figure className="main_img">
                              {/* <Image
                                                            src={assest?.Greetings1}
                                                            width={66}
                                                            height={95}
                                                            alt="no image"
                                                          /> */}

                              <CustomImagePreviewer
                                src={_cards?.template_file || ""}
                                width={66}
                                height={95}
                                page="card_template"
                              />
                            </figure>
                          ) : (
                            <CustomVideoPreviewer
                              src={_cards?.template_file || ""}
                              width={66}
                              height={95}
                              page="card_template"
                            />
                          )}
                        </Box>

                        <Box className="EventCardCntnts">
                          <Box className="eventDetailsRow">
                            <Box className="eventDetailsColLf">
                              {_cards?.template_title && (
                                <Typography variant="h5" className="eventHead">
                                  {_cards?.template_title}
                                </Typography>
                              )}

                              {!!_cards?.sending_date && (
                                <Typography
                                  variant="caption"
                                  className="eventDate"
                                >
                                  {formattedDateForClosedCards(
                                    _cards?.sending_date || ""
                                  )}
                                </Typography>
                              )}

                              <Typography
                                variant="caption"
                                className="hostName"
                                dangerouslySetInnerHTML={{
                                  __html: _cards?.template_description || ""
                                }}
                              />
                            </Box>

                            <Box className="eventDetailsColRt">
                              <Box className="viewDetailsSec">
                                <List>
                                  <ListItem>
                                    <Button
                                      className="detailsLinkAnc"
                                      onClick={() =>
                                        router.push(
                                          `/dashboard/group-greetings/${_cards?.template_id}/${_cards?.card_envelope_id}`
                                        )
                                      }
                                    >
                                      View Details{" "}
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
                  ))
                ) : (
                  <Grid item xs={12}>
                    <Typography variant="body1">
                      Currently you don't have any active group greetings.
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </DashboardEventsStyled>
          </ClosedGreetingWrap>
        );
        break;
      }
      case "Active": {
        renderedListingSection = (
          <Grid container spacing={2.5}>
            {!!groupGreetingCardList && groupGreetingCardList?.length > 0 ? (
              groupGreetingCardList?.map((_cards: any) => (
                <Grid item xs={12} sm={6} md={4} key={_cards?._id}>
                  <ActiveGreetCardWrap>
                    <Link href="#" className="img_up">
                      {_cards?.your_own_file && _cards?.your_own_file_style ? (
                        <FreezedCardCanvas
                          file={_cards?.your_own_file || ""}
                          fileStyle={_cards?.your_own_file_style || ""}
                        />
                      ) : _cards?.template_upload_type == "image" ? (
                        <figure className="main_img">
                          <CustomImagePreviewer
                            src={_cards?.template_file || ""}
                            width={66}
                            height={95}
                            page="card_template"
                          />
                        </figure>
                      ) : (
                        <CustomVideoPreviewer
                          src={_cards?.template_file || ""}
                          width={66}
                          height={95}
                          page="card_template"
                        />
                      )}
                    </Link>
                    <Box className="lower_sec">
                      <Box className="lft_txt">
                        {!!_cards?.template_title && (
                          <Typography variant="h6" className="lftCardHead">
                            <Typography className="link">
                              {_cards?.template_title}
                            </Typography>
                          </Typography>
                        )}
                        {/* <Typography variant="body1" className="date">
                          7 Days 8 hours
                        </Typography> */}
                        <Typography
                          variant="caption"
                          dangerouslySetInnerHTML={{
                            __html: _cards?.template_description || ""
                          }}
                          className="templateParaCard"
                        />
                        <CustomButtonPrimary
                          variant="text"
                          color="primary"
                          endIcon={<RightArrwoIcon />}
                          onClick={() =>
                            router.push(
                              `/dashboard/group-greetings/${_cards?.template_id}/${_cards?.card_envelope_id}`
                            )
                          }
                        >
                          View Details
                        </CustomButtonPrimary>
                      </Box>
                    </Box>
                    {!!_cards?.sending_date && (
                      <CountdownTimerHandler
                        targetDate={_cards?.sending_date}
                      />
                    )}
                  </ActiveGreetCardWrap>
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Typography variant="body1">
                  Currently you don't have any close group greetings.
                </Typography>
              </Grid>
            )}
          </Grid>
        );
        break;
      }
      default: {
        renderedListingSection = <></>;
        break;
      }
    }
    return <Box className="alltablListBtm">{renderedListingSection}</Box>;
  }, [groupGreetingCardList, isLoading, value]);

  console.log("groupGreetingCardList", groupGreetingCardList);

  return (
    <DashboardWrapper
      pageName={pageTabMock.groupGreetings.name}
      pageDescription={pageTabMock.groupGreetings.description}
      heading="Group Greetings"
    >
      <CommonTabStyled sx={{ width: "100%" }}>
        <Stack
          direction="row"
          alignItems="center"
          flexWrap="wrap"
          justifyContent="space-between"
          className="btnTabs-wrap"
          sx={{ width: "auto" }}
        >
          <Tabs value={value} onChange={handleChange} variant="scrollable">
            <Tab label="Active" value="Active" />
            <Tab label="Closed" value="Closed" />

            {/* {cardTabList.map((item: any, idx: any) => (
              <Tab label={item.label} value={item.value} key={idx} />
            ))} */}
          </Tabs>
          <Box className="allInfoDataNo">
            <Typography variant="body1">
              {renderItemsListCountPerPage}
            </Typography>
          </Box>
        </Stack>

        {/* <CustomTabPanel
          value={value}
          // sx={{ marginTop: "20px" }}
        >
          <Grid container spacing={2.5}>
            {[1, 2, 3, 4].map((i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <ActiveGreetCardWrap>
                  <Link href="#" className="img_up">
                    <FreezedCardCanvas
                      file="1739625702955_mika-baumeister-t1tP-Xf8cS4-unsplash_(1).jpg"
                      fileStyle='{"type":"image","version":"5.3.0","originX":"center","originY":"center","left":180,"top":171,"width":4011,"height":2679,"scaleX":0.76,"scaleY":0.76,"src":"blob:http://localhost:14190/b85b366c-6fd4-4a2d-967b-46a1ceab7ede"}'
                    />
                  </Link>
                  <Box className="lower_sec">
                    <Box className="lft_txt">
                      <Typography variant="h6" className="lftCardHead">
                        <Typography className="link">Title</Typography>
                      </Typography>
                      <Typography variant="body1" className="date">
                        7 Days 8 hours
                      </Typography>
                      <Typography variant="caption">Hosted by you</Typography>
                      <CustomButtonPrimary
                        variant="text"
                        color="primary"
                        endIcon={<RightArrwoIcon />}
                        onClick={() =>
                          router.push("/dashboard/group-greetings/details")
                        }
                      >
                        View Details
                      </CustomButtonPrimary>
                    </Box>
                  </Box>
                  <CountdownTimerHandler targetDate="2025-02-24T13:45:54" />
                </ActiveGreetCardWrap>
              </Grid>
            ))}
          </Grid>
        </CustomTabPanel>

        <CustomTabPanel
          value={value}
          // index="NoActive"
          // sx={{ marginTop: "20px" }}
        >
          <ClosedGreetingWrap>
            <DashboardEventsStyled>
              <Grid container spacing={2.5}>
                {[1, 2, 3, 4].map((i) => (
                  <Grid item xs={6} sm={12} key={i}>
                    <Box className="EventCardWrppr">
                      <Box className="EventCardFigr">
                        <FreezedCardCanvas
                          file="1739625702955_mika-baumeister-t1tP-Xf8cS4-unsplash_(1).jpg"
                          fileStyle='{"type":"image","version":"5.3.0","originX":"center","originY":"center","left":180,"top":171,"width":4011,"height":2679,"scaleX":0.76,"scaleY":0.76,"src":"blob:http://localhost:14190/b85b366c-6fd4-4a2d-967b-46a1ceab7ede"}'
                        />
                      </Box>

                      <Box className="EventCardCntnts">
                        <Box className="eventDetailsRow">
                          <Box className="eventDetailsColLf">
                            <Typography variant="h5" className="eventHead">
                              Title
                            </Typography>

                            <Typography variant="caption" className="eventDate">
                              20th Dec 2024
                            </Typography>

                            <Typography variant="caption" className="hostName">
                              Hosted by you
                            </Typography>
                          </Box>

                          <Box className="eventDetailsColRt">
                            <Box className="viewDetailsSec">
                              <List>
                                <ListItem>
                                  <Button className="detailsLinkAnc">
                                    View Details{" "}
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
                ))}
              </Grid>
            </DashboardEventsStyled>
          </ClosedGreetingWrap>
        </CustomTabPanel> */}

        <CustomTabPanel> {renderGreetingcardListTypeWise}</CustomTabPanel>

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
    </DashboardWrapper>
  );
};

export default Index;

const CountdownTimerHandler = ({ targetDate }: { targetDate: string }) => {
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
