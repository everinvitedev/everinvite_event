import assest from "@/json/assest";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import EmojiPLusIcon from "@/ui/Icons/EmojiPLusIcon";
import GallaryPLusIcon from "@/ui/Icons/GallaryPLusIcon";
import FlipIcon from "@/ui/Icons/flipIcon";
import { Box, Button, Grid, List, ListItem, Typography } from "@mui/material";
import Image from "next/image";
import { useState } from "react";

function CardDesign() {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <CardDesignStyled onLoad={() => console.log("loaded")}>
      <Box className="flipCardDesignOtr">
        <Box className="flipCardDesign">
          <Box className="flipcardBtnWrps">
            <Button className="flipcardBtn" onClick={handleFlip}>
              <i className="iconflip">
                <FlipIcon />
              </i>{" "}
              Flip Card
            </Button>
          </Box>

          <Box
            className={
              isFlipped
                ? "cardDesignOuter flipsectn flip"
                : "cardDesignOuter flipsectn"
            }
          >
            <Box className="frontcardDesign">
              <Box className="frontWrappHead">
                <Box className="frontWrappHeadMain">
                  <Image
                    src={assest?.thankYouCard}
                    width={2423}
                    height={2600}
                    alt="no image"
                  />
                </Box>

                <Box className="backWrappHeadMain">
                  <Box className="customisedMsgWrapr">
                    <Box className="customisedBackTxt msgSlct">
                      {/* <Typography variant="body1">
                        Optional: Write your customized message here in a later
                        step.
                      </Typography> */}
                      <InputFieldCommon
                        placeholder="Optional: Write your customized message here."
                        multiline
                      />
                    </Box>

                    <Box className="addImgSectn">
                      <Grid container spacing={2}>
                        <Grid item xs={12}>
                          <Box className="addImgUploaders">
                            {/* <i className="iconImg">
                              <GallaryPLusIcon />
                            </i>
                            Add Image
                            <input type="file" className="uploadIconPrt" /> */}
                            <Box className="uploadImgMains">
                              <Image
                                src={assest?.thankYouCard}
                                width={2423}
                                height={2600}
                                alt="no image"
                              />
                            </Box>
                          </Box>
                        </Grid>

                        <Grid item lg={6} xs={12}>
                          {/* <Button className="addImgUploaders stickerUpload">
                            <i className="iconImg">
                              <EmojiPLusIcon />
                            </i>
                            Add Stricter
                          </Button> */}

                          <Box className="addImgUploaders stickerUpload stickermain">
                            <List>
                              <ListItem>
                                <Box className="listInnerImg">
                                  <Image
                                    src={assest?.stamp_two_1}
                                    width={42}
                                    height={42}
                                    alt="no image"
                                  />
                                </Box>
                              </ListItem>
                              <ListItem>
                                <Box className="listInnerImg">
                                  <Image
                                    src={assest?.stamp_two_2}
                                    width={42}
                                    height={42}
                                    alt="no image"
                                  />
                                </Box>
                              </ListItem>
                              <ListItem>
                                <Box className="listInnerImg">
                                  <Image
                                    src={assest?.stamp_two_3}
                                    width={42}
                                    height={42}
                                    alt="no image"
                                  />
                                </Box>
                              </ListItem>
                              <ListItem>
                                <Box className="listInnerImg">
                                  <Image
                                    src={assest?.stamp_two_4}
                                    width={42}
                                    height={42}
                                    alt="no image"
                                  />
                                </Box>
                              </ListItem>
                            </List>
                          </Box>
                        </Grid>

                        <Grid item lg={6} xs={12}>
                          <Button className="addImgUploaders stickerUpload">
                            <i className="iconImg">
                              <Image
                                src={assest?.signatureImgs}
                                width={70}
                                height={40}
                                alt=""
                              />
                            </i>
                            Add Signature
                          </Button>
                        </Grid>
                      </Grid>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box className="backcardDesign">
              <Image
                src={assest?.cardYellowImage}
                width={2403}
                height={2484}
                alt="no image"
              />
              <Image
                className="custom_cardBack"
                src={assest.pinkStripe}
                alt=""
                width={1521}
                height={1604}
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

export default CardDesign;
