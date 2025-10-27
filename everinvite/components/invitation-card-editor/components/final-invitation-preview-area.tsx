import { useRecipientGetsGreetingCard } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import assest from "@/json/assest";
import { GiftSectionStyled } from "@/styles/StyledComponents/GiftSectionStyled";
import {
  Box,
  Button,
  Container,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Theme,
  Typography,
  useMediaQuery
} from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import { useCallback, useEffect, useMemo, useState } from "react";

import InvitationRegisterForm from "@/components/authentication/invitation-register-form";
import BtnLoader from "@/components/BtnLoader/BtnLoader";
import GuestPreviewCardSection from "@/components/invitation-card-editor/components/guest-preview-card-section";
import {
  useGuestAttendingConcent,
  useGuestQuestionResponse
} from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { giftPreferenceData } from "@/json/mock/giftPreference,mock";
import { getCookie } from "@/lib/functions/storage.lib";
import { setGuestLoginToVievCard } from "@/reduxtoolkit/slices/invitationCardSlice";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import { AttendPartyStyled } from "@/styles/StyledComponents/AttendPartyStyled";
import { EventLocationStyled } from "@/styles/StyledComponents/EventLocationStyled";
import { GiftPreferenceStlyed } from "@/styles/StyledComponents/GiftPreferenceStyled";
import { GuestListStyled } from "@/styles/StyledComponents/GuestListStyled";
import { InputWithCounterStyled } from "@/styles/StyledComponents/InputWithCounterStyled";
import { PreviewQuestionaryStyled } from "@/styles/StyledComponents/PreviewQuestionaryStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import GreetingsSentIcon from "@/ui/Icons/GreetingsSentIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import moment from "moment-timezone";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useDispatch } from "react-redux";
import tzlookup from "tz-lookup";
import InvitationSignInForm from "@/components/authentication/invitation-sign-in-form";

const CustomMap = dynamic(() => import("@/components/custom-map"), {
  ssr: false
});

const FinalInvitationPreviewArea = () => {
  const [isAttending, setIsAttending] = useState(false);
  const { invitationCardDetails }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );

  console.log(
    "invitationCardDetails---------------------------------------------",
    invitationCardDetails
  );

  const {
    event_name,
    event_date,
    event_time,
    notes,
    event_timezone,
    event_location,
    host_name,
    host_phone,
    long,
    lat,
    isGuestListVisible,
    recipient,
    card_question_data
  } = useMemo(() => {
    const {
      templateCardfile,
      templateCardfileType,
      card_envelope_event_data,
      recipient,
      card_question_data,
      isGuestListVisible
    } = invitationCardDetails || {};
    const {
      event_name,
      event_date,
      event_time,
      notes,
      event_timezone,
      event_location,
      host_name,
      host_phone,
      long,
      lat,
    } = card_envelope_event_data || {};
    return {
      event_name,
      event_date,
      event_time,
      notes,
      event_timezone,
      event_location,
      host_name,
      host_phone,
      long,
      lat,
      isGuestListVisible,
      recipient,
      card_question_data
    };
  }, [invitationCardDetails]);

  const convertDateTimeRespectToInvitationLocation = useMemo(() => {
    if (
      !!event_timezone &&
      !!event_date &&
      !!`${event_time}` &&
      !!long &&
      !!lat
    ) {
      const localTimeZone = tzlookup(lat, long);

      // Combine the date and time into a single datetime string
      const combinedDateTime = moment
        .tz(event_date, event_timezone)
        .hour(event_time)
        .minute(0)
        .second(0);

      // Convert to the local timezone
      const localDateTime = combinedDateTime.clone().tz(localTimeZone);

      // Format the result
      return `${localDateTime.format(
        "MMM D, YYYY [at] h:mm A"
      )} (${localTimeZone})`;
    } else {
      return "";
    }
  }, [event_date, event_time, event_timezone, long, lat]);

  const handlerAttend = () => {
    setIsAttending(!isAttending);
  };

  return (
    <>
      {isAttending ? (
        <>
          {/* SENDER ASKED QUESTIONS TO THE GUEST SECTION */}
          <PreviewQuestionaryStyled className="cmn_gap">
            <i className="flower_img img3">
              <Image
                alt=""
                src={assest.party_flower_img4}
                width={45}
                height={48}
              />
            </i>
            <Container fixed>
              <Box className="preview_quest_inner">
                <i className="flower_img img1">
                  <Image
                    src={assest.party_flower_img_2}
                    alt=""
                    width={34}
                    height={31}
                  />
                </i>
                <i className="flower_img img2">
                  <Image
                    src={assest.party_flower_img3}
                    alt=""
                    width={18}
                    height={20}
                  />
                </i>
                <Box className="heading_wrap">
                  {!!event_name && (
                    <Typography variant="h2" className="title">
                      {event_name}
                    </Typography>
                  )}
                  {!!notes && <Typography>{notes}</Typography>}
                </Box>
                <Box className="form_wrap">
                  {!!card_question_data && card_question_data?.length > 0 ? (
                    card_question_data?.map((_ques: any) => (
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
                                        // value={count > 0 ? count : ""}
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
                              </Grid>
                            </Box>
                          )}
                        </RadioGroup>
                      </Box>
                    ))
                  ) : (
                    <></>
                  )}
                  {/* <Box className="form_group">
                    <Typography className="label_title">
                      Comment to the host
                    </Typography>
                    <Grid container>
                      <Grid item lg={8} md={12} xs={12}>
                        <Box className="textarea_group">
                          <InputFieldCommon
                            value={userGivenComment}
                            onChange={(e) =>
                              userGiverCommentHandler(e.target.value)
                            }
                            multiline
                            rows={5}
                            placeholder="Write your comment here"
                          />
                        </Box>
                      </Grid>
                    </Grid>
                  </Box> */}
                </Box>
              </Box>
            </Container>
          </PreviewQuestionaryStyled>
        </>
      ) : (
        <>
          {/* ASKING GUEST CONSENT FOR ATTENDING THE INVITATION SECTION */}
          <AttendPartyStyled>
            <i className="flower_abs_outer">
              <Image
                src={assest.party_flower_abs}
                alt=""
                width={44}
                height={48}
              />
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
                  {!!event_name && (
                    <Typography variant="h2" className="title">
                      {event_name}
                    </Typography>
                  )}
                  {!!notes && <Typography>{notes}</Typography>}
                </Box>
                <Box className="event_info">
                  <Grid container spacing={3}>
                    <Grid item lg={6} md={6} xs={12}>
                      <Box className="detail_card">
                        <Typography className="sub_text">Hosted by</Typography>
                        {!!host_name && (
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
                        {!!event_location && (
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
                <Stack
                  spacing={2}
                  direction="row"
                  className="btn_wrap"
                  justifyContent="center"
                >
                  <CustomButtonPrimary
                    variant="contained"
                    color="primary"
                    // disabled={guestAttendingConsentLoader}
                    onClick={handlerAttend}
                  >
                    Will Attend
                  </CustomButtonPrimary>
                  <CustomButtonPrimary
                    variant="outlined"
                    color="info"
                    // disabled={guestAttendingConsentLoader}
                    // onClick={() => guestAttendingConcentHandler(false)}
                  >
                    Will NotAttend
                  </CustomButtonPrimary>
                </Stack>
              </Box>
            </Container>
          </AttendPartyStyled>
          <GiftSectionStyled className="cmn_gap cmn_gap_top">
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
        </>
      )}
    </>
  );
};

export default FinalInvitationPreviewArea;
