import assest from "@/json/assest";
import { ReviewSendStyled } from "@/styles/StyledComponents/ReviewSendStyled";
import { InvitaionEventStyled } from "@/styles/StyledComponents/InvitaionEventStyled";
// import { ReviewSendStyled } from "@/styles/StyledComponents/ReviewSendStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CardIcon from "@/ui/Icons/CardIcon";
import ProfileIcon from "@/ui/Icons/ProfileIcon";
import {
  Box,
  Button,
  Grid,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import Link from "next/link";
import React from "react";
import CardDefault from "../CardDefault/CardDefault";
import MessaesWrapperInvitation from "../MessaesWrapper/MessaesWrapperInvitation";

interface AddMessagesProps {
  // goToFirstStep?: () => void;
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

// const vendorName = [
//   {
//     value: "Amazon"
//   },
//   {
//     value: "Name1"
//   },
//   {
//     value: "Name2"
//   }
// ];

const InvitationReviewSend: React.FC<AddMessagesProps> = ({
  buttonClickNext,
  buttonClickPrev
  // goToFirstStep
}) => {
  // const router = useRouter();

  // const [questionAdd, questionAddUpdate] = useState(false);

  const theme = useTheme();
  const matchesLg = useMediaQuery(theme.breakpoints.up("lg"));

  return (
    <Box className="GreeteingsEditWrp greyBack">
      <InvitaionEventStyled className="cmnOverflowGift">
        <MessaesWrapperInvitation
          leftImage={
            <CardDefault
              frontCard={assest?.cardEditorImg1}
              backCard={assest?.thankYouCardBack}
              customClass="greetingsEditors"
            />
          }
          buttonClickNext={buttonClickNext}
          buttonClickPrev={buttonClickPrev}
          isArrowCustom="Review & Send"
          extraClass="invitationwrapEdit"
          buttonName={matchesLg ? "Review & Send" : "Next"}
          buttonNameTxt="Review Details"
          hidenext
          lastTrue
        >
          <Box className="eventDetailsWrppr">
            <Box className="eventDetailsInnr">
              <Box className="cmnBackBox sendingGuest">
                <Box className="sendingGuestLf">
                  <Typography variant="body1">Sending To: 3 Guest</Typography>
                </Box>

                <Box className="sendingGuestRt">
                  <Button className="editSecSnd">Edit</Button>
                </Box>
              </Box>

              <ReviewSendStyled>
                <Box className="senderRecipent cmnBackBox">
                  <Box className="senderRecipentMdl">
                    <Grid
                      container
                      rowSpacing={2.2}
                      columnSpacing={{ xs: 2.2 }}
                    >
                      <Grid item lg={12} xs={12}>
                        <Box className="customInputStyld">
                          <InputFieldCommon
                            placeholder="Enter full name on card"
                            isHeading
                            headingText="Full Name"
                            adorMentIcon={<ProfileIcon />}
                          />
                        </Box>
                      </Grid>
                      <Grid item lg={12} xs={12}>
                        <Box className="customInputStyld">
                          <InputFieldCommon
                            placeholder="1425 8569 7894 5632"
                            isHeading
                            headingText="Card Number"
                            adorMentIcon={<CardIcon />}
                          />
                        </Box>
                      </Grid>
                      <Grid item lg={6} xs={12}>
                        <Box className="customInputStyld">
                          <InputFieldCommon
                            placeholder="MM/YY"
                            isHeading
                            headingText="Expire"
                          />
                        </Box>
                      </Grid>
                      <Grid item lg={6} xs={12}>
                        <Box className="customInputStyld">
                          <InputFieldCommon
                            endIconDisable
                            placeholder="CVV"
                            isHeading
                            headingText="CVV"
                          />
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>

                  <Box className="senderRecipentBtm">
                    <Typography variant="body1">
                      By purchasing, you accept the EverInvite General 
                      <Link href="#url">Terms of Service</Link> and have
                      confirmed that the details of your order are correct.
                    </Typography>
                  </Box>
                </Box>
              </ReviewSendStyled>
            </Box>
          </Box>
        </MessaesWrapperInvitation>
      </InvitaionEventStyled>
    </Box>
  );
};

export default InvitationReviewSend;
