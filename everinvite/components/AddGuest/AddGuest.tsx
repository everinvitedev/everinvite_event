import RecipientList from "@/components/RecipientComponent/RecipientList";
import assest from "@/json/assest";
import { addrguestList } from "@/json/mock/demo.mock";
import { RecipientListProps } from "@/reduxtoolkit/interfaces/interfaces";
import { AddGuestStyled } from "@/styles/StyledComponents/AddGuestStyled";
import {
  AddRecipientStack,
  RecipientRight
} from "@/styles/StyledComponents/AddRecipientsStyled";
import {
  Box,
  IconButton,
  List,
  ListItem,
  Paper,
  Stack,
  StackProps,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import Image from "next/image";
import React, { useState } from "react";
import { ButtonSize } from "typescript/enums";
import FlowCommonButton from "../RecipientComponent/FlowCommonButton";
import GuestSidebar from "../RecipientComponent/GuestSidebar";

interface AddRecipientsInterface {
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

type AddRecipientsProps = StackProps & AddRecipientsInterface;

const AddGuest: React.FC<AddRecipientsProps> = ({
  buttonClickNext,
  buttonClickPrev,
  ...props
}) => {
  const [recipientList, setRecipientList] = useState(false);

  const handleClick = () => {
    setRecipientList(true);
  };

  const [recipients, setRecipients] =
    useState<RecipientListProps[]>(addrguestList);

  const handleRemoveRecipient = (id: number) => {
    setRecipients(
      recipients.filter((recipient) => recipient.recipientId !== id)
    );
  };

  const [cardOpen, cardOpenUpdate] = useState(false);

  const cardOpenPop = () => {
    cardOpenUpdate(false);
  };

  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));

  return (
    <Box className="GreeteingsEditWrp greyBack">
      <AddGuestStyled className="invitationGuestStyld addInviteGuest cmnOverflowGift">
        <AddRecipientStack
          className="invitationWrapEdit"
          direction="row"
          flexWrap="wrap"
          {...props}
        >
          <GuestSidebar
            recipientListShow={handleClick}
            className="active"
            crossModalClose={cardOpenPop}
            NextClickCard={buttonClickNext}
            prevClickCard={buttonClickPrev}
          />
          <RecipientRight className="rttPanel">
            <Paper elevation={0} className="shadow-primary right-paper-section">
              {recipientList ? (
                <Box className="recipient-list-wrapper">
                  <Typography variant="h3">Recipient List</Typography>
                  <List disablePadding>
                    {recipients.map((item) => (
                      <ListItem disablePadding key={item.recipientId}>
                        <RecipientList
                          {...item}
                          onRemove={handleRemoveRecipient}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              ) : (
                <Stack
                  alignItems="center"
                  justifyContent="center"
                  className="send-gift-content"
                >
                  <Box className="inner-mid-box">
                    <i>
                      <Image
                        src={assest?.guestrefIcon}
                        width={212}
                        height={138}
                        alt="no image"
                      />
                    </i>
                    <Typography variant="h1">
                      Your Guest List Will Appear Here
                    </Typography>
                    <Typography variant="body1">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
                      cursus commodo at sit mi sed gravida et imperdiet
                    </Typography>
                  </Box>
                </Stack>
              )}
            </Paper>

            <Box className="cmn_flowBtms cmnpaddingFooter">
              {/* <Box
                className="cmn_flowBtmsLft"
                sx={{ display: { xs: "", lg: "none" } }}
              >
                <Button
                  className="leftNavSecArrow"
                  onClick={() => cardOpenUpdate(!cardOpen)}
                >
                  <KeyboardArrowRightIcon />
                </Button>
              </Box> */}
              <Box className="cmn_flowBtmsRtt hidenext">
                <FlowCommonButton
                  isBack
                  btnText="Review & Send"
                  ButtonSize={ButtonSize.LARGE}
                  mobileMenuArrow={
                    isLargeScreen ? null : (
                      <IconButton
                        className="nextbtnMbls"
                        onClick={() => cardOpenUpdate(!cardOpen)}
                      >
                        Review & Send
                      </IconButton>
                    )
                  }
                  buttonClickNext={buttonClickNext}
                  buttonClickPrev={buttonClickPrev}
                />
              </Box>
            </Box>
          </RecipientRight>
        </AddRecipientStack>
      </AddGuestStyled>
    </Box>
  );
};

export default AddGuest;
