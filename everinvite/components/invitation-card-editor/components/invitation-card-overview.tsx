import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { Box, Button, CircularProgress } from "@mui/material";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
// import Image from "next/image";
import { memo, useEffect, useMemo, useState } from "react";

import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { useDebounce } from "@/hooks/utils/useDebounce";
import { getCookie } from "@/lib/functions/storage.lib";
import {
  setActiveCustomizationStep,
  setActiveInvitaionCardModule,
  setInvitationCardDetails,
  setIsLoginModalOpen
} from "@/reduxtoolkit/slices/invitationCardSlice";
import { ButtonStack } from "@/styles/StyledComponents/AddRecipientsStyled";
import { Stack } from "@mui/system";
import { useRouter } from "next/router";
import { isMobile } from "react-device-detect";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { ButtonSize } from "typescript/enums";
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

const InvitationCardOverview = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { invitationCardDetails }: any = useAppSelector(
    (s) => s.invitationCardSlice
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
    fontFamily: "",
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

        const updatedPayload = invitationCardDetails?.card_text?.map(
          (_textObj: any) => {
            // if (JSON.stringify(_textObj || {}) == userSelectedTextObject) {
            if (
              // _textObj?.text == activeObject?.text &&
              _textObj?.top == activeObject?.top &&
              _textObj?.left == activeObject?.left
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
          setInvitationCardDetails({
            ...invitationCardDetails,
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

  const renderAppliedFontsInTransparent = useMemo(() => {
    const cardTextArray =
      !!invitationCardDetails &&
      invitationCardDetails?.card_text &&
      invitationCardDetails?.card_text?.length > 0
        ? invitationCardDetails?.card_text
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
  }, [invitationCardDetails]);

  useEffect(() => {
    if (editor && fabric && loadedFonts?.length > 0) {
      const { canvas } = editor;

      // Ensure canvas is ready and objects are selectable
      canvas.setHeight(750);
      canvas.setWidth(580);

      // Load and set background image (same as before)
      if (invitationCardDetails?.templateCardfileType == "image") {
        fabric.Image.fromURL(
          `${process.env.NEXT_APP_BASE_URL}/uploads/card_template/${invitationCardDetails?.templateCardfile}`,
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
        !!invitationCardDetails?.card_text &&
          invitationCardDetails?.card_text?.length > 0 &&
          invitationCardDetails?.card_text.forEach((textObj: any) => {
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

            // fabricText._controlsVisibility = {
            //   tl: true,
            //   tr: true,
            //   br: true,
            //   bl: true,
            //   ml: false,
            //   mt: false,
            //   mr: false,
            //   mb: false,
            //   mtr: true
            // };

            // fabricText.controls.deleteControl = new fabric.Control({
            //   x: 0,
            //   y: 0.5,
            //   offsetY: 30,
            //   cursorStyle: "pointer",
            //   mouseUpHandler: (eventData, transform) => {
            //     const target = transform.target;
            //     if (target) {
            //       editor.canvas.remove(target);
            //       editor.canvas.renderAll();
            //     }
            //     return true;
            //   },
            //   render: (ctx, left, top) => {
            //     const size = 30;
            //     const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1ZM20 4h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z"></path><path d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0ZM15 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z"></path></svg>`;
            //     const img = new Image();
            //     img.src = "data:image/svg+xml;base64," + btoa(svg);
            //     img.onload = () => {
            //       ctx.save();
            //       ctx.translate(left, top);
            //       ctx.drawImage(img, -size / 2, -size / 2, size, size);
            //       ctx.restore();
            //     };
            //   }
            // });

            // // Override the default mtr control icon
            // fabricText.controls.mtr.render = function (
            //   ctx: any,
            //   left: any,
            //   top: any,
            //   styleOverride: any
            // ) {
            //   // Here you can use your own custom image or CSS style
            //   const size = 24; // Set your desired size for the rotation icon

            //   // Custom icon (SVG in data URL form)
            //   const svgIcon = `
            //   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="24" height="24">
            //     <path d="m485.9 246.6-.6.1c-16.6 2.7-32.4-8.4-35.4-24.9-18.8-102.7-117.3-170.7-220-151.9-46.1 8.4-87.4 33.7-115.9 70.8l38.4 38.4c5.8 5.8 5.8 15.2 0 21-2.2 2.3-5.2 3.7-8.3 4.2l-127 19.2C9 224.8 1.4 219.2.2 211c-.2-1.4-.2-2.9 0-4.4L19 79.3c1.2-8.1 8.7-13.7 16.9-12.5 3.2.5 6.1 1.9 8.3 4.2l25.1 25.1c5-6 10.3-11.9 15.9-17.5C132.4 31.1 196.7 4.5 263.6 4.7 384.9 4.7 489 91 511.5 210.2c3.2 16.9-7.9 33.1-24.8 36.3-.3 0-.5.1-.8.1zM504.6 330.6l-19.2 127.1c-1.2 8.1-8.8 13.7-16.9 12.5-3.1-.5-6-1.9-8.3-4.2l-24.6-24.6C332.8 535.3 173.3 528 79.3 425.2 51.8 395 31.9 358.6 21.6 319c-4.3-16.6 5.6-33.6 22.2-37.9 1.7-.4 3.4-.7 5.1-.9.9-.1 1.9-.1 2.8-.1 14.2 0 26.7 9.7 30.1 23.5 8 31.8 24.7 60.5 49.6 85.5 70.9 70.8 184.7 74.2 259.8 7.9L352 357.7c-5.8-5.8-5.8-15.2 0-21 2.3-2.3 5.2-3.7 8.3-4.2l127.4-18.8c8.1-1.2 15.7 4.4 16.8 12.6.3 1.4.3 2.8.1 4.3z" fill="#000000" />
            //   </svg>
            // `;

            //   const imgElement = new Image();
            //   imgElement.src = `data:image/svg+xml;base64,${btoa(svgIcon)}`;

            //   // Draw the image as the control
            //   imgElement.onload = () => {
            //     ctx.drawImage(
            //       imgElement,
            //       left - size / 2,
            //       top - size / 2,
            //       size,
            //       size
            //     );
            //   };
            // };

            // fabricText.controls.mtr.cursorStyle = "grab";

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

            fabricText.controls.mtr.cursorStyle = "grab";

            canvas.add(fabricText);
            canvas.renderAll(); // Ensure the canvas re-renders

            // setHasAnyText(false); // Prevent adding text multiple times
          });
        setIsTemplateDetailsApiCalled(false);
      }

      canvas.on("object:scaling", (e: any) => {
        const activeObject = e.target;

        // Check if the active object is a text object
        if (activeObject && activeObject.type === "text") {
          handleTextScaling(activeObject);
        }
      });
    }
  }, [
    editor,
    fabric,
    invitationCardDetails,
    isTemplateDetailsApiCalled,
    loadedFonts
  ]);

  useEffect(() => {
    if (!!selectedObjects && selectedObjects?.length > 0) {
      setIsSelectLoading(true);
    } else {
      setIsSelectLoading(false);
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
      if (!!selectedObjects && selectedObjects?.length > 0) {
        setIsSelectLoading(false);
      } else {
        setTimeout(() => setIsSelectLoading(false), 1000);
      }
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

    const updateStickerPositions = () => {
      console.log("called inside", editor.canvas.toJSON().objects);
      const canvasJSON = editor.canvas.toJSON();
      console.log(
        "@ payload text ",
        JSON.stringify(invitationCardDetails?.card_text) !==
          JSON.stringify(canvasJSON.objects)
      );

      if (
        !!canvasJSON?.objects &&
        // canvasJSON?.objects?.length > 0 &&
        JSON.stringify(invitationCardDetails?.card_text) !==
          JSON.stringify(canvasJSON.objects)
      ) {
        dispatch(
          setInvitationCardDetails({
            ...invitationCardDetails,
            card_text: canvasJSON.objects
          })
        );
      }
    };

    // updateStickerPositions()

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
  }, [editor, fabric, invitationCardDetails?.card_text, dispatch]);

  console.log(
    "invitationCardDetails######################",
    invitationCardDetails?.card_text
    // !!editor && editor.canvas.toJSON().objects?.map((_i:any)=>_i?.id),invitationCardDetails?.card_text?.map((_i:any)=>_i?._id)
  );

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
  }, []);

  return (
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
            <Box className="flipCardDesignOtr">
              <Box className="flipCardDesign">
                <Box className="cardDesignOuter">
                  <Box
                    className="frontcardDesign"
                    sx={{ position: "relative" }}
                  >
                    <Box className="frontWrappHead">
                      <Box className="frontWrappHeadMain">
                        <FabricJSCanvas
                          className="sample-canvas"
                          onReady={onReady}
                        />
                        {invitationCardDetails?.templateCardfileType ==
                          "video" && (
                          <Box className="customVideoFloat">
                            <CustomVideoPreviewer
                              src={
                                invitationCardDetails?.templateCardfile || ""
                              }
                              width={2423}
                              height={2600}
                              page="categorical_pages"
                            />
                          </Box>
                        )}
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
        <TextEditor
          key={key}
          userSelectedObject={userSelectedObject}
          editorText={editorText}
          invitationCross={invitationCross}
          handleTextEditor={handleTextEditor}
        />
      </Stack>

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
    </Stack>
  );
};

export default memo(InvitationCardOverview);
