import RecipientList from "@/components/RecipientComponent/RecipientList";
import RecipientSidebar from "@/components/RecipientComponent/RecipientSidebar";
import { addreceipientList } from "@/json/mock/demo.mock";
import { RecipientListProps } from "@/reduxtoolkit/interfaces/interfaces";
import {
  AddRecipientStack,
  RecipientRight
} from "@/styles/StyledComponents/AddRecipientsStyled";
import BigEmailIcon from "@/ui/Icons/BigEmailIcon";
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
import React, { useState } from "react";
import { ButtonSize } from "typescript/enums";
import FlowCommonButton from "./FlowCommonButton";

interface AddRecipientsInterface {
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

type AddRecipientsProps = StackProps & AddRecipientsInterface;

const AddRecipients: React.FC<AddRecipientsProps> = ({
  buttonClickNext,
  buttonClickPrev,
  ...props
}) => {
  const [recipientList, setRecipientList] = useState(false);

  const handleClick = () => {
    setRecipientList(true);
  };

  const [recipients, setRecipients] =
    useState<RecipientListProps[]>(addreceipientList);

  const handleRemoveRecipient = (id: number) => {
    setRecipients(
      recipients.filter((recipient) => recipient.recipientId !== id)
    );
  };

  // const isSmallScreen = useMediaQuery((theme: Theme) =>
  //   theme.breakpoints.down(1199)
  // );

  const [cardOpen, cardOpenUpdate] = useState(false);

  const cardOpenPop = () => {
    cardOpenUpdate(false);
  };

  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));

  return (
    <Box className="GreeteingsEditWrp greyBack">
      <AddRecipientStack
        direction="row"
        flexWrap="wrap"
        {...props}
        className="reciepentsWrapper reciepntscroll"
      >
        <RecipientSidebar
          recipientListShow={handleClick}
          className={cardOpen ? "active" : ""}
          crossModalClose={cardOpenPop}
          NextClickCard={buttonClickNext}
          prevClickCard={buttonClickPrev}
          isButtonMobile="Add Messages"
        />
        <RecipientRight className="rttReciepnts">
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
                    <BigEmailIcon />
                  </i>
                  <Typography variant="h1">Send Gift Card Via Email</Typography>
                  <Typography variant="body1">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                    cursus commodo at sit mi sed gravida et imperdiet{" "}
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

            <Box className="cmn_flowBtmsRtt hidenext btntxtClr">
              <FlowCommonButton
                isBack
                btnText="Add Messages"
                ButtonSize={ButtonSize.LARGE}
                mobileMenuArrow={
                  isLargeScreen ? null : (
                    <IconButton
                      className="nextbtnMbls"
                      onClick={() => cardOpenUpdate(!cardOpen)}
                    >
                      Reciepent Details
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
    </Box>
  );
};

export default AddRecipients;
