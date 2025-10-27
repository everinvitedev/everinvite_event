import { Box, CircularProgress } from "@mui/material";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
// import Image from "next/image";
import { memo, useCallback, useEffect, useMemo, useState } from "react";

import CustomVideoPreviewer from "@/components/custom-video-previewer";
import AdminTextEditor from "@/components/invitation-card-editor/components/admin-text-editor";
import { useGreetingCardDetails } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { useCardTextUpdate } from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import { useDebounce } from "@/hooks/utils/useDebounce";
import { generateUniqueIdHandler } from "@/lib/functions/_helpers.lib";
import { AdminCardDesignStyled } from "@/styles/StyledComponents/AdminCardDesignStyled";
import { AdminCardEditorWrapStyle } from "@/styles/StyledComponents/AdminCardEditorWrapStyle";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import { Stack } from "@mui/system";
import { useRouter } from "next/router";
import { toast } from "sonner";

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

const InvitationCardOverview = () => {
  const router = useRouter();
  const { editor, onReady, selectedObjects }: any = useFabricJSEditor();

  const [loadedFonts, setLoadedFonts] = useState<string[]>([]);
  const [editorText, editorTextUpdate] = useState(true);
  const [key, setKey] = useState(true);
  const [hasAnyText, setHasAnyText] = useState(true);
  const [isSelectLoading, setIsSelectLoading] = useState(false);
  const [isSaveLoding, setIsSaveLoding] = useState(false);
  const [isCardTextEdit, setIsCardTextEdit] = useState(true);
  const [cardTextList, setCardTextList] = useState([]);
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
    charSpacing: 1,
    lineHeight: 1
  });

  const [updatedFontSize, setUpdatedFontSize] = useState(0);
  const debounceValue = useDebounce(updatedFontSize, 1000);

  const { data, isLoading, isSuccess, isFetched, refetch, isFetching } =
    useGreetingCardDetails(`${router.query.id || ""}`, "", true, 1, 10);

  const { mutate: cardTextUpdate, isPending } = useCardTextUpdate();

  const invitationCross = () => {
    editorTextUpdate(false);
  };

  const handleTextEditor = (fieldName: string, fieldValue: any) => {
    if (editor) {
      const activeObject = editor.canvas.getActiveObject();
      if (
        activeObject &&
        // activeObject.type === "i-text" &&
        activeObject.type === "text" &&
        fieldName
      ) {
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
      }
    }
  };

  const addTextHandler = () => {
    if (editor && fabric) {
      const canvas = editor.canvas;
      const fabricText = new fabric.Text("Add text", {
        // left: 0,
        // top: 0,
        fill: "#000000",
        fontFamily: "Arial",
        // fontSize: 16,
        fontWeight: "normal",
        textAlign: "center",
        fontStyle: "normal",
        selectable: true, // Set selectable to true,
        cornerColor: "red",
        cornerSize: 10,
        hasRotatingPoint: true, // Enable rotation functionality
        lockRotation: false, // Allow rotation
        rotatingPointOffset: 0,
        borderColor: "transparent", // Make the border invisible
        padding: 0, // Remove padding
        hasControls: true // Enable other controls
      }) as fabric.Text & { id?: string };

      // const idList = cardTextList?.map((_i: any) => _i?.id);
      // const uniqueId = generateUniqueIdHandler(idList);

      // console.log("uniqueId", uniqueId);

      // fabricText.id = uniqueId;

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

      fabricText.controls.deleteControl = new fabric.Control({
        x: 0,
        y: 0.5,
        offsetY: 30,
        cursorStyle: "pointer",
        mouseUpHandler: (eventData, transform) => {
          const target = transform.target;
          if (target) {
            editor.canvas.remove(target);
            editor.canvas.renderAll();
          }
          return true;
        },
        render: (ctx, left, top) => {
          const size = 30;
          const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1ZM20 4h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z"></path><path d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0ZM15 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z"></path></svg>`;
          const img = new Image();
          img.src = "data:image/svg+xml;base64," + btoa(svg);
          img.onload = () => {
            ctx.save();
            ctx.translate(left, top);
            ctx.drawImage(img, -size / 2, -size / 2, size, size);
            ctx.restore();
          };
        }
      });

      // Override the default mtr control icon
      fabricText.controls.mtr.render = function (
        ctx: any,
        left: any,
        top: any,
        styleOverride: any
      ) {
        // Here you can use your own custom image or CSS style
        const size = 24; // Set your desired size for the rotation icon

        // Custom icon (SVG in data URL form)
        const svgIcon = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="24" height="24">
          <path d="m485.9 246.6-.6.1c-16.6 2.7-32.4-8.4-35.4-24.9-18.8-102.7-117.3-170.7-220-151.9-46.1 8.4-87.4 33.7-115.9 70.8l38.4 38.4c5.8 5.8 5.8 15.2 0 21-2.2 2.3-5.2 3.7-8.3 4.2l-127 19.2C9 224.8 1.4 219.2.2 211c-.2-1.4-.2-2.9 0-4.4L19 79.3c1.2-8.1 8.7-13.7 16.9-12.5 3.2.5 6.1 1.9 8.3 4.2l25.1 25.1c5-6 10.3-11.9 15.9-17.5C132.4 31.1 196.7 4.5 263.6 4.7 384.9 4.7 489 91 511.5 210.2c3.2 16.9-7.9 33.1-24.8 36.3-.3 0-.5.1-.8.1zM504.6 330.6l-19.2 127.1c-1.2 8.1-8.8 13.7-16.9 12.5-3.1-.5-6-1.9-8.3-4.2l-24.6-24.6C332.8 535.3 173.3 528 79.3 425.2 51.8 395 31.9 358.6 21.6 319c-4.3-16.6 5.6-33.6 22.2-37.9 1.7-.4 3.4-.7 5.1-.9.9-.1 1.9-.1 2.8-.1 14.2 0 26.7 9.7 30.1 23.5 8 31.8 24.7 60.5 49.6 85.5 70.9 70.8 184.7 74.2 259.8 7.9L352 357.7c-5.8-5.8-5.8-15.2 0-21 2.3-2.3 5.2-3.7 8.3-4.2l127.4-18.8c8.1-1.2 15.7 4.4 16.8 12.6.3 1.4.3 2.8.1 4.3z" fill="#000000" />
        </svg>
      `;

        const imgElement = new Image();
        imgElement.src = `data:image/svg+xml;base64,${btoa(svgIcon)}`;

        // Draw the image as the control
        imgElement.onload = () => {
          ctx.drawImage(
            imgElement,
            left - size / 2,
            top - size / 2,
            size,
            size
          );
        };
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
        render: function (ctx, left, top, fabricObject) {
          const size = 28;
        
          // Define the SVG icon
          const copySvg = `<svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink" width="512" height="512" x="0" y="0" viewBox="0 0 210.107 210.107" style="enable-background:new 0 0 512 512" xml:space="preserve"><g><path d="M168.506 0H80.235C67.413 0 56.981 10.432 56.981 23.254v2.854h-15.38c-12.822 0-23.254 10.432-23.254 23.254v137.492c0 12.822 10.432 23.254 23.254 23.254h88.271c12.822 0 23.253-10.432 23.253-23.254V184h15.38c12.822 0 23.254-10.432 23.254-23.254V23.254C191.76 10.432 181.328 0 168.506 0zm-30.38 186.854c0 4.551-3.703 8.254-8.253 8.254H41.601c-4.551 0-8.254-3.703-8.254-8.254V49.361c0-4.551 3.703-8.254 8.254-8.254h88.271c4.551 0 8.253 3.703 8.253 8.254v137.493zm38.634-26.108c0 4.551-3.703 8.254-8.254 8.254h-15.38V49.361c0-12.822-10.432-23.254-23.253-23.254H71.981v-2.854c0-4.551 3.703-8.254 8.254-8.254h88.271c4.551 0 8.254 3.703 8.254 8.254v137.493z" fill="#1d1d1b"/></g></svg>`;
        
          const copySvgDataUrl = `data:image/svg+xml,${encodeURIComponent(copySvg)}`;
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
          ctx.rotate(fabric.util.degreesToRadians(fabricObject.angle || 0));
        
          // Only draw if image is loaded
          if (control.copyIcon.complete) {
            ctx.drawImage(control.copyIcon, -size / 2, -size / 2, size, size);
          }
        
          ctx.restore();
        }
        
        
      });

      fabricText.controls.mtr.cursorStyle = "grab";

      canvas.add(fabricText);
      canvas.centerObject(fabricText);
      canvas.setActiveObject(fabricText);
      canvas.renderAll();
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
    // activeObject.set({ fontSize: updatedFontSize, scaleX: 1, scaleY: 1 });
    // editor.canvas.renderAll();
    // setUpdatedFontSize(Math.round(updatedFontSize));
    // Optionally, update the font size in the object or other UI elements here
    // setTimeout(() => {
    // activeObject.set({ fontSize: updatedFontSize });
    // editor.canvas.renderAll();
    // }, 2000);
  };

  const redirectionHandler = () =>
    router.push(`/admin-invitation-card-preview/${router.query.id}`);

  const cardTextEditHandler = () => {
    setIsCardTextEdit(true);
    // refetch();
  };
  const updateCardTextHandler = () => {
    console.log(
      "editor.canvas.getObjects()",
      editor.canvas.getObjects()[0]?.id
    );

    // refetch();
    if (editor && fabric) {
      setIsSaveLoding(true);
      cardTextUpdate(
        {
          template_id: router.query.id || "",
          card_text: JSON.stringify(editor.canvas.getObjects() || [])
        },
        {
          onSuccess: (response: any) => {
            toast.success(response?.data?.message || "");
            setIsSaveLoding(false);
            // setIsCardTextEdit(false);
            redirectionHandler();
          },
          onError: (error: any) => {
            toast.error(error?.response?.data?.message || "");
            setIsSaveLoding(false);
            // setIsCardTextEdit(false);
          }
        }
      );
    }
  };

  const saveBtnRenderHandeler = useMemo(() => {
    if (!!editor) {
      const updatedTextObjects =
        editor.canvas.getObjects()?.length > 0
          ? JSON.stringify(editor.canvas.getObjects() || [])
          : "";
      console.log(
        "showwwwwwwwwwwwwwww",
        editor.canvas.getObjects(),
        data?.card_text,
        updatedTextObjects,
        updatedTextObjects != data?.card_text
      );
      if (updatedTextObjects != data?.card_text) {
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  }, [editor, data]);

  const renderAppliedFontsInTransparent = useMemo(() => {
    if (cardTextList?.length > 0) {
      const getFontList = Array.from(
        new Set(cardTextList?.map((_textObj: any) => _textObj?.fontFamily))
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
  }, [cardTextList]);

  useEffect(() => {
    const getFontList = Array.from(
      new Set(cardTextList?.map((_textObj: any) => _textObj?.fontFamily))
    );

    const areAllElementsPresent =
      getFontList?.length > 0 && loadedFonts?.length > 0
        ? getFontList.every((element) => loadedFonts.includes(element))
        : true;

    if (
      editor &&
      fabric &&
      isTemplateDetailsApiCalled &&
      areAllElementsPresent
    ) {
      const canvas = editor.canvas;

      // Ensure canvas is ready and objects are selectable
      canvas.setHeight(750);
      canvas.setWidth(580);

      // Load and set background image (same as before)
      if (data?.upload_type == "image") {
        fabric.Image.fromURL(
          process.env.NEXT_APP_BASE_URL +
            "/uploads/card_template/" +
            data?.file || "demo-card.png",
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
      if (hasAnyText) {
        cardTextList.forEach((textObj: any) => {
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
            charSpacing: textObj.charSpacing || 1,
            lineHeight: textObj.lineHeight || 1,
            cornerColor: "red",
            cornerSize: 10,
            hasRotatingPoint: true, // Enable rotation functionality
            lockRotation: false, // Allow rotation
            rotatingPointOffset: 0,
            borderColor: "transparent", // Make the border invisible
            padding: 0, // Remove padding
            hasControls: true // Enable other controls
          }) as fabric.Text & { id?: string };

          // const idList = cardTextList?.map((_i: any) => _i?.id);
          // const uniqueId = generateUniqueIdHandler(idList);
          // fabricText.id = textObj?.id || uniqueId; // Add the id property
          fabricText.selectable = !!isCardTextEdit; // Add the id property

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

          fabricText.controls.deleteControl = new fabric.Control({
            x: 0,
            y: 0.5,
            offsetY: 30,
            cursorStyle: "pointer",
            mouseUpHandler: (eventData, transform) => {
              const target = transform.target;
              if (target) {
                editor.canvas.remove(target);
                editor.canvas.renderAll();
              }
              return true;
            },
            render: (ctx, left, top) => {
              const size = 30;
              const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1ZM20 4h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z"></path><path d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0ZM15 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z"></path></svg>`;
              const img = new Image();
              img.src = "data:image/svg+xml;base64," + btoa(svg);
              img.onload = () => {
                ctx.save();
                ctx.translate(left, top);
                ctx.drawImage(img, -size / 2, -size / 2, size, size);
                ctx.restore();
              };
            }
          });

          // Override the default mtr control icon
          fabricText.controls.mtr.render = function (
            ctx: any,
            left: any,
            top: any,
            styleOverride: any
          ) {
            // Here you can use your own custom image or CSS style
            const size = 24; // Set your desired size for the rotation icon

            // Custom icon (SVG in data URL form)
            const svgIcon = `
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="24" height="24">
                <path d="m485.9 246.6-.6.1c-16.6 2.7-32.4-8.4-35.4-24.9-18.8-102.7-117.3-170.7-220-151.9-46.1 8.4-87.4 33.7-115.9 70.8l38.4 38.4c5.8 5.8 5.8 15.2 0 21-2.2 2.3-5.2 3.7-8.3 4.2l-127 19.2C9 224.8 1.4 219.2.2 211c-.2-1.4-.2-2.9 0-4.4L19 79.3c1.2-8.1 8.7-13.7 16.9-12.5 3.2.5 6.1 1.9 8.3 4.2l25.1 25.1c5-6 10.3-11.9 15.9-17.5C132.4 31.1 196.7 4.5 263.6 4.7 384.9 4.7 489 91 511.5 210.2c3.2 16.9-7.9 33.1-24.8 36.3-.3 0-.5.1-.8.1zM504.6 330.6l-19.2 127.1c-1.2 8.1-8.8 13.7-16.9 12.5-3.1-.5-6-1.9-8.3-4.2l-24.6-24.6C332.8 535.3 173.3 528 79.3 425.2 51.8 395 31.9 358.6 21.6 319c-4.3-16.6 5.6-33.6 22.2-37.9 1.7-.4 3.4-.7 5.1-.9.9-.1 1.9-.1 2.8-.1 14.2 0 26.7 9.7 30.1 23.5 8 31.8 24.7 60.5 49.6 85.5 70.9 70.8 184.7 74.2 259.8 7.9L352 357.7c-5.8-5.8-5.8-15.2 0-21 2.3-2.3 5.2-3.7 8.3-4.2l127.4-18.8c8.1-1.2 15.7 4.4 16.8 12.6.3 1.4.3 2.8.1 4.3z" fill="#000000" />
              </svg>
            `;

            const imgElement = new Image();
            imgElement.src = `data:image/svg+xml;base64,${btoa(svgIcon)}`;

            // Draw the image as the control
            imgElement.onload = () => {
              ctx.drawImage(
                imgElement,
                left - size / 2,
                top - size / 2,
                size,
                size
              );
            };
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
            render: function (ctx, left, top, fabricObject) {
              const size = 28;
            
              // Define the SVG icon
              const copySvg = `<svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink" width="512" height="512" x="0" y="0" viewBox="0 0 210.107 210.107" style="enable-background:new 0 0 512 512" xml:space="preserve"><g><path d="M168.506 0H80.235C67.413 0 56.981 10.432 56.981 23.254v2.854h-15.38c-12.822 0-23.254 10.432-23.254 23.254v137.492c0 12.822 10.432 23.254 23.254 23.254h88.271c12.822 0 23.253-10.432 23.253-23.254V184h15.38c12.822 0 23.254-10.432 23.254-23.254V23.254C191.76 10.432 181.328 0 168.506 0zm-30.38 186.854c0 4.551-3.703 8.254-8.253 8.254H41.601c-4.551 0-8.254-3.703-8.254-8.254V49.361c0-4.551 3.703-8.254 8.254-8.254h88.271c4.551 0 8.253 3.703 8.253 8.254v137.493zm38.634-26.108c0 4.551-3.703 8.254-8.254 8.254h-15.38V49.361c0-12.822-10.432-23.254-23.253-23.254H71.981v-2.854c0-4.551 3.703-8.254 8.254-8.254h88.271c4.551 0 8.254 3.703 8.254 8.254v137.493z" fill="#1d1d1b"/></g></svg>`;
            
              const copySvgDataUrl = `data:image/svg+xml,${encodeURIComponent(copySvg)}`;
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
              ctx.rotate(fabric.util.degreesToRadians(fabricObject.angle || 0));
            
              // Only draw if image is loaded
              if (control.copyIcon.complete) {
                ctx.drawImage(control.copyIcon, -size / 2, -size / 2, size, size);
              }
            
              ctx.restore();
            }
            
            
          });

          fabricText.controls.mtr.cursorStyle = "grab";

          canvas.add(fabricText);
          canvas.renderAll(); // Ensure the canvas re-renders

          setHasAnyText(false); // Prevent adding text multiple times
        });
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
    hasAnyText,
    cardTextList,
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
    if (!!isSelectLoading) {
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
    if (editor && fabric) {
      editor.canvas.clear();
      editor.canvas.renderAll();
      setCardTextList([]);
      setIsTemplateDetailsApiCalled(false);
      setHasAnyText(true);
      refetch();
    }
  }, [isCardTextEdit]);

  useEffect(() => {
    if (data) {
      const { card_text } = data || {};
      const cardText = !!card_text ? JSON.parse(card_text || "") : [];
      setCardTextList(cardText);
      setIsTemplateDetailsApiCalled(true);
      console.log("called");
    }
  }, [isSuccess, isLoading, data, isFetched, isFetching]);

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
  }, [cardTextList]);

  console.log("loadedFonts", loadedFonts);

  return (
    <>
      <AdminCardEditorWrapStyle>
        {(!!isSelectLoading || !!isSaveLoding) && (
          <Stack spacing={2} className="loaderSaving">
            <CircularProgress size="30px" />
            {isSaveLoding ? "Saving..." : "Loading..."}
          </Stack>
        )}
        {renderAppliedFontsInTransparent}
        <Box className="greetingsWrapper">
          <Box className="greetingOuterSec">
            <Box className="GreeteingsEditWrp">
              {/* {!isCardTextEdit ? (
                <Box className="greetingseditorFlex">
                  <Box className="flipCardSecRtt">
                    <Box className="flipCardSecRttInr">
                      <AdminCardDesignStyled>
                        <Box className="flipCardDesignOtr">
                          <Box className="flipCardDesign">
                            <Box className="cardDesignOuter">
                              <Box className="frontcardDesign">
                                <Box className="frontWrappHead">
                                  <Box className="frontWrappHeadMain">
                                    <FabricJSCanvas
                                      className="sample-canvas"
                                      onReady={onReady}
                                    />
                                  </Box>
                                </Box>
                              </Box>
                            </Box>
                          </Box>
                        </Box>
                      </AdminCardDesignStyled>
                    </Box>
                  </Box>
                </Box>
              ) : ( */}
              <Box className="greetingseditorFlex">
                <Box className="flipCardSecRtt">
                  <Box className="flipCardSecRttInr">
                    <AdminCardDesignStyled>
                      <Box className="flipCardDesignOtr">
                        <Box className="flipCardDesign">
                          <Box className="cardDesignOuter">
                            <Box className="frontcardDesign">
                              <Box className="frontWrappHead">
                                <Box className="frontWrappHeadMain">
                                  <FabricJSCanvas
                                    className="sample-canvas"
                                    onReady={onReady}
                                  />
                                  {data?.upload_type == "video" && (
                                    <Box className="customVideoFloat">
                                      <CustomVideoPreviewer
                                        src={
                                          data?.file ||
                                          "cristmas_video_card.mp4"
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
                          </Box>
                        </Box>
                      </Box>
                    </AdminCardDesignStyled>
                  </Box>
                </Box>
                <AdminTextEditor
                  key={key}
                  userSelectedObject={userSelectedObject}
                  editorText={editorText}
                  invitationCross={invitationCross}
                  handleTextEditor={handleTextEditor}
                />
              </Box>
              {/* )} */}

              <Box className="greetingbtmBtn">
                {!isCardTextEdit ? (
                  <CustomButtonPrimary
                    variant="contained"
                    color="primary"
                    onClick={cardTextEditHandler}
                  >
                    Edit
                  </CustomButtonPrimary>
                ) : (
                  <>
                    <CustomButtonPrimary
                      variant="contained"
                      color="primary"
                      onClick={addTextHandler}
                    >
                      Add Text
                    </CustomButtonPrimary>
                    {!!saveBtnRenderHandeler && (
                      <CustomButtonPrimary
                        variant="contained"
                        color="primary"
                        onClick={updateCardTextHandler}
                      >
                        Save
                      </CustomButtonPrimary>
                    )}
                  </>
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      </AdminCardEditorWrapStyle>
    </>
  );
};

export default memo(InvitationCardOverview);
