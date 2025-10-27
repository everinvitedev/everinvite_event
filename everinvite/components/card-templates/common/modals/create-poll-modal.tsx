import BtnLoader from "@/components/BtnLoader/BtnLoader";
import { useCreateChatPoll } from "@/hooks/react-query/react-hooks/chat.hooks";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CrossIcon2 from "@/ui/Icons/CrossIcon2";
import EmailIcon from "@/ui/Icons/EmailIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import {
  Box,
  Button,
  FormControl, FormLabel,
  Grid, List,
  ListItem, Stack,
  Typography
} from "@mui/material";
import { memo, useState } from "react";
import { toast } from "sonner";

const CreatePollModal = ({
  chat_room_id,
  createPollModalOpen,
  modalOpenHandler,
  addPollInConversationHandler,
  event_name
}: any) => {
  const [pollData, setPollData] = useState({
    poll_title: "",
    poll_options_arr: [""]
  });
  const { mutate: createChatPoll, isPending } = useCreateChatPoll();

  const getPollDataHandler = (_key: any, _value: any) =>
    setPollData({ ...pollData, [_key]: _value });

  const userGivenOptionHandler = (_value: any, index: any) => {
    const { poll_options_arr } = pollData;
    const updatedPollOptions =
      !!poll_options_arr && poll_options_arr?.length > 0
        ? poll_options_arr?.map((_opt: any, idx: any) => {
            if (idx == index) {
              return _value;
            } else {
              return _opt;
            }
          })
        : [];
    const uniquePollOptionList = Array.from(new Set(updatedPollOptions));
    if (uniquePollOptionList?.length != updatedPollOptions?.length) {
      toast.error(
        "This option has already been added. Please enter a different option."
      );
    }
    setPollData({
      ...pollData,
      poll_options_arr: updatedPollOptions
    });
  };

  const addoptionHandler = () => {
    setPollData({
      ...pollData,
      poll_options_arr: [...pollData?.poll_options_arr, ""]
    });
  };

  const deleteOptionHandler = (_option: any, _index: any) => {
    const { poll_options_arr } = pollData;
    const updatedPollOptions =
      !!poll_options_arr && poll_options_arr?.length > 0
        ? poll_options_arr?.filter(
            (_opt: any, idx: any) => `${_opt}-${idx}` != `${_option}-${_index}`
          )
        : [];
    setPollData({ ...pollData, poll_options_arr: updatedPollOptions });
  };

  const cancelPollHandler = () => {
    setPollData({
      poll_title: "",
      poll_options_arr: [""]
    });
    modalOpenHandler();
  };
  const createPollHandler = () => {
    if (
      pollData?.poll_options_arr?.length !=
      Array.from(new Set(pollData?.poll_options_arr))?.length
    ) {
      toast.error(
        "Duplicate option detected! Please provide a unique answer for the poll."
      );
      return false;
    }
    createChatPoll(
      { chat_room_id,event_name, ...pollData },
      {
        onSuccess: (response: any) => {
          console.log("response========================", response?.data?.data);
          // addPollInConversationHandler(response?.data?.data);
          modalOpenHandler();
        },
        onError: (_err) => {}
      }
    );
  };

  console.log("pollData===========================", pollData);

  return (
    <MuiModalWrapper
      open={createPollModalOpen}
      // onClose={modalOpenHandler}
      noHeader
      className="createPollModal cmnModalStyled"
    >
      <Box className="modalHead">
        <Typography variant="h2">Create Poll</Typography>
        <Button className="crossBtn" disableRipple onClick={cancelPollHandler}>
          <CrossIcon2 />
        </Button>
      </Box>
      <BtoBModalWrap className="createPollWrapper">
        <Grid container spacing={2.5} className="createPoll">
          <Grid item xs={12} className="createPollInput eventlistedInput">
            <InputFieldCommon
              placeholder="Enter poll subject"
              isHeading
              headingText="Subject"
              adorMentIcon={<EmailIcon />}
              className="cmnPadding"
              onChange={(e: any) =>
                getPollDataHandler("poll_title", e.target.value)
              }
            />
          </Grid>
          <Grid item xs={12} className="createPollInput">
            <FormControl className="optionSec">
              <FormLabel id="demo-controlled-radio-buttons-group">
                Option
              </FormLabel>
              {!!pollData?.poll_options_arr &&
                pollData?.poll_options_arr?.length > 0 &&
                pollData?.poll_options_arr?.map((_opt: any, _index: any) => (
                  <InputFieldCommon
                    value={_opt || ""}
                    placeholder="Enter poll Option"
                    onChange={(e) =>
                      userGivenOptionHandler(e.target.value, _index)
                    }
                    className="cmnPadding"
                    adorMentIcon={
                      <Box className="editDeleteBtn">
                        <List sx={{ display: "flex" }}>
                          <ListItem sx={{ padding: "8px 0" }}>
                            <Button
                              sx={{ minWidth: "40px" }}
                              onClick={() => deleteOptionHandler(_opt, _index)}
                            >
                              <TrashIcon />
                            </Button>
                          </ListItem>
                        </List>
                      </Box>
                    }
                    sx={{
                      ...(pollData?.poll_options_arr?.length > 0
                        ? { marginBottom: "12px" }
                        : {})
                    }}
                  />
                ))}
            </FormControl>
          </Grid>
        </Grid>
        <Typography className="addNew" onClick={addoptionHandler}>
          Add New Option
        </Typography>
        <Stack
          direction="column"
          alignItems="center"
          className="Btn_Stack createPollBtn"
        >
          {isPending ? (
            <CustomButtonPrimary variant="contained" color="primary" fullWidth>
              <BtnLoader btnText="Creating..." />
            </CustomButtonPrimary>
          ) : (
            <CustomButtonPrimary
              variant="contained"
              color="primary"
              fullWidth
              onClick={createPollHandler}
              disabled={
                !pollData?.poll_title ||
                pollData?.poll_options_arr?.includes("")
              }
            >
              Create Poll
            </CustomButtonPrimary>
          )}
        </Stack>
      </BtoBModalWrap>
    </MuiModalWrapper>
  );
};

export default memo(CreatePollModal);
