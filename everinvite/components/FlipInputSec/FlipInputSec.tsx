import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import FlipIcon from "@/ui/Icons/flipIcon";
import PlayIcon from "@/ui/Icons/PlayIcon";

import { Box, Button, Grid, Theme, useMediaQuery } from "@mui/material";
import Image from "next/image";
import { useMemo } from "react";

interface FlipInputSecIterface {
  replayCard?: boolean;
  flipButtonLink?: () => void;
}
function FlipInputSec({ replayCard, flipButtonLink }: FlipInputSecIterface) {
  const {
    greetingCard,
    currentRecipientId,
    userGivenGlobalMsg,
    userGivenGlobalMsgTextStyle
  }: any = useAppSelector((s) => s.cardsSlice);
  const isSmallScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down(1200)
  );

  const { message, image, stricter, signature, type, text } = useMemo(() => {
    const getSelectedRecipient =
      !!greetingCard &&
      greetingCard?.recipient &&
      greetingCard?.recipient?.length > 0
        ? greetingCard?.recipient.filter(
            (_recipient: any) => _recipient?._id == currentRecipientId
          )
        : [];
    console.log(
      "getSelectedRecipient",
      !!getSelectedRecipient &&
        getSelectedRecipient?.length > 0 &&
        !!getSelectedRecipient[0]
        ? getSelectedRecipient[0]
        : {},
      getSelectedRecipient
    );

    return !!getSelectedRecipient &&
      getSelectedRecipient?.length > 0 &&
      !!getSelectedRecipient[0]
      ? getSelectedRecipient[0]
      : {};
  }, [greetingCard, currentRecipientId]);

  const userGivenTextStyle = useMemo(() => {
    const { fontFamily } = !!text
      ? (!!text && JSON.parse(text)) || {}
      : (!!userGivenGlobalMsgTextStyle &&
          JSON.parse(userGivenGlobalMsgTextStyle)) ||
        {};
    return fontFamily || "";
  }, [text, userGivenGlobalMsgTextStyle]);
  console.log(
    "currentRecipientId====================",
    currentRecipientId,
    greetingCard?.recipient,
    message
  );

  return (
    <CardDesignStyled>
      <Box
        className={
          replayCard
            ? "flipCardDesignOtr filInputSec fileCardReplay"
            : "flipCardDesignOtr filInputSec"
        }
      >
        <Box className="flipCardDesign">
          <Box
            className={
              replayCard ? "flipcardBtnWrps cardreplay" : "flipcardBtnWrps"
            }
          >
            <Button className="flipcardBtn" onClick={flipButtonLink}>
              <i className="iconflip">
                <FlipIcon />
              </i>{" "}
              Flip Card
            </Button>

            {isSmallScreen
              ? replayCard && (
                  <Button
                    className="flipcardBtn replayCard"
                    onClick={flipButtonLink}
                  >
                    <i className="iconflip">
                      <PlayIcon />
                    </i>{" "}
                    Replay
                  </Button>
                )
              : ""}
          </Box>

          <Box
            className={
              replayCard
                ? "cardDesignOuter OnlyBackCard replaycard"
                : "cardDesignOuter OnlyBackCard"
            }
          >
            {isSmallScreen
              ? ""
              : replayCard && (
                  <Button
                    className="flipcardBtn replayCard"
                    onClick={flipButtonLink}
                  >
                    <i className="iconflip">
                      <PlayIcon />
                    </i>{" "}
                    Replay
                  </Button>
                )}

            <Box className="frontcardDesign">
              <Box className="customisedMsgWrapr">
                <Box className="customisedBackTxt add-textarea">
                  <InputFieldCommon
                    placeholder="Optional: Write your customized message here."
                    value={
                      // message || ""
                      type == "Global" ? userGivenGlobalMsg : message
                    }
                    multiline
                    disabled
                    sx={{
                      fontFamily: userGivenTextStyle,
                      transition: "font-family 0.3s ease"
                    }}
                  />
                </Box>
                {/* <Box className="customisedBackTxt">
                  <Typography variant="body1">
                    {greetingCard?.cardDetails?.globalMsg}
                  </Typography>
                </Box> */}

                <Box className="addImgSectn">
                  <Grid container spacing={2}>
                    {/* <Grid item xs={12}>
                      <Box className="addUploadImg_wrap">
                        <figure>
                          <Image
                            src={image}
                            width={1000}
                            height={1000}
                            alt="Greetings1"
                          />
                        </figure>
                      </Box>
                    </Grid> */}

                    {/* <Grid item lg={6} xs={12}>

                      {stricter?.length > 1 ? (
                        <List disablePadding className="viewSmallIconSelected">
                          {stricter?.map((_sticker: any) => (
                            <ListItem key={_sticker} disablePadding>
                              <Box className="listInnerImg">
                                <Image
                                  src={_sticker}
                                  width={42}
                                  height={42}
                                  alt="no image"
                                />
                              </Box>
                            </ListItem>
                          ))}
                        </List>
                      ) : (
                        <Box className="listInnerImg">
                          <Image
                            src={
                              greetingCard?.cardDetails?.initial?.stickers[0]
                            }
                            width={42}
                            height={42}
                            alt="no image"
                          />
                        </Box>
                      )}
                    </Grid> */}

                    {/* <Grid item lg={6} xs={12}>
                      <Button className="addImgUploaders stickerUpload">
                        <Typography variant="body1" className="signature_view">
                          {signature}
                        </Typography>
                      </Button>
                    </Grid> */}
                  </Grid>
                </Box>
              </Box>
            </Box>

            <Box className="backcardDesign">
              <Image
                src={assest?.thankYouCardBack}
                width={403}
                height={484}
                alt="no image"
              />
            </Box>
          </Box>
        </Box>
        {/* <FlowCommonButton
          btnText="Greeting Card (Optional)"
          ButtonSize={ButtonSize.LARGE}
          customClass="thankYoubtnDwn"
        /> */}
      </Box>
    </CardDesignStyled>
  );
}

export default FlipInputSec;
