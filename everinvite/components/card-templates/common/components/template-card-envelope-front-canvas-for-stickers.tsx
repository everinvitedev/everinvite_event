import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { CanvasCompStyled } from "@/styles/StyledComponents/CanvasCompStyled";
import { Box, CircularProgress, Stack } from "@mui/material";
// import Image from "next/image";
import { memo, useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";

import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { gifToSprite } from "@/lib/functions/_helpers.lib";
import {
  setCardTemplateDetails,
  setEnvelopeStickerPositions
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import FreezedTemplateCardCanvas from "./freezed-template-card-canvas";
// import FreezedCardCanvas from "./freezed-card-canvas";

const TemplateCardEnvelopeFrontCanvasForStickers = () => {
  const dispatch = useDispatch();
  const {
    cardTemplateDetails,
    envelopeStickerPositions,
    savedEnvelopeStickerPositions
  }: any = useAppSelector((s) => s.cardTemplateSlice);

  const { editor, onReady }: any = useFabricJSEditor();

  const { envelopeColor, stampId, stampImage, stickerId, stickerImage } =
    useMemo(() => {
      if (
        !!cardTemplateDetails &&
        !!cardTemplateDetails?.envelope &&
        Object.keys(cardTemplateDetails?.envelope || {})?.length > 0
      ) {
        const {
          color: envelopeColor,
          stamp,
          sticker
        } = cardTemplateDetails?.envelope || {};
        const { _id: stampId, image: stampImage } = stamp || {};
        const { _id: stickerId, image: stickerImage } = sticker || {};
        return {
          envelopeColor,
          stampId,
          stampImage,
          stickerId,
          stickerImage
        };
      } else {
        return {
          envelopeColor: "",
          stampId: "",
          stampImage: "",
          stickerId: "",
          stickerImage: ""
        };
      }
    }, [cardTemplateDetails]);

  const [hasUserSavedStickers, setHasUserSavedStickers] = useState(true);
  const [isSavedStickersLoading, setIsSavedStickersLoading] = useState(false);

  const addImage = () => {
    if (stickerImage.includes(".gif")) {
      const processGif = async (_callBack: any = () => {}) => {
        const { error, dataUrl, delay, frameWidth, framesLength } =
          await gifToSprite(
            `${process.env.NEXT_APP_BASE_URL}/uploads/sticker/${stickerImage}`,
            300,
            300,
            2000
          ); // Example max width, height, and duration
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
        const { dataUrl, delay, frameWidth, framesLength, error } = data || {};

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
          img.top = 200;
          img.left = 200;

          img.set({
            // _id: currently_added_envelope_stickers?._id || "",
            left: envelopeStickerPositions?.length * 10,
            top: envelopeStickerPositions?.length * 10,
            scaleX: 0.5,
            scaleY: 0.5,
            cornerColor: "red",
            cornerSize: 10,
            hasRotatingPoint: true, // Enable rotation functionality
            lockRotation: false, // Allow rotation
            rotatingPointOffset: 0,
            borderColor: "transparent", // Make the border invisible
            padding: 0, // Remove padding
            hasControls: true // Enable other controls
          });

          // Add custom controls and delete button
          img._controlsVisibility = {
            tl: true,
            tr: true,
            br: true,
            bl: true,
            ml: true,
            mt: true,
            mr: true,
            mb: true,
            mtr: true
          };

          // img.controls.deleteControl.visible = true;
          img.controls.mtr.visible = true;
          img.setControlsVisibility({
            copyControl: false
          });
          // if (img.controls.copyControl) {
          //   delete img.controls.copyControl;
          // }

          // Add delete button for the image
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

          img.controls.deleteControl = new fabric.Control({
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

          img.controls.mtr.render = function (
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

          img.controls.mtr.cursorStyle = "grab";

          img.toObject = function (
            this: fabric.Image,
            propertiesToInclude: any
          ) {
            return fabric.util.object.extend(
              fabric.Image.prototype.toObject.call(this, propertiesToInclude),
              {
                delay,
                frameWidth,
                framesLength,
                actualImage: `${process.env.NEXT_APP_BASE_URL}/uploads/sticker/${stickerImage}`,
                id: stickerImage + envelopeStickerPositions?.length
              }
            );
          };

          // Handle image rendering and animation
          img._render = function (ctx: any) {
            if (status === PAUSE || (status === STOP && framesIndex === 0))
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
          editor.canvas.setActiveObject(img);
          editor.canvas.renderAll();
          const updatedPayload = {
            ...cardTemplateDetails,
            envelope: {
              ...cardTemplateDetails?.envelope,
              sticker: { _id: "", image: "" }
            }
          };
          console.log("updatedPayload", updatedPayload);
          dispatch(setCardTemplateDetails(updatedPayload));
        });
      });
    } else {
      fabric.Image.fromURL(
        `${`${process.env.NEXT_APP_BASE_URL}/uploads/sticker/${stickerImage}`}`,
        (img: any) => {
          // Resize image to 200x200 by default
          img.set({
            // _id: currently_added_envelope_stickers?._id || "",
            left: envelopeStickerPositions?.length * 10,
            top: envelopeStickerPositions?.length * 10,
            scaleX: 0.5,
            scaleY: 0.5,
            cornerColor: "red",
            cornerSize: 10,
            hasRotatingPoint: true, // Enable rotation functionality
            lockRotation: false, // Allow rotation
            rotatingPointOffset: 0,
            borderColor: "transparent", // Make the border invisible
            padding: 0, // Remove padding
            hasControls: true // Enable other controls
          });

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

          img.controls.deleteControl = new fabric.Control({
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

          img.controls.mtr.render = function (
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

          img.controls.mtr.cursorStyle = "grab";

          img.setControlsVisibility({
            copyControl: false
          });

          // if (img.controls.copyControl) {
          //   delete img.controls.copyControl;
          // }

          img.toObject = function (
            this: fabric.Image,
            propertiesToInclude: any
          ) {
            return fabric.util.object.extend(
              fabric.Image.prototype.toObject.call(this, propertiesToInclude),
              {
                delay: 0,
                frameWidth: 0,
                framesLength: 0,
                actualImage: `${process.env.NEXT_APP_BASE_URL}/uploads/sticker/${stickerImage}`,
                id: stickerImage + envelopeStickerPositions?.length
              }
            );
          };

          editor.canvas.add(img);
          editor.canvas.setActiveObject(img);
          editor.canvas.renderAll();
          const updatedPayload = {
            ...cardTemplateDetails,
            envelope: {
              ...cardTemplateDetails?.envelope,
              sticker: { _id: "", image: "" }
            }
          };
          console.log("updatedPayload", updatedPayload);
          dispatch(setCardTemplateDetails(updatedPayload));
        }
      );
    }
  };

  useEffect(() => {
    if (!editor || !fabric) {
      return;
    }
    editor.canvas.setBackgroundColor(
      envelopeColor,
      editor.canvas.renderAll.bind(editor.canvas)
    );
    editor.canvas.renderAll();

    // Add controls to ensure objects stay within canvas boundaries
    editor.canvas.on("object:moving", (e: any) => {
      const obj = e.target;
      obj.setCoords();

      if (obj.left < 0) obj.left = 0;
      if (obj.top < 0) obj.top = 0;

      if (obj.left + obj.width * obj.scaleX > editor.canvas.width) {
        obj.left = editor.canvas.width - obj.width * obj.scaleX;
      }
      if (obj.top + obj.height * obj.scaleY > editor.canvas.height) {
        obj.top = editor.canvas.height - obj.height * obj.scaleY;
      }
    });

    // Ensure resizing stays within canvas boundaries
    editor.canvas.on("object:scaling", (e: any) => {
      const obj = e.target;

      if (obj.left < 0) obj.left = 0;
      if (obj.top < 0) obj.top = 0;

      if (obj.left + obj.width * obj.scaleX > editor.canvas.width) {
        obj.scaleX = (editor.canvas.width - obj.left) / obj.width;
      }
      if (obj.top + obj.height * obj.scaleY > editor.canvas.height) {
        obj.scaleY = (editor.canvas.height - obj.top) / obj.height;
      }
    });

    editor.canvas.renderAll();
  }, [editor, fabric]);

  // Adding Images
  useEffect(() => {
    if (
      // !!currently_added_envelope_stickers?._id &&
      !!stickerId &&
      !!stickerImage &&
      !!editor
    ) {
      addImage();
      console.log(
        "stickerImage----------------------------------------------",
        stickerImage.includes(".gif"),
        stickerImage,
        stickerId
      );
    }
  }, [stickerId, stickerImage]);

  useEffect(() => {
    if (!editor || !fabric) {
      return;
    }

    const updateStickerPositions = () => {
      console.log("called inside", editor.canvas.toJSON().objects);
      const canvasJSON = editor.canvas.toJSON();
      // const modifiedObjects = stickerDuplicateRemoverHandler(
      //   canvasJSON.objects
      // );
      const modifiedObjects = canvasJSON.objects || [];
      console.log("@ payload sticker ", modifiedObjects);

      const filterModifiedObjects =
        !!modifiedObjects && modifiedObjects?.length > 0
          ? modifiedObjects?.map((_object: any) => {
              const {
                // src,
                id,
                left,
                top,
                scaleX,
                scaleY,
                width,
                height,
                angle,
                delay,
                frameWidth,
                framesLength,
                actualImage
              }: any = _object || {};
              return {
                // src,
                id,
                left,
                top,
                scaleX,
                scaleY,
                width,
                height,
                angle,
                delay,
                frameWidth,
                framesLength,
                actualImage
              };
            })
          : [];
      const filterSavedObjects =
        !!envelopeStickerPositions && envelopeStickerPositions?.length > 0
          ? envelopeStickerPositions?.map((_object: any) => {
              const {
                // src,
                id,
                left,
                top,
                scaleX,
                scaleY,
                width,
                height,
                angle,
                delay,
                frameWidth,
                framesLength,
                actualImage
              }: any = _object || {};
              return {
                // src,
                id,
                left,
                top,
                scaleX,
                scaleY,
                width,
                height,
                angle,
                delay,
                frameWidth,
                framesLength,
                actualImage
              };
            })
          : [];

      if (
        !!canvasJSON?.objects &&
        // canvasJSON?.objects?.length > 0 &&
        // JSON.stringify(envelopeStickerPositions) !==
        //   JSON.stringify(modifiedObjects)
        JSON.stringify(filterSavedObjects) !==
          JSON.stringify(filterModifiedObjects)
      ) {
        const payload =
          !!filterModifiedObjects && filterModifiedObjects?.length > 0
            ? filterModifiedObjects?.map((_obj: any) => ({
                ..._obj,
                src: _obj?.actualImage
              }))
            : [];

        dispatch(setEnvelopeStickerPositions(payload));
        console.log(
          "showwwww me inside",
          editor.canvas.toJSON().objects?.map((_obj: any) => _obj.id),
          payload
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
  }, [editor, fabric, envelopeStickerPositions, dispatch]);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    if (
      !!editor &&
      !!fabric &&
      !!hasUserSavedStickers &&
      envelopeStickerPositions?.length > 0
    ) {
      setIsSavedStickersLoading(true);
      editor.canvas.setHeight(1000);
      editor.canvas.setWidth(1000);
      // setTimeout(() => {
      timeoutId = setTimeout(() => {
        envelopeStickerPositions?.forEach((_stickers: any) => {
          const {
            src,
            left,
            top,
            scaleX,
            scaleY,
            width,
            height,
            angle,
            delay,
            frameWidth,
            framesLength,
            actualImage
          } = _stickers || {};
          console.log("inside", _stickers);
          // Check if the sticker is already on the canvas by matching the ID
          const existingObject = editor.canvas
            .toJSON()
            .objects.find((obj: any) => {
              const {
                left: _canvasRenderedObj_left,
                top: _canvasRenderedObj_top,
                scaleX: _canvasRenderedObj_scaleX,
                scaleY: _canvasRenderedObj_scaleY,
                width: _canvasRenderedObj_width,
                height: _canvasRenderedObj_height,
                angle: _canvasRenderedObj_angle,
                delay: _canvasRenderedObj_delay,
                frameWidth: _canvasRenderedObj_frameWidth,
                framesLength: _canvasRenderedObj_framesLength,
                actualImage: _canvasRenderedObj_actualImage
              } = obj;

              return (
                JSON.stringify({
                  left: _canvasRenderedObj_left,
                  top: _canvasRenderedObj_top,
                  scaleX: _canvasRenderedObj_scaleX,
                  scaleY: _canvasRenderedObj_scaleY,
                  width: _canvasRenderedObj_width,
                  height: _canvasRenderedObj_height,
                  angle: _canvasRenderedObj_angle,
                  delay: _canvasRenderedObj_delay,
                  frameWidth: _canvasRenderedObj_frameWidth,
                  framesLength: _canvasRenderedObj_framesLength,
                  actualImage: _canvasRenderedObj_actualImage
                }) ===
                JSON.stringify({
                  left,
                  top,
                  scaleX,
                  scaleY,
                  width,
                  height,
                  angle,
                  delay,
                  frameWidth,
                  framesLength,
                  actualImage
                })
              );
            });

          // If the object is already on the canvas, we don't add it again
          if (existingObject) {
            return; // Skip this iteration if the object already exists
          }
          console.log("inside Dublicate  not", existingObject);
          if (src?.includes(".gif")) {
            console.log("inside _stickers=======================", _stickers);

            const processGif = async (_callBack: any = () => {}) => {
              const { error, dataUrl, delay, frameWidth, framesLength } =
                await gifToSprite(src, 300, 300, 2000); // Example max width, height, and duration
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
                  // _id: currently_added_envelope_stickers?._id || "", // Set the unique ID to track this object
                  left,
                  top,
                  scaleX,
                  scaleY,
                  width,
                  height,
                  angle,
                  cornerColor: "red",
                  cornerSize: 10,
                  hasRotatingPoint: true, // Enable rotation functionality
                  lockRotation: false, // Allow rotation
                  rotatingPointOffset: 0,
                  borderColor: "transparent", // Make the border invisible
                  padding: 0, // Remove padding
                  hasControls: true // Enable other controls
                });

                // Add custom controls and delete button
                img._controlsVisibility = {
                  tl: true,
                  tr: true,
                  br: true,
                  bl: true,
                  ml: true,
                  mt: true,
                  mr: true,
                  mb: true,
                  mtr: true
                };

                // img.controls.deleteControl.visible = true;
                img.controls.mtr.visible = true;

                img.setControlsVisibility({
                  copyControl: false
                });

                // if (img.controls.copyControl) {
                //   delete img.controls.copyControl;
                // }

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
                      actualImage: `${process.env.NEXT_APP_BASE_URL}/uploads/sticker/${src}`
                    }
                  );
                };

                // Add delete button for the image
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

                img.controls.deleteControl = new fabric.Control({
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

                img.controls.mtr.render = function (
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

                img.controls.mtr.cursorStyle = "grab";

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
                      actualImage: src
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
            // Load the image if not already on the canvas
            fabric.Image.fromURL(src, (img: any) => {
              // Set custom properties
              img.set({
                // _id: currently_added_envelope_stickers?._id || "", // Set the unique ID to track this object
                left,
                top,
                scaleX,
                scaleY,
                width,
                height,
                angle,
                cornerColor: "red",
                cornerSize: 10,
                hasRotatingPoint: true, // Enable rotation functionality
                lockRotation: false, // Allow rotation
                rotatingPointOffset: 0,
                borderColor: "transparent", // Make the border invisible
                padding: 0, // Remove padding
                hasControls: true // Enable other controls
              });

              // Add custom controls and delete button
              img._controlsVisibility = {
                tl: true,
                tr: true,
                br: true,
                bl: true,
                ml: true,
                mt: true,
                mr: true,
                mb: true,
                mtr: true
              };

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

              img.controls.deleteControl = new fabric.Control({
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

              img.controls.mtr.render = function (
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

              img.controls.mtr.cursorStyle = "grab";

              img.setControlsVisibility({
                copyControl: false
              });

              // if (img.controls.copyControl) {
              //   delete img.controls.copyControl;
              // }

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
                    actualImage: src
                  }
                );
              };

              editor.canvas.add(img);
            });
          }
        });
        editor.canvas.renderAll();
        setHasUserSavedStickers(false);
        setTimeout(() => setIsSavedStickersLoading(false), 2000);
      }, 200);
    }

    return () => {
      clearTimeout(timeoutId);
    };
  }, [envelopeStickerPositions, hasUserSavedStickers, editor, fabric]);
  return (
    <CanvasCompStyled className="canvasEaselStyld">
      <Box className="canvas_easel">
        <FabricJSCanvas className="sample-canvas" onReady={onReady} />
        {!!stampImage && (
          <Box className="cab_sub_box stampsc">
            <img
              src={`${`${process.env.NEXT_APP_BASE_URL}/uploads/stamp/${stampImage}`}`}
              alt=""
              width={82}
              height={52}
            />
          </Box>
        )}
      </Box>
      {isSavedStickersLoading && (
        <Stack spacing={2} className="loaderSaving">
          <CircularProgress size="30px" />
          Loading...
        </Stack>
      )}

      <Box className="canvas_bg">
        {cardTemplateDetails ? (
          cardTemplateDetails?.categoryName == "upload_your_own" ? (
            <FreezedTemplateCardCanvas />
          ) : cardTemplateDetails?.templateCardfileType == "image" ? (
            <CustomImagePreviewer
              src={cardTemplateDetails?.templateCardfile || ""}
              width={456}
              height={612}
              page="card_template"
            />
          ) : (
            <CustomVideoPreviewer
              src={cardTemplateDetails?.templateCardfile || ""}
              width={456}
              height={612}
              page="card_template"
            />
          )
        ) : null}
      </Box>
    </CanvasCompStyled>
  );
};

export default memo(TemplateCardEnvelopeFrontCanvasForStickers);
