import BtnLoader from "@/components/BtnLoader/BtnLoader";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { Box, Stack, Typography } from "@mui/material";
import { memo } from "react";

const DeleteRecipientModal = ({
  open,
  modalHandler,
  callBack = () => {},
  btnLoading
}: any) => {
  return (
    <MuiModalWrapper
      open={open}
      onClose={() => modalHandler({})}
      title=""
      isClose
      className="cmnModalStyled cmnwithCloseModal importContact"
    >
      <BtoBModalWrap>
        <Box className="secheadingModal">
          <Typography variant="h2" className="HeadingModalHd">
            Are You Sure You Want To Delete?
          </Typography>
        </Box>

        <Stack
          direction="column"
          alignItems="center"
          className="Btn_Stack gapmarginTop"
        >
          {!btnLoading ? (
            <CustomButtonPrimary
              variant="contained"
              color="primary"
              fullWidth
              onClick={callBack}
            >
              Yes
            </CustomButtonPrimary>
          ) : (
            <CustomButtonPrimary variant="contained" color="primary" fullWidth>
              <BtnLoader btnText="Deleting" />
            </CustomButtonPrimary>
          )}
          <CustomButtonPrimary
            variant="text"
            color="primary"
            onClick={() => modalHandler({})}
            fullWidth
          >
            No
          </CustomButtonPrimary>
        </Stack>
      </BtoBModalWrap>
    </MuiModalWrapper>
  );
};

export default memo(DeleteRecipientModal);
