import { AddRecipientsProps } from "@/reduxtoolkit/interfaces/interfaces";
import {
  CardPaper,
  GridColBox,
  RecipientSidebarBox
} from "@/styles/StyledComponents/AddRecipientsStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import BackArrowIocn from "@/ui/Icons/BackArrowIocn";
import CallIcon from "@/ui/Icons/CallIcon";
import FileUploadIcon from "@/ui/Icons/FileUploadIcon";
import GoogleIcon from "@/ui/Icons/GoogleIcon";
import MailIcon from "@/ui/Icons/MailIcon";
import PasteIcon from "@/ui/Icons/PasteIcon";
import PostMessageIcon from "@/ui/Icons/PostMessageIcon";
import UserBookIcon from "@/ui/Icons/UserBookIcon";
import UserIcon from "@/ui/Icons/UserIcon";
import {
  Box,
  Button,
  Grid,
  IconButton,
  InputLabel,
  Paper,
  Stack,
  Typography
} from "@mui/material";
import React from "react";
import { ButtonSize } from "typescript/enums";
import SwitchWithHead from "../SwitchWithHead/SwitchWithHead";
import FlowCommonButton from "./FlowCommonButton";

const GuestSidebar: React.FC<AddRecipientsProps> = ({
  recipientListShow,
  className,
  crossModalClose = () => {},
  NextClickCard,
  prevClickCard,
  ...props
}) => {
  console.log(crossModalClose);

  return (
    <RecipientSidebarBox
      className={`shadow-primary lftpanel lftRecipent cmnrecipentLft invitation giftoverflowcmn ${className}`}
      {...props}
    >
      <Typography variant="h2">Add New Guest</Typography>
      <CardPaper elevation={0} className="shadow-primary">
        <Box className="cmn-control">
          <InputLabel>Name*</InputLabel>
          <InputFieldCommon
            placeholder="Enter name"
            adorMentIcon={<UserIcon />}
          />
        </Box>
        <Box className="cmn-control">
          <InputLabel>Email Address*</InputLabel>
          <InputFieldCommon
            placeholder="Enter email address"
            type="email"
            adorMentIcon={<MailIcon />}
          />
        </Box>
        <Box className="cmn-control">
          <InputLabel>Phone Number</InputLabel>
          <InputFieldCommon
            placeholder="Enter phone number"
            type="email"
            adorMentIcon={<CallIcon />}
          />
        </Box>
        <CustomButtonPrimary
          variant="contained"
          color="primary"
          fullWidth
          className="primaryadd-btn"
          onClick={recipientListShow}
        >
          Add Guest
        </CustomButtonPrimary>
      </CardPaper>
      <Paper
        component={Button}
        elevation={0}
        startIcon={<PasteIcon />}
        className="shadow-primary paste-list"
        fullWidth
      >
        Paste a List
      </Paper>
      <GridColBox>
        <Grid container spacing={1.5}>
          <Grid item xs={6}>
            <Button className="square-paper sqrBtnStyld shadow-primary">
              <Box className="sqrPaperInner">
                <i>
                  <PostMessageIcon />
                </i>
                <Typography variant="body1">
                  Use Past
                  <br /> Guest Lists
                </Typography>
              </Box>
            </Button>
          </Grid>
          <Grid item xs={6}>
            <Button className="square-paper sqrBtnStyld shadow-primary">
              <Box className="sqrPaperInner">
                <i>
                  <UserBookIcon />
                </i>
                <Typography variant="body1">
                  Search From Address Book
                </Typography>
              </Box>
            </Button>
          </Grid>
          <Grid item xs={6}>
            <Button className="square-paper sqrBtnStyld shadow-primary">
              <Box className="sqrPaperInner">
                <i>
                  <GoogleIcon />
                </i>
                <Typography variant="body1">
                  Import From
                  <br /> Google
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
              <Box className="sqrPaperInner">
                <input type="file" hidden id="customUpload" />
                <label htmlFor="customUpload" className="upload-label">
                  <i>
                    <FileUploadIcon />
                  </i>
                  <Typography variant="body1">Upload CSV/XLS File</Typography>
                </label>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </GridColBox>

      <SwitchWithHead customClass="backShowPublic">
        <Typography variant="body1">
          Do you want to show guest to the public?
        </Typography>
      </SwitchWithHead>
      <Box
        className="mblOpenBtn mblOpenBtnGlbl"
        sx={{ marginTop: "18px", display: { xs: "block", lg: "none" } }}
      >
        <IconButton className="backbtnCmnDesign" onClick={prevClickCard}>
          <BackArrowIocn />
        </IconButton>
        <FlowCommonButton
          btnText="Next"
          ButtonSize={ButtonSize.LARGE}
          buttonClickNext={NextClickCard}
          normalText="Review & Send"
        />
      </Box>
    </RecipientSidebarBox>
  );
};

export default GuestSidebar;
