import assest from "@/json/assest";
import { GreetingsEditorStyled } from "@/styles/StyledComponents/GreetingsEditorStyled";
import BatchIcon from "@/ui/Icons/BatchIcon";
import BucketIcon from "@/ui/Icons/BucketIcon";
import EmojiIcon from "@/ui/Icons/EmojiIcon";
import EnvelopeIcon from "@/ui/Icons/EnvelopeIcon";
import EnvelopeSettingIcon from "@/ui/Icons/EnvelopeSettingIcon";
import GallaryIcon from "@/ui/Icons/GallaryIcon";
import { Box, Button, Tab, Tabs, useMediaQuery, useTheme } from "@mui/material";
import { useState } from "react";
import { ButtonSize } from "typescript/enums";
import CanvasComp from "../CanvasComp/CanvasComp";
import CardDefault from "../CardDefault/CardDefault";
import ColorSealComp from "../ColorSealComp/ColorSealComp";
import ColorTextures from "../ColorTextures/ColorTextures";
import CustomCardEnvelope from "../CustomCardEnvelope/CustomCardEnvelope";
import InvitationRightEditor from "../InvitationRightEditor/InvitationRightEditor";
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
      {value === index && <Box>{children}</Box>}
    </div>
  );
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

const InvitationCardEditor = ({
  buttonClickPrev,
  buttonClickNext
}: GreetingsCardInterface) => {
  const [value, setValue] = useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const [editorMobile, editorMobileUpdate] = useState(false);

  const [editorText, editorTextUpdate] = useState(false);

  const invitationCross = () => {
    editorTextUpdate(false);
  };

  const theme = useTheme();
  const matchesLg = useMediaQuery(theme.breakpoints.up("lg"));

  return (
    <GreetingsEditorStyled className="invitation_editor">
      <Box className="GreeteingsEditWrp nopddngMbl">
        <Box
          className={
            value === 0
              ? "flipCardSec full empty invitationEdit emptyInvite"
              : "invitationEdit full flipCardSec"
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
                {greetingsTabContent.map((item) => (
                  <Tab
                    label={
                      <>
                        <i className="iconDsn">{item?.icon}</i>
                        {item?.name}
                      </>
                    }
                    disableRipple
                    onClick={() =>
                      value === 0
                        ? editorTextUpdate(!editorText)
                        : editorMobileUpdate(false)
                    }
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
                    <ColorTextures typeTwo />
                  )}
                </Box>
              </Box>
            )}
          </Box>
          <Box className="flipCardSecRtt">
            <Box className="flipCardSecRttInr">
              <TabPanel value={value} index={0}>
                <CardDefault
                  frontCard={assest?.envelope_card_third}
                  backCard={assest?.thankYouCardBack}
                />
              </TabPanel>
              <TabPanel value={value} index={1}>
                <CustomCardEnvelope />
              </TabPanel>
              <TabPanel value={value} index={2}>
                <CustomCardEnvelope />
              </TabPanel>
              <TabPanel value={value} index={3}>
                <CanvasComp />
              </TabPanel>
              <TabPanel value={value} index={4}>
                <CanvasComp />
              </TabPanel>
              <TabPanel value={value} index={5}>
                <CardDefault
                  frontCard={assest?.cardEditorImg1}
                  backCard={assest?.thankYouCardBack}
                />
              </TabPanel>
            </Box>

            {value === 0 ? (
              ""
            ) : (
              <Box className="btn_wrap filcardBtn">
                <FlowCommonButton
                  btnText="Event Details"
                  ButtonSize={ButtonSize.LARGE}
                  buttonClickNext={buttonClickNext}
                  buttonClickPrev={buttonClickPrev}
                />
              </Box>
            )}
          </Box>
          {value === 0 ? (
            <Box
              className={
                editorText
                  ? "flipCardSecRttNoCnt invitation_right active"
                  : "flipCardSecRttNoCnt invitation_right"
              }
            >
              <Box className="inv_rgt_top_wrap giftoverflowcmn invitation">
                <InvitationRightEditor
                  invitationCross={invitationCross}
                  NextClickCard={buttonClickNext}
                />
              </Box>
              <Box className="btn_wrap btntxtClr">
                <FlowCommonButton
                  btnText="Event Details"
                  ButtonSize={ButtonSize.LARGE}
                  buttonClickNext={buttonClickNext}
                  buttonClickPrev={buttonClickPrev}
                  normalText={matchesLg ? "" : "Event Details"}
                />
              </Box>
            </Box>
          ) : (
            ""
          )}
        </Box>
      </Box>
    </GreetingsEditorStyled>
  );
};

export default InvitationCardEditor;
