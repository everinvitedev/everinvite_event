import { Box, Button, Grid, InputLabel, Paper, Stack, Typography } from "@mui/material";
import { memo, useMemo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "sonner";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import UserIcon from "@/ui/Icons/UserIcon";
import MailIcon from "@/ui/Icons/MailIcon";
import CallIcon from "@/ui/Icons/CallIcon";
import PasteIcon from "@/ui/Icons/PasteIcon";
import UserBookIcon from "@/ui/Icons/UserBookIcon";
import FileUploadIcon from "@/ui/Icons/FileUploadIcon";
import CustomSwitch from "@/ui/CustomSwitch/CustomSwitch";
import { handleKeyPress, handlePhonePaste } from "@/lib/functions/_helpers.lib";
import validationText from "@/json/messages/validationText";
import {
  CardPaper,
  GridColBox,
  RecipientSidebarBox
} from "@/styles/StyledComponents/AddRecipientsStyled";
import { SwitchWithHeadStyled } from "@/styles/StyledComponents/SwitchWithHeadStyled";

type Inputs = {
  email: string;
  full_name: string;
  phone?: string;
};

const validationSchema = yup.object().shape({
  email: yup
    .string()
    .email(validationText.error.email_format)
    .required(validationText.error.enter_email),
  full_name: yup
    .string()
    .trim()
    .required(validationText.error.fullName)
    .max(35, validationText.error.full_name_char_validation),
  phone: yup
    .string()
    .nullable()
    .notRequired()
    .test(
      "phone-length",
      validationText.error.phone_min_length,
      (value) => !value || value.length >= 10
    )
    .test(
      "phone-length-max",
      validationText.error.phone_max_length,
      (value) => !value || value.length <= 12
    )
});

interface AddGuestSidebarProps {
  guests: Array<{ id: string; name: string; email: string; phone?: string }>;
  onAddGuest: (guest: { name: string; email: string; phone?: string }) => void;
  showGuestList: boolean;
  onToggleGuestList: (checked: boolean) => void;
  onOpenModal: (modalType: string) => void;
}

const AddGuestSidebar = ({
  guests,
  onAddGuest,
  showGuestList,
  onToggleGuestList,
  onOpenModal
}: AddGuestSidebarProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<Inputs>({
    resolver: yupResolver(validationSchema)
  });

  const onAddingContact = (data: Inputs) => {
    const { full_name, email, phone } = data || {};

    // Check if guest already exists
    const emailExists = guests.some(
      (guest) => guest.email.toLowerCase() === email.toLowerCase()
    );

    if (emailExists) {
      toast.error(`${email} is already exist in the guest list`);
      return;
    }

    onAddGuest({
      name: full_name,
      email: email,
      phone: phone || undefined
    });

    reset();
    toast.success("Guest added successfully");
  };

  return (
    <RecipientSidebarBox className="shadow-primary lftpanel lftRecipent invitation giftoverflowcmn" sx={{ width: '100% !important', minWidth: '100%' }}>
      <Typography variant="h2">Add New Guest</Typography>
      <CardPaper elevation={0} className="shadow-primary" sx={{ width: '100%' }}>
        <form onSubmit={handleSubmit(onAddingContact)} style={{ width: '100%' }}>
          <Box className="cmn-control" sx={{ width: '100%' }}>
            <InputLabel>Name*</InputLabel>
            <Box sx={{ width: '100%' }}>
              <InputFieldCommon
                placeholder="Enter name"
                adorMentIcon={<UserIcon />}
                {...register("full_name")}
                sx={{ width: '100%' }}
                fullWidth
              />
            </Box>
            {!!errors && !!errors?.full_name?.message && (
              <span className="errMsg">{errors?.full_name?.message}</span>
            )}
          </Box>
          <Box className="cmn-control" sx={{ width: '100%' }}>
            <InputLabel>Email Address*</InputLabel>
            <Box sx={{ width: '100%' }}>
              <InputFieldCommon
                placeholder="Enter email address"
                type="email"
                adorMentIcon={<MailIcon />}
                {...register("email")}
                sx={{ width: '100%' }}
                fullWidth
              />
            </Box>
            {!!errors && !!errors?.email?.message && (
              <span className="errMsg">{errors?.email?.message}</span>
            )}
          </Box>
          <Box className="cmn-control" sx={{ width: '100%' }}>
            <InputLabel>Phone Number</InputLabel>
            <Box sx={{ width: '100%' }}>
              <InputFieldCommon
                placeholder="Enter phone number"
                adorMentIcon={<CallIcon />}
                {...register("phone")}
                onKeyPress={handleKeyPress}
                onPaste={handlePhonePaste}
                sx={{ width: '100%' }}
                fullWidth
              />
            </Box>
            {!!errors && !!errors?.phone?.message && (
              <span className="errMsg">{errors?.phone?.message}</span>
            )}
          </Box>
          <CustomButtonPrimary
            variant="contained"
            color="primary"
            fullWidth
            className="primaryadd-btn"
            type="submit"
          >
            Add Guest
          </CustomButtonPrimary>
        </form>
      </CardPaper>
      <Paper
        component={Button}
        elevation={0}
        startIcon={<PasteIcon />}
        className="shadow-primary paste-list"
        fullWidth
        onClick={() => onOpenModal("paste-string")}
        sx={{ fontSize: '14px', fontWeight: 500 }}
      >
        Paste a List
      </Paper>
      <GridColBox>
        <Grid container spacing={1.5}>
          <Grid item xs={6}>
            <Button
              className="square-paper sqrBtnStyld shadow-primary"
              onClick={() => onOpenModal("address-book")}
            >
              <Box className="sqrPaperInner">
                <i>
                  <UserBookIcon />
                </i>
                <Typography variant="body1" sx={{ fontSize: '14px', fontWeight: 500 }}>
                  Search From Address Book
                </Typography>
              </Box>
            </Button>
          </Grid>
          <Grid item xs={6}>
            <Stack
              alignItems="center"
              justifyContent="center"
              className="square-paper shadow-primary"
              component={Paper}
              elevation={0}
            >
              <Box
                className="sqrPaperInner"
                onClick={() => onOpenModal("upload-csv")}
              >
                <label htmlFor="customUpload" className="upload-label">
                  <i>
                    <FileUploadIcon />
                  </i>
                  <Typography variant="body1" sx={{ fontSize: '14px', fontWeight: 500 }}>Upload CSV/XLS File</Typography>
                </label>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </GridColBox>

      <SwitchWithHeadStyled className="backShowPublic">
        <Box className="enableSwitchGift">
          <Box className="enableSwitchGiftLf">
            <Typography variant="body1">
              Do you want to show guest to the public?
            </Typography>
          </Box>
          <Box className="enableSwitchGiftRt">
            <CustomSwitch
              checked={showGuestList}
              onChange={(e) => onToggleGuestList(e.target.checked)}
            />
          </Box>
        </Box>
      </SwitchWithHeadStyled>
    </RecipientSidebarBox>
  );
};

export default memo(AddGuestSidebar);

