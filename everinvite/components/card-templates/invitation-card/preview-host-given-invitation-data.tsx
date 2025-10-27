import {
  Box,
  Button,
  Container,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  TextField,
  Typography
} from "@mui/material";
// import Image from "next/image";
import { memo, useMemo } from "react";

import { useAppSelector } from "@/hooks/redux/useAppSelector";

import { Stack } from "@mui/system";
// import TextEditor from "./text-editor";
import assest from "@/json/assest";
import { giftPreferenceData } from "@/json/mock/giftPreference,mock";
import { AttendPartyStyled } from "@/styles/StyledComponents/AttendPartyStyled";
import { EventLocationStyled } from "@/styles/StyledComponents/EventLocationStyled";
import { GiftPreferenceStlyed } from "@/styles/StyledComponents/GiftPreferenceStyled";
import { GiftSectionStyled } from "@/styles/StyledComponents/GiftSectionStyled";
import { GuestListStyled } from "@/styles/StyledComponents/GuestListStyled";
import { InputWithCounterStyled } from "@/styles/StyledComponents/InputWithCounterStyled";
import { PreviewQuestionaryStyled } from "@/styles/StyledComponents/PreviewQuestionaryStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import moment from "moment-timezone";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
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

const PreviewHostGivenInvitationData = () => {
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );
  const {
    event_name,
    notes,
    card_question_data,
    host_name,
    event_location,
    long,
    lat,
    event_time,
    event_date,
    event_timezone,
    recipient,
    isGuestListVisible
  } = useMemo(() => {
    const {
      card_envelope_event_data,
      card_question_data,
      recipient,
      isGuestListVisible
    } = cardTemplateDetails;
    const {
      event_name,
      notes,
      host_name,
      event_location,
      long,
      lat,
      event_time,
      event_date,
      event_timezone
    } = card_envelope_event_data || {};
    return {
      event_name,
      notes,
      card_question_data,
      host_name,
      event_location,
      long,
      lat,
      event_time,
      event_date,
      event_timezone,
      recipient,
      isGuestListVisible
    };
  }, [cardTemplateDetails]);

  // const convertDateTimeRespectToInvitationLocation = useMemo(() => {
  //   if (
  //     !!event_timezone &&
  //     !!event_date &&
  //     !!`${event_time}` &&
  //     !!long &&
  //     !!lat
  //   ) {
  //     const localTimeZone = tz_lookup(lat, long);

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
  // }, [event_location, long, lat, event_time, event_date, event_timezone]);

  const convertDateTimeRespectToInvitationLocation = useMemo(() => {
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
  }, [event_location, long, lat, event_time, event_date, event_timezone]);

  return (
    <>
      {/* ASKING GUEST CONSENT FOR ATTENDING THE INVITATION SECTION */}
      <AttendPartyStyled className="preview_section">
        <i className="flower_abs_outer">
          <Image src={assest.party_flower_abs} alt="" width={44} height={48} />
        </i>
        <Container fixed>
          <Box className="attend_inner_card">
            <i className="abs_flower_img flower_1">
              <Image
                src={assest.party_flower_img_2}
                alt=""
                width={34}
                height={32}
              />
            </i>
            <i className="abs_flower_img flower_2">
              <Image
                src={assest.party_flower_img3}
                alt=""
                width={18}
                height={20}
              />
            </i>
            <Box className="heading_wrap">
              {event_name && (
                <Typography variant="h2" className="title">
                  {event_name}
                </Typography>
              )}
              {notes && (
                <Typography sx={{ whiteSpace: "pre-line" }}>{notes}</Typography>
              )}
            </Box>
            <Box className="event_info">
              <Grid container spacing={3}>
                <Grid item lg={6} md={6} xs={12}>
                  <Box className="detail_card">
                    <Typography className="sub_text">Hosted by</Typography>
                    {host_name && (
                      <Typography className="title_text">
                        {host_name}
                      </Typography>
                    )}
                  </Box>
                </Grid>
                <Grid item lg={6} md={6} xs={12}>
                  <Box className="detail_card">
                    <Typography className="sub_text">
                      Date & Location
                    </Typography>
                    {event_location && (
                      <Typography className="title_text">
                        {event_location}
                      </Typography>
                    )}
                    {!!convertDateTimeRespectToInvitationLocation && (
                      <Typography className="btm_text">
                        {convertDateTimeRespectToInvitationLocation}
                      </Typography>
                    )}
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Container>
      </AttendPartyStyled>

      <GiftSectionStyled className="cmn_gap cmn_gap_top gift_section">
        <Container fixed>
          <Box className="gift_pref_wrap">
            {/* SHOWING GUEST THE GIFT CARD SECTION */}
            <GiftPreferenceStlyed>
              <Typography variant="h2" className="title">
                Gift Preference
              </Typography>
              <Stack
                className="gift_wrap"
                direction="row"
                spacing={{ lg: 3, mb: 2, sm: 2, xs: 0 }}
              >
                {giftPreferenceData.map((item, index) => (
                  <Link
                    href={item.url}
                    className="gift_link"
                    key={`giftLink_${index + 1}`}
                  >
                    <i className="gift_ico">
                      <img src={item.giftImg} alt="" />
                    </i>
                    <Typography className="link_text">Buy Gift</Typography>
                  </Link>
                ))}
              </Stack>
            </GiftPreferenceStlyed>
          </Box>
          <Box className="event_location_wrap">
            {/* SHOWING GUEST THE INVITATION LOCATION SECTION */}
            <EventLocationStyled>
              <Typography variant="h2" className="title">
                Event Location
              </Typography>
              <Box className="map_box">
                {!!lat && !!long && !!event_location && (
                  <CustomMap
                    coordinates={[lat, long]}
                    location={event_location}
                  />
                )}
              </Box>
            </EventLocationStyled>
          </Box>
          <Box className="guest_list_wrap">
            {/* SHOWING GUEST THE ALL GUEST SECTION */}
            {!!isGuestListVisible && (
              <GuestListStyled>
                <Typography className="title">Guest List</Typography>
                <Box className="guest_list_outer">
                  <Stack
                    direction="row"
                    flexWrap="wrap"
                    className="guests_list"
                  >
                    {!!recipient && recipient?.length > 0 ? (
                      recipient.map((_recipent: any) => (
                        <Typography
                          className="guest_name"
                          key={`guestListdata_${_recipent?._id}`}
                        >
                          {_recipent?.name || "Anonymous guest"}
                        </Typography>
                      ))
                    ) : (
                      <Typography
                        sx={{ marginLeft: "auto", marginRight: "auto" }}
                      >
                        There is no guest you invited.
                      </Typography>
                    )}
                  </Stack>
                </Box>
              </GuestListStyled>
            )}
          </Box>
        </Container>
      </GiftSectionStyled>
      {/* SENDER ASKED QUESTIONS TO THE GUEST SECTION */}
      <PreviewQuestionaryStyled className="cmn_gap question_section">
        <Container fixed>
          <Box className="preview_quest_inner">
            <Box className="form_wrap">
              {!!card_question_data && card_question_data?.length > 0 ? (
                card_question_data?.map(
                  (_ques: any) =>
                    _ques?.isEnabled && (
                      <Box className="form_group">
                        {!!_ques?.question && (
                          <Typography className="label_title">
                            {!!_ques?.question &&
                            _ques?.question ==
                              "Want to add how many guest coming in the event question?"
                              ? "How many members are coming in the party alongside you?"
                              : _ques?.question}
                          </Typography>
                        )}
                        <RadioGroup
                          className="food_type_radio_group"
                          aria-labelledby="demo-controlled-radio-buttons-group"
                          name="controlled-radio-buttons-group"
                          //   value={value}
                          //   onChange={handleChange}
                        >
                          {!!_ques?.options && _ques?.options?.length > 0 ? (
                            _ques?.options.map((_opt: any) => (
                              <Box className="form_label_wrap">
                                <FormControlLabel
                                  key={`foodType_${_opt}`}
                                  value={_opt}
                                  control={<Radio />}
                                  label={_opt}
                                />
                              </Box>
                            ))
                          ) : (
                            <Box className="member_count_wrap">
                              <Grid container spacing={{ lg: 2, xs: 1 }}>
                                <Grid item lg={12} md={12} sm={12} xs={12}>
                                  <Box className="count_box">
                                    <InputWithCounterStyled>
                                      <Button
                                        type="button"
                                        className="count_btn"
                                      >
                                        -
                                      </Button>
                                      <TextField
                                        type="number"
                                        placeholder="Total members"
                                      />
                                      <Button
                                        type="button"
                                        className="count_btn"
                                      >
                                        +
                                      </Button>
                                    </InputWithCounterStyled>
                                  </Box>
                                </Grid>
                                {/* <Grid item lg={4} md={6} sm={6} xs={12}>
                                  <Box className="count_box">
                                    <InputWithCounter placeHolder="Total Children" />
                                  </Box>
                                </Grid> */}
                              </Grid>
                            </Box>
                          )}
                        </RadioGroup>
                      </Box>
                    )
                )
              ) : (
                <></>
              )}
              <Box className="form_group">
                <Typography className="label_title">
                  Comment to the host
                </Typography>
                <Grid container>
                  <Grid item lg={8} md={12} xs={12}>
                    <Box className="textarea_group">
                      <InputFieldCommon
                        multiline
                        rows={5}
                        placeholder="Write your comment here"
                      />
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </Box>
          </Box>
        </Container>
      </PreviewQuestionaryStyled>
    </>
  );
};

export default memo(PreviewHostGivenInvitationData);
