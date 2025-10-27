import React, { memo, useEffect, useMemo, useState } from "react";
import { primaryColors } from "@/themes/_muiPalette";
import { Box, Stack, styled } from "@mui/material";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import Image from "next/image";
import assest from "@/json/assest";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";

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

const FreezedUploadYourOwnInvitationCard = ({ customClass }: any) => {
  const { editor, onReady, selectedObjects }: any = useFabricJSEditor();
  const { invitationCardDetails }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );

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

  useEffect(() => {
    if (editor && fabric) {
      const canvas = editor.canvas;

      // Ensure canvas is ready and objects are selectable
      canvas.setHeight(750);
      canvas.setWidth(580);
      canvas.setBackgroundColor("white", canvas.renderAll.bind(canvas));

      const { templateCardfile, file_style } = invitationCardDetails || {};
      console.log("showwww===>", invitationCardDetails);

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

  return (
    <CardDesignStyled>
      <Box
        className={
          customClass ? `flipCardDesignOtr ${customClass}` : "flipCardDesignOtr"
        }
      >
        <Box className="flipCardDesign">
          <Box className="cardDesignOuter">
            <Box className="frontcardDesign">
              <Box className="frontWrappHead">
                <Box className="frontWrappHeadMain">
                  <FabricJSCanvas className="sample-canvas" onReady={onReady} />
                </Box>
              </Box>
            </Box>

            <Box className="backcardDesign">
              {/* <Image src={backCard} width={2403} height={2484} alt="no image" /> */}
              <Image
                src={
                  process.env.NEXT_APP_BASE_URL +
                  "/uploads/envelope/" +
                  envelopeImage
                }
                width={2403}
                height={2484}
                alt="no image"
              />
              <Image
                className="custom_cardBack"
                src={
                  process.env.NEXT_APP_BASE_URL + "/uploads/liner/" + linerImage
                }
                alt=""
                width={1521}
                height={1604}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </CardDesignStyled>
  );
};

export default memo(FreezedUploadYourOwnInvitationCard);
