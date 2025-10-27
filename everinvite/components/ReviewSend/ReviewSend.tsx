import Datepickersection from "@/ui/Datepicker/Datepickersection";
import EditPenIcon from "@/ui/Icons/EditPenIcon";
import RadioCheckIocn from "@/ui/Icons/RadioCheckIocn";
import RadioUncheckIcon from "@/ui/Icons/RadioUncheckIcon";
import {
  Box,
  Button,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import React from "react";
import Link from "next/link";
import assest from "@/json/assest";
import { ReviewSendStyled } from "@/styles/StyledComponents/ReviewSendStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CardIcon from "@/ui/Icons/CardIcon";
import ProfileIcon from "@/ui/Icons/ProfileIcon";
import MessaesWrapper from "../MessaesWrapper/MessaesWrapper";
import CardDefault from "../CardDefault/CardDefault";

interface ReviewSendInterface {
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

const ReviewSend: React.FC<ReviewSendInterface> = ({
  buttonClickNext,
  buttonClickPrev
}) => {
  const theme = useTheme();
  const matchesLg = useMediaQuery(theme.breakpoints.up("lg"));

  return (
    <Box className="GreeteingsEditWrp greyBack">
      <ReviewSendStyled className="cmnOverflowGift">
        <MessaesWrapper
          buttonNormalSize
          buttonName={matchesLg ? "Purchase & Send" : "Next"}
          buttonClickNext={buttonClickNext}
          buttonClickPrev={buttonClickPrev}
          isArrowCustom="Purchase & Send"
          buttonNameTxt="Sender Details"
          leftImage={
            <CardDefault
              frontCard={assest?.thankYouCard}
              backCard={assest?.thankYouCardBack}
              customClass="greetingsEditors"
            />
          }
          hidenext
          lastTrue
        >
          <Box className="senderNamereviw cmnBackBox">
            <Box className="sndNameRowLft">
              <Typography variant="h4" className="sendNameHead">
                Sender Name
              </Typography>
              <Typography variant="body1">Sender Name Goes Here</Typography>
            </Box>

            <Box className="sndNameRowRtt">
              <Button className="editBtnSectn">
                <EditPenIcon />
              </Button>
            </Box>
          </Box>

          <Box className="senderDatereviw cmnBackBox">
            <Typography variant="h4" className="sendNameHead extrGap">
              Send Date
            </Typography>

            <Box className="RadionListBox">
              <RadioGroup row>
                <FormControlLabel
                  value="Global"
                  control={
                    <Radio
                      icon={<RadioUncheckIcon />}
                      checkedIcon={<RadioCheckIocn />}
                      disableRipple
                    />
                  }
                  label="Send Greetings Now"
                />
                <FormControlLabel
                  value="Customize"
                  control={
                    <Radio
                      icon={<RadioUncheckIcon />}
                      checkedIcon={<RadioCheckIocn />}
                      disableRipple
                    />
                  }
                  label="Send Greetings Later"
                />
              </RadioGroup>
            </Box>

            <Box className="sendDatePicker">
              <Datepickersection />
            </Box>
          </Box>

          <Box className="senderRecipent cmnBackBox">
            <Box className="senderRecipentTop">
              <Box className="sendRcpntLft">
                <Typography variant="h4" className="sendNameHead">
                  Sending To
                </Typography>
                <Typography variant="body1">1 Recipient</Typography>
              </Box>

              <Box className="sendRcpntRtt">
                <Typography variant="caption" className="rcpntsAmount">
                  $50
                </Typography>
              </Box>
            </Box>

            <Box className="senderRecipentMdl">
              <Grid container rowSpacing={1} columnSpacing={{ xs: 1 }}>
                <Grid item lg={12} xs={12}>
                  <Box className="customInputStyld">
                    <InputFieldCommon
                      placeholder="Full name"
                      adorMentIcon={<ProfileIcon />}
                    />
                  </Box>
                </Grid>
                <Grid item lg={12} xs={12}>
                  <Box className="customInputStyld">
                    <InputFieldCommon
                      placeholder="1425 8569 7894 5632"
                      adorMentIcon={<CardIcon />}
                    />
                  </Box>
                </Grid>
                <Grid item lg={6} xs={12}>
                  <Box className="customInputStyld">
                    <InputFieldCommon placeholder="MM/YY" />
                  </Box>
                </Grid>
                <Grid item lg={6} xs={12}>
                  <Box className="customInputStyld">
                    <InputFieldCommon endIconDisable placeholder="CVV" />
                  </Box>
                </Grid>
              </Grid>
            </Box>

            <Box className="senderRecipentBtm">
              <Box className="totalOrderItem">
                <Typography variant="h3" className="orderTotls">
                  Total Order
                </Typography>
                <Typography variant="caption" className="ordrPrc">
                  $50
                </Typography>
              </Box>
              <Typography variant="body1">
                By purchasing, you accept the EverInvite General
                <Link href="#url">Terms of Service</Link> and have confirmed
                that the details of your order are correct.
              </Typography>
            </Box>
          </Box>
        </MessaesWrapper>
      </ReviewSendStyled>
    </Box>
  );
};

export default ReviewSend;
