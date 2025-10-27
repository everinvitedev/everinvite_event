import { GreetingsEditorStyled } from "@/styles/StyledComponents/GreetingsEditorStyled";
import BatchIcon from "@/ui/Icons/BatchIcon";
import BucketIcon from "@/ui/Icons/BucketIcon";
import EmojiIcon from "@/ui/Icons/EmojiIcon";
import EnvelopeIcon from "@/ui/Icons/EnvelopeIcon";
import EnvelopeSettingIcon from "@/ui/Icons/EnvelopeSettingIcon";
import GallaryIcon from "@/ui/Icons/GallaryIcon";

import assest from "@/json/assest";
import {
  Box,
  Button,
  Tab,
  Tabs,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import React, { useState } from "react";
import { ButtonSize } from "typescript/enums";
import CanvasComp from "../CanvasComp/CanvasComp";
import CardDefault from "../CardDefault/CardDefault";
import CardDesign from "../CardDesign/CardDesign";
import ColorSealComp from "../ColorSealComp/ColorSealComp";
import ColorTextures from "../ColorTextures/ColorTextures";
import CustomCardEnvelope from "../CustomCardEnvelope/CustomCardEnvelope";
import LinerOptions from "../LinerOptions/LinerOptions";
import FlowCommonButton from "../RecipientComponent/FlowCommonButton";
import StampOptions from "../StampOptions/StampOptions";
import StampTwoOptions from "../StampTwoOptions/StampTwoOptions";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`
  };
}

const greetingsTabContent = [
  {
    name: (
      <>
        Card <br /> Design
      </>
    ),
    icon: <GallaryIcon />
  },
  {
    name: "Envelope",
    icon: <EnvelopeIcon />
  },
  {
    name: (
      <>
        Envelope <br /> Liner
      </>
    ),
    icon: <EnvelopeSettingIcon />
  },
  {
    name: "Stamp",
    icon: <BatchIcon />
  },
  {
    name: "Stickers",
    icon: <EmojiIcon />
  },
  {
    name: "Background",
    icon: <BucketIcon />
  }
];

interface GreetingsCardInterface {
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}
function GreetingsCardEditor({
  buttonClickNext,
  buttonClickPrev
}: GreetingsCardInterface) {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const theme = useTheme();
  const matchesLg = useMediaQuery(theme.breakpoints.up("lg"));

  const [editorMobile, editorMobileUpdate] = useState(false);

  return (
    <GreetingsEditorStyled>
      <Box className="GreeteingsEditWrp nopddngMbl">
        <Box
          className={
            value === 0
              ? "flipCardSec empty full grettingsfirst"
              : "flipCardSec full"
          }
        >
          <Box className="flipCardSecLft">
            <Box className="flipCardSecLftTab">
              <Tabs
                orientation="vertical"
                value={value}
                onChange={handleChange}
                aria-label="Vertical tabs example"
              >
                {greetingsTabContent.map((item, index) => (
                  <Tab
                    label={
                      <>
                        <i className="iconDsn">{item?.icon}</i>
                        {item?.name}
                      </>
                    }
                    {...a11yProps(index)}
                    disableRipple
                    onClick={() => editorMobileUpdate(false)}
                  />
                ))}
              </Tabs>
            </Box>
            {editorMobile ? (
              ""
            ) : value === 0 ? (
              ""
            ) : (
              <Box className="envelopClrRtPrt">
                <Button
                  className="closeSec"
                  sx={{ display: { xs: "", lg: "none" } }}
                  onClick={() => editorMobileUpdate(!editorMobile)}
                >
                  Close
                </Button>
                <Box className="envelopClrRtPrt_inner">
                  {value === 1 ? (
                    <ColorSealComp />
                  ) : value === 2 ? (
                    <LinerOptions />
                  ) : value === 3 ? (
                    <StampOptions />
                  ) : value === 4 ? (
                    <StampTwoOptions />
                  ) : (
                    <ColorTextures />
                  )}
                </Box>
              </Box>
            )}
          </Box>

          <Box className="flipCardSecRtt">
            <Box className="flipCardSecRttInr">
              <TabPanel value={value} index={0}>
                <CardDesign />
              </TabPanel>

              <TabPanel value={value} index={1}>
                <CustomCardEnvelope />
              </TabPanel>

              <TabPanel value={value} index={2}>
                <CustomCardEnvelope />
              </TabPanel>

              <TabPanel value={value} index={3}>
                {" "}
                <CanvasComp />
              </TabPanel>

              <TabPanel value={value} index={4}>
                <CanvasComp />
              </TabPanel>

              <TabPanel value={value} index={5}>
                <CardDefault
                  frontCard={assest?.thankYouCard}
                  backCard={assest?.thankYouCardBack}
                />
              </TabPanel>
            </Box>
            <Box className="filcardBtn btntxtClr">
              <FlowCommonButton
                btnText="Greeting Card (Optional)"
                ButtonSize={ButtonSize.LARGE}
                customClass="thankYoubtnDwn"
                buttonClickNext={buttonClickNext}
                buttonClickPrev={buttonClickPrev}
                normalText={matchesLg ? "" : "Gift Card"}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </GreetingsEditorStyled>
  );
}

export default GreetingsCardEditor;
