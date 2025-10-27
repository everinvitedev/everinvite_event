import { Box, Typography } from "@mui/material";
import { memo, useMemo } from "react";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { ViewDataModal } from "@/styles/layout/ModalWrapper";
import AddGuestFromCsv from "./add-guest-from-csv";
import AddGuestFromList from "./add-guest-from-list";
import AddGuestFromAddressBook from "./add-guest-from-address-book";

interface AddGuestModalProps {
  open: boolean;
  modalType: string;
  onClose: () => void;
  onAddGuests: (guests: Array<{ name: string; email: string; phone?: string }>) => void;
  existingGuests: Array<{ email: string }>;
}

const AddGuestModal = ({
  open,
  modalType,
  onClose,
  onAddGuests,
  existingGuests
}: AddGuestModalProps) => {
  const renderModalContent = useMemo(() => {
    switch (modalType) {
      case "upload-csv":
        return (
          <Box className="secheadingModal">
            <Typography variant="h2" className="HeadingModalHd">
              Add Contacts
            </Typography>
            <Box className="data_blk">
              <AddGuestFromCsv
                onAddGuests={onAddGuests}
                onCancel={onClose}
                existingGuests={existingGuests}
              />
            </Box>
          </Box>
        );
      case "paste-string":
      case "paste-list":
        return (
          <Box className="secheadingModal">
            <Typography variant="h2" className="HeadingModalHd">
              Add Contacts
            </Typography>
            <Box className="data_blk">
              <AddGuestFromList
                onAddGuests={onAddGuests}
                onCancel={onClose}
                existingGuests={existingGuests}
              />
            </Box>
          </Box>
        );
      case "address-book":
        return (
          <AddGuestFromAddressBook
            onAddGuests={onAddGuests}
            onCancel={onClose}
            existingGuests={existingGuests}
          />
        );
      default:
        return <Box />;
    }
  }, [modalType, onAddGuests, onClose, existingGuests]);

  const modalClassName = modalType === "address-book" 
    ? "cmnModalStyled cmnwithCloseModal importContact importContactAddress"
    : "cmnModalStyled cmnwithCloseModal importContact viewDataModal";

  return (
    <MuiModalWrapper
      open={open}
      onClose={onClose}
      title=""
      isClose
      className={modalClassName}
    >
      <ViewDataModal>{renderModalContent}</ViewDataModal>
    </MuiModalWrapper>
  );
};

export default memo(AddGuestModal);

