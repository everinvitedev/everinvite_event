import FlowCommonButton from "@/components/RecipientComponent/FlowCommonButton";
import {
  Box,
  Button,
  FormControlLabel,
  List,
  ListItem,
  MenuItem,
  Radio,
  RadioGroup,
  Stack,
  Typography
} from "@mui/material";
import { memo, useMemo, useState } from "react";
import { ButtonSize } from "typescript/enums";

import CmnInputSlider from "@/components/CmnInputSlider/CmnInputSlider";
import { useDebounce } from "@/hooks/utils/useDebounce";
import { AdminRightEditorStyled } from "@/styles/StyledComponents/AdminRightEditorStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomSelect from "@/ui/Filter/CustomSelect";
import CenterAlign from "@/ui/Icons/CenterAlign";
import CloseIconModal from "@/ui/Icons/CloseIconModal";
import LeftAlignIcon from "@/ui/Icons/LeftAlignIcon";
import RightAlign from "@/ui/Icons/RightAlign";
import Color_picker from "./color_picker";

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

const TextEditor = ({
  key,
  userSelectedObject,
  editorText,
  invitationCross,
  handleTextEditor
}: any) => {
  const [resetInputHandler, setResetInputHandler] = useState(false);
  const [updatedValues, setUpdatedValues] = useState({
    filedName: "",
    value: ""
  });
  const getUpdateValueHandler = (filedName: any, value: any) => {
    setUpdatedValues({ filedName, value });
  };
  const debounceValue = useDebounce(updatedValues, 100);
  const {
    id,
    isSelected,
    text,
    fontStyle,
    fontSize,
    fontFamily,
    fill,
    textAlign,
    charSpacing,
    lineHeight
  } = useMemo(() => {
    const {
      id,
      isSelected,
      text,
      fontFamily,
      fontStyle,
      fontSize,
      fill,
      textAlign,
      charSpacing,
      lineHeight
    } = userSelectedObject || {};
    return {
      id,
      isSelected,
      text,
      fontFamily,
      fontStyle,
      fontSize,
      fill,
      textAlign,
      charSpacing,
      lineHeight
    };
  }, [userSelectedObject]);

  const resetHandler = (_fieldName: string) => {
    switch (_fieldName) {
      case "text": {
        handleTextEditor("text", "");
        setResetInputHandler(!resetInputHandler);
        break;
      }
      case "fontStyle": {
        handleTextEditor("fontStyle", "normal");
        break;
      }
      case "fontFamily": {
        handleTextEditor("fontFamily", "Arial");
        break;
      }
      case "fontSize": {
        handleTextEditor("fontSize", "16");
        break;
      }
      case "fill": {
        handleTextEditor("fill", "#000000");
        break;
      }
      case "textAlign": {
        handleTextEditor("textAlign", "center");
        break;
      }
      case "textDimension": {
        handleTextEditor("textDimension", 0);
        break;
      }
      default: {
        break;
      }
    }
  };

  // useEffect(() => {
  //   const { filedName, value } = debounceValue || {};
  //   if (!!filedName && !!value) {
  //     handleTextEditor(filedName, value);
  //     getUpdateValueHandler("", "");
  //   }
  // }, [debounceValue]);
  return (
    // isSelected && (
    <Box
      className={
        editorText
          ? "flipCardSecRttNoCnt invitation_right active"
          : "flipCardSecRttNoCnt invitation_right"
      }
    >
      <Box className="inv_rgt_top_wrap giftoverflowcmn invitation">
        <AdminRightEditorStyled>
          <Box className="invitation_right_editor_wrap">
            <Button
              className="crossIconGlb"
              sx={{ display: { xs: "", lg: "none" } }}
              onClick={invitationCross}
            >
              <CloseIconModal />
            </Button>
            <Box className="invitation_inner_wrap">
              <Box className="form_group">
                <Stack
                  className="top_label"
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Typography className="label_text">Text editor</Typography>
                  <Button
                    type="button"
                    className="clear_btn"
                    onClick={() => isSelected && resetHandler("text")}
                  >
                    Clear
                  </Button>
                </Stack>
                <Box className={`input_single${isSelected ? "" : " disable"}`}>
                  <InputFieldCommon
                    disabled={!isSelected}
                    key={`${key}${resetInputHandler}`}
                    multiline
                    rows={3}
                    placeholder="Enter text"
                    value={isSelected ? text || "" : ""}
                    // value={text || ""}
                    // onChange={(e) =>
                    //   e.target.value == ""
                    //     ? handleTextEditor("text", e.target.value)
                    //     : getUpdateValueHandler("text", e.target.value)
                    // }
                    onChange={(e) => handleTextEditor("text", e.target.value)}
                  />
                </Box>
              </Box>
              <Box className="form_group">
                <Stack
                  className="top_label"
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Typography className="label_text">Text style</Typography>
                  <Button
                    type="button"
                    className="clear_btn"
                    onClick={() => isSelected && resetHandler("fontStyle")}
                  >
                    Reset
                  </Button>
                </Stack>
                <Box
                  className={`input_single select_single${
                    isSelected ? "" : " disable"
                  }`}
                >
                  <CustomSelect
                    disabled={!isSelected}
                    initialValue={
                      isSelected ? fontStyle || "Select style" : "Select style"
                    }
                    onChange={(e) =>
                      handleTextEditor("fontStyle", e.target?.value)
                    }
                  >
                    <MenuItem value="normal">normal</MenuItem>
                    <MenuItem value="italic">italic</MenuItem>
                    <MenuItem value="bold">bold</MenuItem>
                  </CustomSelect>
                </Box>
              </Box>
              <Box className="form_group">
                <Stack
                  className="top_label"
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Typography className="label_text">Font family</Typography>
                  <Button
                    type="button"
                    className="clear_btn"
                    onClick={() => isSelected && resetHandler("fontFamily")}
                  >
                    Reset
                  </Button>
                </Stack>
                <Box
                  className={`input_single select_single${
                    isSelected ? "" : " disable"
                  }`}
                >
                  <CustomSelect
                    disabled={!isSelected}
                    initialValue={
                      isSelected ? fontFamily || "Select style" : "Select style"
                    }
                    onChange={(e) =>
                      handleTextEditor("fontFamily", e.target?.value)
                    }
                    MenuProps={{
                      classes: { paper: "custom-menu-paper" } // Add custom class
                    }}
                  >
                    {fontsList.map((_fonts) => (
                      <MenuItem
                        value={_fonts}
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
              <Box className="form_group ">
                <Stack
                  className="top_label"
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Typography className="label_text">Text size</Typography>
                  <Button
                    type="button"
                    className="clear_btn"
                    onClick={() => isSelected && resetHandler("fontSize")}
                  >
                    Reset
                  </Button>
                </Stack>
                <Box
                  className={`input_single text_size_single${
                    isSelected ? "" : " disable"
                  }`}
                >
                  <CmnInputSlider
                    disabled={!isSelected}
                    initialValue={isSelected ? Math.round(fontSize) || 0 : 0}
                    min={1}
                    sign="pt"
                    getSliderValue={(value: string | number) =>
                      handleTextEditor("fontSize", value)
                    }
                    // getSliderValue={(value: string | number) =>
                    //   getUpdateValueHandler("fontSize", value)
                    // }
                  />
                </Box>
              </Box>
              <Box className="form_group ">
                <Stack
                  className="top_label"
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Typography className="label_text">Text color</Typography>
                  <Button
                    type="button"
                    className="clear_btn"
                    onClick={() => isSelected && resetHandler("fill")}
                  >
                    Reset
                  </Button>
                </Stack>
                <Box
                  className={`input_single text_color_single${
                    isSelected ? "" : " disable"
                  }`}
                >
                  {isSelected && (
                    <Stack
                      className="text_color_input_div"
                      direction="row"
                      alignItems="center"
                      spacing={2}
                    >
                      <Color_picker
                        defaultValue={isSelected ? fill || "" : ""}
                        getUserGivenColor={(_color: any) =>
                          handleTextEditor("fill", _color)
                        }
                      />
                    </Stack>
                  )}
                  <List className="color_pallete" disablePadding>
                    {solidColors.map((item: any, index: number) => (
                      <ListItem disablePadding>
                        <Button
                          disabled={!isSelected}
                          className={
                            isSelected
                              ? fill === item.code
                                ? "active"
                                : ""
                              : ""
                          }
                          sx={{
                            backgroundColor: item.color,
                            "&: hover": {
                              backgroundColor: item.color
                            }
                          }}
                          onClick={() =>
                            isSelected && handleTextEditor("fill", item.code)
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Box>
              <Box className="form_group ">
                <Stack
                  className="top_label"
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Typography className="label_text">Text format</Typography>
                  <Button
                    type="button"
                    className="clear_btn"
                    onClick={() => isSelected && resetHandler("textAlign")}
                  >
                    Reset
                  </Button>
                </Stack>
                <Box
                  className={`input_single txt_format_single${
                    isSelected ? "" : " disable"
                  }`}
                >
                  <Box className="text_size__rad_group text_align__rad_group">
                    <RadioGroup
                      value={isSelected ? textAlign : ""}
                      onChange={(e) =>
                        isSelected &&
                        handleTextEditor("textAlign", e.target.value)
                      }
                    >
                      <FormControlLabel
                        value="left"
                        control={<Radio />}
                        label={
                          <LeftAlignIcon
                            IconColor={textAlign === "left" ? "#198C8C" : ""}
                          />
                        }
                      />
                      <FormControlLabel
                        value="center"
                        control={<Radio />}
                        label={
                          <CenterAlign
                            IconColor={textAlign === "center" ? "#198C8C" : ""}
                          />
                        }
                      />
                      <FormControlLabel
                        value="right"
                        control={<Radio />}
                        label={
                          <RightAlign
                            IconColor={textAlign === "right" ? "#198C8C" : ""}
                          />
                        }
                      />
                    </RadioGroup>
                  </Box>
                </Box>
              </Box>
              <Box className="form_group ">
                <Stack
                  className="top_label"
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Typography className="label_text">Text size</Typography>
                  <Button
                    type="button"
                    className="clear_btn"
                    onClick={() => isSelected && resetHandler("textDimension")}
                  >
                    Reset
                  </Button>
                </Stack>
                <Box
                  className={`input_single text_for_two_single${
                    isSelected ? "" : " disable"
                  }`}
                >
                  <Box className="lt_spacing_box">
                    <Typography className="text_for_label">
                      Letter spacing
                    </Typography>
                    <CmnInputSlider
                      disabled={!isSelected}
                      initialValue={isSelected ? charSpacing || 0 : ""}
                      min={1}
                      max={400}
                      sign="%"
                      getSliderValue={(value: string | number) =>
                        handleTextEditor("charSpacing", value)
                      }
                      // getSliderValue={(value: string | number) =>
                      //   getUpdateValueHandler("charSpacing", value)
                      // }
                    />
                  </Box>
                  <Box className="line_height_box">
                    <Typography className="text_for_label">
                      Line height
                    </Typography>
                    <CmnInputSlider
                      disabled={!isSelected}
                      initialValue={isSelected ? lineHeight || 0 : ""}
                      min={1}
                      max={8}
                      getSliderValue={(value: string | number) =>
                        handleTextEditor("lineHeight", value)
                      }
                      // getSliderValue={(value: string | number) =>
                      //   getUpdateValueHandler("lineHeight", value)
                      // }
                    />
                  </Box>
                </Box>
              </Box>
            </Box>
            {/* <Box
              className="mblOpenBtn mblOpenBtnGlbl"
              sx={{
                marginTop: "18px",
                display: { xs: "block", lg: "none" }
              }}
            >
              <FlowCommonButton
                btnText="Next"
                ButtonSize={ButtonSize.LARGE}
                buttonClickNext={() => {}}
              />
            </Box> */}
          </Box>
        </AdminRightEditorStyled>
      </Box>
      {/* <Box className="btn_wrap btntxtClr">
          <FlowCommonButton
            btnText="Event Details"
            ButtonSize={ButtonSize.LARGE}
            buttonClickNext={() => {}}
            buttonClickPrev={() => {}}
          />
        </Box> */}
    </Box>
    // )
  );
};

export default memo(TextEditor);
