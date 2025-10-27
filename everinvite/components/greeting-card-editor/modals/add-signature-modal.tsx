import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { setGreetingCardsDetails } from "@/reduxtoolkit/slices/cardsSlice";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { Box, Stack, Typography } from "@mui/material";
import { memo, useEffect, useState } from "react";
import { useDispatch } from "react-redux";

const AddSignatureModal = ({ open, modalHandler }: any) => {
  const dispatch = useDispatch();
  const { greetingCard }: any = useAppSelector((s) => s.cardsSlice);
  const [userGivenSignature, setUserGivenSignature] = useState("");
  const getUserGivenSignature = (event: any) =>
    setUserGivenSignature(event.target.value);
  const handleUserGivenCardSignature = async () => {
    const updatedPayload = {
      ...greetingCard,
      cardDetails: {
        ...greetingCard?.cardDetails,
        initial: {
          ...greetingCard?.cardDetails?.initial,
          envelope_signature: userGivenSignature
        }
      }
    };
    console.log("updatedPayload", updatedPayload);
    dispatch(setGreetingCardsDetails(updatedPayload));
    setUserGivenSignature("");
    modalHandler();
  };

  useEffect(() => {
    setUserGivenSignature(
      greetingCard?.cardDetails.initial?.envelope_signature || ""
    );
  }, [greetingCard]);
  console.log("greetingCard@@@@@@@@@@@@@@@@@@", userGivenSignature);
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
            Add Signature
          </Typography>
          <Typography variant="body1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
            commodo at sit mi sed gravida et imperdiet
          </Typography>
        </Box>
        {/* <input
          type="text"
          onChange={getUserGivenSignature}
          value={userGivenSignature}
        /> */}
        <InputFieldCommon
          onChange={getUserGivenSignature}
          value={userGivenSignature}
        />
        <Stack
          direction="column"
          alignItems="center"
          className="Btn_Stack gapmarginTop"
        >
          <CustomButtonPrimary
            variant="contained"
            color="primary"
            fullWidth
            onClick={handleUserGivenCardSignature}
          >
            Add
          </CustomButtonPrimary>
          <CustomButtonPrimary
            variant="text"
            color="primary"
            fullWidth
            onClick={modalHandler}
          >
            Cancel
          </CustomButtonPrimary>
        </Stack>
      </BtoBModalWrap>
    </MuiModalWrapper>
  );
};

export default memo(AddSignatureModal);
