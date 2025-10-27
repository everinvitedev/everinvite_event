import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { CircularProgress, Stack } from "@mui/material";
import { memo, useEffect, useMemo, useState } from "react";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import { gifToSprite } from "@/lib/functions/_helpers.lib";

const CustomFrontEnvelopeCanvas = () => {
  const { editor, onReady }: any = useFabricJSEditor();
  const { invitationCardDetails, envelopeStickerPositions = [] }: any =
    useAppSelector((s) => s.invitationCardSlice);
  const [isCanvasReadyToRender, setIsCanvasReadyToRender] = useState(false);
  const {
    envelopeColor,
    stampId,
    stampImage
    // currentlyAddedSticker,
    // position_list,
    // selected_stickers_ids
  } = useMemo(() => {
    if (
      !!invitationCardDetails &&
      !!invitationCardDetails?.envelope &&
      Object.keys(invitationCardDetails?.envelope || {})?.length > 0
    ) {
      const {
        color: envelopeColor,
        stamp,
        sticker
      } = invitationCardDetails?.envelope || {};
      const { _id: stampId, image: stampImage } = stamp || {};
      // const { _id: stickerID, image: stickerImage } =
      sticker || {};
      return {
        envelopeColor,
        stampId,
        stampImage
        // stickerID,
        // stickerImage,
        // position_list,
        // selected_stickers_ids

        // envelope_stamp,
        // envelope_stickers,
        // envelope_color
      };
    } else {
      return {
        envelopeColor: "",
        stampId: "",
        stampImage: ""
        // stickerID:'',
        // stickerImage:'',
        // position_list: [],
        // selected_stickers_ids: []
      };
    }
  }, [invitationCardDetails]);

  useEffect(() => {
    if (!!editor && !!fabric && isCanvasReadyToRender) {
      // !!editor && editor.canvas.clear();
      editor.canvas.setBackgroundColor(
        envelopeColor,
        editor.canvas.renderAll.bind(editor.canvas)
      );
      !!envelopeStickerPositions &&
        envelopeStickerPositions?.length > 0 &&
        envelopeStickerPositions.forEach((item: any) => {
          // if (item.type === "image") {
          if (item.src?.includes(".gif")) {
            const processGif = async (_callBack: any = () => {}) => {
              const { error, dataUrl, delay, frameWidth, framesLength } =
                await gifToSprite(item.src, 300, 300, 2000); // Example max width, height, and duration
              if (error) {
                _callBack({ error });
                // return { error };
              } else {
                _callBack({ dataUrl, delay, frameWidth, framesLength });
                // return { dataUrl, delay, frameWidth, framesLength };
              }
            };

            processGif((data: any) => {
              // console.log("_data", data);
              const { dataUrl, delay, frameWidth, framesLength, error } =
                data || {};

              console.log(
                "decomposedGif_addImage",
                delay,
                frameWidth,
                framesLength,
                error
              );

              const [PLAY, PAUSE, STOP] = [0, 1, 2];

              fabric.Image.fromURL(dataUrl, (img: any) => {
                const sprite: any = img.getElement();
                let framesIndex = 0;
                let start = performance.now();
                let status = PLAY;

                img.width = frameWidth;
                img.height = sprite.naturalHeight;
                img.type = "image";
                // img.top = 200;
                // img.left = 200;

                img.set({
                  left: item.left,
                  top: item.top,
                  width: item.width,
                  height: item.height,
                  scaleX: item.scaleX,
                  scaleY: item.scaleY,
                  angle: item.angle,
                  selectable: false,
                  evented: false
                  // opacity: item.opacity,
                  // visible: item.visible
                });
                img.toObject = function (
                  this: fabric.Image,
                  propertiesToInclude: any
                ) {
                  return fabric.util.object.extend(
                    fabric.Image.prototype.toObject.call(
                      this,
                      propertiesToInclude
                    ),
                    {
                      delay,
                      frameWidth,
                      framesLength,
                      actualImage: item.src
                    }
                  );
                };

                // Handle image rendering and animation
                img._render = function (ctx: any) {
                  if (
                    status === PAUSE ||
                    (status === STOP && framesIndex === 0)
                  )
                    return;

                  const now = performance.now();
                  const delta = now - start;

                  if (delta > delay) {
                    start = now;
                    framesIndex = (framesIndex + 1) % framesLength;
                    this.dirty = true;
                  }

                  ctx.drawImage(
                    sprite,
                    frameWidth * framesIndex,
                    0,
                    frameWidth,
                    sprite.height,
                    -this.width / 2,
                    -this.height / 2,
                    frameWidth,
                    sprite.height
                  );
                  editor.canvas.requestRenderAll();
                };

                function animate() {
                  if (editor.canvas.contains(img)) {
                    img.dirty = true;
                    editor.canvas.renderAll();
                    fabric.util.requestAnimFrame(animate);
                  }
                }

                img.play = function () {
                  status = PLAY;
                  this.dirty = true;
                  animate();
                };

                img.pause = function () {
                  status = PAUSE;
                  this.dirty = false;
                };

                img.stop = function () {
                  status = STOP;
                  framesIndex = 0;
                  this.dirty = true;
                };

                img.getStatus = () => ["Playing", "Paused", "Stopped"][status];

                img.play();
                editor.canvas.add(img);
              });
            });
          } else {
            fabric.Image.fromURL(item.src, (img) => {
              // Set the properties from JSON
              img.set({
                left: item.left,
                top: item.top,
                width: item.width,
                height: item.height,
                scaleX: item.scaleX,
                scaleY: item.scaleY,
                angle: item.angle,
                selectable: false,
                evented: false
                // opacity: item.opacity,
                // visible: item.visible
              });

              img.toObject = function (
                this: fabric.Image,
                propertiesToInclude: any
              ) {
                return fabric.util.object.extend(
                  fabric.Image.prototype.toObject.call(
                    this,
                    propertiesToInclude
                  ),
                  {
                    delay: 0,
                    frameWidth: 0,
                    framesLength: 0,
                    actualImage: item.src
                  }
                );
              };

              // Add image to the canvas
              editor.canvas.add(img);
            });
          }

          // }
        });
      editor.canvas.renderAll();
    }
    // Cleanup listeners on unmount or when dependencies change
    return () => {
      !!editor && editor.canvas.clear();
    };
  }, [envelopeStickerPositions, isCanvasReadyToRender]);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    if (!!editor && !!fabric && !isCanvasReadyToRender) {
      !!editor && editor.canvas.clear();
      editor.canvas.renderAll();
      editor.canvas.setBackgroundColor(
        envelopeColor,
        editor.canvas.renderAll.bind(editor.canvas)
      );

      timeoutId = setTimeout(() => setIsCanvasReadyToRender(true), 300);
    }

    return () => {
      clearTimeout(timeoutId);
    };
  }, [editor, fabric]);
  return (
    <>
      <FabricJSCanvas className="sample-canvas" onReady={onReady} />
      {!isCanvasReadyToRender && (
        <Stack spacing={2} className="loaderSaving">
          <CircularProgress size="30px" />
          Loading...
        </Stack>
      )}
    </>
  );
};

export default memo(CustomFrontEnvelopeCanvas);
