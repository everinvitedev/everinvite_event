import assest from "@/json/assest";
import { InvitationRightEditorStyled } from "@/styles/StyledComponents/InvitationRightEditorStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomSelect from "@/ui/Filter/CustomSelect";
import CenterAlign from "@/ui/Icons/CenterAlign";
import CloseIconModal from "@/ui/Icons/CloseIconModal";
import LeftAlignIcon from "@/ui/Icons/LeftAlignIcon";
import RightAlign from "@/ui/Icons/RightAlign";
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
import Image from "next/image";
import { useState } from "react";
import { ButtonSize } from "typescript/enums";
import CmnInputSlider from "../CmnInputSlider/CmnInputSlider";
import FlowCommonButton from "../RecipientComponent/FlowCommonButton";

const enveloOptions = [
  {
    colorCode: "#63CDDA"
  },
  {
    colorCode: "#596275"
  },
  {
    colorCode: "#EA8685"
  },
  {
    colorCode: "#C44569"
  },
  {
    colorCode: "#F8A5C2"
  },
  {
    colorCode: "#F78FB3"
  },
  {
    colorCode: "#EA8685"
  },
  {
    colorCode: "#574B90"
  },
  {
    colorCode: "#F78FB3"
  },
  {
    colorCode: "#3DC1D3"
  },
  {
    colorCode: "#F78FB3"
  },
  {
    colorCode: "#303952"
  },
  {
    colorCode: "#FF4CD5"
  },
  {
    colorCode: "#0086B4"
  },
  {
    colorCode: "#FA8C68"
  },
  {
    colorCode: "#FCD6F9"
  },
  {
    colorCode: "#EDEBCA"
  },
  {
    colorCode: "#86DBEB"
  },
  {
    colorCode: "#303952"
  },
  {
    colorCode: "#2ED573"
  },
  {
    colorCode: "#574B90"
  }
];

interface InvitationInterface {
  invitationCross?: () => void;
  NextClickCard?: () => void;
}
const InvitationRightEditor = ({
  invitationCross,
  NextClickCard
}: InvitationInterface) => {
  const [textSizeValue, setTextSizeValue] = useState("uppercase");

  const [textAlignValue, setTextAlignValue] = useState("left_align");

  const handleChangeTextSizeValue = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setTextSizeValue((event.target as HTMLInputElement).value);
  };
  const handleChangeTextAlignValue = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setTextAlignValue((event.target as HTMLInputElement).value);
  };
  return (
    <InvitationRightEditorStyled>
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
              <Button type="button" className="clear_btn">
                Clear
              </Button>
            </Stack>
            <Box className="input_single">
              <InputFieldCommon multiline rows={3} placeholder="Enter text" />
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
              <Button type="button" className="clear_btn">
                Reset
              </Button>
            </Stack>
            <Box className="input_single select_single">
              <CustomSelect initialValue="Select">
                <MenuItem value="Normal">Normal</MenuItem>
                <MenuItem value="Italic">Italic</MenuItem>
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
              <Button type="button" className="clear_btn">
                Reset
              </Button>
            </Stack>
            <Box className="input_single text_size_single">
              <CmnInputSlider initialValue={50} sign="pt" />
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
              <Button type="button" className="clear_btn">
                Reset
              </Button>
            </Stack>
            <Box className="input_single text_color_single">
              <Stack
                className="text_color_input_div"
                direction="row"
                alignItems="center"
                spacing={2}
              >
                <InputFieldCommon value={50} />
                <Button type="button" className="color_pick_btn">
                  <Image
                    src={assest.color_picker_img}
                    width={32}
                    height={32}
                    alt=""
                  />
                </Button>
              </Stack>
              <List className="color_pallete" disablePadding>
                {enveloOptions.map((item, index) => (
                  <ListItem disablePadding>
                    <Button
                      className={index === 0 ? "active" : ""}
                      sx={{
                        backgroundColor: item.colorCode,
                        "&: hover": {
                          backgroundColor: item.colorCode
                        }
                      }}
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
              <Button type="button" className="clear_btn">
                Reset
              </Button>
            </Stack>
            <Box className="input_single txt_format_single">
              <Box className="text_size__rad_group">
                <RadioGroup
                  value={textSizeValue}
                  onChange={handleChangeTextSizeValue}
                >
                  <FormControlLabel
                    value="uppercase"
                    control={<Radio />}
                    label="AA"
                  />
                  <FormControlLabel
                    value="lowercase"
                    control={<Radio />}
                    label="aa"
                  />
                  <FormControlLabel
                    value="capitalize"
                    control={<Radio />}
                    label="Aa"
                  />
                </RadioGroup>
              </Box>
              <Box className="text_size__rad_group text_align__rad_group">
                <RadioGroup
                  value={textAlignValue}
                  onChange={handleChangeTextAlignValue}
                >
                  <FormControlLabel
                    value="left_align"
                    control={<Radio />}
                    label={
                      <LeftAlignIcon
                        IconColor={
                          textAlignValue === "left_align" ? "#198C8C" : ""
                        }
                      />
                    }
                  />
                  <FormControlLabel
                    value="center_align"
                    control={<Radio />}
                    label={
                      <CenterAlign
                        IconColor={
                          textAlignValue === "center_align" ? "#198C8C" : ""
                        }
                      />
                    }
                  />
                  <FormControlLabel
                    value="right_align"
                    control={<Radio />}
                    label={
                      <RightAlign
                        IconColor={
                          textAlignValue === "right_align" ? "#198C8C" : ""
                        }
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
              <Button type="button" className="clear_btn">
                Reset
              </Button>
            </Stack>
            <Box className="input_single text_for_two_single">
              <Box className="lt_spacing_box">
                <Typography className="text_for_label">
                  Letter spacing
                </Typography>
                <CmnInputSlider initialValue={200} max={400} sign="%" />
              </Box>
              <Box className="line_height_box">
                <Typography className="text_for_label">Line height</Typography>
                <CmnInputSlider initialValue={2.5} max={8} />
              </Box>
            </Box>
          </Box>
        </Box>
        <Box
          className="mblOpenBtn mblOpenBtnGlbl"
          sx={{ marginTop: "18px", display: { xs: "block", lg: "none" } }}
        >
          <FlowCommonButton
            btnText="Next"
            ButtonSize={ButtonSize.LARGE}
            buttonClickNext={NextClickCard}
          />
        </Box>
      </Box>
    </InvitationRightEditorStyled>
  );
};

export default InvitationRightEditor;
