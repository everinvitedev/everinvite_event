import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import { memo, useEffect } from "react";

const FreezedCardCanvas = ({ file, fileStyle }: any) => {
  const { editor, onReady, selectedObjects }: any = useFabricJSEditor();

  const { greetingCard }: any = useAppSelector((s) => s.cardsSlice);
  useEffect(() => {
    // setTimeout(() => {
    if (editor && fabric) {
      const canvas = editor.canvas;

      // Ensure canvas is ready and objects are selectable
      canvas.setHeight(750);
      canvas.setWidth(580);
      canvas.setBackgroundColor("white", canvas.renderAll.bind(canvas));
      const { templateCardfile, file_style } = greetingCard || {};

      if ((!!templateCardfile || !!file) && (!!file_style || !!fileStyle)) {
        fabric.Image.fromURL(
          process.env.NEXT_APP_BASE_URL +
            "/uploads/upload_your_own/" +
            (templateCardfile || file),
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
              !!file_style || !!fileStyle
                ? JSON.parse(!!file_style ? file_style : fileStyle || "")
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
    // }, 200);
  }, [editor, fabric, greetingCard, file, fileStyle]);
  return (
    <>
      {/* <h1>
        {process.env.NEXT_APP_BASE_URL +
          "/uploads/upload_your_own/" +
          (templateCardfile || file)}
      </h1>{" "} */}
      <FabricJSCanvas className="sample_canvasWrapper" onReady={onReady} />
    </>
  );
};

export default memo(FreezedCardCanvas);
