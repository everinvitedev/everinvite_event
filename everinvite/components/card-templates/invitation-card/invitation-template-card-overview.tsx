import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { Box, Button, CircularProgress } from "@mui/material";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
// import Image from "next/image";
import { memo, useEffect, useMemo, useState } from "react";

import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { useDebounce } from "@/hooks/utils/useDebounce";
import {
  setActiveCardCustomizationStep,
  setActiveCardStep,
  setCardTemplateDetails,
  setIsLoginModalOpen
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { Stack, useMediaQuery } from "@mui/system";
import { useRouter } from "next/router";
import { isMobile } from "react-device-detect";
import { useDispatch } from "react-redux";
// import TextEditor from "./text-editor";
import CustomImagePreviewer from "@/components/custom-image-previewer";
import { getCookie } from "@/lib/functions/storage.lib";
import { CanvasCompStyled } from "@/styles/StyledComponents/CanvasCompStyled";
import { CardAnimStyled } from "@/styles/StyledComponents/CardAnimStyled";
import PlayIcon from "@/ui/Icons/PlayIcon";
import gsap from "gsap";
import { toast } from "sonner";
import FreezedEnvelopeFront from "../common/components/freezed-envelope-front";
import TextEditor from "./text-editor";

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
// const fontsList = [
//   "Arial",
//   "Dancing Script",
//   "Great Vibes",
//   "Allura",
//   "Pacifico",
//   "Lobster",
//   "Sacramento",
//   "Playfair Display",
//   "Cormorant Garamond",
//   "Crimson Pro",
//   "Merriweather",
//   "Libre Baskerville",
//   "Poppins",
//   "Raleway",
//   "Lato",
//   "Quicksand",
//   "Montserrat",
//   "Roboto Slab",
//   "Amatic SC",
//   "Bangers",
//   "Cookie",
//   "Caveat",
//   "Patrick Hand",
//   "Shadows Into Light",
//   "Indie Flower",
//   "Alex Brush",
//   "Satisfy"
// ];

const InvitationTemplateCardOverview = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );
  const { editor, onReady, selectedObjects }: any = useFabricJSEditor();

  const [loadedFonts, setLoadedFonts] = useState<string[]>([]);
  const [key, setKey] = useState(true);
  const [editorText, editorTextUpdate] = useState(true);
  const [isSelectLoading, setIsSelectLoading] = useState(false);
  const [isTemplateDetailsApiCalled, setIsTemplateDetailsApiCalled] =
    useState(false);

  const [userSelectedObject, setUserSelectedObject] = useState<any>({
    isSelected: false,
    id: "",
    text: "",
    fontStyle: "",
    fontSize: "",
    fontFamily: "Arial",
    fill: "",
    textAlign: "",
    charSpacing: "",
    lineHeight: ""
  });

  const [updatedFontSize, setUpdatedFontSize] = useState(0);
  const debounceValue = useDebounce(updatedFontSize, 1000);

  const invitationCross = () => {
    editorTextUpdate(false);
  };

  const handleTextEditor = (fieldName: string, fieldValue: any) => {
    console.log(
      "showwwwwwwwwwwwwwww",
      fieldName,
      fieldValue,
      editor.canvas.getActiveObject()?.type
    );

    if (editor) {
      const activeObject = editor.canvas.getActiveObject();
      const userSelectedTextObject = JSON.stringify(activeObject || {});
      if (
        activeObject &&
        // activeObject.type === "i-text" &&
        activeObject.type === "text" &&
        fieldName
      ) {
        // activeObject.set(fieldName, fieldValue);
        // setUserSelectedObject({
        //   ...userSelectedObject,
        //   [fieldName]: fieldValue
        // });

        if (fieldName == "textDimension") {
          activeObject.set("charSpacing", 1);
          activeObject.set("lineHeight", 1);
          setUserSelectedObject({
            ...userSelectedObject,
            charSpacing: 1,
            lineHeight: 1
          });
        } else {
          activeObject.set(fieldName, fieldValue);
          setUserSelectedObject({
            ...userSelectedObject,
            [fieldName]: fieldValue
          });
        }

        editor.canvas.renderAll(); // Re-render the canvas

        const updatedPayload = cardTemplateDetails?.card_text?.map(
          (_textObj: any) => {
            // if (JSON.stringify(_textObj || {}) == userSelectedTextObject) {
            if (
              // _textObj?.text == activeObject?.text &&
              _textObj?.top == activeObject?.top.toFixed(2) &&
              _textObj?.left == activeObject?.left.toFixed(2)
            ) {
              console.log("enter if");

              return { ..._textObj, [fieldName]: fieldValue };
            } else {
              console.log("enter else");
              return _textObj;
            }
            // JSON.stringify(_textObj || {}) == userSelectedTextObject
            //   ? { ..._textObj, [fieldName]: fieldValue }
            //   : _textObj;
          }
        );

        console.log(
          "updatedPayload===========================================",
          updatedPayload?.map((_i: any) => _i[fieldName]),
          { [fieldName]: fieldValue }
        );

        dispatch(
          setCardTemplateDetails({
            ...cardTemplateDetails,
            card_text: updatedPayload
          })
        );
      }
    }
  };

  const handleTextScaling = (activeObject: fabric.Text) => {
    const originalFontSize = activeObject.fontSize || 1;
    const scaleX = activeObject.scaleX || 1;
    const scaleY = activeObject.scaleY || 1;

    // Calculate the updated font size based on scaling
    const updatedFontSize = originalFontSize * Math.max(scaleX, scaleY);

    console.log(
      "Updated Font Size:",
      originalFontSize,
      updatedFontSize,
      scaleX,
      scaleY
    );
    setUpdatedFontSize(updatedFontSize);
    setUserSelectedObject({
      ...userSelectedObject,
      fontSize: Math.round(updatedFontSize)
    });
  };

  const nextSectionNavigateHandler = () => {
    const token = getCookie("everInvite_token");
    if (!token) {
      dispatch(setIsLoginModalOpen(true));
      return false;
    }
    if (!cardTemplateDetails?.templateCardfile) {
      toast.error("Please upload your card.");
      return false;
    }
    isMobile
      ? dispatch(setActiveCardStep({ name: "event_details", step: 1 }))
      : dispatch(setActiveCardCustomizationStep("card-envelope"));
  };
  const {
    envelopeId,
    envelopeColor,
    envelopeImage,
    sealId,
    sealImage,
    linerId,
    linerImage,
    stampImage
  } = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.envelope &&
      Object.keys(cardTemplateDetails?.envelope || {})?.length > 0
    ) {
      const {
        id: envelopeId,
        color: envelopeColor,
        image: envelopeImage,
        seal,
        liner,
        stamp
      } = cardTemplateDetails?.envelope || {};
      const { _id: sealId, image: sealImage } = seal || {};
      const { _id: linerId, image: linerImage } = liner || {};
      const { image: stampImage } = stamp || {};
      return {
        envelopeId,
        envelopeColor,
        envelopeImage,
        sealId,
        sealImage,
        linerId,
        linerImage,
        stampImage
      };
    } else {
      return {
        envelopeId: "",
        envelopeColor: "",
        envelopeImage: "",
        sealId: "",
        sealImage: "",
        linerId: "",
        linerImage: "",
        stampImage: ""
      };
    }
  }, [cardTemplateDetails]);

  const renderAppliedFontsInTransparent = useMemo(() => {
    const cardTextArray =
      !!cardTemplateDetails &&
      cardTemplateDetails?.card_text &&
      cardTemplateDetails?.card_text?.length > 0
        ? cardTemplateDetails?.card_text
        : [];
    if (cardTextArray?.length > 0) {
      const getFontList = Array.from(
        new Set(cardTextArray?.map((_textObj: any) => _textObj?.fontFamily))
      );
      return (
        <div style={{ position: "relative", zIndex: -99 }}>
          <span
            style={{
              fontFamily: "Arial",
              transition: "font-family 0.3s ease",
              fontSize: "1px",
              opacity: 0
            }}
          >
            Arial
          </span>
          {!!getFontList &&
            getFontList?.length > 0 &&
            getFontList?.map((_i: any) => (
              <span
                style={{
                  fontFamily: _i,
                  transition: "font-family 0.3s ease",
                  fontSize: "1px",
                  opacity: 0
                }}
              >
                {_i}
              </span>
            ))}
        </div>
      );
    }
  }, [cardTemplateDetails]);

  useEffect(() => {
    const cardTextArray =
      !!cardTemplateDetails &&
      cardTemplateDetails?.card_text &&
      cardTemplateDetails?.card_text?.length > 0
        ? cardTemplateDetails?.card_text
        : [];
    const getFontList = Array.from(
      new Set(cardTextArray?.map((_textObj: any) => _textObj?.fontFamily))
    );

    const areAllElementsPresent =
      getFontList?.length > 0 && loadedFonts?.length > 0
        ? getFontList.every((element: any) => loadedFonts.includes(element))
        : true;

    console.log(
      "areAllElementsPresent------------------->",
      areAllElementsPresent,
      getFontList?.length > 0,
      loadedFonts?.length > 0
    );

    if (editor && fabric && areAllElementsPresent) {
      const { canvas } = editor;

      // Ensure canvas is ready and objects are selectable
      canvas.setHeight(750);
      canvas.setWidth(580);

      // Load and set background image (same as before)
      if (cardTemplateDetails?.templateCardfileType == "image") {
        fabric.Image.fromURL(
          `${process.env.NEXT_APP_BASE_URL}/uploads/card_template/${cardTemplateDetails?.templateCardfile}`,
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

      // Add text objects
      if (isTemplateDetailsApiCalled) {
        !!cardTemplateDetails?.card_text &&
          cardTemplateDetails?.card_text?.length > 0 &&
          cardTemplateDetails?.card_text.forEach((textObj: any, index: any) => {
            const text =
              textObj.text && typeof textObj.text === "string"
                ? textObj.text
                : "";

            const fabricText = new fabric.Text(text, {
              left: textObj.left || 0,
              top: textObj.top || 0,
              fill: textObj.fill || "#000000",
              angle: textObj.angle || 0,
              fontFamily: textObj.fontFamily || "Arial",
              fontSize: textObj.fontSize || 16,
              fontWeight: textObj.fontWeight || "normal",
              textAlign: textObj.textAlign || "left",
              fontStyle: textObj.fontStyle || "normal",
              charSpacing: textObj.charSpacing || 0,
              lineHeight: textObj.lineHeight || 0,
              cornerColor: "red",
              cornerSize: 10,
              hasRotatingPoint: true, // Enable rotation functionality
              lockRotation: false, // Allow rotation
              rotatingPointOffset: 0,
              borderColor: "transparent", // Make the border invisible
              padding: 0, // Remove padding
              hasControls: true // Enable other controls
            }) as fabric.Text & { id?: string };

            fabricText.id = textObj?._id || "nooooooooooooooooooooooo"; // Add the id property
            fabricText.selectable = true; // Add the id property

            fabricText._controlsVisibility = {
              tl: true,
              tr: true,
              br: true,
              bl: true,
              ml: false,
              mt: false,
              mr: false,
              mb: false,
              mtr: true
            };

            fabricText.controls.mtr.visible = true;

            const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1ZM20 4h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z"></path><path d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0ZM15 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z"></path></svg>`;
            const svgDataUrl = `data:image/svg+xml,${encodeURIComponent(
              svgIcon
            )}`;
            const deleteImg = document.createElement("img");
            deleteImg.src = svgDataUrl;

            const renderIcon = (
              ctx: any,
              left: any,
              top: any,
              _styleOverride: any,
              fabricObject: any
            ) => {
              const size = 32; // Set the size of the icon here
              ctx.save();
              ctx.translate(left, top);
              ctx.rotate(fabric.util.degreesToRadians(fabricObject.angle));
              ctx.drawImage(deleteImg, -size / 2, -size / 2, size, size);
              ctx.restore();
            };

            fabricText.controls.deleteControl = new fabric.Control({
              x: 0,
              y: 0.5,
              offsetY: 30,
              cursorStyle: "pointer",
              mouseUpHandler: (eventData, transform) => {
                const { target } = transform;
                if (target) {
                  editor.canvas.remove(target);
                  editor.canvas.renderAll();
                }
                return true;
              },
              render: renderIcon
            });

            fabricText.controls.mtr.render = function (
              ctx: any,
              left: any,
              top: any,
              fabricObject: any
            ) {
              // Custom icon (SVG in data URL form)
              const svgIcon = `
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="24" height="24">
                <path d="m485.9 246.6-.6.1c-16.6 2.7-32.4-8.4-35.4-24.9-18.8-102.7-117.3-170.7-220-151.9-46.1 8.4-87.4 33.7-115.9 70.8l38.4 38.4c5.8 5.8 5.8 15.2 0 21-2.2 2.3-5.2 3.7-8.3 4.2l-127 19.2C9 224.8 1.4 219.2.2 211c-.2-1.4-.2-2.9 0-4.4L19 79.3c1.2-8.1 8.7-13.7 16.9-12.5 3.2.5 6.1 1.9 8.3 4.2l25.1 25.1c5-6 10.3-11.9 15.9-17.5C132.4 31.1 196.7 4.5 263.6 4.7 384.9 4.7 489 91 511.5 210.2c3.2 16.9-7.9 33.1-24.8 36.3-.3 0-.5.1-.8.1zM504.6 330.6l-19.2 127.1c-1.2 8.1-8.8 13.7-16.9 12.5-3.1-.5-6-1.9-8.3-4.2l-24.6-24.6C332.8 535.3 173.3 528 79.3 425.2 51.8 395 31.9 358.6 21.6 319c-4.3-16.6 5.6-33.6 22.2-37.9 1.7-.4 3.4-.7 5.1-.9.9-.1 1.9-.1 2.8-.1 14.2 0 26.7 9.7 30.1 23.5 8 31.8 24.7 60.5 49.6 85.5 70.9 70.8 184.7 74.2 259.8 7.9L352 357.7c-5.8-5.8-5.8-15.2 0-21 2.3-2.3 5.2-3.7 8.3-4.2l127.4-18.8c8.1-1.2 15.7 4.4 16.8 12.6.3 1.4.3 2.8.1 4.3z" fill="#000000" />
              </svg>
            `;

              const svgDataUrl = `data:image/svg+xml,${encodeURIComponent(
                svgIcon
              )}`;

              const deleteImg = document.createElement("img");
              deleteImg.src = svgDataUrl;

              const size = 32; // Set the size of the icon here
              ctx.save();
              ctx.translate(left, top);
              ctx.rotate(fabric.util.degreesToRadians(fabricObject.angle));
              ctx.drawImage(deleteImg, -size / 2, -size / 2, size, size);
              ctx.restore();
            };

            fabricText.controls.copyControl = new fabric.Control({
              x: 0,
              y: 0.5,
              offsetY: 30,
              offsetX: 30,
              cursorStyle: "pointer",
              mouseUpHandler: (eventData, transform) => {
                const target = transform.target as fabric.Text;
                if (target) {
                  // Create a deep clone using toObject and fromObject with a callback
                  const serializedObject = target.toObject();
                  fabric.Text.fromObject(
                    serializedObject,
                    (clonedText: any) => {
                      clonedText.set({
                        left: target.left! + 20, // Offset new object position
                        top: target.top! + 20,
                        cornerColor: "red",
                        cornerSize: 10,
                        borderColor: "transparent"
                      });

                      clonedText._controlsVisibility = {
                        tl: true,
                        tr: true,
                        br: true,
                        bl: true,
                        ml: false,
                        mt: false,
                        mr: false,
                        mb: false,
                        mtr: true
                      };

                      canvas.add(clonedText);
                      canvas.setActiveObject(clonedText);
                      canvas.renderAll();
                    }
                  );
                }
                return true;
              },
              render(ctx, left, top, fabricObject) {
                const size = 28;

                // Define the SVG icon
                const copySvg = `<svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink" width="512" height="512" x="0" y="0" viewBox="0 0 210.107 210.107" style="enable-background:new 0 0 512 512" xml:space="preserve"><g><path d="M168.506 0H80.235C67.413 0 56.981 10.432 56.981 23.254v2.854h-15.38c-12.822 0-23.254 10.432-23.254 23.254v137.492c0 12.822 10.432 23.254 23.254 23.254h88.271c12.822 0 23.253-10.432 23.253-23.254V184h15.38c12.822 0 23.254-10.432 23.254-23.254V23.254C191.76 10.432 181.328 0 168.506 0zm-30.38 186.854c0 4.551-3.703 8.254-8.253 8.254H41.601c-4.551 0-8.254-3.703-8.254-8.254V49.361c0-4.551 3.703-8.254 8.254-8.254h88.271c4.551 0 8.253 3.703 8.253 8.254v137.493zm38.634-26.108c0 4.551-3.703 8.254-8.254 8.254h-15.38V49.361c0-12.822-10.432-23.254-23.253-23.254H71.981v-2.854c0-4.551 3.703-8.254 8.254-8.254h88.271c4.551 0 8.254 3.703 8.254 8.254v137.493z" fill="#1d1d1b"/></g></svg>`;

                const copySvgDataUrl = `data:image/svg+xml,${encodeURIComponent(
                  copySvg
                )}`;
                const control = this as any; // extend control safely for custom property

                // Create and cache image on first render
                if (!control.copyIcon) {
                  const img = new Image();
                  img.src = copySvgDataUrl;
                  img.onload = () => {
                    fabricObject?.canvas?.requestRenderAll();
                  };
                  control.copyIcon = img;
                }

                ctx.save();
                ctx.translate(left, top);
                ctx.rotate(
                  fabric.util.degreesToRadians(fabricObject.angle || 0)
                );

                // Only draw if image is loaded
                if (control.copyIcon.complete) {
                  ctx.drawImage(
                    control.copyIcon,
                    -size / 2,
                    -size / 2,
                    size,
                    size
                  );
                }

                ctx.restore();
              }
            });

            fabricText.controls.mtr.cursorStyle = "grab";

            canvas.add(fabricText);
            if (index == 0) {
              canvas.setActiveObject(fabricText);
            }
            canvas.renderAll(); // Ensure the canvas re-renders

            // setHasAnyText(false); // Prevent adding text multiple times
          });
        setIsTemplateDetailsApiCalled(false);
      }

      canvas.on("object:scaling", (e: any) => {
        const activeObject = e.target;

        console.log("calling------------->");

        // Check if the active object is a text object
        if (activeObject && activeObject.type === "text") {
          handleTextScaling(activeObject);
        }
      });
    }
  }, [
    editor,
    fabric,
    cardTemplateDetails,
    isTemplateDetailsApiCalled,
    loadedFonts
  ]);

  useEffect(() => {
    if (!!selectedObjects && selectedObjects?.length > 0) {
      setIsSelectLoading(true);
    } else {
      // setIsSelectLoading(false);
      setTimeout(() => setIsSelectLoading(false), 300);
      setUserSelectedObject({
        ...userSelectedObject,
        isSelected: false
      });
    }
  }, [selectedObjects]);

  useEffect(() => {
    if (isSelectLoading) {
      const {
        id,
        text,
        fontFamily,
        fontStyle,
        fontSize,
        fill,
        textAlign,
        charSpacing,
        lineHeight
      } = selectedObjects[0] || {};
      setUserSelectedObject({
        id,
        isSelected: true,
        text,
        fontStyle,
        fontSize,
        fontFamily,
        fill,
        textAlign,
        charSpacing,
        lineHeight
      });
      setKey(!key);
      editorTextUpdate(true);
      setUpdatedFontSize(fontSize);
      // setUserGivenColor(fill);
      console.log("selectedObjects", charSpacing);
      // if (!!selectedObjects && selectedObjects?.length > 0) {
      //   setIsSelectLoading(false);
      // } else {
      //   setTimeout(() => setIsSelectLoading(false), 1000);
      // }
      setTimeout(() => setIsSelectLoading(false), 300);
    }
  }, [isSelectLoading]);

  useEffect(() => {
    if (
      !!debounceValue &&
      !!selectedObjects &&
      selectedObjects?.length > 0 &&
      editor &&
      fabric
    ) {
      const activeObject = editor.canvas.getActiveObject();
      if (activeObject && activeObject.type === "text") {
        activeObject.set({ fontSize: debounceValue, scaleX: 1, scaleY: 1 });
        editor.canvas.renderAll();
      }
    }
  }, [debounceValue]);

  useEffect(() => {
    if (!isTemplateDetailsApiCalled) {
      setIsTemplateDetailsApiCalled(true);
    }
  }, []);

  useEffect(() => {
    if (!editor || !fabric) {
      return;
    }

    // const updateStickerPositions = () => {
    //   console.log("called inside", editor.canvas.toJSON().objects);
    //   const canvasJSON = editor.canvas.toJSON();
    //   console.log(
    //     "@ payload text ",
    //     JSON.stringify(cardTemplateDetails?.card_text) !==
    //       JSON.stringify(canvasJSON.objects)
    //   );

    //   if (
    //     !!canvasJSON?.objects &&
    //     // canvasJSON?.objects?.length > 0 &&
    //     JSON.stringify(cardTemplateDetails?.card_text) !==
    //       JSON.stringify(canvasJSON.objects)
    //   ) {
    //     dispatch(
    //       setCardTemplateDetails({
    //         ...cardTemplateDetails,
    //         card_text: canvasJSON.objects
    //       })
    //     );
    //   }
    // };

    const updateStickerPositions = (e: fabric.IEvent) => {
      const target = e.target as fabric.Textbox | fabric.Text;

      if (target && "fontSize" in target) {
        const { scaleX = 1, scaleY = 1, fontSize = 16 } = target;
        const wasScaled = scaleX !== 1 || scaleY !== 1;

        if (wasScaled) {
          // Calculate average scale and update fontSize
          const averageScale = (scaleX + scaleY) / 2;
          const newFontSize = fontSize * averageScale;

          console.log(`@@ Scaling detected - New fontSize: ${newFontSize}`);

          // Apply updated fontSize and reset scale
          target.set({
            fontSize: newFontSize,
            scaleX: 1,
            scaleY: 1
          });

          target.setCoords();
          editor.canvas.requestRenderAll();
        }
      }

      // Update Redux if canvas has changed
      const canvasJSON = editor.canvas.toJSON();

      if (
        !!canvasJSON?.objects &&
        JSON.stringify(cardTemplateDetails?.card_text) !==
          JSON.stringify(canvasJSON.objects)
      ) {
        dispatch(
          setCardTemplateDetails({
            ...cardTemplateDetails,
            card_text: canvasJSON.objects
          })
        );
      }
    };

    // Add event listeners for changes to the canvas
    editor.canvas.on("object:modified", updateStickerPositions);
    editor.canvas.on("object:added", updateStickerPositions);
    editor.canvas.on("object:removed", updateStickerPositions);

    // Cleanup listeners on unmount or when dependencies change
    return () => {
      editor.canvas.off("object:modified", updateStickerPositions);
      editor.canvas.off("object:added", updateStickerPositions);
      editor.canvas.off("object:removed", updateStickerPositions);
    };
  }, [editor, fabric, cardTemplateDetails?.card_text, dispatch]);

  useEffect(() => {
    // Wait for the document fonts to be ready
    document.fonts.ready
      .then(() => {
        const successfullyLoadedFonts = fontsList.filter((font) =>
          document.fonts.check(`1em ${font}`)
        );
        setLoadedFonts(successfullyLoadedFonts);
      })
      .catch((error) => {
        console.error("An error occurred while loading fonts:", error);
        setLoadedFonts(["Arial"]);
      });
  }, [cardTemplateDetails?.card_text]);

  const isSmallScreen = useMediaQuery("(max-width: 899px)");

  useEffect(() => {
    // Store the original window dimensions and gap
    const originalState = {
      width: window.innerWidth,
      height: window.innerHeight,
      gap: 0
    };

    const initializeAnimation = () => {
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

        // Store the initial gap only once
        if (originalState.gap === 0) {
          originalState.gap = gap;
        }
      }

      // Always return the current calculated gap
      return gap;
    };

    // Initialize and get the original gap
    const initialGap = initializeAnimation();

    console.log("Initial gap:", initialGap);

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
          zIndex: 1,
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
          x: originalState.gap, // Use the original gap value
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
      requestAnimationFrame(() => {
        const boxAnimateFourBottomIn = document.querySelector(
          ".boxAnimateFourBottomIn"
        );

        if (boxAnimateFourBottomIn) {
          // Check if we're back to original dimensions (within a small tolerance)
          if (
            Math.abs(window.innerWidth - originalState.width) < 10 &&
            Math.abs(window.innerHeight - originalState.height) < 10
          ) {
            // Use the original gap when returning to original dimensions
            gsap.to(boxAnimateFourBottomIn, {
              x: originalState.gap,
              ease: "power2.inOut",
              duration: 0.3
            });
          } else {
            // For different dimensions, scale proportionally
            const widthRatio = window.innerWidth / originalState.width;
            const scaledGap = originalState.gap * widthRatio;

            gsap.to(boxAnimateFourBottomIn, {
              x: scaledGap,
              ease: "power2.inOut",
              duration: 0.3
            });
          }
        }
      });
    };

    // Add event listeners for resize and orientation change
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    const flipCardButton = document.querySelector(".replaybtnMain");

    const handleReplay = () => {
      timeline.kill();
      // For replay, we use the original gap value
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

  console.log(
    "cardTemplateDetails-----------------",
    cardTemplateDetails?.card_text
  );

  return (
    // <Stack direction="row" sx={{ position: "relative", flexGrow: "1" }}>
    //   {!!isSelectLoading && (
    //     <Stack spacing={2} className="loaderSaving">
    //       <CircularProgress size="30px" />
    //       Loading...
    //     </Stack>
    //   )}
    //   {renderAppliedFontsInTransparent}
    //   <Stack className="flipCardSecRtt">
    //     <Box className="flipCardSecRttInr">
    //       <CardDesignStyled>
    //         <Box className="flipCardDesignOtr">
    //           <Box className="flipCardDesign">
    //             <Box className="cardDesignOuter">
    //               <Box
    //                 className="frontcardDesign"
    //                 sx={{ position: "relative" }}
    //               >
    //                 <Box className="frontWrappHead">
    //                   <Box className="frontWrappHeadMain">
    //                     <FabricJSCanvas
    //                       className="sample-canvas"
    //                       onReady={onReady}
    //                     />
    //                     {cardTemplateDetails?.templateCardfileType ==
    //                       "video" && (
    //                       <Box className="customVideoFloat">
    //                         <CustomVideoPreviewer
    //                           src={cardTemplateDetails?.templateCardfile || ""}
    //                           width={2423}
    //                           height={2600}
    //                           page="categorical_pages"
    //                         />
    //                       </Box>
    //                     )}
    //                   </Box>
    //                 </Box>
    //               </Box>
    //               <Box className="backcardDesign">
    //                 {envelopeImage && (
    //                   <img
    //                     src={
    //                       process.env.NEXT_APP_BASE_URL +
    //                       "/uploads/envelope/" +
    //                       envelopeImage
    //                     }
    //                     width={2403}
    //                     height={2484}
    //                     alt="no image"
    //                   />
    //                 )}
    //                 {linerImage && (
    //                   <img
    //                     className="custom_cardBack"
    //                     src={
    //                       process.env.NEXT_APP_BASE_URL +
    //                       "/uploads/liner/" +
    //                       linerImage
    //                     }
    //                     alt=""
    //                     width={1521}
    //                     height={1604}
    //                   />
    //                 )}
    //               </Box>
    //             </Box>
    //           </Box>
    //         </Box>
    //       </CardDesignStyled>
    //     </Box>
    //     <TextEditor
    //       key={key}
    //       userSelectedObject={userSelectedObject}
    //       editorText={editorText}
    //       invitationCross={invitationCross}
    //       handleTextEditor={handleTextEditor}
    //     />
    //   </Stack>
    // </Stack>

    <Stack direction="row" sx={{ position: "relative", flexGrow: "1" }}>
      {!!isSelectLoading && (
        <Stack spacing={2} className="loaderSaving">
          <CircularProgress size="30px" />
          Loading...
        </Stack>
      )}
      {renderAppliedFontsInTransparent}
      <Stack className="flipCardSecRtt">
        <Box className="flipCardSecRttInr">
          <CardDesignStyled>
            <CardAnimStyled>
              <Box className="flipCardDesignOtr" sx={{ textAlign: "center" }}>
                <Box className="flipCardDesign singlepg new">
                  <Box className="flipcardBtnWrps npgapRt replaybtn">
                    {/* <Button
                className="btnsecCardInnr flipcardBtn"
                onClick={handleFlip}
              >
                <i className="iconflip">
                  <FlipIcon />
                </i>{" "}
                Flip Card
              </Button> */}
                    <Button className="btnsecCardInnr replaybtnMain flipcardBtn">
                      <i className="iconflip">
                        <PlayIcon />
                      </i>{" "}
                      Replay
                    </Button>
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
                              <CanvasCompStyled className="canvasEaselStyld canvas">
                                <Box
                                  className="canvas_easel"
                                  sx={{
                                    backgroundColor: envelopeColor || "White"
                                  }}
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
                          <Box
                            className="boxAnimateFourBottomIn"
                            sx={{ zIndex: 999 }}
                          >
                            <Box className="boxAnimateFourBottomInMain">
                              <Box className="boxAnimateFourBottomInFront">
                                <FabricJSCanvas
                                  className="sample-canvas sample_canvasWrapperGlbl"
                                  onReady={onReady}
                                />
                                {cardTemplateDetails?.templateCardfileType ==
                                  "video" && (
                                  <Box className="customVideoFloat">
                                    <CustomVideoPreviewer
                                      src={
                                        cardTemplateDetails?.templateCardfile ||
                                        ""
                                      }
                                      width={2423}
                                      height={2600}
                                      page="categorical_pages"
                                    />
                                  </Box>
                                )}
                              </Box>
                              <Box className="boxAnimateFourBottomInBack">
                                <Box className="customisedBackTxt">
                                  {/* <Typography variant="body1" sx={textStyle}>
                              {message ||
                                `Optional: Write your customized message here in a later
                        step.`}
                            </Typography> */}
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
          </CardDesignStyled>
        </Box>
        <TextEditor
          key={key}
          userSelectedObject={userSelectedObject}
          editorText={editorText}
          invitationCross={invitationCross}
          handleTextEditor={handleTextEditor}
        />
      </Stack>
    </Stack>
  );
};

export default memo(InvitationTemplateCardOverview);
