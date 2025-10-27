/* eslint-disable react/no-array-index-key */
import { ViewDataModal } from "@/styles/layout/ModalWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import UploadIcon2 from "@/ui/Icons/UploadIcon2";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import {
  Box,
  Button,
  List,
  ListItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import { memo, useMemo, useState } from "react";
import SearchContactFromAddresssBook from "../components/search-contact-from-addresss-book";
import AddContactFromJson from "../components/add-contact-from-json";
import AddContactFromCsv from "../components/add-contact-from-csv";
import AddContactFromString from "../components/add-contact-from-string";
// import AddContactFromCsv from "../components/add-contact-from-csv";
// import AddContactFromJson from "../components/add-contact-from-json";
// import SearchContactFromAddresssBook from "../components/search-contact-from-addresss-book";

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

const AddRecipientModal = ({
  open,
  modalActionType,
  modalHandler,
  _callBackAction=()=>{}
}: any) => {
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
                <AddContactFromJson modalHandler={modalHandler} />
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
                <AddContactFromCsv modalHandler={modalHandler} />
              </Box>
            </Box>
          );
        case "paste-string":
          return (
            <Box className="secheadingModal">
              <Typography variant="h2" className="HeadingModalHd">
                Add Contacts
              </Typography>
              <Box className="data_blk">
                <AddContactFromString modalHandler={modalHandler} />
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
      <ViewDataModal>{renderModalActionSection}</ViewDataModal>
    </MuiModalWrapper>
  );
};

export default memo(AddRecipientModal);
