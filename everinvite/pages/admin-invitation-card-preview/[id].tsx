import { Box, CircularProgress } from "@mui/material";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
// import Image from "next/image";
import { memo, useEffect, useMemo, useState } from "react";

import { useGreetingCardDetails } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { AdminCardDesignStyled } from "@/styles/StyledComponents/AdminCardDesignStyled";
import { AdminCardEditorWrapStyle } from "@/styles/StyledComponents/AdminCardEditorWrapStyle";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import { Stack } from "@mui/system";
import { useRouter } from "next/router";
import CustomVideoPreviewer from "@/components/custom-video-previewer";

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

const AdminInvitationCardPreview = () => {
  const router = useRouter();
  const { editor, onReady } = useFabricJSEditor();

  const [loadedFonts, setLoadedFonts] = useState<string[]>([]);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [cardTextList, setCardTextList] = useState([]);
  const [isTemplateDetailsApiCalled, setIsTemplateDetailsApiCalled] =
    useState(false);

  const { data, isLoading, isSuccess, isFetched, isFetching, refetch } =
    useGreetingCardDetails(`${router.query.id || ""}`, "", false, 1, 10);

  const redirectionHandler = () =>
    router.push(`/admin-invitation-card-editor/${router.query.id}`);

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
    if (editor && fabric && isTemplateDetailsApiCalled) {
      const canvas = editor.canvas;
      canvas.clear();
      canvas.renderAll();

      // Ensure canvas is ready and objects are selectable
      canvas.setHeight(750);
      canvas.setWidth(580);

      // Load and set background image (same as before)
      if (data?.upload_type == "image") {
        fabric.Image.fromURL(
          process.env.NEXT_APP_BASE_URL +
            "/uploads/card_template/" +
            data?.file || "",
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

      cardTextList.forEach((textObj: any) => {
        const text =
          textObj.text && typeof textObj.text === "string" ? textObj.text : "";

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
          selectable: false,
          cornerColor: "red",
          cornerSize: 10,
          hasRotatingPoint: true, // Enable rotation functionality
          lockRotation: false, // Allow rotation
          rotatingPointOffset: 0,
          borderColor: "transparent", // Make the border invisible
          padding: 0, // Remove padding
          hasControls: true // Enable other controls
        }) as fabric.Text & { id?: string };

        fabricText.id = textObj?.id; // Add the id property

        canvas.add(fabricText);
        canvas.renderAll();
        setIsTemplateDetailsApiCalled(false);
        setTimeout(() => setIsPreviewLoading(false), 500);
      });
    }
  }, [editor, fabric, cardTextList, isTemplateDetailsApiCalled, data]);

  useEffect(() => {
    if (data && !isLoading) {
      const { card_text } = data || {};
      const cardText = !!card_text ? JSON.parse(card_text || "") : [];
      setCardTextList(cardText);
      setIsTemplateDetailsApiCalled(true);
      console.log("called===>", cardText);
    }
  }, [isSuccess, isLoading, data, isFetched, isFetching]);

  useEffect(() => {
    refetch();
    setIsPreviewLoading(true);
  }, []);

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

  console.log("show me datas", data);

  return (
    <>
      <AdminCardEditorWrapStyle>
        {!!isPreviewLoading && (
          <Stack spacing={2} className="loaderSaving">
            <CircularProgress size="30px" />
            "Loading..."
          </Stack>
        )}
        {renderAppliedFontsInTransparent}
        <Box className="greetingsWrapper">
          <Box className="greetingOuterSec">
            <Box className="GreeteingsEditWrp">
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
              </Box>
              <Box className="greetingbtmBtn">
                <CustomButtonPrimary
                  variant="contained"
                  color="primary"
                  onClick={redirectionHandler}
                >
                  Edit
                </CustomButtonPrimary>
              </Box>
            </Box>
          </Box>
        </Box>
      </AdminCardEditorWrapStyle>
    </>
  );
};

export default memo(AdminInvitationCardPreview);
