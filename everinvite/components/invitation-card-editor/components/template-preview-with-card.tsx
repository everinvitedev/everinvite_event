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
import FinalInvitationPreviewArea from "./final-invitation-preview-area";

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

const TemplatePreviewWithCard = ({ customClass }: any) => {
  const { editor, onReady, selectedObjects }: any = useFabricJSEditor();
  const { invitationCardDetails }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );

  const [loadedFonts, setLoadedFonts] = useState<string[]>([]);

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

  console.log(
    "background===========================",
    invitationCardDetails?.templateCardfile
  );
  useEffect(() => {
    if (editor && fabric && loadedFonts?.length > 0) {
      const canvas = editor.canvas;

      canvas.clear();

      // Ensure canvas is ready and objects are selectable
      canvas.setHeight(750);
      canvas.setWidth(580);

      // Load and set background image (same as before)
      if (invitationCardDetails?.templateCardfileType == "image") {
        fabric.Image.fromURL(
          process.env.NEXT_APP_BASE_URL +
            "/uploads/card_template/" +
            "demo-card.png",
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
            hoverCursor: "default"
          }) as fabric.Text & { id?: string };

          fabricText.id = textObj?._id || "nooooooooooooooooooooooo"; // Add the id property
          fabricText.selectable = false; // Add the id property

          canvas.add(fabricText);
          canvas.renderAll(); // Ensure the canvas re-renders

          // setHasAnyText(false); // Prevent adding text multiple times
        });
    }
  }, [editor, fabric, invitationCardDetails, loadedFonts]);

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
    <>
      <CardDesignStyled>
        <Box
          className={
            customClass
              ? `flipCardDesignOtr ${customClass}`
              : "flipCardDesignOtr"
          }
        >
          <Box className="flipCardDesign">
            <Box className="cardDesignOuter">
              <Box className="frontcardDesign">
                <Box className="frontWrappHead">
                  <Box className="frontWrappHeadMain">
                    <FabricJSCanvas
                      className="sample-canvas"
                      onReady={onReady}
                    />
                    {invitationCardDetails?.templateCardfileType == "video" && (
                      <Box className="customVideoFloat">
                        <CustomVideoPreviewer
                          src={invitationCardDetails?.templateCardfile || ""}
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
                    process.env.NEXT_APP_BASE_URL +
                    "/uploads/liner/" +
                    linerImage
                  }
                  alt=""
                  width={1521}
                  height={1604}
                />
                {renderAppliedFontsInTransparent}
              </Box>
            </Box>
          </Box>
          {/* <FlowCommonButton
          btnText="Greeting Card (Optional)"
          ButtonSize={ButtonSize.LARGE}
          customClass="thankYoubtnDwn"
        /> */}
        </Box>
      </CardDesignStyled>
      <FinalInvitationPreviewArea />
    </>
  );
};

export default memo(TemplatePreviewWithCard);
