import CustomImagePreviewer from "@/components/custom-image-previewer";
import { useUploadYourOwn } from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { decryptID } from "@/lib/functions/_helpers.lib";
import { getCookie } from "@/lib/functions/storage.lib";
import {
  setCardTemplateDetails,
  setIsLoginModalOpen,
  setUserGivenSavedCardTemplateDetails
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { CanvasCompStyled } from "@/styles/StyledComponents/CanvasCompStyled";
import { CardAnimStyled } from "@/styles/StyledComponents/CardAnimStyled";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { UploadWrapper } from "@/styles/StyledComponents/UploadWrapper";
import FlipIcon from "@/ui/Icons/flipIcon";
import PlayIcon from "@/ui/Icons/PlayIcon";
import AddIcon from "@mui/icons-material/Add";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditIcon from "@mui/icons-material/Edit";
import Forward30Icon from "@mui/icons-material/Forward30";
import RemoveIcon from "@mui/icons-material/Remove";
import {
  Box,
  Button,
  Grid,
  Slider,
  Stack,
  Typography,
  styled,
  useMediaQuery
} from "@mui/material";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import { useRouter } from "next/router";
// import Image from "next/image";
import gsap from "gsap";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import FreezedEnvelopeFront from "../common/components/freezed-envelope-front";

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

const GroupGreetingUploadYourOwnVarientOverview = () => {
  const inputRef = useRef<any>(null);
  const { editor, onReady, selectedObjects }: any = useFabricJSEditor();

  const router = useRouter();
  const dispatch = useDispatch();

  const {
    cardTemplateDetails,
    userGivenSavedCardTemplateDetails,
    userGivenGlobalMsgTextStyle,
    userGivenGlobalMsg
  }: any = useAppSelector((s) => s.cardTemplateSlice);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isImageSet, setIsImageSet] = useState(true);
  const [imageObject, setImageObject] = useState<any>(null);
  const [scaleValue, setScaleValue] = useState<any>(1);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [userGivenImage, setUserGivenImage] = useState<any>(null);
  const [userGivenScale, setUserGivenScale] = useState<any>(1);
  const [cardTemplateId, setCardTemplateId] = useState("");

  const { mutate: updateFileWithStyle, isPending } = useUploadYourOwn();

  const { envelopeImage, linerImage, sealImage, stampImage, color } =
    useMemo(() => {
      if (
        !!cardTemplateDetails &&
        !!cardTemplateDetails?.envelope &&
        Object.keys(cardTemplateDetails?.envelope || {})?.length > 0
      ) {
        const {
          image: envelopeImage,
          color,
          seal,
          liner,
          stamp
        } = cardTemplateDetails?.envelope || {};
        const { image: sealImage } = seal || {};
        const { image: linerImage } = liner || {};
        const { image: stampImage } = stamp || {};
        return {
          envelopeImage,
          linerImage,
          sealImage,
          stampImage,
          color
        };
      } else {
        return {
          envelopeImage: "",
          linerImage: "",
          sealImage: "",
          stampImage: "",
          color: ""
        };
      }
    }, [cardTemplateDetails]);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleEdit = () => {
    const { canvas } = editor;
    canvas.clear();
    canvas.setHeight(750);
    canvas.setWidth(580);
    canvas.setBackgroundColor("white", canvas.renderAll.bind(canvas));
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
  };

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
      formData.append("upload_type", "image");
      formData.append("type", "Group");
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
          const { file, file_style, multiple_card_envelope_id } =
            response?.data?.data || {};
          const { canvas } = editor;
          canvas.clear();
          const updatedPayload = {
            ...cardTemplateDetails,
            file_style,
            templateCardfile: file,
            // upload_your_own_id: _id
            card_envelope_id: multiple_card_envelope_id
          };
          // dispatch(setCardTemplateDetails(updatedPayload));
          // dispatch(setUserGivenSavedCardTemplateDetails(updatedPayload));

          dispatch(
            setCardTemplateDetails({
              ...cardTemplateDetails,
              file_style,
              templateCardfile: file,
              card_envelope_id: multiple_card_envelope_id
            })
          );
          dispatch(
            setUserGivenSavedCardTemplateDetails({
              ...userGivenSavedCardTemplateDetails,
              file_style,
              templateCardfile: file,
              card_envelope_id: multiple_card_envelope_id
            })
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

  useEffect(() => {
    if (editor && fabric) {
      const { canvas } = editor;

      // Ensure canvas is ready and objects are selectable
      canvas.setHeight(750);
      canvas.setWidth(580);
      canvas.setBackgroundColor("white", canvas.renderAll.bind(canvas));

      const { templateCardfile, file_style } = cardTemplateDetails || {};

      if (isImageSet) {
        fabric.Image.fromURL(
          // process.env.NEXT_APP_BASE_URL + "/uploads/card_template/" + file,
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
            console.log(
              "lets------------------",
              `${process.env.NEXT_APP_BASE_URL}/uploads/upload_your_own/${templateCardfile}`
            );
          },
          {
            crossOrigin: "anonymous" // Allow cross-origin images
          }
        );
      }

      editor.canvas.renderAll();
    }
  }, [editor, fabric, isImageSet, userGivenImage, cardTemplateDetails]);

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

  const isSmallScreen = useMediaQuery("(max-width: 899px)");

  useEffect(() => {
    const initializeAnimation = () => {
      // gsap.set(".seal_image", { display: "none" });

      gsap.set(".stepWrapFlip", {
        transformStyle: "preserve-3d",
        perspective: 1000
      });
      gsap.set(".GreeteingsEditWrp,.flipCardSecRtt", {
        overflow: "inherit"
      });
      gsap.set(".greetingsCard", {
        overflow: "hidden"
      });

      gsap.set(".boxanimateSecStep1, .boxanimateSecStep3", {
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden"
      });
      gsap.set(".boxanimateSecStep3", { rotateY: 180 });
      const boxAnimateFourBottomIn = document.querySelector(
        ".boxAnimateFourBottomIn"
      );
      const boxAnimateFourTop = document.querySelector(".boxAnimateFourTop");
      let gap = 0;
      if (boxAnimateFourBottomIn && boxAnimateFourTop) {
        const bottomRight =
          boxAnimateFourBottomIn.getBoundingClientRect().right;
        const topRight = boxAnimateFourTop.getBoundingClientRect().right;
        gap = topRight - bottomRight;
      }
      return gap;
    };
    let gap = initializeAnimation();
    const timeline = gsap.timeline({ paused: true });
    timeline
      .to(".stepWrapFlip", {
        duration: 1.2,
        delay: 2,
        rotateY: 180,
        ease: "power2.inOut"
      })
      .to(
        ".boxanimateSecStep1",
        { opacity: 0, duration: 1, ease: "power2.inOut" },
        "-=1"
      )
      .to(
        ".boxanimateSecStep4",
        {
          opacity: 1,
          visibility: "visible",
          duration: 1,
          ease: "power2.inOut"
        },
        "-=0.5"
      )
      .to(".boxanimateSecStep4", {
        clipPath:
          "polygon(36% 0%, 64% 0%, 100% 38%, 100% 70%, 100% 100%, 0 100%, 0% 70%, 0 38%)",
        ease: "power2.inOut",
        duration: 1
      })
      .to(".boxanimateSecStep4", { clipPath: "inherit" })
      .to(
        ".stepWrapFlip",
        {
          opacity: 0,
          duration: 0.3
        },
        "-=1"
      )
      .to(".boxAnimateFourBottomIn", {
        y: 0,
        duration: 1,
        ease: "power2.inOut"
      })

      .to(
        ".boxAnimateFourBtm,.boxAnimateFourTopIn",
        {
          yPercent: 50,
          duration: 1,
          ease: "power2.inOut"
        },
        "-=1"
      )
      .to(
        ".boxAnimateFourTopIn",
        {
          opacity: 0,
          duration: 1,
          ease: "power2.inOut"
        },
        "-=0.4"
      )
      // .to(
      //   ".boxanimateSecStep4 .boxAnimateFourBtm.boxFourInner",
      //   {
      //     paddingBottom: isSmallScreen ? "30px" : "5vh"
      //   },
      //   "-=0.5"
      // )
      .to(
        ".boxAnimateFourBottomIn",
        {
          x: gap,
          duration: 1,
          ease: "power2.inOut"
        },
        "-=0.8"
      )
      .to(
        ".boxAnimateFourBtm,.boxAnimateFourTopIn",
        {
          yPercent: 0,
          duration: 1,
          x: isSmallScreen ? -60 : -120,
          scale: 0.8,
          ease: "power2.inOut"
        },
        "-=0.8"
      )
      .to(".flipcardBtnWrps", {
        opacity: 1,
        duration: 1
      });

    timeline.play();
    // Handle resize and orientation change
    const handleResize = () => {
      const newGap = initializeAnimation();
      // Update the x position in the timeline for boxAnimateFourBottomIn
      const boxAnimateFourBottomIn = document.querySelector(
        ".boxAnimateFourBottomIn"
      );
      if (boxAnimateFourBottomIn) {
        gsap.to(boxAnimateFourBottomIn, {
          x: newGap,
          ease: "power2.inOut"
        });
      }
    };
    // Add event listeners for resize and orientation change
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);
    const flipCardButton = document.querySelector(".replaybtnMain");
    const handleReplay = () => {
      timeline.kill();
      gap = initializeAnimation();
      timeline.play(0);
    };
    flipCardButton?.addEventListener("click", handleReplay);
    // Cleanup all event listeners
    return () => {
      flipCardButton?.removeEventListener("click", handleReplay);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      timeline.kill();
    };
  }, []);

  console.log("greetingCard======>>>>>>>>>>>>>>", cardTemplateDetails);

  return (
    // <CardDesignStyled>
    //   <Grid container>
    //     <Grid item>
    //       <Box className="flipCardDesignOtr">
    //         <Box className="flipCardDesign new">
    //           <Box className="flipcardBtnWrps npgapRt">
    //             <Button
    //               className="btnsecCardInnr flipcardBtn"
    //               onClick={handleFlip}
    //             >
    //               <i className="iconflip">
    //                 <FlipIcon />
    //               </i>{" "}
    //               Flip Card
    //             </Button>
    //             {!isEdit && (
    //               <Button
    //                 className="btnsecCardInnr flipcardBtn"
    //                 onClick={handleEdit}
    //               >
    //                 <i className="iconflip">
    //                   <EditIcon />
    //                 </i>{" "}
    //                 Edit Card
    //               </Button>
    //             )}
    //           </Box>

    //           <Box
    //             className={
    //               isFlipped
    //                 ? "cardDesignOuter new flipsectn flip"
    //                 : "cardDesignOuter new flipsectn"
    //             }
    //           >
    //             <Box className="frontcardDesign">
    //               <Box className="frontWrappHead">
    //                 <Box className="frontWrappHeadMain">
    //                   <FabricJSCanvas
    //                     className="sample_canvasWrapper"
    //                     onReady={onReady}
    //                   />
    //                 </Box>

    //                 <Box className="backWrappHeadMain">
    //                   <Box className="customisedMsgWrapr">
    //                     <Box className="customisedBackTxt customisedBackTxt_large">
    //                       <Typography
    //                         variant="body1"
    //                         sx={{
    //                           ...(userGivenGlobalMsgTextStyle
    //                             ? JSON.parse(userGivenGlobalMsgTextStyle)
    //                             : {}),
    //                           transition: "font-family 0.3s ease"
    //                         }}
    //                       >
    //                         {userGivenGlobalMsg ||
    //                           `Optional: Write your customized message here in a later step.`}
    //                       </Typography>
    //                     </Box>
    //                     <UploadWrapper
    //                       className="upload_div full textarea_wrap textarea_wrap_small"
    //                       sx={{
    //                         marginBottom: "0 !important",
    //                         height: "100%",
    //                         marginTop: "10px !important"
    //                       }}
    //                     >
    //                       <Box className="inner_textarea">
    //                         <Typography
    //                         // sx={{
    //                         //   ...(!!signature
    //                         //     ? { fontFamily: "Great Vibes" }
    //                         //     : {})
    //                         // }}
    //                         >
    //                           Add Signature
    //                         </Typography>
    //                       </Box>
    //                     </UploadWrapper>
    //                   </Box>
    //                 </Box>
    //               </Box>
    //             </Box>

    //             <Box className="backcardDesign">
    //               {!!envelopeImage && (
    //                 <img
    //                   className="custom_cardFrontsc"
    //                   src={`${`${process.env.NEXT_APP_BASE_URL}/uploads/envelope/${envelopeImage}`}`}
    //                   width={2403}
    //                   height={2484}
    //                   alt="no image"
    //                 />
    //               )}
    //               {!!linerImage && (
    //                 <img
    //                   className="custom_cardBack"
    //                   src={`${`${process.env.NEXT_APP_BASE_URL}/uploads/liner/${linerImage}`}`}
    //                   alt=""
    //                   width={1521}
    //                   height={1604}
    //                 />
    //               )}
    //             </Box>
    //           </Box>
    //         </Box>
    //       </Box>
    //     </Grid>
    //     <Grid item sx={{ display: "flex", alignItems: "center" }}>
    //       {isEdit && (
    //         <Box className="toolBox">
    //           <Stack direction="row" justifyContent="space-between" mb={2}>
    //             <Typography variant="h4">Adjust your photo</Typography>
    //             {!!userGivenImage && (
    //               <Button variant="text" onClick={resetImage}>
    //                 Reset
    //               </Button>
    //             )}
    //           </Stack>
    //           <Grid container spacing="10px">
    //             {!!userGivenImage && (
    //               <>
    //                 <Grid item xs={12} md={9}>
    //                   <Stack
    //                     spacing={2}
    //                     direction="row"
    //                     sx={{
    //                       alignItems: "center",
    //                       mb: 1,
    //                       height: "100%",
    //                       padding: "10px",
    //                       border: "1px solid #00191980",
    //                       borderRadius: "50px"
    //                     }}
    //                   >
    //                     <RemoveIcon />
    //                     <Slider
    //                       aria-label="Size"
    //                       value={userGivenScale}
    //                       //  valueLabelDisplay="auto"
    //                       onChange={(e, newValue) =>
    //                         // console.log("showwwww", newValue)
    //                         {
    //                           scaleImage(newValue);
    //                           setUserGivenScale(newValue);
    //                         }
    //                       }
    //                       min={scaleValue}
    //                       max={scaleValue >= 1 ? 10 : 1}
    //                       // max={1}
    //                       step={scaleValue >= 1 ? 0.1 : 0.00001}
    //                     />
    //                     {/* {userGivenScale} */}
    //                     <AddIcon />
    //                   </Stack>
    //                 </Grid>
    //                 <Grid item xs={12} md={3}>
    //                   <Button
    //                     sx={{
    //                       width: "100%",
    //                       borderRadius: "50px",
    //                       "&.MuiButtonBase-root": {
    //                         display: "flex",
    //                         flexDirection: "column",
    //                         alignItems: "center",
    //                         gap: "5px",
    //                         "&.MuiButton-startIcon": {
    //                           marginLeft: "0",
    //                           marginRight: "0"
    //                         }
    //                       }
    //                     }}
    //                     variant="outlined"
    //                     startIcon={<Forward30Icon />}
    //                     onClick={rotateImage}
    //                   >
    //                     <Typography>Rotate</Typography>
    //                   </Button>
    //                 </Grid>
    //               </>
    //             )}

    //             <Grid item xs={12} md={6}>
    //               <Button
    //                 sx={{
    //                   borderRadius: "50px",
    //                   "&.MuiButtonBase-root": {
    //                     display: "flex",
    //                     flexDirection: "column",
    //                     gap: "5px"
    //                   }
    //                 }}
    //                 component="label"
    //                 role={undefined}
    //                 variant="outlined"
    //                 tabIndex={-1}
    //                 startIcon={<CloudUploadIcon />}
    //               >
    //                 <Typography>Upload image</Typography>
    //                 <VisuallyHiddenInput
    //                   ref={inputRef}
    //                   type="file"
    //                   onChange={(event) => getUserGivenImage(event)}
    //                   // multiple
    //                 />
    //               </Button>
    //             </Grid>
    //             {!!userGivenImage && (
    //               <Grid item xs={12} md={6}>
    //                 <Button
    //                   sx={{
    //                     width: "100%",
    //                     borderRadius: "50px",
    //                     "&.MuiButtonBase-root": {
    //                       display: "flex",
    //                       flexDirection: "column",
    //                       gap: "5px"
    //                     }
    //                   }}
    //                   variant="outlined"
    //                   startIcon={<DeleteOutlineIcon />}
    //                   onClick={removeImage}
    //                 >
    //                   <Typography>Remove Current</Typography>
    //                 </Button>
    //               </Grid>
    //             )}

    //             {!!userGivenImage && (
    //               <Grid item xs={6}>
    //                 <Button
    //                   variant="contained"
    //                   sx={{ width: "100%" }}
    //                   onClick={saveUserGivenImageWithStyle}
    //                 >
    //                   Done
    //                 </Button>
    //               </Grid>
    //             )}
    //             <Grid item xs={6}>
    //               <Button
    //                 variant="outlined"
    //                 sx={{
    //                   width: "100%",
    //                   height: "100%",
    //                   borderRadius: "100px"
    //                 }}
    //                 onClick={cancelEditing}
    //               >
    //                 Cancel
    //               </Button>
    //             </Grid>
    //           </Grid>
    //         </Box>
    //       )}
    //     </Grid>
    //   </Grid>
    // </CardDesignStyled>

    <CardDesignStyled>
      <Grid container>
        <Grid item>
          <CardAnimStyled>
            <Box className="flipCardDesignOtr" sx={{ textAlign: "center" }}>
              <Box className="flipCardDesign singlepg new">
                <Box className="flipcardBtnWrps npgapRt replaybtn">
                  <Button
                    className="btnsecCardInnr flipcardBtn"
                    onClick={handleFlip}
                  >
                    <i className="iconflip">
                      <FlipIcon />
                    </i>{" "}
                    Flip Card
                  </Button>
                  <Button className="btnsecCardInnr replaybtnMain flipcardBtn">
                    <i className="iconflip">
                      <PlayIcon />
                    </i>{" "}
                    Replay
                  </Button>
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
                <Box className="boxanimateSec">
                  <Box className="boxanimateSecOtr">
                    <Box className="boxanimateSecStep2">
                      {!!envelopeImage && (
                        <CustomImagePreviewer
                          className="custom_cardFrontsc"
                          src={envelopeImage || ""}
                          width={2403}
                          height={2484}
                          page="card_envelope"
                          alt="no image envelope"
                        />
                      )}
                    </Box>
                    <Box className="stepWrapFlip">
                      <Box className="boxanimateSecStep1 stepperBannerCmn">
                        <Box className="boxCanvasSc">
                          {/* <Box className="canvas_easel fullwidth">
                      <FreezedEnvelopeFront />
                    </Box> */}
                          <Box className="boxCanvasScInner">
                            <CanvasCompStyled className="canvasEaselStyld">
                              <Box
                                className="canvas_easel"
                                sx={{ backgroundColor: color || "White" }}
                              >
                                <FreezedEnvelopeFront />
                              </Box>
                            </CanvasCompStyled>

                            {!!stampImage && (
                              <Box className="cab_sub_box">
                                <img
                                  src={`${`${process.env.NEXT_APP_BASE_URL}/uploads/stamp/${stampImage}`}`}
                                  alt=""
                                  width={82}
                                  height={52}
                                />
                              </Box>
                            )}
                          </Box>
                        </Box>
                        {/* <FreezedEnvelopeFront/> */}
                      </Box>

                      <Box className="boxanimateSecStep3">
                        {!!sealImage && (
                          <CustomImagePreviewer
                            className="custom_cardFrontsc seal_image"
                            src={sealImage || ""}
                            width={2403}
                            height={2484}
                            page="card_seal"
                            alt="no image envelope"
                          />
                        )}
                        <Box className="boxStepthreeTop">
                          {!!envelopeImage && (
                            <CustomImagePreviewer
                              className="custom_cardFrontsc"
                              src={envelopeImage || ""}
                              width={2403}
                              height={2484}
                              page="card_envelope"
                              alt="no image envelope"
                            />
                          )}
                        </Box>
                        <Box className="boxStepthreeBtm">
                          {!!envelopeImage && (
                            <CustomImagePreviewer
                              className="custom_cardFrontsc"
                              src={envelopeImage || ""}
                              width={2403}
                              height={2484}
                              page="card_envelope"
                              alt="no image envelope"
                            />
                          )}
                        </Box>
                      </Box>
                    </Box>
                    <Box className="boxanimateSecStep4">
                      <Box className="boxAnimateFourTop boxFourInner">
                        <Box className="boxAnimateFourTopIn">
                          {!!envelopeImage && (
                            <CustomImagePreviewer
                              className="custom_cardFrontsc"
                              src={envelopeImage || ""}
                              width={2403}
                              height={2484}
                              page="card_envelope"
                              alt="no image envelope"
                            />
                          )}
                        </Box>
                        <Box className="boxAnimateFourBottomIn">
                          <Box
                            className={
                              isFlipped
                                ? "boxAnimateFourBottomInMain flipped"
                                : "boxAnimateFourBottomInMain"
                            }
                          >
                            <Box className="boxAnimateFourBottomInFront">
                              <FabricJSCanvas
                                className="sample_canvasWrapper sample_canvasWrapperGlbl"
                                onReady={onReady}
                              />
                            </Box>
                            <Box className="boxAnimateFourBottomInBack">
                              {/* <Box className="customisedBackTxt">
                              <Typography variant="body1" sx={textStyle}>
                                {message ||
                                  `Optional: Write your customized message here in a later step.`}
                              </Typography>
                            </Box> */}
                              <Box className="backWrappHeadMain">
                                <Box className="customisedMsgWrapr">
                                  <Box className="customisedBackTxt customisedBackTxt_large">
                                    <Typography
                                      variant="body1"
                                      sx={{
                                        ...(userGivenGlobalMsgTextStyle
                                          ? JSON.parse(
                                              userGivenGlobalMsgTextStyle
                                            )
                                          : {}),
                                        transition: "font-family 0.3s ease"
                                      }}
                                    >
                                      {userGivenGlobalMsg ||
                                        `Optional: Write your customized message here in a later step.`}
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
                                </Box>
                              </Box>
                            </Box>
                          </Box>
                        </Box>
                      </Box>
                      <Box className="boxAnimateFourBtm boxFourInner">
                        {!!envelopeImage && (
                          <CustomImagePreviewer
                            className="custom_cardFrontsc"
                            src={envelopeImage || ""}
                            width={2403}
                            height={2484}
                            page="card_envelope"
                            alt="no image envelope"
                          />
                        )}
                        {!!linerImage && (
                          <CustomImagePreviewer
                            className="animateFourLayer"
                            src={linerImage || ""}
                            width={2000}
                            height={2000}
                            page="card_liner"
                            alt="no image envelope"
                          />
                        )}
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          </CardAnimStyled>
        </Grid>

        {isEdit && (
          <Grid
            item
            sx={{ display: "flex", alignItems: "center" }}
            className="editGridItemSc"
          >
            <Box className="toolBox">
              <Stack direction="row" justifyContent="space-between" mb={2}>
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
                    <Grid item xs={12} md={9}>
                      <Stack
                        spacing={2}
                        direction="row"
                        sx={{
                          alignItems: "center",
                          mb: 1,
                          height: "100%",
                          padding: "10px",
                          border: "1px solid #00191980",
                          borderRadius: "50px"
                        }}
                        className="cmnStackSlider"
                      >
                        <RemoveIcon
                          onClick={() => {
                            if (userGivenScale > 0) {
                              scaleImage(userGivenScale - 0.1);
                              setUserGivenScale(userGivenScale - 0.1);
                            }
                          }}
                          sx={{ cursor: "pointer" }}
                        />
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
                        <AddIcon
                          onClick={() => {
                            if (userGivenScale < 10) {
                              scaleImage(userGivenScale + 0.1);
                              setUserGivenScale(userGivenScale + 0.1);
                            }
                          }}
                          sx={{ cursor: "pointer" }}
                        />
                      </Stack>
                    </Grid>
                    <Grid item xs={12} md={3}>
                      <Button
                        sx={{
                          width: "100%",
                          borderRadius: "50px",
                          "&.MuiButtonBase-root": {
                            display: "flex",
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
                        className="rotateBtnSc"
                      >
                        <Typography>Rotate</Typography>
                      </Button>
                    </Grid>
                  </>
                )}

                <Grid item xs={12} md={6}>
                  <Button
                    className="uploadBtnMn"
                    sx={{
                      borderRadius: "50px",
                      "&.MuiButtonBase-root": {
                        display: "flex",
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
                  <Grid item xs={12} md={6}>
                    <Button
                      variant="contained"
                      sx={{ width: "100%" }}
                      onClick={saveUserGivenImageWithStyle}
                    >
                      Done
                    </Button>
                  </Grid>
                )}
                <Grid item xs={12} md={6}>
                  <Button
                    variant="outlined"
                    sx={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "120px"
                    }}
                    onClick={cancelEditing}
                    className="cancelBtnMn"
                  >
                    Cancel
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        )}
      </Grid>
    </CardDesignStyled>
  );
};

export default memo(GroupGreetingUploadYourOwnVarientOverview);
