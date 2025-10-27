import { MessageAccordianList } from "@/json/mock/addmessage.mock";
import CustomAccordian from "@/ui/CustomAccordian/CustomAccordian";
import RadioCheckIocn from "@/ui/Icons/RadioCheckIocn";
import RadioUncheckIcon from "@/ui/Icons/RadioUncheckIcon";
import {
  Box,
  FormControlLabel,
  List,
  ListItem,
  Radio,
  RadioGroup,
  Typography
} from "@mui/material";
import React from "react";
import FlipInputSec from "../FlipInputSec/FlipInputSec";
import MessaesWrapper from "../MessaesWrapper/MessaesWrapper";

interface AddMessagesProps {
  goToFirstStep?: () => void;
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

const AddMessages: React.FC<AddMessagesProps> = ({
  buttonClickNext,
  buttonClickPrev,
  goToFirstStep
}) => {
  // const router = useRouter();
  return (
    <Box className="GreeteingsEditWrp greyBack">
      <Box className="cmnOverflowGift">
        <MessaesWrapper
          leftImage={<FlipInputSec flipButtonLink={goToFirstStep} replayCard />}
          buttonClickNext={buttonClickNext}
          buttonClickPrev={buttonClickPrev}
          buttonNameTxt="Message Details"
          hidenext
          isArrowCustom="Review & Send"
        >
          <Box className="topSenderBox">
            <Box className="con-box">
              <Typography variant="body1">Sent To</Typography>
              <List disablePadding>
                <ListItem disablePadding>Davis Torff</ListItem>
                <ListItem disablePadding>Nolan George</ListItem>
              </List>
            </Box>
            <Box className="con-box">
              <Typography variant="body1">From</Typography>
              <List disablePadding>
                <ListItem disablePadding>Event Host Name</ListItem>
              </List>
            </Box>
          </Box>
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
                label="Global"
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
                label="Customize"
              />
            </RadioGroup>
          </Box>
          <Box className="accordinBoxMain">
            <CustomAccordian items={MessageAccordianList} />
          </Box>
        </MessaesWrapper>
      </Box>
    </Box>
  );
};

export default AddMessages;
