import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import { BabyCardWrap } from "@/styles/StyledComponents/BabyCardWrap";
import { TemplateCardTileWrap } from "@/styles/StyledComponents/TemplateCardTileWrap";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import { TemplateCardEntryModalWrapper } from "@/styles/layout/TemplateCardEntryMoalWrapper";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import Crown from "@/ui/Icons/Crown";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { Box, Typography } from "@mui/material";
import { Stack } from "@mui/system";
import { useRouter } from "next/router";
import { memo } from "react";

const TemplateCardEntryModal = ({
  open,
  handelClose,
  preSelectedEnvelopeDetailsByAdmin,
  handleRedirection,
  fileType,
  card_text,
  file,
  description,
  variant,
  background_color,
  thumbnail_image
}: any) => {
  const router = useRouter();

  return (
    <BabyCardWrap>
      <MuiModalWrapper
        open={open}
        onClose={handelClose}
        isClose
        className="babyModal cmnModalStyled cmnwithCloseModal upload_own_modal"
      >
        <TemplateCardEntryModalWrapper>
          <Box
            className="modalImg modalImgNew"
            sx={{
              ...(!!background_color
                ? background_color?.includes("#")
                  ? {
                      backgroundColor: background_color || "#b4dfdd"
                    }
                  : {
                      background: `url(${
                        process.env.NEXT_APP_BASE_URL +
                        "/uploads/texture/" +
                        background_color
                      }) no-repeat 0 0`,
                      backgroundSize: "cover"
                    }
                : {border: "1px solid black" })
            }}
          >
            {variant == "Premium" && (
              <i
                style={{
                  position: "absolute",
                  top: "11%",
                  left: "16%",
                  zIndex: "100",
                  filter: "drop-shadow(2px 4px 6px black)"
                }}
              >
                <Crown iconHeight="26" iconWidth="32" />
              </i>
            )}
            <Box
              className={
                preSelectedEnvelopeDetailsByAdmin &&
                Object.keys(preSelectedEnvelopeDetailsByAdmin || {})?.length > 0
                  ? "modalImgInside imgbackModalimg envelopselctModal"
                  : "modalImgInside envelopselctModal"
              }
            >
              <Box
                className={`frontWrappHeadMain ${
                  preSelectedEnvelopeDetailsByAdmin?.envelope_image
                    ? "has_envelope"
                    : ""
                }`}
              >
                {fileType === "video" && (
                  <Box className="customVideoFloat">
                    <CustomVideoPreviewer
                      className="custom_video"
                      // src={file || ""}
                      src={thumbnail_image || file}
                      width={2423}
                      height={2600}
                      page="categorical_pages"
                    />
                  </Box>
                )}
                {fileType === "image" && (
                  <Box className="customVideoFloat">
                    <CustomImagePreviewer
                      className="custom_video"
                      src={thumbnail_image || file}
                      width={"100%"}
                      height={2600}
                      page="categorical_pages"
                    />
                  </Box>
                )}
              </Box>
              {preSelectedEnvelopeDetailsByAdmin &&
                Object.keys(preSelectedEnvelopeDetailsByAdmin || {}).length >
                  0 && (
                  <Box className="img_upAncWrprBackcard">
                    <CustomImagePreviewer
                      src={
                        preSelectedEnvelopeDetailsByAdmin?.envelope_image || ""
                      }
                      width={1800}
                      height={1800}
                      page="card_envelope"
                    />
                  </Box>
                )}
            </Box>
          </Box>
          {!!description && (
            <Typography
              className="modalPara templateParaCard"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          )}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="center"
            // spacing="10px"
            className="Btn_Stack"
            flexWrap="wrap"
          >
            {router.pathname.includes("invitation-card") ? (
              <CustomButtonPrimary
                variant="contained"
                // variant={variant == "Free" ? "contained" : "text"}
                color="primary"
                fullWidth
                className="tryPremBtn"
                // className={variant == "Free" ? "tryPremBtn" : "tryPremBtn free"}
                onClick={handleRedirection}
              >
                Continue
              </CustomButtonPrimary>
            ) : (
              <>
                <CustomButtonPrimary
                  variant="contained"
                  // variant={variant == "Free" ? "contained" : "text"}
                  color="primary"
                  fullWidth
                  className="tryPremBtn"
                  // className={variant == "Free" ? "tryPremBtn" : "tryPremBtn free"}
                  onClick={() => handleRedirection("single")}
                >
                  Continue with single greeting
                </CustomButtonPrimary>
                <CustomButtonPrimary
                  variant="outlined"
                  // variant={variant == "Free" ? "contained" : "text"}
                  color="primary"
                  fullWidth
                  className="tryPremBtn"
                  // className={variant == "Free" ? "tryPremBtn" : "tryPremBtn free"}
                  onClick={() => handleRedirection("group-greetings")}
                >
                  Continue with group greeting
                </CustomButtonPrimary>
              </>
            )}
          </Stack>
        </TemplateCardEntryModalWrapper>
      </MuiModalWrapper>
    </BabyCardWrap>
  );
};

export default memo(TemplateCardEntryModal);
