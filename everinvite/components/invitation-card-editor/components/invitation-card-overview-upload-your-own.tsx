import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { Box, Button, Grid, Slider, Typography, styled } from "@mui/material";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
// import Image from "next/image";
import { memo, useEffect, useMemo, useRef, useState } from "react";

import { useUploadYourOwn } from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { decryptID } from "@/lib/functions/_helpers.lib";
import { getCookie } from "@/lib/functions/storage.lib";
import {
  setActiveCustomizationStep,
  setActiveInvitaionCardModule,
  setInvitationCardDetails,
  setIsLoginModalOpen,
  setUserGivenSavedInvitationCardTemplateDetails
} from "@/reduxtoolkit/slices/invitationCardSlice";
import { ButtonStack } from "@/styles/StyledComponents/AddRecipientsStyled";
import { InvitationCardOverviewUploadOwnWrapper } from "@/styles/StyledComponents/invitationCardOverviewUploadOwnWrapper";
import AddIcon from "@mui/icons-material/Add";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditIcon from "@mui/icons-material/Edit";
import Forward30Icon from "@mui/icons-material/Forward30";
import RemoveIcon from "@mui/icons-material/Remove";
import { Stack } from "@mui/system";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { isMobile } from "react-device-detect";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { ButtonSize } from "typescript/enums";

const fontsList = [
  "Arial",
  "Aboreto",
  "Abril Fatface",
  "Alex Brush",
  "Allura",
  "Arvo",
  "Bangers",
  "Barlow Semi Condensed",
  "Bodoni Moda SC",
  "Bungee",
  "Bungee Inline",
  "Bungee Shade",
  "Calistoga",
  "Chelsea Market",
  "Chewy",
  "Dancing Script",
  "Fjalla One",
  "Glegoo",
  "Gloock",
  "Gorditas",
  "Graduate",
  "Gwendolyn",
  "IBM Plex Mono",
  "IBM Plex Sans",
  "Josefin Sans",
  "Judson",
  "Lilita One",
  "Merienda",
  "Montaga",
  "MonteCarlo",
  "Montez",
  "Montserrat Subrayada",
  "Montserrat Underline",
  "Montserrat",
  "New Amsterdam",
  "New Rocker",
  "Nova Cut",
  "Pacifico",
  "Permanent Marker",
  "Pinyon Script",
  "Playball",
  "Playfair",
  "Playwrite NZ",
  "Poppins",
  "Quicksand",
  "Roboto",
  "Rye",
  "Sansita",
  "Sarala",
  "Sen",
  "Send Flowers",
  "Shrikhand",
  "Sigmar",
  "Sigmar One",
  "Silkscreen",
  "Smokum",
  "Sniglet",
  "Spectral",
  "Spicy Rice",
  "Suez One",
  "UnifrakturCook",
  "Vesper Libre",
  "Vollkorn",
  "Zen Loop"
];

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1
});

const InvitationCardOverviewUploadYourOwn = () => {
  const inputRef = useRef<any>(null);
  const dispatch = useDispatch();
  const { editor, onReady, selectedObjects }: any = useFabricJSEditor();

  const router = useRouter();
  const queryClient = useQueryClient();

  const { invitationCardDetails }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );

  const [isFlipped, setIsFlipped] = useState(false);
  const [isImageSet, setIsImageSet] = useState(true);
  const [imageObject, setImageObject] = useState<any>(null);
  const [scaleValue, setScaleValue] = useState<any>(1);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [userGivenImage, setUserGivenImage] = useState<any>(null);
  const [userGivenScale, setUserGivenScale] = useState<any>(1);
  const [cardTemplateId, setCardTemplateId] = useState("");

  const { mutate: updateFileWithStyle, isPending } = useUploadYourOwn();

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
      !!invitationCardDetails &&
      !!invitationCardDetails?.envelope &&
      Object.keys(invitationCardDetails?.envelope || {})?.length > 0
    ) {
      const {
        id: envelopeId,
        color: envelopeColor,
        image: envelopeImage,
        seal,
        liner
      } = invitationCardDetails?.envelope || {};
      const { _id: sealId, image: sealImage } = seal || {};
      const { _id: linerId, image: linerImage } = liner || {};
      console.log(
        "invitationCardDetails-------------------------------",
        // { sealId, sealImage, linerId, linerImage },
        invitationCardDetails.envelope,
        "seal",
        seal,
        "liner",
        liner
      );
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
  }, [invitationCardDetails]);

  const addFreezedImageHandler = (
    _imageProperties: any,
    _image: any,
    _callBack: any = () => {}
  ) => {
    const { canvas } = editor;
    canvas.clear();
    canvas.setHeight(750);
    canvas.setWidth(580);
    canvas.setBackgroundColor("white", canvas.renderAll.bind(canvas));
    if (_image) {
      fabric.Image.fromURL(
        `${process.env.NEXT_APP_BASE_URL}/uploads/upload_your_own/${_image}`,
        (img) => {
          img.set({
            ..._imageProperties,
            selectable: false,
            evented: false
          });
          canvas.add(img);

          // Render the canvas
          canvas.renderAll();
          _callBack();
        },
        {
          crossOrigin: "anonymous" // Allow cross-origin images
        }
      );
    }

    editor.canvas.renderAll();
  };

  const handleEdit = () => {
    setIsEdit(!isEdit);
  };

  const rotateImage = () => {
    const activeObject = editor.canvas.getActiveObject();
    activeObject.set(
      "angle",
      activeObject?.angle == 360 ? 0 : activeObject?.angle + 30
    );

    console.log("activeObject", activeObject);
    editor.canvas.renderAll();
    setImageObject({ ...activeObject });
  };
  const scaleImage = (_scale: any) => {
    const imageDetails = selectedObjects[0] || {};
    const activeObject = editor.canvas.getActiveObject();
    const { canvas } = editor;

    // Scale the image based on the current scale value
    activeObject.scale(_scale);
    activeObject.setCoords(); // Update image coordinates after scaling
    activeObject.set("angle", activeObject?.angle);

    // Render the canvas again to reflect changes
    canvas.renderAll();
    setImageObject({ ...activeObject });
  };

  const removeImage = () => {
    const { canvas } = editor;
    canvas.clear();
    canvas.setHeight(750);
    canvas.setWidth(580);
    canvas.setBackgroundColor("white", canvas.renderAll.bind(canvas));

    // Render the canvas again to reflect changes
    canvas.renderAll();
    setImageObject(null);
    setUserGivenImage(null);
    if (inputRef?.current) {
      inputRef.current.value = "";
    }
  };

  const resetImage = () => {
    const { canvas } = editor;
    canvas.clear();
    if (userGivenImage) {
      setIsImageSet(true);
    } else {
      canvas.setHeight(750);
      canvas.setWidth(580);
      canvas.setBackgroundColor("white", canvas.renderAll.bind(canvas));
    }
    // setTimeout(() => setIsImageSet(true), 200);
  };

  const getUserGivenImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const { canvas } = editor;
      canvas.clear();
      // const url = URL.createObjectURL(file); // ✅ Create an object URL
      setUserGivenImage(file);
      setIsImageSet(true);
      // setUserGivenImage(assest.BabyCard12);
    }
  };

  const cancelEditing = () => {
    const { canvas } = editor;
    canvas.clear();
    setImageObject(null);
    setUserGivenImage(null);
    setIsEdit(false);
    setIsImageSet(true);
    // canvas.clear();
    // setImageObject(null);
    // setUserGivenImage(null);

    // const { templateCardfile, file_style } = invitationCardDetails || {};

    // // queryClient.invalidateQueries({
    // //   queryKey: [GET_GREETING_CARD_DETAILS]
    // // });
    // const {
    //   type,
    //   originX,
    //   originY,
    //   left,
    //   top,
    //   width,
    //   height,
    //   fill,
    //   strokeWidth,
    //   strokeLineCap,
    //   strokeDashOffset,
    //   strokeLineJoin,
    //   strokeUniform,
    //   strokeMiterLimit,
    //   scaleX,
    //   scaleY,
    //   angle,
    //   flipX,
    //   flipY,
    //   opacity,
    //   visible,
    //   backgroundColor,
    //   fillRule,
    //   paintFirst,
    //   globalCompositeOperation,
    //   skewX,
    //   skewY,
    //   cropX,
    //   cropY,
    //   crossOrigin,
    //   filters
    // } = !!file_style ? JSON.parse(file_style || "") : {};
    // addFreezedImageHandler(
    //   {
    //     type,
    //     originX,
    //     originY,
    //     left,
    //     top,
    //     width,
    //     height,
    //     fill,
    //     strokeWidth,
    //     strokeLineCap,
    //     strokeDashOffset,
    //     strokeLineJoin,
    //     strokeUniform,
    //     strokeMiterLimit,
    //     scaleX,
    //     scaleY,
    //     angle,
    //     flipX,
    //     flipY,
    //     opacity,
    //     visible,
    //     backgroundColor,
    //     fillRule,
    //     paintFirst,
    //     globalCompositeOperation,
    //     skewX,
    //     skewY,
    //     cropX,
    //     cropY,
    //     crossOrigin,
    //     filters
    //   },
    //   templateCardfile,
    //   () => setIsEdit(false)
    // );
  };

  // const saveUserGivenImageWithStyle = () => {
  //   if (!!cardTemplateId && !!userGivenImage && !!editor) {
  //     const formData: FormData = new FormData();
  //     formData.append("template_id", cardTemplateId);
  //     formData.append("file", userGivenImage);
  //     formData.append("upload_type", "image");
  //     formData.append(
  //       "file_style",
  //       JSON.stringify(editor.canvas.getActiveObject() || {})
  //     );
  //     updateFileWithStyle(formData, {
  //       onSuccess: (response: any) => {
  //         console.log(
  //           "response=======================================",
  //           response?.data?.data
  //         );
  //         const { file, file_style, card_envelope_id } =
  //           response?.data?.data || {};

  //         // queryClient.invalidateQueries({
  //         //   queryKey: [GET_GREETING_CARD_DETAILS]
  //         // });
  //         const {
  //           type,
  //           originX,
  //           originY,
  //           left,
  //           top,
  //           width,
  //           height,
  //           fill,
  //           strokeWidth,
  //           strokeLineCap,
  //           strokeDashOffset,
  //           strokeLineJoin,
  //           strokeUniform,
  //           strokeMiterLimit,
  //           scaleX,
  //           scaleY,
  //           angle,
  //           flipX,
  //           flipY,
  //           opacity,
  //           visible,
  //           backgroundColor,
  //           fillRule,
  //           paintFirst,
  //           globalCompositeOperation,
  //           skewX,
  //           skewY,
  //           cropX,
  //           cropY,
  //           crossOrigin,
  //           filters
  //         } = !!file_style ? JSON.parse(file_style || "") : {};
  //         addFreezedImageHandler(
  //           {
  //             type,
  //             originX,
  //             originY,
  //             left,
  //             top,
  //             width,
  //             height,
  //             fill,
  //             strokeWidth,
  //             strokeLineCap,
  //             strokeDashOffset,
  //             strokeLineJoin,
  //             strokeUniform,
  //             strokeMiterLimit,
  //             scaleX,
  //             scaleY,
  //             angle,
  //             flipX,
  //             flipY,
  //             opacity,
  //             visible,
  //             backgroundColor,
  //             fillRule,
  //             paintFirst,
  //             globalCompositeOperation,
  //             skewX,
  //             skewY,
  //             cropX,
  //             cropY,
  //             crossOrigin,
  //             filters
  //           },
  //           file,
  //           () => setIsEdit(false)
  //         );
  //         const updatedPayload = {
  //           ...invitationCardDetails,
  //           file_style,
  //           templateCardfile: file,
  //           card_envelope_id
  //         };
  //         dispatch(setInvitationCardDetails(updatedPayload));
  //         dispatch(
  //           setUserGivenSavedInvitationCardTemplateDetails(updatedPayload)
  //         );
  //         console.log("angle=================>", 90);
  //       },
  //       onError: (err) => {}
  //     });
  //   }
  // };

  const saveUserGivenImageWithStyle = () => {
    const token = getCookie("everInvite_token");
    if (!token) {
      dispatch(setIsLoginModalOpen(true));
      return false;
    }
    if (!!cardTemplateId && !!userGivenImage && !!editor) {
      const formData: FormData = new FormData();
      formData.append("template_id", cardTemplateId);
      formData.append("file", userGivenImage);
      formData.append("type", "Normal");
      formData.append("upload_type", "image");
      formData.append(
        "file_style",
        JSON.stringify(editor.canvas.getActiveObject() || {})
      );
      updateFileWithStyle(formData, {
        onSuccess: (response: any) => {
          console.log(
            "response=======================================",
            response?.data?.data
          );
          const { file, file_style, card_envelope_id } =
            response?.data?.data || {};

          const { canvas } = editor;
          canvas.clear();
          const updatedPayload = {
            ...invitationCardDetails,
            file_style,
            templateCardfile: file,
            card_envelope_id
          };
          dispatch(setInvitationCardDetails(updatedPayload));
          dispatch(
            setUserGivenSavedInvitationCardTemplateDetails(updatedPayload)
          );
          setIsEdit(false);
          setImageObject(null);
          setUserGivenImage(null);
          setIsImageSet(true);

          console.log("angle=================>", 90);
        },
        onError: (err) => {}
      });
    }
  };

  const nextSectionNavigateHandler = () => {
    if (!invitationCardDetails?.templateCardfile) {
      toast.error("Please upload your card.");
      return false;
    }
    isMobile
      ? dispatch(
          setActiveInvitaionCardModule({ step: "event_details", value: 1 })
        )
      : dispatch(setActiveCustomizationStep("card-envelope"));
  };

  useEffect(() => {
    if (editor && fabric) {
      const { canvas } = editor;

      // Ensure canvas is ready and objects are selectable
      canvas.setHeight(750);
      canvas.setWidth(580);
      canvas.setBackgroundColor("white", canvas.renderAll.bind(canvas));

      const { templateCardfile, file_style } = invitationCardDetails || {};

      if (isImageSet) {
        fabric.Image.fromURL(
          // process.env.NEXT_APP_BASE_URL + "/uploads/upload_your_own/" + file,
          // URL.createObjectURL(userGivenImage),
          userGivenImage
            ? URL.createObjectURL(userGivenImage)
            : `${process.env.NEXT_APP_BASE_URL}/uploads/upload_your_own/${templateCardfile}`,
          (img) => {
            if (userGivenImage) {
              const canvasWidth = canvas.getWidth(); // Canvas width (500)
              const canvasHeight = canvas.getHeight(); // Canvas height (750)

              // Calculate aspect ratios
              const imageAspectRatio = img.width! / img.height!;
              const canvasAspectRatio = canvasWidth / canvasHeight;

              let scale;
              if (imageAspectRatio > canvasAspectRatio) {
                // Image is wider relative to the canvas
                scale = canvasWidth / img.width!;
              } else {
                // Image is taller relative to the canvas
                scale = canvasHeight / img.height!;
              }

              // Apply scale and centering
              img.scale(scale);
              img.originX = "center";
              img.originY = "center";
              img.left = canvasWidth / 2;
              img.top = canvasHeight / 2;
              img.set({
                selectable: true // Ensure the image is draggable and selectable
              });

              // Add custom controls and delete button
              img._controlsVisibility = {
                tl: false,
                tr: false,
                br: false,
                bl: false,
                ml: false,
                mt: false,
                mr: false,
                mb: false,
                mtr: false
              };

              // Set background color to red

              // Add the image to the canvas
              canvas.add(img);
              setImageObject(img);
              setScaleValue(scale);
              setUserGivenScale(scale);
              canvas.setActiveObject(img);

              // Render the canvas
              canvas.renderAll();
              setIsImageSet(false);
            } else {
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
              } = file_style ? JSON.parse(file_style || "") : {};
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
              canvas.add(img);

              // Render the canvas
              canvas.renderAll();
              setIsImageSet(false);
            }
          },
          {
            crossOrigin: "anonymous" // Allow cross-origin images
          }
        );
      }

      editor.canvas.renderAll();
      // console.log(
      //   "userGivenImage============     in",
      //   !!editor && editor.canvas.toJSON().objects,
      //   templateCardfile
      // );
    }
  }, [editor, fabric, isImageSet, userGivenImage, invitationCardDetails]);

  useEffect(() => {
    if (imageObject && editor && fabric) {
      const { canvas } = editor;

      // Function to keep the image selected when clicking anywhere
      const keepImageSelected = (e: any) => {
        if (!canvas.getActiveObject()) {
          // If there is no active object, select the image again
          canvas.setActiveObject(imageObject);
          canvas.renderAll();
        }
      };

      // Add event listener to keep image selected on mouse down
      canvas.on("mouse:down", keepImageSelected);

      // Cleanup event listener when component unmounts or dependencies change
      return () => {
        canvas.off("mouse:down", keepImageSelected);
      };
    }
  }, [imageObject, editor, fabric]);

  useEffect(() => {
    const { query }: any = router;
    if (
      !!query &&
      !!query?.params &&
      query?.params?.length == 2 &&
      !!query?.params[1]
    ) {
      const template_id = decryptID(query?.params[1] || "");
      console.log("404 in", template_id);
      if (template_id) {
        setCardTemplateId(template_id);
      } else {
        // router.push("/404");
      }
    } else {
      // router.push("/404");
    }
  }, [router]);

  return (
    <InvitationCardOverviewUploadOwnWrapper direction="row">
      <Stack className="flipCardSecRtt">
        <Box className="flipCardSecRttInr">
          <CardDesignStyled>
            <Box className="flipCardDesignOtr">
              <Box className="flipCardDesign">
                <Box className="flipcardBtnWrps npgapLt">
                  {!isEdit && (
                    <Button
                      className="btnsecCardInnr flipcardBtn"
                      onClick={handleEdit}
                    >
                      <i className="iconflip">
                        <EditIcon />
                      </i>{" "}
                      Edit Card
                    </Button>
                  )}
                </Box>
                <Box className="cardDesignOuter">
                  <Box
                    className="frontcardDesign"
                    sx={{ position: "relative" }}
                  >
                    <Box className="frontWrappHead">
                      <Box className="frontWrappHeadMain">
                        <FabricJSCanvas
                          className="sample_canvasWrapper"
                          onReady={onReady}
                        />
                      </Box>
                    </Box>
                  </Box>
                  <Box className="backcardDesign">
                    {envelopeImage && (
                      <img
                        src={`${process.env.NEXT_APP_BASE_URL}/uploads/envelope/${envelopeImage}`}
                        width={2403}
                        height={2484}
                        alt="no image"
                      />
                    )}
                    {linerImage && (
                      <img
                        className="custom_cardBack"
                        src={`${process.env.NEXT_APP_BASE_URL}/uploads/liner/${linerImage}`}
                        alt=""
                        width={1521}
                        height={1604}
                      />
                    )}
                  </Box>
                </Box>
              </Box>
            </Box>
          </CardDesignStyled>
        </Box>
      </Stack>
      {isEdit && (
        <Box className="toolBox">
          <Stack
            direction="row"
            justifyContent="space-between"
            mb={2}
            alignItems="center"
          >
            <Typography variant="h4">Adjust your photo</Typography>
            {!!userGivenImage && (
              <Button variant="text" onClick={resetImage}>
                Reset
              </Button>
            )}
          </Stack>
          <Grid container spacing="10px">
            {!!userGivenImage && (
              <>
                {" "}
                <Grid item xs={12} md={9}>
                  <Stack
                    spacing={2}
                    direction="row"
                    sx={{
                      alignItems: "center",

                      height: "100%",
                      padding: "14px 10px",
                      border: "1px solid #00191980",
                      borderRadius: "50px"
                    }}
                  >
                    <RemoveIcon />
                    <Slider
                      aria-label="Size"
                      value={userGivenScale}
                      //  valueLabelDisplay="auto"
                      onChange={(e, newValue) =>
                        // console.log("showwwww", newValue)
                        {
                          scaleImage(newValue);
                          setUserGivenScale(newValue);
                        }
                      }
                      min={scaleValue}
                      max={scaleValue >= 1 ? 10 : 1}
                      // max={1}
                      step={scaleValue >= 1 ? 0.1 : 0.00001}
                    />
                    {/* {userGivenScale} */}
                    <AddIcon />
                  </Stack>
                </Grid>
                <Grid item xs={12} md={3}>
                  <Button
                    sx={{
                      width: "100%",
                      borderRadius: "50px",
                      "&.MuiButtonBase-root": {
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "5px",
                        "&.MuiButton-startIcon": {
                          marginLeft: "0",
                          marginRight: "0"
                        }
                      }
                    }}
                    variant="outlined"
                    startIcon={<Forward30Icon />}
                    onClick={rotateImage}
                  >
                    <Typography>Rotate</Typography>
                  </Button>
                </Grid>
              </>
            )}

            <Grid item xs={12} md={6}>
              <Button
                sx={{
                  borderRadius: "50px",
                  "&.MuiButtonBase-root": {
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px"
                  }
                }}
                component="label"
                role={undefined}
                variant="outlined"
                tabIndex={-1}
                startIcon={<CloudUploadIcon />}
              >
                <Typography>Upload image</Typography>
                <VisuallyHiddenInput
                  ref={inputRef}
                  type="file"
                  onChange={(event) => getUserGivenImage(event)}
                  // multiple
                />
              </Button>
            </Grid>
            {!!userGivenImage && (
              <Grid item xs={12} md={6}>
                <Button
                  sx={{
                    width: "100%",
                    borderRadius: "50px",
                    "&.MuiButtonBase-root": {
                      display: "flex",
                      flexDirection: "column",
                      gap: "5px"
                    }
                  }}
                  variant="outlined"
                  startIcon={<DeleteOutlineIcon />}
                  onClick={removeImage}
                >
                  <Typography>Remove Current</Typography>
                </Button>
              </Grid>
            )}

            {!!userGivenImage && (
              <Grid item xs={6}>
                <Button
                  variant="contained"
                  sx={{ width: "100%" }}
                  onClick={saveUserGivenImageWithStyle}
                >
                  Done
                </Button>
              </Grid>
            )}
            <Grid item xs={6}>
              <Button
                variant="outlined"
                sx={{ width: "100%" }}
                onClick={cancelEditing}
                className="cancel_btn"
              >
                Cancel
              </Button>
            </Grid>
          </Grid>
        </Box>
      )}
      <Box sx={{ position: "absolute", right: "20px", bottom: "20px" }}>
        <ButtonStack
          direction="row"
          alignItems="center"
          justifyContent="flex-end"
          ButtonSize={ButtonSize.LARGE}
          className="thankYoubtnDwn"
        >
          <Button
            className="contained-btn arrowBtnprt"
            //  onClick={clickToAction}
            onClick={nextSectionNavigateHandler}
          >
            <span className="nxtarrow">
              Next<span className="dotNxt">:</span>
            </span>{" "}
            <span className="origianlTxt">Envelopes</span>
          </Button>
        </ButtonStack>
      </Box>
    </InvitationCardOverviewUploadOwnWrapper>
  );
};

export default memo(InvitationCardOverviewUploadYourOwn);
