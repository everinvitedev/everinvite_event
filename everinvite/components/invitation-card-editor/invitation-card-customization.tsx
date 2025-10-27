import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { GreetingsEditorStyled } from "@/styles/StyledComponents/GreetingsEditorStyled";
import BatchIcon from "@/ui/Icons/BatchIcon";
import BucketIcon from "@/ui/Icons/BucketIcon";
import EmojiIcon from "@/ui/Icons/EmojiIcon";
import EnvelopeIcon from "@/ui/Icons/EnvelopeIcon";
import EnvelopeSettingIcon from "@/ui/Icons/EnvelopeSettingIcon";
import GallaryIcon from "@/ui/Icons/GallaryIcon";
import { Box, Button, Tab, Tabs, useMediaQuery, useTheme } from "@mui/material";
import { memo, useEffect, useMemo, useState } from "react";
import CustomFrontEnvelope from "./components/custom-front-envelope";
import CustomFrontInvitationEnvelopeCanvas from "./components/custom-front-invitation-envelope-canvas";
import CustomInvitaionCardEnvelope from "./components/custom-invitaion-card-envelope";
import InvitationCardBackground from "./components/invitation-card-background";
import InvitationCardOverview from "./components/invitation-card-overview";
import EnvelopeColorAndSeal from "./options/envelope-color-and-seal";
import EnvelopeLiner from "./options/envelope-liner";
import EnvelopeStamps from "./options/envelope-stamps";
import EnvelopeStickers from "./options/envelope-stickers";
import TemplateBackground from "./options/template-background";
import InvitationCardOverviewUploadYourOwn from "./components/invitation-card-overview-upload-your-own";
import { getCookie } from "@/lib/functions/storage.lib";
import { setIsLoginModalOpen } from "@/reduxtoolkit/slices/invitationCardSlice";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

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
    icon: <GallaryIcon />,
    tab_value: "card-design"
  },
  {
    name: "Envelope",
    icon: <EnvelopeIcon />,
    tab_value: "card-envelope"
  },
  {
    name: (
      <>
        Envelope <br /> Liner
      </>
    ),
    icon: <EnvelopeSettingIcon />,
    tab_value: "envelope-liner"
  },
  {
    name: "Stamp",
    icon: <BatchIcon />,
    tab_value: "stamp"
  },
  {
    name: "Stickers",
    icon: <EmojiIcon />,
    tab_value: "stickers"
  },
  {
    name: "Background",
    icon: <BucketIcon />,
    tab_value: "background"
  }
];

const InvitationCardCustomization = () => {
  const dispatch = useDispatch();
  const { invitationCardDetails, activeCustomizationStep }: any =
    useAppSelector((s) => s.invitationCardSlice);
  const [value, setValue] = useState("card-design");

  const handleChange = (event: React.SyntheticEvent, newValue: any) => {
    if (!invitationCardDetails?.templateCardfile) {
      toast.error("Please upload your card.");
      return false;
    }
    // if (
    //   !["card-envelope", "card-design"].includes(newValue) &&
    //   !envelopeColor
    // ) {
    //   toast.error("Please select Envelope first.");
    // } else {
    //   setValue(newValue);
    // }
    const token = getCookie("everInvite_token");
    if (!token) {
      dispatch(setIsLoginModalOpen(true));
      return false;
    }
    !!newValue && setValue(newValue);
  };

  const [editorMobile, editorMobileUpdate] = useState(false);

  const [editorText, editorTextUpdate] = useState(false);

  const invitationCross = () => {
    editorTextUpdate(false);
  };

  const theme = useTheme();
  const matchesLg = useMediaQuery(theme.breakpoints.up("lg"));

  const customizationRenderSection = useMemo(() => {
    switch (value) {
      case "card-design":
        // return <InvitationCardOverview />;
        return invitationCardDetails?.categoryName == "upload_your_own" ? (
          <InvitationCardOverviewUploadYourOwn />
        ) : (
          <InvitationCardOverview />
        );
      case "card-envelope":
        return <CustomInvitaionCardEnvelope />;
      case "envelope-liner":
        return <CustomInvitaionCardEnvelope />;
      case "stamp":
        return <CustomFrontEnvelope />;
      case "stickers":
        return <CustomFrontInvitationEnvelopeCanvas />;
      case "background":
        return <InvitationCardBackground />;
      default:
        return <></>;
    }
  }, [value, invitationCardDetails]);

  const sidebarPanelRenderSection = useMemo(() => {
    switch (value) {
      case "card-design":
        return <></>;
      case "card-envelope":
        return <EnvelopeColorAndSeal />;
      case "envelope-liner":
        return <EnvelopeLiner />;
      case "stamp":
        return <EnvelopeStamps />;
      case "stickers":
        return <EnvelopeStickers />;
      case "background":
        return <TemplateBackground />;
      default:
        return <></>;
    }
  }, [value]);

  const handleTabValueGetter = (_tabValue: string) => {
    // if (
    //   !["card-envelope", "card-design"].includes(_tabValue)
    //   // &&
    //   // !envelopeColor
    // ) {
    //   return false;
    // } else {
    //   editorMobileUpdate(false);
    //   // dispatch(setActiveCardCustomizationStep(_tabValue || ""));
    // }
    editorMobileUpdate(false);
  };

  const { backgroundId, _background, envelopeColor } = useMemo(() => {
    if (
      !!invitationCardDetails &&
      Object.keys(invitationCardDetails || {})?.length > 0
    ) {
      const { background } = invitationCardDetails || {};
      const { _id: backgroundId, color: _background } = background || {};
      const { color: envelopeColor } = invitationCardDetails?.envelope || {};
      return {
        backgroundId,
        _background,
        envelopeColor
      };
    } else {
      return {
        backgroundId: "",
        _background: "",
        envelopeColor: ""
      };
    }
  }, [invitationCardDetails]);

  useEffect(() => {
    !!activeCustomizationStep && setValue(activeCustomizationStep);
  }, [activeCustomizationStep]);

  console.log("value==============", value);
  console.log("value==============yooooooooo", "value");
  console.log("editorMobile----------------", editorMobile);

  return (
    <GreetingsEditorStyled className="invitation_editor">
      <Box
        className="GreeteingsEditWrp nopddngMbl"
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
        <Box
          className={
            value === "card-design"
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
                    value={item?.tab_value || ""}
                    label={
                      <>
                        <i className="iconDsn">{item?.icon}</i>
                        {item?.name}
                      </>
                    }
                    disableRipple
                    onClick={() => handleTabValueGetter(item?.tab_value || "")}
                    // onClick={() => editorMobileUpdate(false)}
                  />
                ))}
              </Tabs>
            </Box>
            {editorMobile ? (
              ""
            ) : value === "card-design" ? (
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
                  {sidebarPanelRenderSection}
                </Box>
              </Box>
            )}
          </Box>
          {customizationRenderSection}
        </Box>
      </Box>
    </GreetingsEditorStyled>
  );
};

export default memo(InvitationCardCustomization);
