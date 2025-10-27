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
import React, { useCallback, useEffect, useRef } from "react";

import assest from "@/json/assest";
import { MessageDetailsBox } from "@/styles/StyledComponents/AddMessagesStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import StickerOne from "@/ui/Icons/StickerOne";
import UploadImgIcon from "@/ui/Icons/UploadImgIcon";
import Image from "next/image";
import EditPenIcon from "../Icons/EditPenIcon";
import RadioCheckIocn from "../Icons/RadioCheckIocn";
import RadioUncheckIcon from "../Icons/RadioUncheckIcon";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import {
  setCurrentRecipientId,
  setGreetingCardsDetails
} from "@/reduxtoolkit/slices/cardsSlice";
import { imageToBase64 } from "@/lib/functions/_helpers.lib";
import CustomSelect from "../Filter/CustomSelect";

export interface AccordionItem {
  id: string;
  title: string;
  details: React.ReactNode;
}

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

interface AccordionComponentProps {
  items: AccordionItem[];
}

const CustomAccordian = ({ items }: any) => {
  const dispatch = useDispatch();
  const { greetingCard, currentRecipientId, userGivenGlobalMsg }: any =
    useAppSelector((s) => s.cardsSlice);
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
          !!greetingCard &&
          !!greetingCard?.recipient &&
          greetingCard?.recipient?.length > 0
            ? greetingCard?.recipient?.map((_recipient: any) =>
                _recipient?.email == email
                  ? { ..._recipient, type: "Customize", image: base64 }
                  : _recipient
              )
            : [];
        const updatedPayload = {
          ...greetingCard,
          cardDetails: {
            ...greetingCard?.cardDetails,
            initial: {
              ...greetingCard?.cardDetails?.initial,
              coverImg: base64
            }
          }
        };
        console.log("updatedPayload", updatedPayload);
        dispatch(setGreetingCardsDetails(updatedRecipient));
      } catch (err: any) {}
    }
  };

  const userUpdatedCardMsg = (_value: string, _id: string) => {
    const updatedRecipient =
      !!greetingCard &&
      !!greetingCard?.recipient &&
      greetingCard?.recipient?.length > 0
        ? greetingCard?.recipient?.map((_recipient: any) =>
            _recipient?._id == _id
              ? { ..._recipient, type: "Customize", message: _value }
              : _recipient
          )
        : [];
    const updatedPayload = {
      ...greetingCard,
      recipient: updatedRecipient
    };
    console.log("updatedRecipient", updatedRecipient);
    dispatch(setGreetingCardsDetails(updatedPayload));
  };

  const handleUserGivenFontChangeForMsg = (_selectedFont: any, _id: string) => {
    const updatedRecipient =
      !!greetingCard &&
      !!greetingCard?.recipient &&
      greetingCard?.recipient?.length > 0
        ? greetingCard?.recipient?.map((_recipient: any) =>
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
      ...greetingCard,
      recipient: updatedRecipient
    };
    console.log("updatedRecipient", updatedRecipient);
    dispatch(setGreetingCardsDetails(updatedPayload));
  };

  const userGivenType = (
    event: React.ChangeEvent<HTMLInputElement>,
    _id: string
  ) => {
    const updatedRecipient =
      !!greetingCard &&
      !!greetingCard?.recipient &&
      greetingCard?.recipient?.length > 0
        ? greetingCard?.recipient?.map((_recipient: any) =>
            _recipient?._id == _id
              ? {
                  ..._recipient,
                  type: event.target.value,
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
      ...greetingCard,
      recipient: updatedRecipient
    };
    dispatch(setGreetingCardsDetails(updatedPayload));
  };

  const userGivenGlobalTextStyle = useCallback((_text: any) => {
    const { fontFamily } = (!!_text && JSON.parse(_text)) || {};
    return fontFamily || "";
  }, []);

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
                  <InputLabel>Add Message</InputLabel>
                  <InputFieldCommon
                    placeholder="Add your message here..."
                    multiline
                    rows={4}
                    value={
                      item.type == "Global" ? userGivenGlobalMsg : item.message
                    }
                    onChange={(e) =>
                      userUpdatedCardMsg(e.target.value, item?._id)
                    }
                    disabled={item.type == "Global"}
                  />
                </Box>
              </MessageDetailsBox>
            </AccordionDetails>
          </Accordion>
        ))}
    </Box>
  );
};

export default CustomAccordian;
