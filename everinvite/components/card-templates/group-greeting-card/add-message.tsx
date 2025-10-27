import MessaesWrapper from "@/components/MessaesWrapper/MessaesWrapper";
import { useUpdateRecipientMessageForGroupGreeting } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { GET_GROUP_GREETING_CARD_DETAILS } from "@/hooks/react-query/react-key/greetingCard.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import {
  setActiveCardStep,
  setMessageDetails
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { MessageDetailsBox } from "@/styles/StyledComponents/AddMessagesStyled";
import { UploadWrapper } from "@/styles/StyledComponents/UploadWrapper";
import { primaryColors } from "@/themes/_muiPalette";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomSelect from "@/ui/Filter/CustomSelect";
import {
  Box,
  Button,
  InputLabel,
  List,
  ListItem,
  MenuItem,
  Stack,
  styled,
  Typography
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { ClipboardEvent, memo, useMemo, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import GroupGreetingTemplateCardOverview from "./group-greeting-template-card-overview";
import { toast } from "sonner";
import Color_picker from "../invitation-card/color_picker";

const fontsList = [
  "Arial",
  "Aboreto",
  "Abril Fatface",
  "Alex Brush",
  "Allura",
  "Arvo",
  "Bangers",
  "Barlow Semi Condensed",
  "Bodoni Moda SC",
  "Bungee",
  "Bungee Inline",
  "Bungee Shade",
  "Calistoga",
  "Chelsea Market",
  "Chewy",
  "Dancing Script",
  "Fjalla One",
  "Glegoo",
  "Gloock",
  "Gorditas",
  "Graduate",
  "Gwendolyn",
  "IBM Plex Mono",
  "IBM Plex Sans",
  "Josefin Sans",
  "Judson",
  "Lilita One",
  "Merienda",
  "Montaga",
  "MonteCarlo",
  "Montez",
  "Montserrat Subrayada",
  "Montserrat Underline",
  "Montserrat",
  "New Amsterdam",
  "New Rocker",
  "Nova Cut",
  "Pacifico",
  "Permanent Marker",
  "Pinyon Script",
  "Playball",
  "Playfair",
  "Playwrite NZ",
  "Poppins",
  "Quicksand",
  "Roboto",
  "Rye",
  "Sansita",
  "Sarala",
  "Sen",
  "Send Flowers",
  "Shrikhand",
  "Sigmar",
  "Sigmar One",
  "Silkscreen",
  "Smokum",
  "Sniglet",
  "Spectral",
  "Spicy Rice",
  "Suez One",
  "UnifrakturCook",
  "Vesper Libre",
  "Vollkorn",
  "Zen Loop"
];

const solidColors = [
  { code: "#DFDFDF", color: "#DFDFDF" },
  { code: "#F7D794", color: "#F7D794" },
  { code: "#F3A683", color: "#F3A683" },
  { code: "#778BEB", color: "#778BEB" },
  { code: "#E77F67", color: "#E77F67" },
  { code: "#CF6A87", color: "#CF6A87" },
  { code: "#F19066", color: "#F19066" },
  { code: "#F5CD79", color: "#F5CD79" },
  { code: "#C44569", color: "#C44569" },
  { code: "#F8A5C2", color: "#F8A5C2" },
  { code: "#63CDDA", color: "#63CDDA" },
  { code: "#596275", color: "#596275" },
  { code: "#EA8685", color: "#EA8685" },
  { code: "#F78FB3", color: "#F78FB3" },
  { code: "#574B90", color: "#574B90" },
  { code: "#3DC1D3", color: "#3DC1D3" },
  { code: "#E66767", color: "#E66767" },
  { code: "#303952", color: "#303952" },
  { code: "#70A1FF", color: "#70A1FF" },
  { code: "#5352ED", color: "#5352ED" },
  { code: "#DFE4EA", color: "#DFE4EA" },
  { code: "#F1F2F6", color: "#F1F2F6" },
  { code: "#2ED573", color: "#2ED573" }
];

export const StyledUploadedFile = styled(Box)`
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  height: 120px;
  &.up_sticker {
    border: 1px dashed ${primaryColors.color919B9B};
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    img {
      width: 90px;
      height: 70px;
      object-fit: cover;
      border-radius: 8px;
    }
  }
  .edit_btn {
    position: absolute;
    top: 15px;
    right: 15px;
    width: 30px;
    height: 30px;
    border-radius: 10px;
    align-items: center;
    justify-content: center;
    min-width: auto;
    padding: 0;
    background: ${primaryColors.primary};
    svg {
      width: 18px;
      path {
        fill: #fff;
      }
    }
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const maxLength = 1000;

const AddMessage = () => {
  const imageRef = useRef<any>(null);
  const stickerRef = useRef<any>(null);
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  const { cardTemplateDetails, messageDetails, userSavedMessageDetails }: any =
    useAppSelector((s) => s.cardTemplateSlice);
  const { userData }: any = useAppSelector((s) => s.userSlice);

  const { mutate: updateRecipientMessageGroupGreeting } =
    useUpdateRecipientMessageForGroupGreeting();

  const userSavedRecipientList = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient.length > 0
    ) {
      const validatedRecipientList = cardTemplateDetails?.recipient?.map(
        (_recipient: any) => ({
          ..._recipient,
          type: !!_recipient?.type ? _recipient?.type : "Global"
        })
      );
      // return cardTemplateDetails?.recipient;
      return validatedRecipientList;
    } else {
      return [];
    }
  }, [cardTemplateDetails]);

  const getRecipientNames = useMemo(() => {
    return !!userSavedRecipientList && userSavedRecipientList?.length > 0
      ? userSavedRecipientList.map((_recipent: any) => _recipent?.name)
      : [];
  }, []);
  const { message, signature, message_style, text_color } = useMemo(() => {
    return !!messageDetails
      ? messageDetails
      : {
          message: "",
          signature: "",
          message_style: "",
          text_color: ""
        };
  }, [messageDetails]);

  const userGivenMsgHandeler = (field: any, value: any) => {
    dispatch(setMessageDetails({ ...messageDetails, [field]: value }));
  };

  const handleBack = () => {
    const {
      message_style: msgStyle,
      message: msg,
      text_color: txtClr,
      signature: sng
    } = messageDetails || {};
    const {
      message_style: UserSavedMsgStyle,
      message: UserSavedMsg,
      text_color: UserSavedTxtClr,
      signature: UserSavedSng
    } = userSavedMessageDetails || {};

    if (!msgStyle) {
      toast.error("Please select message font style.");
      return false;
    }
    if (!msg) {
      toast.error("Please give message.");
      return false;
    }
    if (!sng) {
      toast.error("Please enter signature");
      return false;
    }

    if (
      msgStyle != UserSavedMsgStyle ||
      msg != UserSavedMsg ||
      sng != UserSavedSng ||
      txtClr != UserSavedTxtClr
    ) {
      const formData: FormData = new FormData();
      formData.append(
        "card_envelope_id",
        cardTemplateDetails?.card_envelope_id || ""
      );
      formData.append("response_type", "Host");
      formData.append("message", msg);
      formData.append("message_style", msgStyle);
      formData.append("text_color", txtClr);
      formData.append("signature", sng);

      updateRecipientMessageGroupGreeting(formData, {
        onSuccess: (response) => {
          queryClient.invalidateQueries({
            queryKey: [GET_GROUP_GREETING_CARD_DETAILS]
          });
          dispatch(
            setActiveCardStep({
              name: "recipient",
              // step: 2
              step: 1
            })
          );
        }
      });
    } else {
      queryClient.invalidateQueries({
        queryKey: [GET_GROUP_GREETING_CARD_DETAILS]
      });
      dispatch(
        setActiveCardStep({
          name: "recipient",
          // step: 2
          step: 1
        })
      );
    }
  };
  const handleNext = () => {
    const {
      message_style: msgStyle,
      message: msg,
      text_color: txtClr,
      signature: sng
    } = messageDetails || {};
    const {
      message_style: UserSavedMsgStyle,
      message: UserSavedMsg,
      text_color: UserSavedTxtClr,
      signature: UserSavedSng
    } = userSavedMessageDetails || {};

    if (!msgStyle) {
      toast.error("Please select message font style.");
      return false;
    }
    if (!msg) {
      toast.error("Please give message.");
      return false;
    }
    if (!sng) {
      toast.error("Please enter signature");
      return false;
    }

    if (
      msgStyle != UserSavedMsgStyle ||
      msg != UserSavedMsg ||
      sng != UserSavedSng ||
      txtClr != UserSavedTxtClr
    ) {
      const formData: FormData = new FormData();
      formData.append(
        "card_envelope_id",
        cardTemplateDetails?.card_envelope_id || ""
      );
      formData.append("response_type", "Host");
      formData.append("message", msg);
      formData.append("message_style", msgStyle);
      formData.append("text_color", txtClr);
      formData.append("signature", sng);

      updateRecipientMessageGroupGreeting(formData, {
        onSuccess: (response) => {
          queryClient.invalidateQueries({
            queryKey: [GET_GROUP_GREETING_CARD_DETAILS]
          });
          dispatch(
            setActiveCardStep({
              name: "review-send",
              // step: 4
              step: 3
            })
          );
        }
      });
    } else {
      queryClient.invalidateQueries({
        queryKey: [GET_GROUP_GREETING_CARD_DETAILS]
      });
      dispatch(
        setActiveCardStep({
          name: "review-send",
          // step: 4
          step: 3
        })
      );
    }
  };

  const { _background } = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      Object.keys(cardTemplateDetails || {})?.length > 0
    ) {
      const { background } = cardTemplateDetails || {};
      const { color: _background } = background || {};
      return {
        _background
      };
    } else {
      return {
        _background: ""
      };
    }
  }, [cardTemplateDetails]);

  const handlePasteMessage = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text");
    const currentText = message;
    const cursorPosition = e.currentTarget.selectionStart || 0;
    const cursorEnd = e.currentTarget.selectionEnd || 0;

    // Calculate what the new text would be after paste
    const newText =
      currentText.substring(0, cursorPosition) +
      pastedText +
      currentText.substring(cursorEnd);

    // If the new text is within limits, use it all
    // Otherwise, truncate the pasted content to fit within the limit
    if (newText.length <= maxLength) {
      userGivenMsgHandeler("message", newText);
    } else {
      // Calculate how many characters we can add
      const availableSpace =
        maxLength - (currentText.length - (cursorEnd - cursorPosition));
      const truncatedPaste = pastedText.substring(0, availableSpace);

      userGivenMsgHandeler(
        "message",
        currentText.substring(0, cursorPosition) +
          truncatedPaste +
          currentText.substring(cursorEnd)
      );
    }
  };

  return (
    <Box
      className="GreeteingsEditWrp"
      sx={{
        ...(!!_background
          ? _background?.includes("#")
            ? { backgroundColor: _background }
            : {
                background: `url(${
                  process.env.NEXT_APP_BASE_URL +
                  "/uploads/texture/" +
                  _background
                }) no-repeat 0 0`,
                backgroundSize: "cover"
              }
          : {})
      }}
    >
      <Box className="cmnOverflowGift">
        <MessaesWrapper
          leftImage={
            <GroupGreetingTemplateCardOverview isAutoAnimationInactive={true} />
          }
          buttonClickNext={handleNext}
          buttonClickPrev={handleBack}
          buttonNameTxt="Message Details"
          hidenext
          isArrowCustom="Review & Send"
        >
          <Box className="topSenderBox" sx={{ marginBottom: "20px" }}>
            <Box className="con-box">
              <Typography variant="body1">Sent To</Typography>
              <List disablePadding>
                {getRecipientNames?.map((_recipent: string) => (
                  <ListItem disablePadding>{_recipent}</ListItem>
                ))}
              </List>
            </Box>
            <Box className="con-box">
              <Typography variant="body1">From</Typography>
              <List disablePadding>
                <ListItem disablePadding>{userData?.fullName}</ListItem>
              </List>
            </Box>
            <Box className="con-box">
              <Box className="form_group">
                <Typography variant="body1" className="btmgapSec">
                  Font style
                </Typography>
                <Box className="input_single select_single select_singleNewstyl">
                  <CustomSelect
                    initialValue={message_style || "Select your font"}
                    MenuProps={{
                      classes: { paper: "custom-menu-paper" } // Add custom class
                    }}
                  >
                    {fontsList?.map((_fonts) => (
                      <MenuItem
                        value={_fonts}
                        onClick={() =>
                          userGivenMsgHandeler("message_style", _fonts)
                        }
                        sx={{
                          fontFamily: _fonts,
                          transition: "font-family 0.3s ease"
                        }}
                      >
                        {_fonts}
                      </MenuItem>
                    ))}
                  </CustomSelect>
                </Box>
              </Box>
            </Box>
          </Box>
          <Box className="topSenderBox">
            <MessageDetailsBox>
              <Box className="wrapper_innerInfo">
                <InputLabel>
                  Add Message ({maxLength - message?.length}{" "}
                  characters remaining)
                </InputLabel>
                <InputFieldCommon
                  value={message || ""}
                  placeholder="Add your message here..."
                  multiline
                  rows={4}
                  onChange={(e: any) =>
                    e.target.value?.length <= maxLength &&
                    userGivenMsgHandeler("message", e.target.value)
                  }
                  onPaste={handlePasteMessage}
                />
              </Box>
            </MessageDetailsBox>
          </Box>

          <Box className="topSenderBox">
            <MessageDetailsBox>
              <Stack
                className="top_label"
                direction="row"
                alignItems="center"
                justifyContent="space-between"
              >
                <Typography className="label_text">Text color</Typography>
              </Stack>
              <Box className="input_single text_color_single">
                <Stack
                  className="text_color_input_div"
                  direction="row"
                  alignItems="center"
                  spacing={2}
                >
                  <Color_picker
                    defaultValue={text_color || ""}
                    getUserGivenColor={(_color: any) =>
                      userGivenMsgHandeler("text_color", _color)
                    }
                  />
                </Stack>
                <List className="color_pallete" disablePadding>
                  {solidColors.map((item: any, index: number) => (
                    <ListItem disablePadding>
                      <Button
                        className={text_color === item.code ? "active" : ""}
                        sx={{
                          backgroundColor: item.color,
                          "&: hover": {
                            backgroundColor: item.color
                          }
                        }}
                        onClick={() =>
                          userGivenMsgHandeler("text_color", item.code)
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            </MessageDetailsBox>
          </Box>
          <Box className="topSenderBox">
            <MessageDetailsBox>
              <Box className="wrapper_innerInfo">
                <InputLabel>Add Signature</InputLabel>
                <UploadWrapper className="upload_div full textarea_wrap">
                  <Box className="inner_textarea">
                    <Box className="textarea_div">
                      <textarea
                        style={{
                          ...(!!signature ? { fontFamily: "Great Vibes" } : {})
                        }}
                        placeholder="Add Signature"
                        value={signature || ""}
                        name=""
                        id=""
                        onChange={(e: any) =>
                          userGivenMsgHandeler("signature", e.target.value)
                        }
                      />
                    </Box>
                  </Box>
                </UploadWrapper>
              </Box>
            </MessageDetailsBox>
          </Box>
        </MessaesWrapper>
      </Box>
    </Box>
  );
};

export default memo(AddMessage);
