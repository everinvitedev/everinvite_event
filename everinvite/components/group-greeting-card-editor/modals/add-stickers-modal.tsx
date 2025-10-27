import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { setGreetingCardsDetails } from "@/reduxtoolkit/slices/cardsSlice";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import { primaryColors } from "@/themes/_muiPalette";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import TickIcon from "@/ui/Icons/TickIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { Box, Grid, Stack, Typography } from "@mui/material";
import Image from "next/image";
import { ChangeEvent, memo, useState } from "react";
import { useDispatch } from "react-redux";

const AddStickersModal = ({ open, modalHandler }: any) => {
  const dispatch = useDispatch();
  const { greetingCard }: any = useAppSelector((s) => s.cardsSlice);
  const [spacing, setSpacing] = useState(2);
  const [selectedStickers, setSelectedStickers] = useState<any>([]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSpacing(Number((event.target as HTMLInputElement).value));
  };
  const handleSelectedStickerArrange = (_sticker: string = "") => {
    if (selectedStickers?.includes(_sticker)) {
      setSelectedStickers(
        selectedStickers.filter(
          (_existedSticker: string) => _existedSticker != _sticker
        )
      );
    } else {
      setSelectedStickers([...selectedStickers, _sticker]);
    }
  };

  const addUserSelectedStickers = () => {
    const updatedPayload = {
      ...greetingCard,
      cardDetails: {
        ...greetingCard?.cardDetails,
        initial: {
          ...greetingCard?.cardDetails?.initial,
          stickers: selectedStickers
        }
      }
    };
    console.log("updatedPayload", updatedPayload);
    dispatch(setGreetingCardsDetails(updatedPayload));
    modalHandler();
  };

  const jsx = `
  <Grid container spacing={${spacing}}>
  `;
  //   setGreetingCardsDetails
  console.log("greetingCard", greetingCard);
  console.log("selectedStickers", selectedStickers);

  return (
    <MuiModalWrapper
      open={open}
      onClose={modalHandler}
      title=""
      isClose
      className="cmnModalStyled cmnwithCloseModal importContact"
    >
      <BtoBModalWrap>
        <Box className="secheadingModal">
          <Typography variant="h2" className="HeadingModalHd">
            Select Stickers
          </Typography>
          <Typography variant="body1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
            commodo at sit mi sed gravida et imperdiet
          </Typography>
          <Box
            sx={{
              marginTop: "20px",
              maxHeight: "300px",
              overflow: "auto",
              paddingBottom: "8px"
            }}
          >
            <Grid sx={{ flexGrow: 1 }} container spacing={2}>
              <Grid item xs={12}>
                <Grid
                  container
                  spacing={spacing}
                  sx={{ justifyContent: "center" }}
                >
                  {[
                    assest?.stamp_two_1,
                    assest?.stamp_two_3,
                    assest?.stamp_two_4
                  ].map((_img, index) => (
                    <Grid key={index + 1} item>
                      <Box
                        sx={(theme) => ({
                          position: "relative",
                          width: 100,
                          height: 100,
                          borderRadius: "8px",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          border: `1px solid ${primaryColors.borderprimary}`,
                          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.13)",
                          backgroundColor: "#fff",
                          ...theme.applyStyles("dark", {
                            backgroundColor: "#1A2027"
                          })
                        })}
                        onClick={() => handleSelectedStickerArrange(_img)}
                      >
                        {selectedStickers.includes(_img) &&  <i
                          style={{
                            position: "absolute",
                            top: "5px",
                            right: "5px"
                          }}
                        >
                          <TickIcon />
                        </i>}
                        <Image
                          src={_img}
                          width={42}
                          height={42}
                          alt="no image"
                        />
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Box>
          <Stack
            direction="column"
            alignItems="center"
            className="Btn_Stack gapmarginTop"
          >
            <CustomButtonPrimary
              variant="contained"
              color="primary"
              fullWidth
              onClick={addUserSelectedStickers}
            >
              Add
            </CustomButtonPrimary>
            <CustomButtonPrimary
              variant="text"
              color="primary"
              fullWidth
              onClick={() => modalHandler("")}
            >
              Cancel
            </CustomButtonPrimary>
          </Stack>
        </Box>
      </BtoBModalWrap>
    </MuiModalWrapper>
  );
};

export default memo(AddStickersModal);
