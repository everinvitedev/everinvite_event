import assest from "@/json/assest";
import { InvitaionEventStyled } from "@/styles/StyledComponents/InvitaionEventStyled";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import { primaryColors } from "@/themes/_muiPalette";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CrossIcon2 from "@/ui/Icons/CrossIcon2";
import EditPenIcon from "@/ui/Icons/EditPenIcon";
import EmailIcon from "@/ui/Icons/EmailIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  List,
  ListItem,
  Radio,
  RadioGroup,
  Stack,
  Typography
} from "@mui/material";
import Link from "next/link";
import React, { useState } from "react";
import CardDefault from "../CardDefault/CardDefault";
import MessaesWrapperInvitation from "../MessaesWrapper/MessaesWrapperInvitation";
import SwitchWithHead from "../SwitchWithHead/SwitchWithHead";

interface AddMessagesProps {
  goToFirstStep?: () => void;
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

const InvitationSetting: React.FC<AddMessagesProps> = ({
  buttonClickNext,
  buttonClickPrev,
  goToFirstStep
}) => {
  // const router = useRouter();

  // const [questionAdd, questionAddUpdate] = useState(false);
  const [addQuestion, setAddQuestion] = useState(false);
  const [value, setValue] = React.useState("female");
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue((event.target as HTMLInputElement).value);
  };

  const habdelAddQuestionOpen = () => {
    setAddQuestion(true);
  };

  const habdelAddQuestionClose = () => {
    setAddQuestion(false);
  };
  console.log(goToFirstStep);

  return (
    <Box className="GreeteingsEditWrp">
      <InvitaionEventStyled className="cmnOverflowGift">
        <MessaesWrapperInvitation
          leftImage={
            <CardDefault
              frontCard={assest?.cardEditorImg1}
              backCard={assest?.thankYouCardBack}
              customClass="greetingsEditors"
            />
          }
          buttonNameTxt="Setting"
          buttonClickNext={buttonClickNext}
          buttonClickPrev={buttonClickPrev}
          extraClass="invitationwrapEdit"
          buttonWithNext="Add Guest"
          hidenext
          isArrowCustom="Add Guest"
        >
          <Box className="eventDetailsWrppr">
            <Typography variant="h4" className="eventHead">
              Settings
            </Typography>
            <Box className="eventDetailsInnr">
              <Box className="cmnBackBox gusetComeDtls">
                <SwitchWithHead>
                  <Typography variant="body1">
                    Want to add how many guest coming in the event question?
                  </Typography>
                </SwitchWithHead>
              </Box>

              <Box className="cmnBackBox foodSelectWish">
                <SwitchWithHead>
                  <Typography variant="body1">
                    What kind of food do you wish?
                  </Typography>
                </SwitchWithHead>
                <Box className="foodpreferncSlct">
                  <RadioGroup
                    aria-labelledby="demo-radio-buttons-group-label"
                    name="radio-buttons-group"
                  >
                    <FormControlLabel
                      value="NonVeg"
                      control={<Radio />}
                      label="Non-Vegetarian"
                    />
                    <FormControlLabel
                      value="Vegetarian"
                      control={<Radio />}
                      label="Vegetarian"
                    />
                    <FormControlLabel
                      value="other"
                      control={<Radio />}
                      label="No Preference"
                    />
                  </RadioGroup>
                </Box>
              </Box>

              <Box className="cmnBackBox extraQuestion">
                <Box className="questionEditTop">
                  <Box className="questionEditTopLft">
                    <Typography variant="h6">
                      Your question goes here
                    </Typography>
                  </Box>

                  <Box className="questionEditTopRtt">
                    <List>
                      <ListItem>
                        <Button>
                          <EditPenIcon IconColor={primaryColors?.primary2} />
                        </Button>
                      </ListItem>

                      <ListItem>
                        <Button>
                          <TrashIcon IconColor={primaryColors?.primary2} />
                        </Button>
                      </ListItem>
                    </List>
                  </Box>
                </Box>
                <Box className="foodpreferncSlct">
                  <RadioGroup
                    aria-labelledby="demo-radio-buttons-group-label"
                    name="radio-buttons-group"
                  >
                    <FormControlLabel
                      value="Option 1"
                      control={<Radio />}
                      label="Option 1"
                    />
                    <FormControlLabel
                      value="Option 2"
                      control={<Radio />}
                      label="Option 2"
                    />
                    <FormControlLabel
                      value="Option 3"
                      control={<Radio />}
                      label="Option 3"
                    />
                  </RadioGroup>
                </Box>
              </Box>

              <CustomButtonPrimary
                variant="contained"
                color="primary"
                className="addQuestnBtn"
                onClick={habdelAddQuestionOpen}
              >
                Add More Question
              </CustomButtonPrimary>
            </Box>
          </Box>
        </MessaesWrapperInvitation>
      </InvitaionEventStyled>
      {/* Add Question */}
      <MuiModalWrapper
        open={addQuestion}
        onClose={habdelAddQuestionClose}
        noHeader
        className="createPollModal cmnModalStyled"
      >
        <Box className="modalHead">
          <Typography variant="h2">Add Question</Typography>
          <Button
            type="button"
            className="crossBtn"
            disableRipple
            onClick={habdelAddQuestionClose}
          >
            <CrossIcon2 />
          </Button>
        </Box>
        <BtoBModalWrap className="createPollWrapper">
          <Grid container spacing={2.5} className="createPoll">
            <Grid item xs={12} className="createPollInput eventlistedInput">
              <InputFieldCommon
                placeholder="Enter poll subject"
                isHeading
                headingText="Question"
                adorMentIcon={<EmailIcon />}
                className="cmnPadding"
              />
            </Grid>
            <Grid item xs={12} className="createPollInput radioGrpCustom">
              <FormControl className="optionSec">
                <FormLabel id="demo-controlled-radio-buttons-group">
                  Option
                </FormLabel>
                <RadioGroup
                  aria-labelledby="demo-controlled-radio-buttons-group"
                  name="controlled-radio-buttons-group"
                  value={value}
                  onChange={handleChange}
                >
                  <FormControlLabel
                    value="Option1"
                    control={<Radio />}
                    label="Option 1"
                  />
                  <FormControlLabel
                    value="Option2"
                    control={<Radio />}
                    label="Option 2"
                  />
                </RadioGroup>
              </FormControl>
            </Grid>
          </Grid>
          <Link href="#url" className="addNew">
            Add New Option
          </Link>
          <Stack
            direction="column"
            alignItems="center"
            className="Btn_Stack createPollBtn"
          >
            <CustomButtonPrimary variant="contained" color="primary" fullWidth>
              Add Question
            </CustomButtonPrimary>
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper>
    </Box>
  );
};

export default InvitationSetting;
