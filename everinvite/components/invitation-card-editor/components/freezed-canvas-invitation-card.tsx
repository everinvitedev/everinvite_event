import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import { memo, useEffect } from "react";

const FreezedCanvasInvitationCard = () => {
  const { editor, onReady, selectedObjects }: any = useFabricJSEditor();

  const { invitationCardDetails }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );
  useEffect(() => {
    if (editor && fabric) {
      const canvas = editor.canvas;

      // Ensure canvas is ready and objects are selectable
      canvas.setHeight(750);
      canvas.setWidth(580);
      canvas.setBackgroundColor("white", canvas.renderAll.bind(canvas));
      const { templateCardfile, file_style } = invitationCardDetails || {};

      if (!!templateCardfile && !!file_style) {
        fabric.Image.fromURL(
          process.env.NEXT_APP_BASE_URL +
            "/uploads/upload_your_own/" +
            templateCardfile,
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
            } = !!file_style ? JSON.parse(file_style || "") : {};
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
      }
      editor.canvas.renderAll();
    }
  }, [editor, fabric, invitationCardDetails]);
  return <FabricJSCanvas className="sample_canvasWrapper" onReady={onReady} />;
};

export default memo(FreezedCanvasInvitationCard);
