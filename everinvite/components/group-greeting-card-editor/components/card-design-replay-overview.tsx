import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { UploadWrapper } from "@/styles/StyledComponents/UploadWrapper";
import AddImageIcon from "@/ui/Icons/AddImageIcon";
import AddStickerIcon from "@/ui/Icons/AddStickerIcon";
import FlipIcon from "@/ui/Icons/flipIcon";
import PlayIcon from "@/ui/Icons/PlayIcon";
import { Box, Button, Grid, Typography } from "@mui/material";
import Image from "next/image";
import { memo, useMemo, useRef, useState } from "react";
import { useDispatch } from "react-redux";

const CardDesignReplayOverview = () => {
  const dispatch = useDispatch();
  const addImageRef = useRef<HTMLInputElement>(null);

  const {
    greetingCard,
    currentRecipientId,
    userGivenGlobalMsg,
    userGivenGlobalMsgTextStyle,
    messageDetails
  }: any = useAppSelector((s) => s.groupGreetingCardSlice);
  const [isFlipped, setIsFlipped] = useState(false);

  const {
    envelopeId,
    envelopeColor,
    envelopeImage,
    sealId,
    sealImage,
    linerId,
    linerImage
  } = useMemo(() => {
    if (
      !!greetingCard &&
      !!greetingCard?.envelope &&
      Object.keys(greetingCard?.envelope || {})?.length > 0
    ) {
      const {
        id: envelopeId,
        color: envelopeColor,
        image: envelopeImage,
        seal,
        liner
      } = greetingCard?.envelope || {};
      const { id: sealId, image: sealImage } = seal || {};
      const { id: linerId, image: linerImage } = liner || {};
      return {
        envelopeId,
        envelopeColor,
        envelopeImage,
        sealId,
        sealImage,
        linerId,
        linerImage
      };
    } else {
      return {
        envelopeId: "",
        envelopeColor: "",
        envelopeImage: "",
        sealId: "",
        sealImage: "",
        linerId: "",
        linerImage: ""
      };
    }
  }, [greetingCard]);

  // const { message, textStyle } = useMemo(() => {
  //   if (!!currentRecipientId) {
  //     const recipientList =
  //       !!greetingCard &&
  //       !!greetingCard?.recipient &&
  //       greetingCard?.recipient?.length > 0
  //         ? greetingCard?.recipient
  //         : [];

  //     const getRecipient = recipientList?.filter(
  //       (_recipient: any) => _recipient?._id == currentRecipientId
  //     );
  //     if (!!getRecipient && getRecipient?.length > 0) {
  //       const { message, text, type } = getRecipient[0] || {};
  //       return {
  //         message:
  //           type == "Global"
  //             ? userGivenGlobalMsg
  //             : message || userGivenGlobalMsg,
  //         textStyle: {
  //           ...(!!(text || userGivenGlobalMsgTextStyle)
  //             ? JSON.parse(
  //                 type == "Global"
  //                   ? userGivenGlobalMsgTextStyle
  //                   : text || userGivenGlobalMsgTextStyle
  //               )
  //             : {}),
  //           transition: "font-family 0.3s ease"
  //         }
  //       };
  //     } else {
  //       return {
  //         message: userGivenGlobalMsg,
  //         textStyle: {
  //           ...(!!userGivenGlobalMsgTextStyle
  //             ? JSON.parse(userGivenGlobalMsgTextStyle)
  //             : {}),
  //           transition: "font-family 0.3s ease"
  //         }
  //       };
  //     }
  //   } else {
  //     return {
  //       message: userGivenGlobalMsg,
  //       textStyle: {
  //         ...(!!userGivenGlobalMsgTextStyle
  //           ? JSON.parse(userGivenGlobalMsgTextStyle)
  //           : {}),
  //         transition: "font-family 0.3s ease"
  //       }
  //     };
  //   }
  // }, [
  //   greetingCard,
  //   currentRecipientId,
  //   userGivenGlobalMsg,
  //   userGivenGlobalMsgTextStyle
  // ]);

  const {
    multiple_card_envelope_id,
    editor_id,
    message,
    image,
    sticker_img,
    signature,
    message_style
  } = useMemo(() => {
    return !!messageDetails
      ? messageDetails
      : {
          multiple_card_envelope_id: "",
          editor_id: "",
          message: "",
          image: "",
          sticker_img: "",
          signature: "",
          message_style: ""
        };
  }, [messageDetails]);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  console.log("message_style===============", message_style, messageDetails);

  return (
    <CardDesignStyled>
      <Box className="flipCardDesignOtr" sx={{ textAlign: "center" }}>
        <Box className="flipCardDesign singlepg new">
          <Box className="flipcardBtnWrps npgapRt replaybtn">
            <Button className="btnsecCardInnr flipcardBtn" onClick={handleFlip}>
              <i className="iconflip">
                <FlipIcon />
              </i>{" "}
              Flip Card
            </Button>
            <Button className="btnsecCardInnr flipcardBtn">
              <i className="iconflip">
                <PlayIcon />
              </i>{" "}
              Replay
            </Button>
          </Box>

          <Box
            className={
              isFlipped
                ? "cardDesignOuter new singlePg flipsectn flip"
                : "cardDesignOuter new singlePg flipsectn"
            }
          >
            <Box className="frontcardDesign">
              <Box className="frontWrappHead">
                <Box className="frontWrappHeadMain">
                  {/* <Image
                    src={assest?.thankYouCard}
                    width={2423}
                    height={2600}
                    alt="no image"
                  /> */}
                  {!!greetingCard && !!greetingCard?.templateCardfileType ? (
                    greetingCard?.templateCardfileType == "image" ? (
                      <CustomImagePreviewer
                        src={greetingCard?.templateCardfile || ""}
                        width={2423}
                        height={2600}
                        page="card_template"
                      />
                    ) : (
                      <CustomVideoPreviewer
                        src={greetingCard?.templateCardfile || ""}
                        width={2423}
                        height={2600}
                        page="card_template"
                      />
                    )
                  ) : null}
                </Box>

                <Box className="backWrappHeadMain">
                  <Box className="customisedMsgWrapr">
                    {/* <Box className="customisedBackTxt add-textarea">
                      <InputFieldCommon
                        placeholder="Optional: Write your customized message here."
                        value={globalMsg || ""}
                        onChange={(e) => handleUserGivenCardMsg(e.target.value)}
                        multiline
                      />
                      <span
                        className={`${cardMsgErrHandler?.class} show-character`}
                      >
                        {cardMsgErrHandler?.value}
                      </span>
                    </Box> */}
                    {/* <Box className="customisedBackTxt add-textarea">
                      <InputFieldCommon
                        placeholder="Optional: Write your customized message here."
                        value={message}
                        multiline
                        disabled
                        sx={{
                          fontFamily: textStyle,
                          transition: "font-family 0.3s ease"
                        }}
                      />
                    </Box> */}
                    <Box className="customisedBackTxt customisedBackTxt_large">
                      <Typography
                        variant="body1"
                        sx={{
                          fontFamily: message_style,
                          transition: "font-family 0.3s ease"
                        }}
                      >
                        {message ||
                          `Optional: Write your customized message here in a later
                        step.`}
                      </Typography>
                    </Box>

                    {/* <Box className="upload_box" sx={{ mt: 2 }}>
                      <UploadWrapper className="upload_div full">
                        {!!image && (
                          <Box className="uploaded">
                            <img
                              src={
                                !!image
                                  ? !/^data:image\/(png|jpeg|jpg|gif|webp|bmp|svg\+xml);base64,/.test(
                                      image
                                    )
                                    ? process.env.NEXT_APP_BASE_URL +
                                      "/uploads/multiple_card/" +
                                      image
                                    : image
                                  : ""
                              }
                              alt=""
                            />
                          </Box>
                        )}

                        <Button className="upload_btn" disableRipple>
                          <input type="file" />
                          <i className="icon">
                            <AddImageIcon />
                          </i>
                          <Typography>Add Image</Typography>
                        </Button>
                      </UploadWrapper>
                    </Box> */}
                    <Grid container spacing={2}>
                      <Grid item lg={6} md={6} xs={12}>
                        {/* <UploadWrapper
                          className="upload_div full"
                          sx={{
                            marginBottom: "0 !important",
                            height: "100%"
                          }}
                        >

                          {!!sticker_img && (
                            <Box className="uploaded sticker">
                              <img
                                src={
                                  !!sticker_img
                                    ? !/^data:image\/(png|jpeg|jpg|gif|webp|bmp|svg\+xml);base64,/.test(
                                        sticker_img
                                      )
                                      ? process.env.NEXT_APP_BASE_URL +
                                        "/uploads/multiple_card/" +
                                        sticker_img
                                      : sticker_img
                                    : ""
                                }
                                alt=""
                              />
                            </Box>
                          )}
                          <Button className="upload_btn" disableRipple>
                            <input type="file" />
                            <i className="icon">
                              <AddStickerIcon />
                            </i>
                            <Typography>Add Stricter</Typography>
                          </Button>
                        </UploadWrapper> */}
                      </Grid>
                      <Grid item lg={12} md={12} xs={12}>
                        <UploadWrapper
                          className="upload_div full textarea_wrap textarea_wrap_small"
                          sx={{
                            marginBottom: "0 !important",
                            height: "100%"
                          }}
                        >
                          <Box className="inner_textarea">
                            <Typography
                              sx={{
                                ...(!!signature
                                  ? { fontFamily: "Great Vibes" }
                                  : {})
                              }}
                            >
                              {signature || "Add Signature"}
                            </Typography>
                          </Box>
                        </UploadWrapper>
                      </Grid>
                    </Grid>

                    {/* <Box className="addImgSectn">
                      <Grid container spacing={2}>
                        <Grid item xs={12}>
                          <Box className="addImgUploaders">
                            {coverImg ? (
                              <Box
                                className="uploadImgMains"
                                position="relative"
                              >
                                <Button
                                  sx={{
                                    position: "absolute",
                                    top: "10px",
                                    right: "5px",
                                    width: "35px",
                                    height: "35px",
                                    background: primaryColors.primary1,
                                    minWidth: "35px",
                                    borderRadius: "50%",
                                    padding: 0,
                                    "&:hover": {
                                      background: "transparent"
                                    }
                                  }}
                                  onClick={handleButtonClick}
                                >
                                  <EditPenIcon
                                    IconWidth="18"
                                    IconHeight="18"
                                    IconColor="#fff"
                                  />
                                </Button>
                                <Image
                                  src={coverImg || ""}
                                  width={2423}
                                  height={2600}
                                  alt="no image"
                                />
                                <input
                                  ref={addImageRef}
                                  type="file"
                                  onChange={handleUserGivenCardImg}
                                  style={{ zIndex: "999" }}
                                />
                              </Box>
                            ) : (
                              <>
                                <i className="iconImg">
                                  <GallaryPLusIcon />
                                </i>
                                Add Image
                                <input
                                  type="file"
                                  className="uploadIconPrt"
                                  onChange={handleUserGivenCardImg}
                                />
                              </>
                            )}
                          </Box>
                        </Grid>

                        <Grid item lg={6} xs={12}>
                          {!!userSelectedStickers &&
                          userSelectedStickers?.length > 0 ? (
                            <Box
                              className="addImgUploaders stickerUpload stickermain"
                              position="relative"
                            >
                              <Button
                                sx={{
                                  position: "absolute",
                                  top: "10px",
                                  right: "5px",
                                  width: "35px",
                                  height: "35px",
                                  background: primaryColors.primary1,
                                  minWidth: "35px",
                                  borderRadius: "50%",
                                  padding: 0,
                                  "&:hover": {
                                    background: "transparent"
                                  }
                                }}
                                onClick={handleStickerSelection}
                              >
                                <EditPenIcon
                                  IconColor="#fff"
                                  IconWidth="18"
                                  IconHeight="18"
                                />
                              </Button>
                              {userSelectedStickers?.length > 1 ? (
                                <List>
                                  {userSelectedStickers?.map(
                                    (_sticker: any) => (
                                      <ListItem key={_sticker}>
                                        <Box className="listInnerImg">
                                          <Image
                                            src={_sticker}
                                            width={42}
                                            height={42}
                                            alt="no image"
                                          />
                                        </Box>
                                      </ListItem>
                                    )
                                  )}
                                </List>
                              ) : (
                                <Box className="listInnerImg">
                                  <Image
                                    src={userSelectedStickers[0]}
                                    width={42}
                                    height={42}
                                    alt="no image"
                                  />
                                </Box>
                              )}
                            </Box>
                          ) : (
                            <Button
                              className="addImgUploaders stickerUpload"
                              onClick={handleStickerSelection}
                            >
                              <i className="iconImg">
                                <EmojiPLusIcon />
                              </i>
                              Add Stricter
                            </Button>
                          )}
                        </Grid>

                        <Grid item lg={6} xs={12}>
                          <Button
                            className="addImgUploaders stickerUpload"
                            sx={{
                              position: "relative"
                            }}
                          >
                            {envelope_signature ? (
                              <>
                                <Button
                                  sx={{
                                    position: "absolute",
                                    top: "10px",
                                    right: "5px",
                                    width: "35px",
                                    height: "35px",
                                    background: primaryColors.primary1,
                                    minWidth: "35px",
                                    borderRadius: "50%",
                                    padding: 0,
                                    "&:hover": {
                                      background: "transparent"
                                    }
                                  }}
                                  onClick={handleUserGivenSignature}
                                  className="editBtn"
                                >
                                  <EditPenIcon
                                    IconColor="#fff"
                                    IconWidth="18"
                                    IconHeight="18"
                                  />
                                </Button>
                                <Typography
                                  variant="body1"
                                  className="signature_view"
                                >
                                  {envelope_signature}
                                </Typography>
                              </>
                            ) : (
                              <span onClick={handleUserGivenSignature}>
                                <i className="iconImg">
                                  <Image
                                    src={assest?.signatureImgs}
                                    width={70}
                                    height={40}
                                    alt=""
                                  />
                                </i>
                                Add Signature
                              </span>
                            )}
                          </Button>
                        </Grid>
                      </Grid>
                    </Box> */}
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box className="backcardDesign">
              {!!envelopeImage && (
                <Image
                  src={`${
                    process.env.NEXT_APP_BASE_URL +
                    "/uploads/envelope/" +
                    envelopeImage
                  }`}
                  width={2403}
                  height={2484}
                  alt="no image"
                />
              )}
              {!!linerImage && (
                <Image
                  className="custom_cardBack"
                  src={`${
                    process.env.NEXT_APP_BASE_URL +
                    "/uploads/liner/" +
                    linerImage
                  }`}
                  alt=""
                  width={1521}
                  height={1604}
                />
              )}
            </Box>
          </Box>
        </Box>
        {/* <FlowCommonButton
          btnText="Greeting Card (Optional)"
          ButtonSize={ButtonSize.LARGE}
          customClass="thankYoubtnDwn"
        /> */}
      </Box>
      {/* <AddStickersModal
        open={isStickerSelected}
        modalHandler={handleStickerSelection}
      />
      <AddSignatureModal
        open={isSignatureSelected}
        modalHandler={handleUserGivenSignature}
      /> */}
    </CardDesignStyled>
  );
};

export default memo(CardDesignReplayOverview);
