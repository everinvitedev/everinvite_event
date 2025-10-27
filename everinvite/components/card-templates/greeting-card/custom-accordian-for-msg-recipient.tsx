import {
  Box,
  Button,
  FormControlLabel,
  InputLabel,
  List,
  ListItem,
  MenuItem,
  Radio,
  RadioGroup,
  Stack
} from "@mui/material";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import React, { ClipboardEvent, useCallback, useEffect, useRef } from "react";

import assest from "@/json/assest";
import { MessageDetailsBox } from "@/styles/StyledComponents/AddMessagesStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import StickerOne from "@/ui/Icons/StickerOne";
import UploadImgIcon from "@/ui/Icons/UploadImgIcon";
import Image from "next/image";
//   import EditPenIcon from "../Icons/EditPenIcon";
//   import RadioCheckIocn from "../Icons/RadioCheckIocn";
//   import RadioUncheckIcon from "../Icons/RadioUncheckIcon";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import {
  setCurrentRecipientId,
  setCardTemplateDetails
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { imageToBase64 } from "@/lib/functions/_helpers.lib";
import RadioUncheckIcon from "@/ui/Icons/RadioUncheckIcon";
import RadioCheckIocn from "@/ui/Icons/RadioCheckIocn";
import CustomSelect from "@/ui/Filter/CustomSelect";
import Color_picker from "../invitation-card/color_picker";
//   import CustomSelect from "../Filter/CustomSelect";

export interface AccordionItem {
  id: string;
  title: string;
  details: React.ReactNode;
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

interface AccordionComponentProps {
  items: AccordionItem[];
}

const CustomAccordianForMsgRecipient = ({ items }: any) => {
  const dispatch = useDispatch();
  const {
    cardTemplateDetails,
    currentRecipientId,
    userGivenGlobalMsg,
    userGivenGlobalMsgColor
  }: any = useAppSelector((s) => s.cardTemplateSlice);
  const addImageRef = useRef<HTMLInputElement>(null);

  const [expanded, setExpanded] = React.useState<string | false>(
    items[0]?.email || false
  );

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
      console.log("panel", panel);
      dispatch(setCurrentRecipientId(isExpanded ? panel : ""));
    };
  console.log("items=====", items);

  const handleButtonClick = () => {
    // Trigger the input element programmatically
    addImageRef.current?.click();
  };

  const handleUserGivenCardImg = async (
    event: React.ChangeEvent<HTMLInputElement>,
    email: string
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      // Generate a preview URL
      try {
        const base64 = (await imageToBase64(
          file
        )) as `data:image/${string};base64,${string}`;

        const updatedRecipient =
          !!cardTemplateDetails &&
          !!cardTemplateDetails?.recipient &&
          cardTemplateDetails?.recipient?.length > 0
            ? cardTemplateDetails?.recipient?.map((_recipient: any) =>
                _recipient?.email == email
                  ? { ..._recipient, type: "Customize", image: base64 }
                  : _recipient
              )
            : [];
        const updatedPayload = {
          ...cardTemplateDetails,
          cardDetails: {
            ...cardTemplateDetails?.cardDetails,
            initial: {
              ...cardTemplateDetails?.cardDetails?.initial,
              coverImg: base64
            }
          }
        };
        console.log("updatedPayload", updatedPayload);
        dispatch(setCardTemplateDetails(updatedRecipient));
      } catch (err: any) {}
    }
  };

  const userUpdatedCardMsg = (_value: string, _id: string) => {
    const updatedRecipient =
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient?.length > 0
        ? cardTemplateDetails?.recipient?.map((_recipient: any) =>
            _recipient?._id == _id
              ? { ..._recipient, type: "Customize", message: _value }
              : _recipient
          )
        : [];
    const updatedPayload = {
      ...cardTemplateDetails,
      recipient: updatedRecipient
    };
    console.log("updatedRecipient", updatedRecipient);
    dispatch(setCardTemplateDetails(updatedPayload));
  };

  const userUpdatedCardMsgColorHandler = (_value: string, _id: string) => {
    const updatedRecipient =
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient?.length > 0
        ? cardTemplateDetails?.recipient?.map((_recipient: any) =>
            _recipient?._id == _id
              ? { ..._recipient, type: "Customize", text_color: _value }
              : _recipient
          )
        : [];
    const updatedPayload = {
      ...cardTemplateDetails,
      recipient: updatedRecipient
    };
    console.log("userUpdatedCardMsgColorHandler----------", _value, _id);
    dispatch(setCardTemplateDetails(updatedPayload));
  };

  const handleUserGivenFontChangeForMsg = (_selectedFont: any, _id: string) => {
    const updatedRecipient =
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient?.length > 0
        ? cardTemplateDetails?.recipient?.map((_recipient: any) =>
            _recipient?._id == _id
              ? {
                  ..._recipient,
                  type: "Customize",
                  text: JSON.stringify({ fontFamily: _selectedFont })
                }
              : _recipient
          )
        : [];
    const updatedPayload = {
      ...cardTemplateDetails,
      recipient: updatedRecipient
    };
    console.log("updatedRecipient", updatedRecipient);
    dispatch(setCardTemplateDetails(updatedPayload));
  };

  const userGivenType = (
    event: React.ChangeEvent<HTMLInputElement>,
    _id: string
  ) => {
    const updatedRecipient =
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient?.length > 0
        ? cardTemplateDetails?.recipient?.map((_recipient: any) =>
            _recipient?._id == _id
              ? {
                  ..._recipient,
                  type: event.target.value
                  // message:
                  //   event.target.value == "Global"
                  //     ? userGivenGlobalMsg
                  //     : _recipient?.message
                  // hostName: "",
                  // image: greetingCard?.cardDetails?.initial?.coverImg,
                  // stricter: greetingCard?.cardDetails?.initial?.stickers,
                  // signature:
                  //   greetingCard?.cardDetails?.initial?.envelope_signature
                }
              : _recipient
          )
        : [];
    const updatedPayload = {
      ...cardTemplateDetails,
      recipient: updatedRecipient
    };
    dispatch(setCardTemplateDetails(updatedPayload));
  };

  const userGivenGlobalTextStyle = useCallback((_text: any) => {
    const { fontFamily } = (!!_text && JSON.parse(_text)) || {};
    return fontFamily || "";
  }, []);

  const handlePasteMessage = (
    e: React.ClipboardEvent<HTMLInputElement>,
    text: string,
    id: string
  ) => {
    e.preventDefault();

    const pastedText = e.clipboardData.getData("text");
    const input = e.currentTarget;

    const cursorStart = input.selectionStart ?? 0;
    const cursorEnd = input.selectionEnd ?? 0;

    // Calculate the new text after paste
    const newText =
      text.slice(0, cursorStart) + pastedText + text.slice(cursorEnd);

    if (newText.length <= maxLength) {
      userUpdatedCardMsg(newText, id);
    } else {
      const availableSpace =
        maxLength - (text.length - (cursorEnd - cursorStart));

      if (availableSpace <= 0) return;

      const truncatedPaste = pastedText.slice(0, availableSpace);
      const finalText =
        text.slice(0, cursorStart) + truncatedPaste + text.slice(cursorEnd);

      userUpdatedCardMsg(finalText, id);
    }
  };

  useEffect(() => {
    if (!currentRecipientId) {
      dispatch(setCurrentRecipientId(items[0]?._id));
    }
  }, [items[0]?._id]);
  console.log("currentRecipientId", currentRecipientId);

  return (
    <Box>
      {!!items &&
        items?.length > 0 &&
        items.map((item: any) => (
          <Accordion
            key={item?._id || ""}
            expanded={expanded === item?._id}
            onChange={handleChange(item?._id)}
          >
            <AccordionSummary
              expandIcon={expanded === item?._id ? "-" : "+"}
              aria-controls={`${item?._id}-content`}
              id={`${item?._id}-header`}
            >
              <Stack direction="column">
                <Typography variant="h4">{item.name}</Typography>

                <Box className="radioBox" onClick={(e) => e.stopPropagation()}>
                  <RadioGroup
                    value={item.type}
                    onChange={(e) => userGivenType(e, item?._id)}
                    row
                  >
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
              </Stack>
            </AccordionSummary>
            <AccordionDetails>
              <MessageDetailsBox>
                <Box className="wrapper_innerInfo">
                  {item?.type != "Global" && (
                    <Box className="con-box">
                      <Box className="form_group">
                        <Typography
                          variant="body1"
                          className="btmgapSec fontlabelCmn"
                        >
                          Font style
                        </Typography>
                        <Box
                          className="input_single select_single select_singleNewstyl"
                          sx={{ marginBottom: "15px" }}
                        >
                          <CustomSelect
                            initialValue={
                              userGivenGlobalTextStyle(item?.text) ||
                              "Select your font"
                            }
                            MenuProps={{
                              classes: { paper: "custom-menu-paper" } // Add custom class
                            }}
                          >
                            {fontsList?.map((_fonts) => (
                              <MenuItem
                                value={_fonts}
                                onClick={() =>
                                  handleUserGivenFontChangeForMsg(
                                    _fonts,
                                    item?._id
                                  )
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
                  )}
                  <InputLabel>
                    Add Message ({maxLength - userGivenGlobalMsg?.length}{" "}
                    characters remaining)
                  </InputLabel>
                  <InputFieldCommon
                    placeholder="Add your message here..."
                    multiline
                    rows={4}
                    value={
                      item.type == "Global" ? userGivenGlobalMsg : item.message
                    }
                    onChange={(e) =>
                      e.target.value?.length <= maxLength &&
                      userUpdatedCardMsg(e.target.value, item?._id)
                    }
                    disabled={item.type == "Global"}
                    onPaste={(e: any) =>
                      handlePasteMessage(
                        e,
                        item.type == "Global"
                          ? userGivenGlobalMsg
                          : item.message,
                        item?._id
                      )
                    }
                  />

                  {item?.type != "Global" && (
                    <Box
                      className="input_single text_color_single"
                      sx={{ marginTop: "20px" }}
                    >
                      <Stack
                        className="text_color_input_div"
                        direction="row"
                        alignItems="center"
                        spacing={2}
                      >
                        <Color_picker
                          defaultValue={
                            item.type == "Global"
                              ? userGivenGlobalMsgColor
                              : item.text_color
                          }
                          getUserGivenColor={(_color: any) =>
                            userUpdatedCardMsgColorHandler(_color, item?._id)
                          }
                        />
                      </Stack>

                      <List className="color_pallete" disablePadding>
                        {solidColors.map((_c: any, index: number) => (
                          <ListItem disablePadding>
                            <Button
                              className={
                                item.text_color === _c.code ? "active" : ""
                              }
                              sx={{
                                backgroundColor: _c.color,
                                "&: hover": {
                                  backgroundColor: _c.color
                                }
                              }}
                              onClick={() =>
                                userUpdatedCardMsgColorHandler(
                                  _c.code,
                                  item?._id
                                )
                              }
                            />
                          </ListItem>
                        ))}
                      </List>
                    </Box>
                  )}
                </Box>
              </MessageDetailsBox>
            </AccordionDetails>
          </Accordion>
        ))}
    </Box>
  );
};

export default CustomAccordianForMsgRecipient;
