import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { UploadWrapper } from "@/styles/StyledComponents/UploadWrapper";
import FlipIcon from "@/ui/Icons/flipIcon";
import PlayIcon from "@/ui/Icons/PlayIcon";
import { Box, Button, Typography } from "@mui/material";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import Image from "next/image";
import { memo, useEffect, useMemo, useState } from "react";

const FreezedUploadYourOwnCardDesign = ({ file, fileStyle }: any) => {
  console.log("showwwwwwwwwwwwwww", file, fileStyle);

  const { editor, onReady, selectedObjects }: any = useFabricJSEditor();

  const {
    greetingCard,
    currentRecipientId,
    userGivenGlobalMsg,
    userGivenGlobalMsgTextStyle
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

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const { message, textStyle } = useMemo(() => {
    if (currentRecipientId) {
      const recipientList =
        !!greetingCard &&
        !!greetingCard?.recipient &&
        greetingCard?.recipient?.length > 0
          ? greetingCard?.recipient
          : [];

      const getRecipient = recipientList?.filter(
        (_recipient: any) => _recipient?._id == currentRecipientId
      );
      if (!!getRecipient && getRecipient?.length > 0) {
        const { message, text, type } = getRecipient[0] || {};
        return {
          message:
            type == "Global"
              ? userGivenGlobalMsg
              : message || userGivenGlobalMsg,
          textStyle: {
            ...(text || userGivenGlobalMsgTextStyle
              ? JSON.parse(
                  type == "Global"
                    ? userGivenGlobalMsgTextStyle
                    : text || userGivenGlobalMsgTextStyle
                )
              : {}),
            transition: "font-family 0.3s ease"
          }
        };
      } else {
        return {
          message: userGivenGlobalMsg,
          textStyle: {
            ...(userGivenGlobalMsgTextStyle
              ? JSON.parse(userGivenGlobalMsgTextStyle)
              : {}),
            transition: "font-family 0.3s ease"
          }
        };
      }
    } else {
      return {
        message: userGivenGlobalMsg,
        textStyle: {
          ...(userGivenGlobalMsgTextStyle
            ? JSON.parse(userGivenGlobalMsgTextStyle)
            : {}),
          transition: "font-family 0.3s ease"
        }
      };
    }
  }, [
    greetingCard,
    currentRecipientId,
    userGivenGlobalMsg,
    userGivenGlobalMsgTextStyle
  ]);

  useEffect(() => {
    if (editor && fabric) {
      const { canvas } = editor;

      // Ensure canvas is ready and objects are selectable
      canvas.setHeight(750);
      canvas.setWidth(580);
      canvas.setBackgroundColor("white", canvas.renderAll.bind(canvas));

      const { templateCardfile, file_style } = greetingCard || {};

      if ((!!templateCardfile || !!file) && (!!file_style || !!fileStyle)) {
        fabric.Image.fromURL(
          `${process.env.NEXT_APP_BASE_URL}/uploads/upload_your_own/${
            templateCardfile || file
          }`,
          // assest.BabyCard11,
          // userGivenImage,
          (img) => {
            const {
              type,
              originX,
              originY,
              left,
              top,
              width,
              height,
              fill,
              strokeWidth,
              strokeLineCap,
              strokeDashOffset,
              strokeLineJoin,
              strokeUniform,
              strokeMiterLimit,
              scaleX,
              scaleY,
              angle,
              flipX,
              flipY,
              opacity,
              visible,
              backgroundColor,
              fillRule,
              paintFirst,
              globalCompositeOperation,
              skewX,
              skewY,
              cropX,
              cropY,
              crossOrigin,
              filters
            } =
              file_style || fileStyle
                ? JSON.parse(file_style || fileStyle || "")
                : {};
            img.set({
              type,
              originX,
              originY,
              left,
              top,
              width,
              height,
              fill,
              strokeWidth,
              strokeLineCap,
              strokeDashOffset,
              strokeLineJoin,
              strokeUniform,
              strokeMiterLimit,
              scaleX,
              scaleY,
              angle,
              flipX,
              flipY,
              opacity,
              visible,
              backgroundColor,
              fillRule,
              paintFirst,
              globalCompositeOperation,
              skewX,
              skewY,
              cropX,
              cropY,
              crossOrigin,
              filters,
              selectable: false,
              evented: false
            });

            // Set background color to red

            // Add the image to the canvas
            canvas.add(img);

            // Render the canvas
            canvas.renderAll();

            console.log(
              "showwwwwwwwww==============>",
              file_style || fileStyle
                ? JSON.parse(file_style || fileStyle || "")
                : {}
            );
          },
          {
            crossOrigin: "anonymous" // Allow cross-origin images
          }
        );
      }

      editor.canvas.renderAll();
    }
  }, [editor, fabric, greetingCard, file, fileStyle]);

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
                  <FabricJSCanvas
                    className="sample_canvasWrapper"
                    onReady={onReady}
                  />
                </Box>

                <Box className="backWrappHeadMain">
                  <Box className="customisedMsgWrapr">
                    <Box className="customisedBackTxt customisedBackTxt_large">
                      <Typography variant="body1" sx={textStyle}>
                        {message ||
                          `Optional: Write your customized message here in a later
                        step.`}
                      </Typography>
                    </Box>
                    <UploadWrapper
                      className="upload_div full textarea_wrap textarea_wrap_small"
                      sx={{
                        marginBottom: "0 !important",
                        height: "100%",
                        marginTop: "10px !important"
                      }}
                    >
                      <Box className="inner_textarea">
                        <Typography
                        // sx={{
                        //   ...(!!signature
                        //     ? { fontFamily: "Great Vibes" }
                        //     : {})
                        // }}
                        >
                          Add Signature
                        </Typography>
                      </Box>
                    </UploadWrapper>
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
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box className="backcardDesign">
              {!!envelopeImage && (
                <Image
                  src={`${`${process.env.NEXT_APP_BASE_URL}/uploads/envelope/${envelopeImage}`}`}
                  width={2403}
                  height={2484}
                  alt="no image"
                />
              )}
              {!!linerImage && (
                <Image
                  className="custom_cardBack"
                  src={`${`${process.env.NEXT_APP_BASE_URL}/uploads/liner/${linerImage}`}`}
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

export default memo(FreezedUploadYourOwnCardDesign);
