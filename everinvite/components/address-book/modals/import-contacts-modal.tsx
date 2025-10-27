import { ImportContactSecWrapper } from "@/components/ImportContactSec/ImportContactSec";
import { BtoBModalWrap, ViewDataModal } from "@/styles/layout/ModalWrapper";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { Box, Typography } from "@mui/material";
import { memo, useCallback, useState } from "react";
import ImportContactByCsv from "../components/import-contact-by-csv";
import UserGivenContactByJson from "../components/user-given-contact-by-json";
import ImportContactFromString from "../components/import-contact-from-string";

const ImportContactsModal = ({ open, modalHandler }: any) => {
  const [uploadType, setUploadType] = useState("All");
  const typeHandler = useCallback(
    (_type: string) => {
      setUploadType(_type);
    },
    [uploadType]
  );
  return (
    <MuiModalWrapper
      open={open}
      onClose={() => {
        modalHandler();
        typeHandler("All");
      }}
      title=""
      isClose
      className="cmnModalStyled cmnwithCloseModal importContact uploadCsvModal_newWrapper"
    >
      <BtoBModalWrap>
        <Box className="secheadingModal">
          <Typography variant="h2" className="HeadingModalHd">
            Import Contacts
          </Typography>
          <Typography variant="body1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
            commodo at sit mi sed gravida et imperdiet
          </Typography>
        </Box>
        <ImportContactSecWrapper>
          <ViewDataModal>
            {/* {["All", "json"].includes(uploadType) && (
              <UserGivenContactByJson
                modalHandler={modalHandler}
                typeHandler={typeHandler}
              />
            )} */}
            {["All", "string"].includes(uploadType) && (
              <ImportContactFromString
                modalHandler={modalHandler}
                typeHandler={typeHandler}
              />
            )}
            {["All", "csv"].includes(uploadType) && (
              <ImportContactByCsv
                modalHandler={modalHandler}
                typeHandler={typeHandler}
              />
            )}
          </ViewDataModal>
        </ImportContactSecWrapper>
      </BtoBModalWrap>
    </MuiModalWrapper>
  );
};

export default memo(ImportContactsModal);
