import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import { memo, useEffect, useState } from "react";

const FreezedTemplateCardCanvas = ({
  file,
  fileStyle,
  isUploadYourOwn
}: any) => {
  const [isCanvasLoadedWithPreSetValues, setIsCanvasLoadedWithPreSetValues] =
    useState(false);
  const { editor, onReady, selectedObjects }: any = useFabricJSEditor();

  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );

  // useEffect(() => {
  //   let timeoutId: NodeJS.Timeout;
  //   if (editor && fabric) {
  //     timeoutId = setTimeout(() => {
  //       const canvas = editor.canvas;

  //       // Ensure canvas is ready and objects are selectable
  //       canvas.setHeight(750);
  //       canvas.setWidth(500);
  //       const {
  //         templateCardfile,
  //         file_style,
  //         card_text,
  //         categoryName,
  //         templateCardfileType
  //       } = cardTemplateDetails || {};

  //       if (categoryName === "upload_your_own") {
  //         canvas.setBackgroundColor("white", canvas.renderAll.bind(canvas));
  //       }

  //       if ((!!templateCardfile || !!file) && (!!file_style || !!fileStyle)) {
  //         fabric.Image.fromURL(
  //           process.env.NEXT_APP_BASE_URL +
  //             "/uploads/upload_your_own/" +
  //             (templateCardfile || file),
  //           (img) => {
  //             const {
  //               type,
  //               originX,
  //               originY,
  //               left,
  //               top,
  //               width,
  //               height,
  //               fill,
  //               strokeWidth,
  //               strokeLineCap,
  //               strokeDashOffset,
  //               strokeLineJoin,
  //               strokeUniform,
  //               strokeMiterLimit,
  //               scaleX,
  //               scaleY,
  //               angle,
  //               flipX,
  //               flipY,
  //               opacity,
  //               visible,
  //               backgroundColor,
  //               fillRule,
  //               paintFirst,
  //               globalCompositeOperation,
  //               skewX,
  //               skewY,
  //               cropX,
  //               cropY,
  //               crossOrigin,
  //               filters
  //             } =
  //               !!file_style || !!fileStyle
  //                 ? JSON.parse(!!file_style ? file_style : fileStyle || "")
  //                 : {};
  //             img.set({
  //               type,
  //               originX,
  //               originY,
  //               left,
  //               top,
  //               width,
  //               height,
  //               fill,
  //               strokeWidth,
  //               strokeLineCap,
  //               strokeDashOffset,
  //               strokeLineJoin,
  //               strokeUniform,
  //               strokeMiterLimit,
  //               scaleX,
  //               scaleY,
  //               angle,
  //               flipX,
  //               flipY,
  //               opacity,
  //               visible,
  //               backgroundColor,
  //               fillRule,
  //               paintFirst,
  //               globalCompositeOperation,
  //               skewX,
  //               skewY,
  //               cropX,
  //               cropY,
  //               crossOrigin,
  //               filters,
  //               selectable: false,
  //               evented: false
  //             });
  //             // Add the image to the canvas
  //             canvas.add(img);
  //             canvas.renderAll();
  //           },
  //           { crossOrigin: "anonymous" }
  //         );
  //       }

  //       if (
  //         categoryName !== "upload_your_own" &&
  //         (!!templateCardfile || !!file) &&
  //         templateCardfileType === "image"
  //       ) {
  //         fabric.Image.fromURL(
  //           process.env.NEXT_APP_BASE_URL +
  //             "/uploads/card_template/" +
  //             (templateCardfile || file),
  //           (img) => {
  //             const canvasWidth = canvas.getWidth();
  //             const canvasHeight = canvas.getHeight();
  //             const scaleX = canvasWidth / img.width!;
  //             const scaleY = canvasHeight / img.height!;
  //             const scale = Math.max(scaleX, scaleY);

  //             img.scale(scale);
  //             img.originX = "center";
  //             img.originY = "center";
  //             img.left = canvasWidth / 2;
  //             img.top = canvasHeight / 2;
  //             img.set({
  //               selectable: false // Ensure background image is not selectable
  //             });

  //             canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas));
  //           },
  //           {
  //             crossOrigin: "anonymous" // Allow cross-origin images
  //           }
  //         );
  //       }

  //       // Add text objects
  //       if (!!card_text && card_text?.length > 0) {
  //         card_text.forEach((textObj: any) => {
  //           const text = typeof textObj.text === "string" ? textObj.text : "";
  //           const fabricText = new fabric.Text(text, {
  //             left: textObj.left || 0,
  //             top: textObj.top || 0,
  //             fill: textObj.fill || "#000000",
  //             fontFamily: textObj.fontFamily || "Arial",
  //             fontSize: textObj.fontSize || 16,
  //             fontWeight: textObj.fontWeight || "normal",
  //             textAlign: textObj.textAlign || "left",
  //             fontStyle: textObj.fontStyle || "normal",
  //             charSpacing: textObj.charSpacing || 0,
  //             lineHeight: textObj.lineHeight || 0,
  //             hoverCursor: "default"
  //           }) as fabric.Text & { id?: string };

  //           fabricText.id = textObj?.id;
  //           fabricText.selectable = false;

  //           canvas.add(fabricText);
  //           canvas.renderAll();
  //         });
  //       }

  //       editor.canvas.renderAll();
  //     }, 200);
  //   }

  //   // Cleanup function to trigger alert when component unmounts
  //   return () => {
  //     if (timeoutId) clearTimeout(timeoutId);
  //     editor && editor?.canvas && editor.canvas.clear();
  //   };
  // }, [editor, fabric, cardTemplateDetails, file, fileStyle]);

  useEffect(() => {
    if (isCanvasLoadedWithPreSetValues && !editor && !fabric) return;
    

    const timeoutId: NodeJS.Timeout = setTimeout(() => {
      editor.canvas.clear();
      const { canvas } = editor;
      canvas.setHeight(750);
      canvas.setWidth(580);

      const {
        templateCardfile,
        file_style,
        card_text,
        categoryName,
        templateCardfileType
      } = cardTemplateDetails || {};

      // Set background color if "upload_your_own" category
      if (categoryName === "upload_your_own") {
        canvas.setBackgroundColor("white", canvas.renderAll.bind(canvas));
      }

      // Load image if templateCardfile or file exists
      const imageUrl =
        categoryName === "upload_your_own"
          ? `${process.env.NEXT_APP_BASE_URL}/uploads/upload_your_own/${
              templateCardfile || file
            }`
          : `${process.env.NEXT_APP_BASE_URL}/uploads/${
              isUploadYourOwn ? "upload_your_own" : "card_template"
            }/${templateCardfile || file}`;

      if ((templateCardfile || file) && (!!file_style || !!fileStyle)) {
        fabric.Image.fromURL(
          imageUrl,
          (img) => {
            const fileStyleObj = file_style
              ? JSON.parse(file_style)
              : fileStyle
              ? JSON.parse(fileStyle)
              : {};
            img.set({
              ...fileStyleObj,
              selectable: false,
              evented: false
            });
            canvas.add(img);
            canvas.renderAll();
          },
          { crossOrigin: "anonymous" }
        );
      }

      // Load background image for non-uploaded templates
      if (
        categoryName !== "upload_your_own" &&
        (templateCardfile || file) &&
        templateCardfileType === "image"
      ) {
        console.log(
          "isCanvasLoadedWithPreSetValues------------------------------",
          imageUrl
        );
        fabric.Image.fromURL(
          imageUrl,
          (img) => {
            const canvasWidth = canvas.getWidth();
            const canvasHeight = canvas.getHeight();
            const scale = Math.max(
              canvasWidth / img.width!,
              canvasHeight / img.height!
            );

            img.scale(scale);
            img.set({
              originX: "center",
              originY: "center",
              left: canvasWidth / 2,
              top: canvasHeight / 2,
              selectable: false
            });

            canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas));
          },
          { crossOrigin: "anonymous" }
        );
      }
      console.log("card_text-------------------->", card_text);
      // Add text objects
      if (Array.isArray(card_text) && card_text.length > 0) {
        card_text.forEach((textObj: any) => {
          const text = typeof textObj.text === "string" ? textObj.text : "";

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
            lineHeight: textObj.lineHeight || 1.2,
            hoverCursor: "default",
            selectable: false
          }) as fabric.Text & { id?: string };

          fabricText.id = textObj?.id;
          canvas.add(fabricText);
        });

        canvas.renderAll();
      }

      setIsCanvasLoadedWithPreSetValues(true);
    }, 200);

    return () => {
      clearTimeout(timeoutId);
      if (!isCanvasLoadedWithPreSetValues && editor?.canvas) {
        editor.canvas.clear();
      }
    };
  }, [
    editor,
    fabric,
    cardTemplateDetails,
    file,
    fileStyle,
    isCanvasLoadedWithPreSetValues
  ]);

  // console.log("isCanvasLoadedWithPreSetValues------------------------------",  file, fileStyle);

  return (
    <FabricJSCanvas
      className="sample_canvasWrapper sample_canvasWrapperGlbl"
      onReady={onReady}
    />
  );
};

export default memo(FreezedTemplateCardCanvas);
