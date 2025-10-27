/* eslint-disable react/no-array-index-key */
import { ViewDataModal } from "@/styles/layout/ModalWrapper";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import {
  Box, Typography
} from "@mui/material";
import { memo, useMemo } from "react";
import AddGuestFromCsv from "../components/add-guest-from-csv";
import AddGuestFromJson from "../components/add-guest-from-json";
import SearchContactFromAddresssBook from "../components/search-contact-from-addresss-book";

interface tableHeadDataProps {
  name: string;
  email: string;
  address: string;
}

interface tableBodyDataProps {
  name: string;
  email: string;
  address: string;
}

export const tableHeadData: tableHeadDataProps[] = [
  {
    name: "Name",
    email: "Email",
    address: "Address"
  }
];

export const tableBodyData: tableBodyDataProps[] = [
  {
    name: "Aditya",
    email: "yopmail@123",
    address: "New york"
  }
];
interface DataItem {
  name: string;
  email: string;
  number: string;
}

const AddGuestModal = ({ open, modalActionType, modalHandler }: any) => {
  const renderModalActionSection = useMemo(() => {
    if (!!modalActionType) {
      switch (modalActionType) {
        case "address-book":
          return <SearchContactFromAddresssBook modalHandler={modalHandler} />;
        case "paste-json":
          return (
            <Box className="secheadingModal">
              <Typography variant="h2" className="HeadingModalHd">
                Add Contacts
              </Typography>
              <Box className="data_blk">
                <AddGuestFromJson modalHandler={modalHandler} />
              </Box>
            </Box>
          );
        case "upload-csv":
          return (
            <Box className="secheadingModal">
              <Typography variant="h2" className="HeadingModalHd">
                Add Contacts
              </Typography>
              <Box className="data_blk">
                <AddGuestFromCsv modalHandler={modalHandler} />
              </Box>
            </Box>
          );
        default:
          return <></>;
      }
    } else {
      return <></>;
    }
  }, [modalActionType, modalHandler]);
  return (
    <MuiModalWrapper
      open={open}
      onClose={() => modalHandler("")}
      title=""
      isClose
      className="cmnModalStyled cmnwithCloseModal importContact viewDataModal"
    >
      <ViewDataModal>
        {/* <Box className="secheadingModal">
          <Typography variant="h2" className="HeadingModalHd">
            Add Contacts
          </Typography>
          <Box className="data_blk">
            {modalActionType == "paste-json" && (
              <AddGuestFromJson modalHandler={modalHandler} />
            )}

            {modalActionType == "upload-csv" && (
              <AddGuestFromCsv modalHandler={modalHandler} />
            )}
          </Box>
        </Box> */}
        {renderModalActionSection}
      </ViewDataModal>
    </MuiModalWrapper>
  );
};

export default memo(AddGuestModal);
