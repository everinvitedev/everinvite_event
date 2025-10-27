import assest from "@/json/assest";
import { InvitaionEventStyled } from "@/styles/StyledComponents/InvitaionEventStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CustomSelect from "@/ui/Filter/CustomSelect";
import TrashIcon from "@/ui/Icons/TrashIcon";
import { Box, Grid, MenuItem, Typography } from "@mui/material";
import React, { memo, useCallback } from "react";
// import CardDefault from "../CardDefault/CardDefault";
// import React from "react";
// import CardDefault from "../CardDefault/CardDefault";
// import MessaesWrapperInvitation from "../MessaesWrapper/MessaesWrapperInvitation";
// import SwitchWithHead from "../SwitchWithHead/SwitchWithHead";
// import TemplatePreviewWithCard from "./components/template-preview-with-card";
import { useDispatch } from "react-redux";
import { setActiveCardStep } from "@/reduxtoolkit/slices/cardTemplateSlice";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import MessaesWrapperInvitation from "@/components/MessaesWrapper/MessaesWrapperInvitation";
import SwitchWithHead from "@/components/SwitchWithHead/SwitchWithHead";
import InvitationTemplateCardPreview from "./invitation-template-card-preview";
// import FreezedUploadYourOwnInvitationCard from "./components/freezed-upload-your-own-invitation-card";

const vendorName = [
  {
    value: "Amazon"
  },
  {
    value: "Name1"
  },
  {
    value: "Name2"
  }
];

const Gifting = () => {
  const dispatch = useDispatch();
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );

  const navigateToNextModule = useCallback(() => {
    dispatch(
      setActiveCardStep({
        name: "settings",
        step: 3
      })
    );
  }, []);
  const navigateToPrevModule = useCallback(() => {
    dispatch(
      setActiveCardStep({
        name: "event_details",
        step: 1
      })
    );
  }, []);
  return (
    <Box
      className="GreeteingsEditWrp"
      sx={{
        ...(!!cardTemplateDetails?.background?.color
          ? cardTemplateDetails?.background?.color?.includes("#")
            ? { backgroundColor: cardTemplateDetails?.background?.color }
            : {
                background: `url(${
                  process.env.NEXT_APP_BASE_URL +
                  "/uploads/texture/" +
                  cardTemplateDetails?.background?.color
                }) no-repeat 0 0`,
                backgroundSize: "cover"
              }
          : {})
      }}
    >
      <InvitaionEventStyled className="cmnOverflowGift">
        <MessaesWrapperInvitation
          leftImage={
            <InvitationTemplateCardPreview isAutoAnimationInactive={true}/>
          }
          buttonNameTxt="Gift Preference"
          buttonClickNext={navigateToNextModule}
          buttonClickPrev={navigateToPrevModule}
          extraClass="invitationwrapEdit"
          buttonWithNext="Add Question"
          hidenext
          isArrowCustom="Setting"
        >
          <Box className="eventDetailsWrppr">
            <Typography variant="h4" className="eventHead">
              Gift Preference
            </Typography>
            <Box className="eventDetailsInnr">
              <Box className="cmnBackBox selectVendorList">
                <Box className="Input_heading">
                  <Typography variant="body1">Select Vendor</Typography>
                </Box>
                <Grid container spacing={1.5}>
                  <Grid item xs={12}>
                    <Box className="eventSelectEditr">
                      <CustomSelect initialValue="Amazon">
                        {vendorName.map((data, index) => (
                          <MenuItem
                            key={`vendorName_${index + 1}`}
                            value={data.value}
                          >
                            {data.value}
                          </MenuItem>
                        ))}
                      </CustomSelect>
                    </Box>
                  </Grid>

                  <Grid item xs={12}>
                    <Box className="eventlistedInput">
                      <InputFieldCommon placeholder="Enter link here" />
                    </Box>
                  </Grid>

                  <Grid item xs={12}>
                    <CustomButtonPrimary
                      variant="contained"
                      color="primary"
                      sx={{ width: "100%" }}
                    >
                      Add Gift Preference
                    </CustomButtonPrimary>
                  </Grid>
                </Grid>
              </Box>

              <Box className="cmnBackBox giftPreferList">
                <Box className="Input_heading">
                  <Typography variant="body1">Gift Preference List</Typography>
                </Box>
                <Box className="giftPreferListUl">
                  <Grid container spacing={1.5}>
                    <Grid item xs={12}>
                      <Box className="eventlistedInput boldInput">
                        <InputFieldCommon
                          placeholder="Amazon Gift"
                          adorMentIcon={<TrashIcon />}
                        />
                      </Box>
                    </Grid>
                    <Grid item xs={12}>
                      <Box className="eventlistedInput boldInput">
                        <InputFieldCommon
                          placeholder="Amazon Gift"
                          adorMentIcon={<TrashIcon />}
                        />
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </Box>

              <Box className="cmnBackBox enablGiftPrefrnc">
                <SwitchWithHead>
                  <Typography variant="body1">
                    Want to enable gift card preference for the guest?
                  </Typography>
                </SwitchWithHead>
              </Box>
            </Box>
          </Box>
        </MessaesWrapperInvitation>
      </InvitaionEventStyled>
    </Box>
  );
};

export default memo(Gifting);
