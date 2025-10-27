import { useRecipientGetsGreetingCard } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import assest from "@/json/assest";
import { GiftSectionStyled } from "@/styles/StyledComponents/GiftSectionStyled";
import {
  Backdrop,
  Box,
  Button,
  CircularProgress,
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

import BtnLoader from "@/components/BtnLoader/BtnLoader";
import GuestPreviewCardSection from "@/components/invitation-card-editor/components/guest-preview-card-section";
import {
  useGuestAttendingConcent,
  useGuestAttendingUpdateConcent,
  useGuestQuestionResponse,
  useUpdateGuestQuesAns,
  useUserResponseToInvitation
} from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { getCookie } from "@/lib/functions/storage.lib";
import { setGuestLoginToVievCard } from "@/reduxtoolkit/slices/invitationCardSlice";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import { AttendPartyStyled } from "@/styles/StyledComponents/AttendPartyStyled";
import { EventLocationStyled } from "@/styles/StyledComponents/EventLocationStyled";
import { GuestListStyled } from "@/styles/StyledComponents/GuestListStyled";
import { InputWithCounterStyled } from "@/styles/StyledComponents/InputWithCounterStyled";
import { PreviewQuestionaryStyled } from "@/styles/StyledComponents/PreviewQuestionaryStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import GreetingsSentIcon from "@/ui/Icons/GreetingsSentIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import moment from "moment-timezone";
import dynamic from "next/dynamic";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import tz_lookup from "tz-lookup";
import CustomSeo from "@/components/CustomSeo/CustomSeo";
import { getTemplateSeoDetails } from "@/api/functions/user.api";
import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";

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

const CustomMap = dynamic(() => import("@/components/custom-map"), {
  ssr: false
});

const InvitationCardDetailsForGuest = ({
  data: pageProps
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { userData }: any = useAppSelector((s) => s.userSlice);
  // const { guestLoginToVievCard }: any = useAppSelector(
  //   (s) => s.invitationCardSlice
  // );

  // console.log('guestLoginToVievCard--------------',guestLoginToVievCard);

  const [
    isRecipientGreetingCardApiCalled,
    setIsRecipientGreetingCardApiCalled
  ] = useState(false);
  const [
    {
      _id: card_envelope_id,
      card_text,
      envelope_data,
      liner_data,
      stamp_data,
      background_data,
      envelope_sticker_data,
      recipient_data,
      template_data,
      event_data,
      isGuestListVisible,
      guest_data,
      question_data,
      upload_your_own_data,
      seal_data,
      attending_data,
      question_answer_response
    },
    setRecipientGreetingCardData
  ] = useState<any>({});
  const [isAttendingStatus, setIsAttendingStatus] = useState(false);
  const [userGivenAnswer, setUserGivenAnswer] = useState<any>([]);
  const [userGivenMemberCount, setUserGivenMemberCount] = useState<any>(0);
  const [userGivenConsent, setUserGivenConsent] = useState<any>("");
  const [isConsentModalOpen, setIsConsentModalOpen] = useState<any>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<any>(false);
  const [userGivenComment, setUserGivenComment] = useState<any>("");
  const [userAuthenticationProcessType, setUserAuthenticationProcesstype] =
    useState("login");
  const [isSubmitBtnLoading, setIsSubmitBtnLoading] = useState(false);
  const [userResponseToInvitation, setUserResponseToInvitation] =
    useState("Not Responded");
  const [isBackdropSavingLoading, setIsBackdropSavingLoading] = useState(false);

  const { mutate: getRecipientGreetingCard, isPending } =
    useRecipientGetsGreetingCard();

  const {
    mutate: userResponseStatus,
    isPending: userResponseToInvitationLoader
  } = useUserResponseToInvitation();

  const {
    mutate: guestAttendingConsent,
    isPending: guestAttendingConsentLoader
  } = useGuestAttendingConcent();

  const {
    mutate: guestAttendingUpdateConsent,
    isPending: guestAttendingUpdateConsentLoader
  } = useGuestAttendingUpdateConcent();

  const {
    mutate: guestPostQuestionAnswer,
    isPending: guestPostQuestionAnswerLoader
  } = useGuestQuestionResponse();

  const {
    mutate: guestUpdateQuestionAnswer,
    isPending: guestUpdateQuestionAnswerLoader
  } = useUpdateGuestQuesAns();

  const userGivenTextStyle = useMemo(() => {
    const { fontFamily } =
      !!recipient_data && !!recipient_data?.text
        ? (!!recipient_data?.text && JSON.parse(recipient_data?.text)) || {
            fontFamily: ""
          }
        : { fontFamily: "" };
    return fontFamily || "";
  }, [recipient_data]);

  

  const payload = useMemo(() => {
    const { slug }: any = router.query || { slug: "" };
    if (slug) {
      const [saltedCardEnvelopeId, recipientDetails] = slug
        ? slug.split("-recipientId=")
        : [];
      const [recipient_id, recipient_email_details] = recipientDetails
        ? recipientDetails.split("-recipientEmail=")
        : [];
      const [recipient_email, link_type] = recipient_email_details
        ? recipient_email_details.split("-link-type=")
        : [];
      const card_envelope_id = saltedCardEnvelopeId
        ? saltedCardEnvelopeId.slice(10, -10)
        : "";
      return {
        card_envelope_id,
        recipient_id,
        link_type,
        ...(recipient_email && recipient_email == "none"
          ? { recipient_email: "" }
          : { recipient_email })
      };
    } else {
      return {
        card_envelope_id: "",
        recipient_id: "",
        recipient_email: "",
        link_type: ""
      };
    }
  }, [router]);

  // const convertDateTimeRespectToInvitationLocation = useMemo(() => {
  //   const { event_timezone, event_date, event_time, location } =
  //     event_data || {};

  //   const [longitude, latitude] = location?.coordinates || [];
  //   if (
  //     !!event_timezone &&
  //     !!event_date &&
  //     !!`${event_time}` &&
  //     !!longitude &&
  //     !!latitude
  //   ) {
  //     const localTimeZone = tzlookup(latitude, longitude);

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
  // }, [event_data]);

  const convertDateTimeRespectToInvitationLocation = useMemo(() => {
    const { event_timezone, event_date, event_time, location } =
      event_data || {};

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
  }, [event_data]);

  const userAuthenticationProcessTypeHandler = useCallback(
    (_type: string) => setUserAuthenticationProcesstype(_type),
    [userAuthenticationProcessType]
  );

  const userCheckingHandler = useCallback(
    () => setIsLoginModalOpen(!isLoginModalOpen),
    [isLoginModalOpen]
  );
  // const userCheckingHandler = useCallback(
  //   () => setIsUserChecked(!isUserChecked),
  //   [isUserChecked]
  // );

  const isAttendingHandler = (_isAttending: boolean) =>
    setIsAttendingStatus(_isAttending);

  const guestAttendingConcentHandler = (status: any) => {
    const token = getCookie("everInvite_token");
    const { email } = userData || {};
    const { card_envelope_id, recipient_id, recipient_email } = payload || {};
    console.log("called", email == recipient_email, email, recipient_email);
    if (token) {
      // if (email == recipient_email) {
      if (
        !!card_envelope_id &&
        !!recipient_id
        // &&
        // !isRecipientGreetingCardApiCalled
      ) {
        // setIsRecipientGreetingCardApiCalled(true);
        // setIsLoginModalOpen(false);

        if (!status) {
          if (userResponseToInvitation == "Not Responded") {
            guestAttendingConsent(
              {
                card_envelope_id,
                card_envelope_event_id: event_data?._id,
                // status: status ? "Attend" : "Not Attend"
                status: "Not Attend"
              },
              {
                onSuccess: () => {
                  if (status) {
                    isAttendingHandler(status);
                    setUserGivenConsent("Attend");
                  } else {
                    setUserGivenConsent("Not Attend");
                    setIsConsentModalOpen(true);
                  }
                },
                onError: () => {
                  // if (!!status) {
                  //   isAttendingHandler(status);
                  //   setUserGivenConsent("Attend");
                  // } else {
                  //   setUserGivenConsent("Not Attend");
                  //   setIsConsentModalOpen(true);
                  // }
                }
              }
            );
          } else {
            // userResponseToInvitation=='Attending' &&
            guestAttendingUpdateConsent(
              { attending_id: attending_data?._id || "", status: "Not Attend" },
              {
                onSuccess: () => {
                  if (status) {
                    isAttendingHandler(status);
                    setUserGivenConsent("Attend");
                  } else {
                    setUserGivenConsent("Not Attend");
                    setIsConsentModalOpen(true);
                  }
                }
              }
            );
          }
        } else {
          isAttendingHandler(status);
          setUserGivenConsent("Attend");
        }
      }
      // } else {
      //   setIsLoginModalOpen(true);
      // }
    } else {
      setIsLoginModalOpen(true);
    }
    // guestAttendingConsent(
    //   {
    //     card_envelope_id,
    //     card_envelope_event_id: event_data?._id,
    //     status: status ? "Attend" : "Not Attend"
    //   },
    //   {
    //     onSuccess: () => {
    //       if (status) {
    //         isAttendingHandler(status);
    //         setUserGivenConsent("Attend");
    //       } else {
    //         setUserGivenConsent("Not Attend");
    //         setIsConsentModalOpen(true);
    //       }
    //     },
    //     onError: () => {
    //       // if (!!status) {
    //       //   isAttendingHandler(status);
    //       //   setUserGivenConsent("Attend");
    //       // } else {
    //       //   setUserGivenConsent("Not Attend");
    //       //   setIsConsentModalOpen(true);
    //       // }
    //     }
    //   }
    // );
  };

  const userGivenAnswerPostHandler = () => {
    setIsSubmitBtnLoading(true);
    console.log("_payload------------", {
      card_envelope_id,
      card_envelope_event_id: event_data?._id,
      // status: status ? "Attend" : "Not Attend"
      status: "Attend",
      ...(payload && payload?.link_type == "sharable"
        ? { newRecipient: true }
        : {})
    });

    if (userResponseToInvitation == "Not Responded") {
      guestAttendingConsent(
        {
          card_envelope_id,
          card_envelope_event_id: event_data?._id,
          // status: status ? "Attend" : "Not Attend"
          status: "Attend",
          ...(payload && payload?.link_type == "sharable"
            ? { newRecipient: true }
            : {})
        },
        {
          onSuccess: () => {
            guestPostQuestionAnswer(
              {
                card_envelope_event_id: event_data?._id,
                 status: "Attend",
                 subcategory_id:template_data?.subcategory_id || "",
                ...(userGivenAnswer && userGivenAnswer?.length > 0
                  ? { question_answers_arr: userGivenAnswer }
                  : {}),
                ...(userGivenComment ? { user_comment: userGivenComment } : {})
              },
              {
                onSuccess: () => {
                  setIsConsentModalOpen(true);
                },
                onError: () => {}
              }
            );
          },
          onError: () => {
            // if (!!status) {
            //   isAttendingHandler(status);
            //   setUserGivenConsent("Attend");
            // } else {
            //   setUserGivenConsent("Not Attend");
            //   setIsConsentModalOpen(true);
            // }
          }
        }
      );
    } else {
      // userResponseToInvitation=='Attending' &&
      guestAttendingUpdateConsent(
        { attending_id: attending_data?._id || "", status: "Attend" },
        {
          onSuccess: () => {
            const hasRespondedToAnyQuestionEarlier =
              question_answer_response?.some((item: any) =>
                item.hasOwnProperty("answer")
              );

            if (hasRespondedToAnyQuestionEarlier) {
              guestUpdateQuestionAnswer(
                {
                  card_envelope_event_id: event_data?._id,
                  ...(userGivenAnswer && userGivenAnswer?.length > 0
                    ? { question_answers_arr: userGivenAnswer }
                    : {}),
                  ...(userGivenComment
                    ? { user_comment: userGivenComment }
                    : {})
                },
                {
                  onSuccess: () => {
                    setIsConsentModalOpen(true);
                  },
                  onError: () => {}
                }
              );
            } else {
              guestPostQuestionAnswer(
                {
                  card_envelope_event_id: event_data?._id,
                  subcategory_id:template_data?.subcategory_id || "",
                  status: "Attend",
                  ...(userGivenAnswer && userGivenAnswer?.length > 0
                    ? { question_answers_arr: userGivenAnswer }
                    : {}),
                  ...(userGivenComment
                    ? { user_comment: userGivenComment }
                    : {})
                },
                {
                  onSuccess: () => {
                    setIsConsentModalOpen(true);
                  },
                  onError: () => {}
                }
              );
            }
          }
        }
      );
    }
  };
  const userGivenMemberCountHandler = (_value: any) =>
    setUserGivenMemberCount(_value);
  const getUserGivenAnswerHandler = (question_id: any, answer: any) => {
    console.log("getUserGivenAnswerHandler", { question_id, answer });
    if (question_id) {
      const updatedQuesList = userGivenAnswer?.map((_ques: any) => {
        if (_ques?.question_id == question_id) {
          return { question_id, answer: `${answer}` };
        } else {
          return _ques;
        }
      });

      setUserGivenAnswer(updatedQuesList);
    }
  };

  const redirectionalHandler = () => {
    setIsSubmitBtnLoading(false);
    router.push("/dashboard/invitation-cards");
  };

  const redirectionalLoginHandler = () => {
    router.push(`/auth/login/`);
    dispatch(
      setGuestLoginToVievCard({
        page: "invitation-card-view",
        url: router.asPath || ""
      })
    );
  };

  const userGiverCommentHandler = (_cmmt: any) => setUserGivenComment(_cmmt);

  const [long, lat] = useMemo(
    () =>
      !!event_data?.location?.coordinates &&
      event_data?.location?.coordinates?.length > 0
        ? event_data?.location?.coordinates
        : [],
    [event_data?.location?.coordinates]
  );

  const copyToClickBoard = () => {
    navigator.clipboard.writeText(
      (process.env.NEXT_APP_BASE_URL || "") +
        router.asPath.split("-recipientEmail=")[0]
    );
    toast.success("The link has been copied");
  };

  const updateResponseHandler = () => {
    setUserResponseToInvitation("Update Response");
  };

  const loginModalRedirectionalHandler = () => {
    const { card_envelope_id, recipient_id, recipient_email } = payload || {};
    dispatch(
      setGuestLoginToVievCard({
        page: "invitation-card-view",
        url: router.asPath || ""
      })
    );
    console.log("router.asPath----------------", router.asPath);

    router.push(
      `/auth/login/${recipient_email ? `?email=${recipient_email}` : ""}`
    );
  };

  useEffect(() => {
    if (isAttendingStatus) {
      const updatedQuestionList =
        question_answer_response && userResponseToInvitation != "Not Responded"
          ? !!question_answer_response && question_answer_response?.length > 0
            ? question_answer_response?.map((_ques: any) => ({
                question_id: _ques?.question_id,
                answer: _ques?.answer || ""
              }))
            : []
          : !!question_data && question_data?.length > 0
          ? question_data?.map((_ques: any) => ({
              question_id: _ques?._id,
              answer: ""
            }))
          : [];
      setUserGivenAnswer(updatedQuestionList);
      setUserGivenMemberCount(parseInt(updatedQuestionList[0]?.answer || 0));
      setUserGivenComment(
        attending_data && userResponseToInvitation != "Not Responded"
          ? attending_data?.user_comment || ""
          : ""
      );
    }
  }, [isAttendingStatus, question_answer_response, attending_data]);

  useEffect(() => {
    const { card_envelope_id, recipient_id } = payload || {};

    if (
      !!card_envelope_id &&
      !!recipient_id
      // &&
      // !!isRecipientGreetingCardApiCalled
    ) {
      getRecipientGreetingCard(
        {
          card_envelope_id,
          // user_id: recipient_id,
          ...(userData &&
          userData?._id &&
          payload &&
          payload?.link_type == "sharable"
            ? { user_id: userData?._id }
            : { recipient_id }),
          type: "receiver"
        },
        {
          onSuccess: (response) => {
            console.log("show me response", response?.data?.data);
            setRecipientGreetingCardData(response?.data?.data || {});
            setIsRecipientGreetingCardApiCalled(false);
            setIsBackdropSavingLoading(true);
          }
        }
      );
      const token = getCookie("everInvite_token");
      if (token && !isLoginModalOpen) {
        userResponseStatus(
          { card_envelope_id },
          {
            onSuccess: (_res) => {
              console.log(
                "_res----------------------------",
                _res?.data?.data?.user_response
              );
              setUserResponseToInvitation(
                _res?.data?.data?.user_response || ""
              );
            }
          }
        );
      }

      dispatch(
        setGuestLoginToVievCard({
          page: "",
          url: ""
        })
      );
    }
  }, [payload, isLoginModalOpen]);

  const isSmallScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down(1200)
  );

  console.log(
    "attending_data--------------------------===========",
    userData?._id || "noooooooooooooooooo"
  );

  useEffect(() => {
    if (typeof window != undefined) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      const key = "CANVAS-TEXT-INITIALIZATION";
      const expectedValue = card_envelope_id;
      const storedValue = localStorage.getItem(key);
      if (card_envelope_id) {
        if (storedValue && storedValue === expectedValue) {
          // localStorage.removeItem(key);
          setIsBackdropSavingLoading(false);
        } else {
          setTimeout(() => {
            localStorage.setItem(key, card_envelope_id);
            window.location.reload();
          }, 3000);
        }
      }
    }
  }, [card_envelope_id]);

  return (
    <>
      <CustomSeo
        pageName={pageProps?.seo_details.seo_meta_title || ""}
        pageDescription={pageProps?.seo_details.seo_meta_description || ""}
      />
      <Backdrop
        sx={(theme) => ({
          color: "#fff",
          zIndex: theme.zIndex.drawer + 1,
          backgroundColor: "rgba(0, 0, 0, 0.5)", // darker semi-transparent background
          backdropFilter: "blur(30px)", // adds blur effect
          WebkitBackdropFilter: "blur(30px)" // for Safari support
        })}
        open={isBackdropSavingLoading}
        onClick={() => {}}
      >
        <Stack
          spacing={2}
          sx={{
            fontSize: "24px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "inherit",
            gap: "8px"
          }}
        >
          <CircularProgress color="inherit" size="30px" />
          Loading...
        </Stack>
      </Backdrop>
      {/* {!isLoginModalOpen && ( */}
      <>
        {/* <CustomSeo pageName="Guest User Event Preview" /> */}
        <GuestPreviewCardSection
          cardData={{
            // _id: card_envelope_id,
            // envelope_data,
            // liner_data,
            // stamp_data,
            // background_data,
            // envelope_sticker_data,
            // recipient_data,
            // template_data,
            // event_data,
            // isGuestListVisible,
            // guest_data,
            // question_data,
            // card_text,
            // upload_your_own_data,
            // seal_data
            _id: card_envelope_id,
            envelope_data,
            liner_data,
            stamp_data,
            background_data,
            envelope_sticker_data,
            template_data,
            card_text,
            upload_your_own_data,
            seal_data
            
          }}
        />
        {isAttendingStatus ? (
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
                    {!!event_data && !!event_data?.event_name && (
                      <Typography variant="h2" className="title">
                        {event_data?.event_name}
                      </Typography>
                    )}
                    {!!event_data && !!event_data?.notes && (
                      <Typography>{event_data?.notes}</Typography>
                    )}
                  </Box>
                  <Box className="form_wrap">
                    {!!question_data && question_data?.length > 0 ? (
                      question_data?.map(
                        (_ques: any, index: number) =>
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
                                defaultValue={
                                  question_answer_response[index]?.answer
                                }
                              >
                                {question_answer_response &&
                                _ques?.options &&
                                _ques?.options?.length > 0 ? (
                                  _ques?.options.map((_opt: any) => (
                                    <Box className="form_label_wrap">
                                      <FormControlLabel
                                        key={`foodType_${_opt}`}
                                        value={_opt}
                                        control={<Radio />}
                                        label={_opt}
                                        onChange={(e: any) =>
                                          getUserGivenAnswerHandler(
                                            _ques?._id,
                                            e.target.value
                                          )
                                        }
                                      />
                                    </Box>
                                  ))
                                ) : (
                                  <Box className="member_count_wrap">
                                    <Grid container spacing={{ lg: 2, xs: 1 }}>
                                      <Grid
                                        item
                                        lg={12}
                                        md={12}
                                        sm={12}
                                        xs={12}
                                      >
                                        <Box className="count_box">
                                          <InputWithCounterStyled>
                                            <Button
                                              type="button"
                                              className="count_btn"
                                              disabled={!userGivenMemberCount}
                                              onClick={() => {
                                                userGivenMemberCountHandler(
                                                  userGivenMemberCount - 1
                                                );
                                                getUserGivenAnswerHandler(
                                                  _ques?._id,
                                                  userGivenMemberCount - 1
                                                );
                                              }}
                                            >
                                              -
                                            </Button>
                                            <TextField
                                              type="number"
                                              placeholder="Total members"
                                              // value={count > 0 ? count : ""}
                                              value={
                                                // userGivenMemberCount ||
                                                // question_answer_response[index]
                                                //   ?.answer
                                                `${userGivenAnswer[index]?.answer}`
                                              }
                                              onChange={(e: any) => {
                                                userGivenMemberCountHandler(
                                                  parseInt(e.target.value)
                                                );
                                                getUserGivenAnswerHandler(
                                                  _ques?._id,
                                                  e.target.value
                                                );
                                              }}
                                            />
                                            <Button
                                              type="button"
                                              className="count_btn"
                                              onClick={() => {
                                                userGivenMemberCountHandler(
                                                  userGivenMemberCount + 1
                                                );
                                                getUserGivenAnswerHandler(
                                                  _ques?._id,
                                                  userGivenMemberCount + 1
                                                );
                                              }}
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
                    </Box>
                    {!isSubmitBtnLoading ? (
                      <CustomButtonPrimary
                        variant="contained"
                        color="primary"
                        className="submit_btn"
                        onClick={userGivenAnswerPostHandler}
                      >
                        Submit
                      </CustomButtonPrimary>
                    ) : (
                      <CustomButtonPrimary
                        variant="contained"
                        color="primary"
                        className="submit_btn"
                      >
                        <BtnLoader btnText="Submitting...." />
                      </CustomButtonPrimary>
                    )}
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
                    {!!event_data && !!event_data?.event_name && (
                      <Typography variant="h2" className="title">
                        {event_data?.event_name}
                      </Typography>
                    )}
                    {!!event_data && !!event_data?.notes && (
                      <Typography>{event_data?.notes}</Typography>
                    )}
                  </Box>
                  <Box className="event_info">
                    <Grid container spacing={3}>
                      <Grid item lg={6} md={6} xs={12}>
                        <Box className="detail_card">
                          <Typography className="sub_text">
                            Hosted by
                          </Typography>
                          {!!event_data && !!event_data?.host_name && (
                            <Typography className="title_text">
                              {event_data?.host_name}
                            </Typography>
                          )}
                        </Box>
                      </Grid>
                      <Grid item lg={6} md={6} xs={12}>
                        <Box className="detail_card">
                          <Typography className="sub_text">
                            Date & Location
                          </Typography>
                          {!!event_data && !!event_data?.event_location && (
                            <Typography className="title_text">
                              {event_data?.event_location}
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

                  {/* <Box className="copy_heading">
                    <Typography className="copy_link_text">
                      Click to Copy Link
                    </Typography>
                    <Box className="copy_box">
                      <Typography>
                        {(process.env.NEXT_APP_BASE_URL || "") +
                          router.asPath.split("-recipientEmail=")[0]}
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
                  </Box> */}
                  {["Attending", "Not Attending"].includes(
                    userResponseToInvitation
                  ) ? (
                    <Box className="responseUpdateBox">
                      <Typography variant="body1" className="title_text">
                        You are currently marked as{" "}
                        {userResponseToInvitation?.toLocaleLowerCase()} to this
                        event. Would you like to update your response?
                      </Typography>
                      <CustomButtonPrimary
                        variant="outlined"
                        color="info"
                        onClick={updateResponseHandler}
                      >
                        Update Your Response
                      </CustomButtonPrimary>
                    </Box>
                  ) : (
                    <Stack
                      spacing={2}
                      direction="row"
                      className="btn_wrap"
                      justifyContent="center"
                      mt="20px"
                    >
                      <CustomButtonPrimary
                        variant="outlined"
                        color="info"
                        disabled={guestAttendingConsentLoader}
                        onClick={() => guestAttendingConcentHandler(true)}
                      >
                        Will Attend
                      </CustomButtonPrimary>
                      <CustomButtonPrimary
                        variant="outlined"
                        color="info"
                        disabled={guestAttendingConsentLoader}
                        onClick={() => guestAttendingConcentHandler(false)}
                      >
                        Will Not Attend
                      </CustomButtonPrimary>
                    </Stack>
                  )}
                </Box>
              </Container>
            </AttendPartyStyled>
            <GiftSectionStyled className="cmn_gap cmn_gap_top">
              <Container fixed>
                {/* <Box className="gift_pref_wrap"> */}
                {/* SHOWING GUEST THE GIFT CARD SECTION */}
                {/* <GiftPreferenceStlyed>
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
                          <Typography className="link_text">
                            Buy Gift
                          </Typography>
                        </Link>
                      ))}
                    </Stack>
                  </GiftPreferenceStlyed> */}
                {/* </Box> */}
                <Box className="event_location_wrap">
                  {/* SHOWING GUEST THE INVITATION LOCATION SECTION */}
                  <EventLocationStyled>
                    <Typography variant="h2" className="title">
                      Event Location
                    </Typography>
                    <Box className="map_box">
                      {!!lat && !!long && !!event_data?.event_location && (
                        <CustomMap
                          coordinates={[lat, long]}
                          location={event_data?.event_location}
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
                          {!!guest_data && guest_data?.length > 0 ? (
                            guest_data.map((_recipent: any) => (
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
      {/* )} */}
      {/* USER GIVEN CONSENT SEND MODAL */}
      <MuiModalWrapper
        open={isConsentModalOpen}
        onClose={redirectionalHandler}
        noHeader
        className="cmnModalStyled greetingsSendModal"
      >
        <BtoBModalWrap className="greetingSent top">
          <Box className="greetingsSentIcon">
            <GreetingsSentIcon />
          </Box>
          <Box className="greetingsSentTxt">
            <Typography variant="h2" className="greetingsSentHead">
              Thank You for Your Response!
            </Typography>
            <Typography className="greetingsSentPara">
              {userGivenConsent == "Attend"
                ? "We’re excited to have you join us for the event! Your response has been recorded. If any changes occur, feel free to update your status at your convenience."
                : "We’re sorry to hear you won’t be able to join us. Your response has been recorded"}
            </Typography>
          </Box>
          <Stack
            direction="column"
            alignItems="center"
            className="Btn_Stack greetingsSent"
          >
            <CustomButtonPrimary
              variant="text"
              color="primary"
              fullWidth
              onClick={redirectionalHandler}
              className="cancelBtn"
              disableRipple
            >
              Close
            </CustomButtonPrimary>
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper>
      {/* LOGIN MODAL */}
      {/* <MuiModalWrapper
        open={isLoginModalOpen}
        // onClose={() => {}}
        noHeader
        className="cmnModalStyled greetingsSendModal"
      >
        <BtoBModalWrap className="greetingSent top">
          <Box className="greetingsSentTxt">
            <Typography variant="h2" className="greetingsSentHead">
              Login Required to View Invitation
            </Typography>
            <Typography className="greetingsSentPara">
              Please log in to your account to view the invitation card and
              provide your response. Logging in ensures we can record your
              consent and keep you updated about the event.
            </Typography>
          </Box>
          {userAuthenticationProcessType == "login" ? (
            <InvitationSignInForm
              userAuthenticationProcessTypeHandler={
                userAuthenticationProcessTypeHandler
              }
              email={payload?.recipient_email || ""}
              userCheckingHandler={userCheckingHandler}
            />
          ) : (
            <InvitationRegisterForm
              userAuthenticationProcessTypeHandler={
                userAuthenticationProcessTypeHandler
              }
              email={payload?.recipient_email || ""}
              userCheckingHandler={userCheckingHandler}
            />
          )}
        </BtoBModalWrap>
      </MuiModalWrapper> */}

      <MuiModalWrapper
        open={isLoginModalOpen}
        onClose={userCheckingHandler}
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
      <MuiModalWrapper
        open={userResponseToInvitation == "Removed"}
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
              You are not on the guest list for {event_data?.event_name} event.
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
    </>
  );
};

export default InvitationCardDetailsForGuest;

export const getServerSideProps = async (
  context: GetServerSidePropsContext
) => {
  try {

    let card_envelope_id = "";
    const { slug }: any = context.query || { slug: "" };
    if (slug) {
      const [saltedCardEnvelopeId] = slug ? slug.split("-recipientId=") : [];
      card_envelope_id = saltedCardEnvelopeId
        ? saltedCardEnvelopeId.slice(10, -10)
        : "";
    }
    const response = await getTemplateSeoDetails(card_envelope_id);

    console.log(
      "getTemplateSeoDetails---------------------------------",
      card_envelope_id,
      response?.data?.data
    );

    const { title, description, thumbnail_image } = response?.data?.data || {};

    return {
      props: {
        data: {
          seo_details: {
            seo_canonical_url: `${process.env.NEXT_APP_BASE_URL}${
              context?.resolvedUrl || ""
            }`,
            seo_meta_description: description || "",
            seo_meta_keyword: title || "",
            seo_meta_title: title || "",
            seo_og_description: description || "",
            seo_og_graph_image: `${
              process.env.NEXT_APP_BASE_URL
            }/uploads/card_template/${thumbnail_image || ""}`,
            seo_og_title: title || "",
            seo_page_name: title || "",
            seo_page_url: `${process.env.NEXT_APP_BASE_URL}${
              context?.resolvedUrl || ""
            }`
          }
        }
      }
    };
  } catch (error) {
    console.log(error);

    return {
      props: {
        data: null,
        error: "Failed to load about us."
      }
    };
  }
};
