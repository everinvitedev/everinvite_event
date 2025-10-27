import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import FreezedCardCanvas from "@/components/greeting-card-editor/components/freezed-card-canvas";
import { useRecipientGetsGreetingCard } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { MessageDetailsBox } from "@/styles/StyledComponents/AddMessagesStyled";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { CardFlipSecOnePageStyled } from "@/styles/StyledComponents/CardFlipSecOnePageStyled";
import { GroupGreetingsSidebarWrapper } from "@/styles/StyledComponents/GroupGreetingsSidebarWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomSelect from "@/ui/Filter/CustomSelect";
import AddImageIcon from "@/ui/Icons/AddImageIcon";
import AddStickerIcon from "@/ui/Icons/AddStickerIcon";
import ClockIcon from "@/ui/Icons/ClockIcon";
import FlipIcon from "@/ui/Icons/flipIcon";
import PlayIcon from "@/ui/Icons/PlayIcon";
import {
  Box,
  Button,
  InputLabel,
  List,
  ListItem,
  MenuItem,
  Stack,
  Theme,
  Typography,
  useMediaQuery
} from "@mui/material";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";

const GroupGreetingEditorPage = () => {
  const [cardOpen, cardOpenUpdate] = useState(false);

  const router = useRouter();
  const { slug } = router.query;
  const [isFlipped, setIsFlipped] = useState(false);
  const togtgleCardOpen = () => {
    cardOpenUpdate((prev) => !prev);
  };
  const [
    isRecipientGreetingCardApiCalled,
    setIsRecipientGreetingCardApiCalled
  ] = useState(false);
  const [
    {
      envelope_data,
      liner_data,
      stamp_data,
      background_data,
      envelope_sticker_data,
      recipient_data,
      template_data,
      upload_your_own_data
    },
    setRecipientGreetingCardData
  ] = useState<any>({});

  const { mutate: getRecipientGreetingCard, isPending } =
    useRecipientGetsGreetingCard();

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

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
      const [saltedCardEnvelopeId, recipient_id] = slug
        ? slug.split("-recipientId=")
        : [];
      const card_envelope_id = saltedCardEnvelopeId
        ? saltedCardEnvelopeId.slice(10, -10)
        : "";
      return { card_envelope_id, recipient_id };
    } else {
      return { card_envelope_id: "", recipient_id: "" };
    }
  }, [router]);

  useEffect(() => {
    const { card_envelope_id, recipient_id } = payload || {};
    if (
      !!card_envelope_id &&
      !!recipient_id &&
      !isRecipientGreetingCardApiCalled
    ) {
      setIsRecipientGreetingCardApiCalled(true);
    }
  }, [payload, router]);

  useEffect(() => {
    const { card_envelope_id, recipient_id } = payload || {};

    if (
      !!card_envelope_id &&
      !!recipient_id &&
      !!isRecipientGreetingCardApiCalled
    ) {
      getRecipientGreetingCard(
        {
          card_envelope_id,
          recipient_id,
          type: "receiver"
        },
        {
          onSuccess: (response) => {
            console.log("show me response", response?.data?.data);
            setRecipientGreetingCardData(response?.data?.data || {});
            setIsRecipientGreetingCardApiCalled(false);
          }
        }
      );
    }
  }, [isRecipientGreetingCardApiCalled]);

  console.log("isRecipientGreetingCardApiCalled============", background_data, {
    ...(background_data
      ? background_data?.color
        ? { backgroundColor: background_data?.color }
        : !!background_data?.texture_data &&
          !!background_data?.texture_data?.texture_image
        ? {
            background: `url(${`${process.env.NEXT_APP_BASE_URL}/uploads/texture/${background_data?.texture_data?.texture_image}`}) no-repeat 0 0`,
            backgroundSize: "cover"
          }
        : {}
      : {})
  });

  const isSmallScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down(1200)
  );

  return (
    <CardFlipSecOnePageStyled>
      <h1>slug</h1>
      <Box className="greeting_editor_wrap">
        <Box
          className="onlycardWrapper with_padding onlycardWrapper_stack"
          sx={{
            ...(background_data
              ? background_data?.color
                ? { backgroundColor: background_data?.color }
                : !!background_data?.texture_data &&
                  !!background_data?.texture_data?.texture_image
                ? {
                    background: `url(${`${process.env.NEXT_APP_BASE_URL}/uploads/texture/${background_data?.texture_data?.texture_image}`}) no-repeat 0 0`,
                    backgroundSize: "cover"
                  }
                : {}
              : {})
          }}
        >
          <Box className="greeting_editor_left">
            <CardDesignStyled>
              <Box className="flipCardDesignOtr filInputSec fileCardReplay flipCardDesignOtr_greeting_editor">
                <Box className="flipCardDesign">
                  <Box className="flipcardBtnWrps cardreplay">
                    <Box className="card_replay_header">
                      <Typography variant="h1" className="card_rep_main_head">
                        A Card For EverInvite
                      </Typography>
                      <Typography>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit
                        cursus commodo at sit mi sed gravida et imperdiet
                      </Typography>
                      <Stack
                        className="card_replay_time"
                        direction="row"
                        alignItems="center"
                      >
                        <i>
                          <ClockIcon />
                        </i>
                        <Typography>
                          8 Day, 15 Hours, 30 Minutes, 45 Seconds
                        </Typography>
                      </Stack>
                    </Box>

                    {isSmallScreen ? (
                      <Stack direction="column" className="btn_stack">
                        <Button className="flipcardBtn " onClick={handleFlip}>
                          <i className="iconflip">
                            <FlipIcon />
                          </i>{" "}
                          Flip Card
                        </Button>
                        <Button className="flipcardBtn replayCard">
                          <i className="iconflip">
                            <PlayIcon />
                          </i>{" "}
                          Replay
                        </Button>
                      </Stack>
                    ) : (
                      ""
                    )}
                  </Box>

                  <Box
                    className={
                      isFlipped
                        ? "cardDesignOuter flipsectn flip replaycard"
                        : "cardDesignOuter flipsectn replaycard"
                    }
                  >
                    {isSmallScreen ? (
                      ""
                    ) : (
                      <Stack direction="column" className="btn_stack">
                        <Button className="flipcardBtn " onClick={handleFlip}>
                          <i className="iconflip">
                            <FlipIcon />
                          </i>{" "}
                          Flip Card
                        </Button>
                        <Button className="flipcardBtn replayCard">
                          <i className="iconflip">
                            <PlayIcon />
                          </i>{" "}
                          Replay
                        </Button>
                        <Button className="flipcardBtn save_card">Save</Button>
                      </Stack>
                    )}
                    <Box className="frontcardDesign">
                      <Box className="frontWrappHead">
                        <Box className="frontWrappHeadMain">
                          {/* <Image
                          src={assest?.thankYouCard}
                          width={2423}
                          height={2600}
                          alt="no image"
                        /> */}
                          {upload_your_own_data ? (
                            <FreezedCardCanvas
                              file={upload_your_own_data?.file || ""}
                              fileStyle={upload_your_own_data?.file_style || ""}
                            />
                          ) : template_data ? (
                            template_data?.upload_type == "image" ? (
                              <CustomImagePreviewer
                                src={template_data?.file || ""}
                                width={2423}
                                height={2600}
                                page="card_template"
                              />
                            ) : (
                              <CustomVideoPreviewer
                                src={template_data?.file || ""}
                                width={2423}
                                height={2600}
                                page="card_template"
                                className="backWrappHeadMainAllPs"
                              />
                            )
                          ) : null}
                        </Box>
                        <Box className="backWrappHeadMain">
                          <Box className="customisedMsgWrapr">
                            <Box className="customisedBackTxt">
                              <Typography
                                variant="body1"
                                sx={{
                                  fontFamily: userGivenTextStyle,
                                  transition: "font-family 0.3s ease"
                                }}
                              >
                                {recipient_data?.message.slice(0, 100) || ""}
                              </Typography>
                            </Box>
                          </Box>
                          <Stack
                            direction="row"
                            className="custom_uploads_wrapper"
                            flexWrap="wrap"
                            justifyContent="space-between"
                          >
                            <Box className="upload_div full">
                              <Button className="upload_btn" disableRipple>
                                <input type="file" />
                                <i className="icon">
                                  <AddImageIcon />
                                </i>
                                <Typography>Add Image</Typography>
                              </Button>
                            </Box>

                            <Box className="upload_div half">
                              <Button className="upload_btn" disableRipple>
                                <input type="file" />
                                <i className="icon">
                                  <AddStickerIcon />
                                </i>
                                <Typography>Add Stricter</Typography>
                              </Button>
                            </Box>
                            <Box className="upload_div half textarea_wrap">
                              <Box className="inner_textarea">
                                <Box className="textarea_div">
                                  <textarea name="" id="" />
                                </Box>
                                <Typography>Add Signature</Typography>
                              </Box>
                            </Box>
                          </Stack>
                        </Box>
                      </Box>
                    </Box>

                    <Box className="backcardDesign">
                      <img
                        src={`${
                          `${process.env.NEXT_APP_BASE_URL}/uploads/envelope/${envelope_data?.envelope_image}` ||
                          ""
                        }`}
                        width={2403}
                        height={2484}
                        alt="no image"
                      />
                      <img
                        className="custom_cardBack"
                        src={`${
                          `${process.env.NEXT_APP_BASE_URL}/uploads/liner/${liner_data?.liner_image}` ||
                          ""
                        }`}
                        alt=""
                        width={1521}
                        height={1604}
                      />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </CardDesignStyled>
          </Box>

          <GroupGreetingsSidebarWrapper
            className="greeting_rightt_wrapper"
            direction="row"
            flexWrap="wrap"
          >
            <Box className="RttPartWrap RttPartWrapInvitation ">
              <Box className="mainBox_wrapper">
                <Box
                  className={
                    cardOpen
                      ? "mainBoxWrpIn giftoverflowcmn active"
                      : "mainBoxWrpIn giftoverflowcmn"
                  }
                >
                  <Box className="topSenderBox">
                    <Box className="con-box">
                      <Typography variant="body1">Sent To</Typography>
                      <List disablePadding>
                        <ListItem disablePadding>Davis Torff</ListItem>
                      </List>
                    </Box>
                    <Box className="con-box">
                      <Box className="form_group">
                        <Typography variant="body1" className="btmgapSec">
                          Font style
                        </Typography>
                        <Box className="input_single select_single select_singleNewstyl">
                          <CustomSelect initialValue="Select your font">
                            <MenuItem value={1}>Font One</MenuItem>
                            <MenuItem value={2}>Font Two</MenuItem>
                          </CustomSelect>
                        </Box>
                      </Box>
                    </Box>
                  </Box>

                  <Box className="topSenderBox">
                    <MessageDetailsBox>
                      <Box className="wrapper_innerInfo">
                        <InputLabel>Add Message</InputLabel>
                        <InputFieldCommon
                          multiline
                          placeholder="Add your message here..."
                        />
                      </Box>
                    </MessageDetailsBox>
                  </Box>
                  <Box className="topSenderBox">
                    <MessageDetailsBox>
                      <Box className="wrapper_innerInfo">
                        <InputLabel>Add Image</InputLabel>
                        <Box className="upload_div full">
                          <Button className="upload_btn" disableRipple>
                            <input type="file" />
                            <i className="icon">
                              <AddImageIcon />
                            </i>
                            <Typography>Add Image</Typography>
                          </Button>
                        </Box>
                      </Box>
                    </MessageDetailsBox>
                  </Box>
                  <Box className="topSenderBox">
                    <MessageDetailsBox>
                      <Box className="wrapper_innerInfo">
                        <InputLabel>Add Image</InputLabel>
                        <Box className="upload_div full">
                          <Button className="upload_btn" disableRipple>
                            <input type="file" />
                            <i className="icon">
                              <AddStickerIcon />
                            </i>
                            <Typography>Add Stricter</Typography>
                          </Button>
                        </Box>
                      </Box>
                    </MessageDetailsBox>
                  </Box>

                  <Box className="topSenderBox">
                    <MessageDetailsBox>
                      <Box className="wrapper_innerInfo">
                        <InputLabel>Add Image</InputLabel>
                        <Box className="upload_div full textarea_wrap">
                          <Box className="inner_textarea">
                            <Box className="textarea_div">
                              <textarea name="" id="" />
                            </Box>
                            <Typography>Add Signature</Typography>
                          </Box>
                        </Box>
                      </Box>
                    </MessageDetailsBox>
                  </Box>
                </Box>

                <Box className="cmn_flowBtms btmBoxBtn cmnpaddingFooter">
                  <Stack
                    direction="row"
                    justifyContent="flex-end"
                    className="btnbox_stack"
                    spacing={2}
                  >
                    <Button
                      className="contained-btn toggle_btn"
                      onClick={togtgleCardOpen}
                    >
                      {cardOpen ? "Close" : "Open"} Toolbar
                    </Button>

                    <Button className="contained-btn">Save</Button>
                  </Stack>
                </Box>
              </Box>
            </Box>
          </GroupGreetingsSidebarWrapper>
        </Box>
      </Box>
    </CardFlipSecOnePageStyled>
  );
};

export default GroupGreetingEditorPage;
