import MessaesWrapper from "@/components/MessaesWrapper/MessaesWrapper";
import {
  useUpdateGlobalMessage,
  useUpdateRecipientMessage
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { GET_GREETING_CARD_DETAILS } from "@/hooks/react-query/react-key/greetingCard.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import {
  setActiveCardStep,
  setCardTemplateDetails,
  setIsBackdropSavingLoading,
  setUserGivenGlobalMsg,
  setUserGivenGlobalMsgColor,
  setUserGivenGlobalMsgTextStyle
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { MessageDetailsBox } from "@/styles/StyledComponents/AddMessagesStyled";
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
  Typography
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { ClipboardEvent, memo, useMemo } from "react";
import { useDispatch } from "react-redux";
import CustomAccordianForMsgRecipient from "./custom-accordian-for-msg-recipient";
import GreetingTemplateCardOverview from "./greeting-template-card-overview";
import Color_picker from "../invitation-card/color_picker";
import CloseIconModal from "@/ui/Icons/CloseIconModal";

interface AddMessagesProps {
  goToFirstStep?: () => void;
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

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

// const fontsList = [
//   "Dancing Script",
//   "Great Vibes",
//   "Allura",
//   "Pacifico",
//   "Lobster",
//   // "Brush Script MT",
//   "Sacramento",
//   "Playfair Display",
//   "Cormorant Garamond",
//   // "Baskerville",
//   "Crimson Pro",
//   "Merriweather",
//   "Libre Baskerville",
//   "Poppins",
//   "Raleway",
//   "Lato",
//   "Quicksand",
//   "Montserrat",
//   "Roboto Slab",
//   "Amatic SC",
//   "Bangers",
//   "Cookie",
//   // "Fredoka One",
//   "Caveat",
//   "Patrick Hand",
//   "Shadows Into Light",
//   "Indie Flower",
//   "Alex Brush",
//   "Satisfy"
// ];

const maxLength = 1000;

const AddMessage = () => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const {
    cardTemplateDetails,
    userGivenGlobalMsgColor,
    userSavedGlobalMsgColor,
    userGivenGlobalMsg,
    userSavedGlobalMsg,
    userGivenGlobalMsgTextStyle,
    userGivenSavedGreetingCardTemplateDetails,
    userSavedGlobalMsgTextStyle
  }: any = useAppSelector((s) => s.cardTemplateSlice);
  const { userData }: any = useAppSelector((s) => s.userSlice);

  const { mutate: updateGlobalMessage } = useUpdateGlobalMessage();
  const { mutate: updateRecipientMessage } = useUpdateRecipientMessage();

  const userSavedRecipientList = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient.length > 0
    ) {
      const validatedRecipientList = cardTemplateDetails?.recipient?.map(
        (_recipient: any) => ({
          ..._recipient,
          type: _recipient?.type ? _recipient?.type : "Global"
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

  const userGivenGlobalTextStyle = useMemo(() => {
    const { fontFamily } =
      (!!userGivenGlobalMsgTextStyle &&
        JSON.parse(userGivenGlobalMsgTextStyle)) ||
      {};
    return fontFamily || "";
  }, [userGivenGlobalMsgTextStyle]);

  const showSavingBackdropLoadingHandler = () => {
    console.log("cameeeeeeeeeeeeeeeeeee");
    // dispatch(setIsBackdropSavingLoading(true));
    // if (!!isBackdropSavingLoading) {
    setTimeout(() => {
      dispatch(setIsBackdropSavingLoading(false));
    }, 2000);
    // }
  };

  const updateCardGlobalMessageHandler = (_callback: any = () => {}) => {
    if (
      userSavedGlobalMsg != userGivenGlobalMsg ||
      userGivenGlobalMsgTextStyle != userSavedGlobalMsgTextStyle ||
      userGivenGlobalMsgColor != userSavedGlobalMsgColor
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      updateGlobalMessage(
        {
          card_envelope_id: cardTemplateDetails?.card_envelope_id,
          global_message: userGivenGlobalMsg || "",
          global_text: userGivenGlobalMsgTextStyle || "",
          text_color: userGivenGlobalMsgColor || ""
        },
        {
          onSuccess: () => {
            _callback();
          },
          onError: () => showSavingBackdropLoadingHandler()
        }
      );
    } else {
      _callback();
    }
  };
  const updateRecipientMessageHandler = (_callback: any = () => {}) => {
    const { recipient: userSavedRecipientData } =
      userGivenSavedGreetingCardTemplateDetails || {};
    const { recipient: userUpdatedRecipientData } = cardTemplateDetails || {};
    const modifiedUserSavedRecipientData =
      !!userSavedRecipientData && userSavedRecipientData?.length > 0
        ? userSavedRecipientData?.map((_recipient: any) => ({
            ...(_recipient?._id ? { _id: _recipient?._id } : {}),
            name: _recipient?.name,
            email: _recipient?.email,
            number: _recipient?.number,
            message: _recipient?.message,
            text: _recipient?.text,
            text_color: _recipient?.text_color,
            type: _recipient?.type
          }))
        : [];
    const modifiedUserUpdatedRecipientData =
      !!userUpdatedRecipientData && userUpdatedRecipientData?.length > 0
        ? userUpdatedRecipientData?.map((_recipient: any) => ({
            ...(_recipient?._id ? { _id: _recipient?._id } : {}),
            name: _recipient?.name,
            email: _recipient?.email,
            number: _recipient?.number,
            message: _recipient?.message,
            text: _recipient?.text,
            text_color: _recipient?.text_color,
            type: _recipient?.type
          }))
        : [];
    if (
      JSON.stringify(modifiedUserSavedRecipientData) !=
      JSON.stringify(modifiedUserUpdatedRecipientData)
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      const updatedPayload = cardTemplateDetails?.recipient?.map(
        (_recipient: any) => ({
          _id: _recipient?._id,
          message:
            _recipient?.type == "Global"
              ? userGivenGlobalMsg
              : _recipient?.message,
          type: _recipient?.type || "Global",
          text: _recipient?.text || "",
          text_color: _recipient?.text_color || ""
        })
      );
      updateRecipientMessage(
        {
          // card_envelope_id: greetingCard?.card_envelope_id,
          // template_id: "66e999786334a34c11e09564",
          // envelope_id: greetingCard?.envelope?._id || "",
          recipients_arr: updatedPayload
        },
        {
          onSuccess: () => {
            _callback();
          },
          onError: () => showSavingBackdropLoadingHandler()
        }
      );
    } else {
      console.log(
        "userSavedGlobalMsg != userGivenGlobalMsg 55555555555555555",
        userSavedGlobalMsg,
        userGivenGlobalMsg
      );
      _callback();
    }
  };

  const handleBack = () => {
    updateCardGlobalMessageHandler(() =>
      updateRecipientMessageHandler(() => {
        dispatch(
          setActiveCardStep({
            name: "recipient",
            // step: 2
            step: 1
          })
        );
        // dispatch(setActiveCardStep({ name: step, step: index }));
        showSavingBackdropLoadingHandler();
        // setActiveStep(index);
        queryClient.invalidateQueries({
          queryKey: [GET_GREETING_CARD_DETAILS]
        });
      })
    );

    // dispatch(setActiveCardStep({ name: "recipient", step: 2 }));
  };
  const handleNext = () => {
    updateCardGlobalMessageHandler(() =>
      updateRecipientMessageHandler(() => {
        dispatch(setActiveCardStep({ name: "review-send", step: 3 }));
        // dispatch(setActiveCardStep({ name: step, step: index }));
        showSavingBackdropLoadingHandler();
        // setActiveStep(index);
        queryClient.invalidateQueries({
          queryKey: [GET_GREETING_CARD_DETAILS]
        });
      })
    );

    // dispatch(setActiveCardStep({ name: "review-send", step: 4 }));
  };
  console.log("userData", userData);
  const handleUserGivenCardGlobalMsg = (_msg: string) => {
    const updatedRecipient =
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient?.length > 0
        ? cardTemplateDetails?.recipient?.map((_recipient: any) => ({
            ..._recipient,
            type: _recipient?.type ? _recipient?.type : "Global",
            message:
              _recipient?.type == "Global" || _recipient?.type == ""
                ? _msg
                : _recipient?.message || _msg
          }))
        : [];
    const updatedPayload = {
      ...cardTemplateDetails,
      recipient: updatedRecipient
    };
    console.log("updatedRecipient==============", updatedRecipient);
    dispatch(setCardTemplateDetails(updatedPayload));
    dispatch(setUserGivenGlobalMsg(_msg));
  };
  const userGivenGlobalMsgTextColorHandler = (_color: string) => {
    const updatedRecipient =
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient?.length > 0
        ? cardTemplateDetails?.recipient?.map((_recipient: any) => ({
            ..._recipient,
            type: _recipient?.type ? _recipient?.type : "Global",
            text_color:
              _recipient?.type == "Global" || _recipient?.type == ""
                ? _color
                : _recipient?.text_color || _color
          }))
        : [];
    const updatedPayload = {
      ...cardTemplateDetails,
      recipient: updatedRecipient
    };
    console.log("updatedRecipient==============", updatedRecipient);
    dispatch(setCardTemplateDetails(updatedPayload));
    dispatch(setUserGivenGlobalMsgColor(_color));
  };
  const handleFontChangeForGlobalMsg = (_selectedFont: any) => {
    const updatedRecipient =
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient?.length > 0
        ? cardTemplateDetails?.recipient?.map((_recipient: any) => ({
            ..._recipient,
            type: _recipient?.type ? _recipient?.type : "Global",
            text:
              _recipient?.type == "Global"
                ? JSON.stringify({ fontFamily: _selectedFont })
                : _recipient?.text || ""
          }))
        : [];
    const updatedPayload = {
      ...cardTemplateDetails,
      recipient: updatedRecipient
    };
    console.log("updatedRecipient==============", updatedRecipient);
    dispatch(setCardTemplateDetails(updatedPayload));
    dispatch(
      setUserGivenGlobalMsgTextStyle(
        JSON.stringify({ fontFamily: _selectedFont })
      )
    );
  };

  const handlePasteMessage = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text");
    const currentText = userGivenGlobalMsg;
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
      handleUserGivenCardGlobalMsg(newText);
    } else {
      // Calculate how many characters we can add
      const availableSpace =
        maxLength - (currentText.length - (cursorEnd - cursorPosition));
      const truncatedPaste = pastedText.substring(0, availableSpace);

      handleUserGivenCardGlobalMsg(
        currentText.substring(0, cursorPosition) +
          truncatedPaste +
          currentText.substring(cursorEnd)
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

  console.log("userSavedRecipientList%%%%%%%%%%%%%%%%", userSavedRecipientList);
  console.log(
    "userGivenGlobalTextStyle global text=========",
    userGivenGlobalTextStyle,
    userGivenGlobalMsgTextStyle
  );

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
            <GreetingTemplateCardOverview isAutoAnimationInactive={true} />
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
                    initialValue={
                      userGivenGlobalTextStyle || "Select your font"
                    }
                    MenuProps={{
                      classes: { paper: "custom-menu-paper" } // Add custom class
                    }}
                  >
                    {fontsList?.map((_fonts) => (
                      <MenuItem
                        value={_fonts}
                        onClick={() => handleFontChangeForGlobalMsg(_fonts)}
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
          <Box className="topSenderBox" sx={{ marginBottom: "20px" }}>
            <MessageDetailsBox>
              <Box className="wrapper_innerInfo">
                <InputLabel>
                  Global Message ({maxLength - userGivenGlobalMsg?.length}{" "}
                  characters remaining)
                </InputLabel>
                <InputFieldCommon
                  placeholder="Add your message here..."
                  multiline
                  rows={4}
                  value={userGivenGlobalMsg}
                  onChange={(e) =>
                    e.target.value?.length <= maxLength &&
                    handleUserGivenCardGlobalMsg(e.target.value)
                  }
                  onPaste={handlePasteMessage}
                />
              </Box>
            </MessageDetailsBox>
          </Box>

          <Box className="topSenderBox">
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
                  defaultValue={userGivenGlobalMsgColor || ""}
                  getUserGivenColor={(_color: any) =>
                    userGivenGlobalMsgTextColorHandler(_color)
                  }
                />
              </Stack>
              <List className="color_pallete" disablePadding>
                {solidColors.map((item: any, index: number) => (
                  <ListItem disablePadding>
                    <Button
                      className={
                        userGivenGlobalMsgColor === item.code ? "active" : ""
                      }
                      sx={{
                        backgroundColor: item.color,
                        "&: hover": {
                          backgroundColor: item.color
                        }
                      }}
                      onClick={() =>
                        userGivenGlobalMsgTextColorHandler(item.code)
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Box>
          <Box className="accordinBoxMain">
            <CustomAccordianForMsgRecipient items={userSavedRecipientList} />
          </Box>
        </MessaesWrapper>
      </Box>
    </Box>
  );
};

export default memo(AddMessage);
