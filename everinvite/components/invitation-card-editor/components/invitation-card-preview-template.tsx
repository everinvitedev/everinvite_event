import CustomVideoPreviewer from "@/components/custom-video-previewer";
import assest from "@/json/assest";
import { InvitationCardPreviewWrapper } from "@/styles/StyledComponents/InvitationCardPreviewWrapper";
import { Box } from "@mui/material";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import { memo, useEffect, useMemo, useState } from "react";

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

const InvitationCardPreviewTemplate = ({
  cardText,
  uploadType,
  file,
  upload_own_file,
  upload_own_file_style
}: any) => {
  const { editor, onReady, selectedObjects }: any = useFabricJSEditor();

  const [loadedFonts, setLoadedFonts] = useState<string[]>(["Arial"]);

  const renderAppliedFontsInTransparent = useMemo(() => {
    const cardTextArray = cardText ? JSON.parse(cardText || "") : [];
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
                  padding: "30px",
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
  }, [cardText]);

  useEffect(() => {
    const initializeCanvas = () => {
      if (editor && fabric && loadedFonts?.length > 0) {
        const { canvas } = editor;

        // Ensure canvas is ready and objects are selectable
        canvas.setHeight(750);
        canvas.setWidth(580);
        canvas.selection = false;

        console.log(
          "show upload_your_own_id----------------------------------------",
          upload_own_file,
          upload_own_file_style
        );
        if (!!upload_own_file && !!upload_own_file_style) {
          fabric.Image.fromURL(
            `${process.env.NEXT_APP_BASE_URL}/uploads/upload_your_own/${upload_own_file}`,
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
              } = upload_own_file_style
                ? JSON.parse(upload_own_file_style || "")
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
            },
            {
              crossOrigin: "anonymous" // Allow cross-origin images
            }
          );
        } else {
          if (uploadType == "image") {
            fabric.Image.fromURL(
              !!file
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
          const cardTextArray = cardText ? JSON.parse(cardText || "") : [];
          // Add text objects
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
              }) as fabric.Text & { id?: string };

              fabricText.id = textObj?._id || "nooooooooooooooooooooooo"; // Add the id property
              fabricText.selectable = false;

              canvas.add(fabricText);
              canvas.renderAll(); // Ensure the canvas re-renders
            });
        }
      }
    };

    initializeCanvas();

    const handleResize = () => {
      initializeCanvas(); // Reinitialize on resize
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      !!editor && editor.canvas && editor.canvas.clear();
    };
  }, [
    editor,
    fabric,
    cardText,
    file,
    uploadType,
    upload_own_file,
    upload_own_file_style,
    loadedFonts
  ]);

  useEffect(() => {
    // Wait for the document fonts to be ready
    if (cardText) {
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
    }
  }, [cardText]);

  // console.log(
  //   "show out----------------------------------------",
  //   upload_own_file,
  //   upload_own_file_style
  // );

  return (
    <InvitationCardPreviewWrapper>
      <Box style={{ position: "absolute", zIndex: "-1" }}>
        {renderAppliedFontsInTransparent}
      </Box>
      <FabricJSCanvas
        className={
          uploadType == "video"
            ? "videoCanvas sample_canvasWrapper"
            : "sample_canvasWrapper"
        }
        onReady={onReady}
      />
      {uploadType == "video" && (
        <Box className="customVideoFloat video-can-float">
          <CustomVideoPreviewer
            src={file || ""}
            width={2423}
            height={2600}
            page="categorical_pages"
            className="custom_video"
          />
        </Box>
      )}
    </InvitationCardPreviewWrapper>
  );
};

export default memo(InvitationCardPreviewTemplate);
