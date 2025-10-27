import assest from "@/json/assest";
import { BabyCardWrap } from "@/styles/StyledComponents/BabyCardWrap";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import Crown from "@/ui/Icons/Crown";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { Box, Typography } from "@mui/material";
import { Stack } from "@mui/system";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import { useRouter } from "next/router";
import { memo, useEffect } from "react";
import CustomImagePreviewer from "../custom-image-previewer";
import CustomVideoPreviewer from "../custom-video-previewer";

const TemplateCardModal = ({
  open,
  handelClose,
  preSelectedEnvelopeDetailsByAdmin,
  handleRedirection,
  fileType,
  card_text,
  file,
  description,
  variant,
  background_color
}: any) => {
  const router = useRouter();
  const { editor, onReady }: any = useFabricJSEditor();

  useEffect(() => {
    if (!open) return;

    const initializeCanvas = () => {
      if (editor && fabric) {
        const { canvas } = editor;

        // Make sure canvas is ready before interacting
        if (!canvas) return;

        console.log("canvas============", canvas);
        editor.canvas.clear();
        canvas.clear(); // Clear canvas before redrawing

        // Ensure canvas is ready and objects are selectable
        canvas.setHeight(750);
        canvas.setWidth(580);

        if (fileType === "image") {
          fabric.Image.fromURL(
            file
              ? `${process.env.NEXT_APP_BASE_URL}/uploads/card_template/${file}`
              : assest.uploadYourOwnDefaultImage,
            (img) => {
              const canvasWidth = canvas.getWidth();
              const canvasHeight = canvas.getHeight();
              const scaleX = canvasWidth / img.width!;
              const scaleY = canvasHeight / img.height!;
              const scale = Math.max(scaleX, scaleY);

              img.scale(scale);
              img.originX = "center";
              img.originY = "center";
              img.left = canvasWidth / 2;
              img.top = canvasHeight / 2;
              img.set({
                selectable: false // Ensure background image is not selectable
              });

              canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas));
            },
            {
              crossOrigin: "anonymous" // Allow cross-origin images
            }
          );
        }

        const cardTextArray = card_text ? JSON.parse(card_text || "") : [];
        // Add text objects if available
        !!cardTextArray &&
          cardTextArray?.length > 0 &&
          cardTextArray.forEach((textObj: any) => {
            const text =
              textObj.text && typeof textObj.text === "string"
                ? textObj.text
                : "";

            const fabricText = new fabric.Text(text, {
              left: textObj.left || 0,
              top: textObj.top || 0,
              fill: textObj.fill || "#000000",
              fontFamily: textObj.fontFamily || "Arial",
              fontSize: textObj.fontSize || 16,
              fontWeight: textObj.fontWeight || "normal",
              textAlign: textObj.textAlign || "left",
              fontStyle: textObj.fontStyle || "normal",
              charSpacing: textObj.charSpacing || 0,
              lineHeight: textObj.lineHeight || 0,
              hoverCursor: "default"
              // cornerColor: "red",
              // cornerSize: 10,
              // hasRotatingPoint: true, // Enable rotation functionality
              // lockRotation: false, // Allow rotation
              // rotatingPointOffset: 0,
              // borderColor: "transparent", // Make the border invisible
              // padding: 0, // Remove padding
              // hasControls: true // Enable other controls
            }) as fabric.Text & { id?: string };

            fabricText.id = textObj?._id || "nooooooooooooooooooooooo"; // Add the id property
            fabricText.selectable = false;

            canvas.add(fabricText);
            canvas.renderAll(); // Ensure the canvas re-renders
          });
      }
    };

    // Delay the canvas initialization slightly to ensure the DOM is ready
    const timer = setTimeout(initializeCanvas, 100);

    return () => clearTimeout(timer);
  }, [editor, fabric, fileType, card_text, file, open]);

  return (
    <BabyCardWrap>
      <MuiModalWrapper
        open={open}
        onClose={handelClose}
        isClose
        className="babyModal cmnModalStyled cmnwithCloseModal upload_own_modal"
      >
        <BtoBModalWrap>
          <Box
            className="modalImg"
            sx={{
              ...(!!background_color
                ? background_color?.includes("#")
                  ? {
                      backgroundColor: background_color || "#e4ecff"
                    }
                  : {
                      background: `url(${
                        process.env.NEXT_APP_BASE_URL +
                        "/uploads/texture/" +
                        background_color
                      }) no-repeat 0 0`,
                      backgroundSize: "cover"
                    }
                : {})
            }}
          >
            {variant == "Premium" && (
              <i
                style={{
                  position: "absolute",
                  top: "11%",
                  left: "16%",
                  zIndex: "100",
                  filter: "drop-shadow(2px 4px 6px black)"
                }}
              >
                <Crown iconHeight="26" iconWidth="32" />
              </i>
            )}
            <Box
              className={
                preSelectedEnvelopeDetailsByAdmin &&
                Object.keys(preSelectedEnvelopeDetailsByAdmin || {})?.length > 0
                  ? "modalImgInside imgbackModalimg"
                  : "modalImgInside"
              }
            >
              <Box
                className={`frontWrappHeadMain ${
                  preSelectedEnvelopeDetailsByAdmin?.envelope_image
                    ? "has_envelope"
                    : ""
                }`}
              >
                <FabricJSCanvas
                  className={
                    fileType === "video"
                      ? "videoCanvas sample_canvasWrapper"
                      : "sample_canvasWrapper"
                  }
                  onReady={onReady}
                />
                {fileType === "video" && (
                  <Box className="customVideoFloat">
                    <CustomVideoPreviewer
                      className="custom_video"
                      src={file || ""}
                      width={2423}
                      height={2600}
                      page="categorical_pages"
                    />
                  </Box>
                )}
              </Box>
              {preSelectedEnvelopeDetailsByAdmin &&
                Object.keys(preSelectedEnvelopeDetailsByAdmin || {}).length >
                  0 && (
                  <Box className="img_upAncWrprBackcard">
                    <CustomImagePreviewer
                      src={
                        preSelectedEnvelopeDetailsByAdmin?.envelope_image || ""
                      }
                      width={1800}
                      height={1800}
                      page="card_envelope"
                    />
                  </Box>
                )}
            </Box>
          </Box>
          {/* <Box className="switchboxversion">
              <Typography variant="h5">Free Version</Typography>
              <CommonSwitch />
              <Typography variant="h5">Premium Version</Typography>
            </Box> */}
          {!!description && (
            <Typography
              className="modalPara"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          )}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="center"
            // spacing="10px"
            className="Btn_Stack"
            flexWrap="wrap"
          >
            {/* {variant == "Premium" && (
                <CustomButtonPrimary
                  variant="contained"
                  color="primary"
                  fullWidth
                  className="tryPremBtn"
                  onClick={handleRedirection}
                >
                  Try with Premium
                </CustomButtonPrimary>
              )}
              <CustomButtonPrimary
                // variant="text"
                variant={variant == "Free" ? "contained" : "text"}
                color="primary"
                fullWidth
                // className="tryPremBtn free"
                className={variant == "Free" ? "tryPremBtn" : "tryPremBtn free"}
                onClick={handleRedirection}
              >
                Try with Free
              </CustomButtonPrimary> */}
            {router.pathname.includes("invitation-card") ? (
              <CustomButtonPrimary
                variant="contained"
                // variant={variant == "Free" ? "contained" : "text"}
                color="primary"
                fullWidth
                className="tryPremBtn"
                // className={variant == "Free" ? "tryPremBtn" : "tryPremBtn free"}
                onClick={handleRedirection}
              >
                Continue
              </CustomButtonPrimary>
            ) : (
              <>
                <CustomButtonPrimary
                  variant="contained"
                  // variant={variant == "Free" ? "contained" : "text"}
                  color="primary"
                  fullWidth
                  className="tryPremBtn"
                  // className={variant == "Free" ? "tryPremBtn" : "tryPremBtn free"}
                  onClick={() => handleRedirection("single")}
                >
                  Continue with single greeting
                </CustomButtonPrimary>
                <CustomButtonPrimary
                  variant="outlined"
                  // variant={variant == "Free" ? "contained" : "text"}
                  color="primary"
                  fullWidth
                  className="tryPremBtn"
                  // className={variant == "Free" ? "tryPremBtn" : "tryPremBtn free"}
                  onClick={() => handleRedirection("group-greetings")}
                >
                  Continue with group greeting
                </CustomButtonPrimary>
              </>
            )}
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper>
    </BabyCardWrap>
  );
};

export default memo(TemplateCardModal);
