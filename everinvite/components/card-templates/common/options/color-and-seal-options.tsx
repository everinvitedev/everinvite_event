import CommonOpton from "@/components/CommonOption/CommonOptoon";
import {
  useEnvelopeColorList,
  useEnvelopeSealList
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { setCardTemplateDetails } from "@/reduxtoolkit/slices/cardTemplateSlice";
import { EnvelopColorStyled } from "@/styles/StyledComponents/EnvelopColorStyled";
import { SealOptionsStyled } from "@/styles/StyledComponents/SealOptionsStyled";
import Crown from "@/ui/Icons/Crown";
import NoDataIcon from "@/ui/Icons/NoDataIcon";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  ListItem,
  Skeleton,
  styled,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import Image from "next/image";
import { memo, useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";

const ColorSealCompStyled = styled(Box)`
  .envelop_options {
    margin: 0 0 18px;
  }
`;

const ColorAndSealOptions = () => {
  const dispatch = useDispatch();
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  //call this function to open modal
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  // EVENELOPE COLOR LIST API CALL
  const {
    data: envelopeColorListData,
    isLoading: isColorListLoading,
    isSuccess: isColorListSuccess
  } = useEnvelopeColorList();

  // EVENELOPE SEAL LIST API CALL
  const {
    data: envelopeSealListData,
    isLoading: isSealListLoading,
    isSuccess: isSealListSuccess
  } = useEnvelopeSealList();

  // EVENELOPE COLOR SELECTING HANDLER FUNCTION
  const envelopeColorHandler = (_envelopeColor: any) => {
    const { envelope_color, envelope_image, _id } = _envelopeColor || {};
    const updatedPayload = {
      ...cardTemplateDetails,
      envelope: {
        ...cardTemplateDetails?.envelope,
        _id,
        image: envelope_image,
        color: envelope_color
      }
    };
    console.log("_envelopeColor", _envelopeColor);
    dispatch(setCardTemplateDetails(updatedPayload));
  };

  // EVENELOPE SEAL SELECTING HANDLER FUNCTION
  const envelopeSealHandler = (_envelopeSeal: any) => {
    const { _id, image } = _envelopeSeal || {};
    const updatedPayload = {
      ...cardTemplateDetails,
      envelope: {
        ...cardTemplateDetails?.envelope,
        seal: { _id, image }
      }
    };
    console.log("_envelopeSeal", { _id, image });
    dispatch(setCardTemplateDetails(updatedPayload));
  };

  const envelopeColorList = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.variant &&
      !!envelopeColorListData &&
      envelopeColorListData?.length > 0
    ) {
      return cardTemplateDetails?.variant == "Free"
        ? envelopeColorListData?.filter(
            (_envelopeColor: any) => _envelopeColor?.variant == "Free"
          )
        : envelopeColorListData;
    } else {
      return [];
    }
  }, [cardTemplateDetails, envelopeColorListData]);

  const envelopeSealList = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.variant &&
      !!envelopeSealListData &&
      envelopeSealListData?.length > 0
    ) {
      return cardTemplateDetails?.variant == "Free"
        ? envelopeSealListData?.filter(
            (_envelopeColor: any) => _envelopeColor?.variant == "Free"
          )
        : envelopeSealListData;
    } else {
      return [];
    }
  }, [cardTemplateDetails, envelopeSealListData]);

  // CURRENT EVENELOPE COLOR AND SEAL DATA
  const { envelopeId, envelopeColor, envelopeImage, sealId, sealImage } =
    useMemo(() => {
      if (
        !!cardTemplateDetails &&
        !!cardTemplateDetails?.envelope &&
        Object.keys(cardTemplateDetails?.envelope || {})?.length > 0
      ) {
        const {
          id: envelopeId,
          color: envelopeColor,
          image: envelopeImage,
          seal
        } = cardTemplateDetails?.envelope || {};
        const { _id: sealId, image: sealImage } = seal || {};
        return {
          envelopeId,
          envelopeColor,
          envelopeImage,
          sealId,
          sealImage
        };
      } else {
        return {
          envelopeId: "",
          envelopeColor: "",
          envelopeImage: "",
          sealId: "",
          sealImage: ""
        };
      }
    }, [cardTemplateDetails, envelopeColorList]);

  // SET EVENELOPE COLOR AND SEAL INITIALLY
  useEffect(() => {
    if (
      !envelopeId &&
      !envelopeColor &&
      !envelopeImage
      // ||
      // (!sealId && !sealImage)
    ) {
      const {
        envelope_color,
        envelope_image,
        _id: envelope_id
      }: any = !!envelopeColorList && !!envelopeColorList[0]
        ? envelopeColorList[0]
        : {};

      const { image, _id: seal_id }: any =
        !!envelopeSealList && !!envelopeSealList[0] ? envelopeSealList[0] : {};

      const updatedPayload = {
        ...cardTemplateDetails,
        envelope: {
          ...cardTemplateDetails?.envelope,
          ...(!envelopeId && !envelopeColor && !envelopeImage
            ? {
                _id: envelope_id,
                image: envelope_image || "",
                color: envelope_color || ""
              }
            : { _id: "", image: "", color: "" })
          // ...(!sealId && !sealImage
          //   ? { seal: { _id: seal_id, image } }
          //   : { seal: { _id: "", image: "" } })
        }
      };
      console.log("ENVELOPE UPDATED PAYLOAD", updatedPayload);
      dispatch(setCardTemplateDetails(updatedPayload));
    }
  }, [
    isColorListSuccess,
    isColorListLoading,
    envelopeColor,
    envelopeImage,
    envelopeColorList
  ]);

  return (
    <ColorSealCompStyled>
      {/* ENVELOPE OPTIONS */}
      <Box className="envelop_options">
        <CommonOpton title="Envelop Colors">
          <EnvelopColorStyled disablePadding>
            {!isColorListLoading ? (
              !!envelopeColorList && envelopeColorList?.length > 0 ? (
                envelopeColorList.map((item: any) => (
                  <ListItem disablePadding key={item?._id}>
                    {item?.variant == "Premium" && (
                      <i
                        style={{
                          position: "absolute",
                          top: "-14px",
                          left: "50%",
                          zIndex: "100",
                          filter: "drop-shadow(1px 2px 1px black)"
                        }}
                      >
                        <Crown iconHeight={"13"} iconWidth={"16"} />
                      </i>
                    )}
                    <Button
                      className={
                        item?.envelope_color == envelopeColor ? "active" : ""
                      }
                      sx={{
                        backgroundColor: item.envelope_color,
                        "&: hover": {
                          backgroundColor: item.envelope_color
                        }
                      }}
                      onClick={() => envelopeColorHandler(item)}
                    />
                  </ListItem>
                ))
              ) : (
                <>
                  <>
                  There is no envelope yet
                  </>
                </>
              )
            ) : (
              <>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((_sk) => (
                  <ListItem disablePadding key={`_skeleton${_sk}`}>
                    <Skeleton variant="circular" width={35} height={35} />
                  </ListItem>
                ))}
              </>
            )}
          </EnvelopColorStyled>
        </CommonOpton>
      </Box>
      {/* SEAL OPTIONS */}
      <Box className="seal_options">
        <CommonOpton title="Seal">
          <SealOptionsStyled disablePadding>
            {!isSealListLoading ? (
              !!envelopeSealList && envelopeSealList?.length > 0 ? (
                envelopeSealList.map((item: any, index: number) => (
                  <ListItem disablePadding key={`sealOption_${item?._id}`}>
                    {item?.variant == "Premium" && (
                      <i
                        style={{
                          position: "absolute",
                          top: "-14px",
                          left: "50%",
                          zIndex: "100",
                          filter: "drop-shadow(1px 2px 1px black)"
                        }}
                      >
                        <Crown iconHeight={"13"} iconWidth={"16"} />
                      </i>
                    )}
                    <Button
                      type="button"
                      onClick={() => envelopeSealHandler(item)}
                      className={item?._id == sealId ? "active" : ""}
                    >
                      <img
                        src={`${
                          process.env.NEXT_APP_BASE_URL +
                          "/uploads/seal/" +
                          item?.image
                        }`}
                        alt=""
                        width={33}
                        height={32}
                      />
                    </Button>
                  </ListItem>
                ))
              ) : (
                <>
                  There is no seals yet
                </>
              )
            ) : (
              <>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((_sk) => (
                  <ListItem disablePadding key={`skeleton_seal_${_sk}`}>
                    <Skeleton variant="circular" width={35} height={35} />
                  </ListItem>
                ))}
              </>
            )}
          </SealOptionsStyled>
        </CommonOpton>
      </Box>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          <Typography variant="h3">Ready to try premium?</Typography>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            The feature you are trying to use is a premium feature and may incur
            additional cost. Are you sure you want to proceed?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button sx={{ borderRadius: "20px" }} onClick={handleClose}>
            Disagree
          </Button>
          <Button variant="contained" onClick={handleClose} autoFocus>
            Agree
          </Button>
        </DialogActions>
      </Dialog>
    </ColorSealCompStyled>
  );
};

export default memo(ColorAndSealOptions);
