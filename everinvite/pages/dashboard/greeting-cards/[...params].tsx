import GreedtingCardNameTwo from "@/components/GreedtingCardNameOne/GreedtingCardNameTwo";
import Massages from "@/components/Massages/Massages";
import { useRecipientGetsGreetingCard } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import assest from "@/json/assest";
import { msgMock } from "@/json/mock/MsgMock";
import DashboardWrapper from "@/layout/DashboardWrapper/DashboardWrapper";
import { decryptID } from "@/lib/functions/_helpers.lib";
import { ActivegreetingDtailsWrap } from "@/styles/StyledComponents/ActivegreetingDtailsWrap";
import { BackStyled } from "@/styles/StyledComponents/BackStyled";
import { GreedtingCardNameOneWrap } from "@/styles/StyledComponents/GreedtingCardNameOneWrap";
import ArrowLgLft from "@/ui/Icons/ArrowLgLft";
import ArrowLgRtt from "@/ui/Icons/ArrowLgRtt";
import BackMailIcon from "@/ui/Icons/BackMailIcon";
import BackRoundedIcon from "@/ui/Icons/BackRoundedIcon";
import { Box, Button, Grid, Stack, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Slider from "react-slick";
import moment from "moment-timezone";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { MassagesWrap } from "@/styles/StyledComponents/MassagesWrap";
import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import FreezedCardCanvas from "@/components/greeting-card-editor/components/freezed-card-canvas";

const Details = ({ params }: { params: { params?: string[] } }) => {
  const router = useRouter();
  const sliderRef = useRef<Slider>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFirstSlide, setIsFirstSlide] = useState(true);
  const [isLastSlide, setIsLastSlide] = useState(false);
  const [
    {
      createdAt,
      booking_data,
      template_data,
      envelope_data,
      liner_data,
      stamp_data,
      background_data,
      envelope_sticker_data,
      recipient_data,
      upload_your_own_data
    },
    setRecipientGreetingCardData
  ] = useState<any>({});
  const [cardEnvelopeId, setCardEnvelopeId] = useState("");

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "190px 0 0",
    afterChange: (current: number) => setCurrentSlide(current),
    responsive: [
      {
        breakpoint: 1199,
        settings: {
          arrows: false,
          slidesToShow: 2,
          centerMode: false,
          infinite: true,
          centerPadding: "0"
        }
      },
      {
        breakpoint: 899,
        settings: {
          arrows: false,
          slidesToShow: 1,
          centerMode: false,
          infinite: true,
          centerPadding: "0"
        }
      },
      {
        breakpoint: 599,
        settings: {
          arrows: false,
          slidesToShow: 1,
          centerMode: false,
          infinite: true,
          centerPadding: "0"
        }
      }
    ]
  };

  const { mutate: getGreetingCardDetails, isPending } =
    useRecipientGetsGreetingCard();

  const updateSlideState = (slideIndex: number) => {
    setCurrentSlide(slideIndex);
    setIsFirstSlide(slideIndex === 0);
    setIsLastSlide(slideIndex === msgMock.length - settings.slidesToShow);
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

  const dateFormatter = (_date: string) => {
    // Check if the date is valid
    const isValidDate = moment(_date).isValid();

    if (!isValidDate) {
      return "";
    } else {
      // Get the system's timezone
      const systemTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

      // Format the date using the system's timezone
      const formattedDate = moment(_date)
        .tz(systemTimezone)
        .format("ddd MMM DD, YYYY");

      return formattedDate;
    }
  };

  const fontFamilyHandler = useCallback((_sringifyFontFamily: string) => {
    const { fontFamily } = !!_sringifyFontFamily
      ? (!!_sringifyFontFamily && JSON.parse(_sringifyFontFamily)) || {
          fontFamily: ""
        }
      : { fontFamily: "" };
    return fontFamily || "";
  }, []);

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
      if (!!card_envelope_id) {
        // setCardEnvelopeID(getCardEnvelopeID);
        setCardEnvelopeId(card_envelope_id);
      } else {
        // router.push("/404");
        console.log("404 out");
      }
    } else {
      //   router.push("/404");
      console.log("404 out2");
    }
  }, [router]);
  useEffect(() => {
    if (!!cardEnvelopeId) {
      getGreetingCardDetails(
        {
          card_envelope_id: cardEnvelopeId,
          // recipient_id,
          type: "sender"
        },
        {
          onSuccess: (response) => {
            console.log("res=======", response?.data?.data);
            setRecipientGreetingCardData(response?.data?.data || {});
            //   setIsRecipientGreetingCardApiCalled(false);
            setCardEnvelopeId("");
          }
        }
      );
    }
  }, [cardEnvelopeId]);

  return (
    <DashboardWrapper
      pageName="Closed Freeting Details"
      heading="Greetings Message"
    >
      <ActivegreetingDtailsWrap>
        <BackStyled>
          <Button onClick={() => router.back()} startIcon={<BackRoundedIcon />}>
            Back
          </Button>
        </BackStyled>
        <GreedtingCardNameOneWrap>
          <Image
            width={64}
            height={85}
            alt=""
            src={assest.pinkLeftLeaf}
            className="pinkLeftLeaf"
          />
          {/* <h1>{upload_your_own_data?.file || "nooo"}</h1> */}
          {upload_your_own_data?.file && upload_your_own_data?.file_style ? (
            <FreezedCardCanvas
              file={upload_your_own_data?.file || ""}
              fileStyle={upload_your_own_data?.file_style || ""}
            />
          ) : (
            <figure className="small_greetings">
              {template_data?.upload_type == "image" ? (
                <CustomImagePreviewer
                  src={template_data?.file || ""}
                  width={77}
                  height={109}
                  page="card_template"
                />
              ) : (
                <CustomVideoPreviewer
                  src={template_data?.file || ""}
                  width={77}
                  height={109}
                  page="card_template"
                />
              )}
            </figure>
          )}
          <Box className="rgt_cont">
            {!!template_data?.title && (
              <Typography variant="body1">
                {template_data?.title || ""}
              </Typography>
            )}
            {!!booking_data?.card_sending_date && (
              <Box className="span_txt">
                <Typography variant="body1">Event Date:</Typography>
                <Typography variant="caption">
                  {dateFormatter(booking_data?.card_sending_date || "")}
                </Typography>
              </Box>
            )}
            {!!createdAt && (
              <Box className="span_txt">
                <Typography variant="body1">Event Create:</Typography>
                <Typography variant="caption">
                  {dateFormatter(createdAt)}
                </Typography>
              </Box>
            )}
          </Box>
        </GreedtingCardNameOneWrap>
        {!!recipient_data && recipient_data?.length > 0 && (
          <Box className="MassGeBox">
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              className="header_stack"
            >
              <Typography variant="body1">
                <i>
                  <BackMailIcon />
                </i>
                Messages
              </Typography>
              {recipient_data?.length > 2 && (
                <Stack
                  direction="row"
                  spacing={1.2}
                  className="customArrowSlide btn_stack"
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
              )}
            </Stack>
            <Slider ref={sliderRef} {...settings}>
              {recipient_data.map((_recipientData: any) => (
                <MassagesWrap className="boxSliderBox">
                  {!!_recipientData?.name && (
                    <Typography variant="body1" className="heading">
                      {_recipientData?.name}
                    </Typography>
                  )}
                  {!!_recipientData?.message && (
                    <Grid container spacing={{ lg: 2, xs: 1.2 }}>
                      <Grid item xs={12}>
                        <Box className="middle_box">
                          <Typography
                            variant="body1"
                            sx={{
                              fontFamily: fontFamilyHandler(
                                _recipientData?.text || ""
                              ),
                              transition: "font-family 0.3s ease"
                            }}
                          >
                            {_recipientData?.message}
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  )}
                </MassagesWrap>
              ))}
            </Slider>
          </Box>
        )}
      </ActivegreetingDtailsWrap>
    </DashboardWrapper>
  );
};

export default Details;
