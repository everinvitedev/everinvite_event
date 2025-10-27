import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import EditPenIcon from "@/ui/Icons/EditPenIcon";
import EmojiPLusIcon from "@/ui/Icons/EmojiPLusIcon";
import FlipIcon from "@/ui/Icons/flipIcon";
import GallaryPLusIcon from "@/ui/Icons/GallaryPLusIcon";
import { Box, Button, Grid, List, Typography } from "@mui/material";
import Image from "next/image";
import { memo, useMemo, useRef, useState } from "react";
import { useDispatch } from "react-redux";

const CardDesignOverview = () => {
  const dispatch = useDispatch();
  const addImageRef = useRef<HTMLInputElement>(null);

  const { greetingCard }: any = useAppSelector((s) => s.groupGreetingCardSlice);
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

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  console.log("greetingCard_____________________________", greetingCard);

  return (
    <CardDesignStyled>
      <Box className="flipCardDesignOtr">
        <Box className="flipCardDesign new">
          <Box className="flipcardBtnWrps npgapRt">
            <Button className="btnsecCardInnr flipcardBtn" onClick={handleFlip}>
              <i className="iconflip">
                <FlipIcon />
              </i>{" "}
              Flip Card
            </Button>
          </Box>

          <Box
            className={
              isFlipped
                ? "cardDesignOuter new flipsectn flip"
                : "cardDesignOuter new flipsectn"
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
                    <Box className="customisedBackTxt">
                      <Typography variant="body1">
                        Optional: Write your customized message here in a later
                        step.
                      </Typography>
                    </Box>

                    <Box className="addImgSectn">
                      <Grid container spacing={2}>
                        <Grid item xs={12}>
                          <Box className="addImgUploaders">
                            {false ? (
                              <Box
                                className="uploadImgMains"
                                position="relative"
                              >
                                {/* <Button
                                  sx={{
                                    position: "absolute",
                                    top: "10px",
                                    right: "5px",
                                    width: "35px",
                                    height: "35px",
                                    // background: primaryColors.primary1,
                                    minWidth: "35px",
                                    borderRadius: "50%",
                                    padding: 0,
                                    "&:hover": {
                                      background: "transparent"
                                    }
                                  }}
                                  // onClick={handleButtonClick}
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
                                /> */}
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
                                  // onChange={handleUserGivenCardImg}
                                />
                              </>
                            )}
                          </Box>
                        </Grid>

                        <Grid item lg={6} xs={12}>
                          {/* {!!userSelectedStickers &&
                          userSelectedStickers?.length > 0 ? ( */}
                          {false ? (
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
                                  // background: primaryColors.primary1,
                                  minWidth: "35px",
                                  borderRadius: "50%",
                                  padding: 0,
                                  "&:hover": {
                                    background: "transparent"
                                  }
                                }}
                                // onClick={handleStickerSelection}
                              >
                                <EditPenIcon
                                  IconColor="#fff"
                                  IconWidth="18"
                                  IconHeight="18"
                                />
                              </Button>
                              {/* {userSelectedStickers?.length > 1 ? ( */}
                              {false ? (
                                <List>
                                  {/* {userSelectedStickers?.map(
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
                                  )} */}
                                </List>
                              ) : (
                                <Box className="listInnerImg">
                                  <Image
                                    src={assest.cardFrontImageFour}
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
                              // onClick={handleStickerSelection}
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
                            {/* {envelope_signature ? ( */}
                            {false ? (
                              <>
                                <Button
                                  sx={{
                                    position: "absolute",
                                    top: "10px",
                                    right: "5px",
                                    width: "35px",
                                    height: "35px",
                                    // background: primaryColors.primary1,
                                    minWidth: "35px",
                                    borderRadius: "50%",
                                    padding: 0,
                                    "&:hover": {
                                      background: "transparent"
                                    }
                                  }}
                                  // onClick={handleUserGivenSignature}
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
                                  {/* {envelope_signature} */}
                                </Typography>
                              </>
                            ) : (
                              <span>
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
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box className="backcardDesign">
              {!!envelopeImage && (
                <Image
                  className="custom_cardFrontsc"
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

export default memo(CardDesignOverview);
