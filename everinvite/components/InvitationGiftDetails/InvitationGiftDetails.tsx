import assest from "@/json/assest";
import { InvitaionEventStyled } from "@/styles/StyledComponents/InvitaionEventStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CustomSelect from "@/ui/Filter/CustomSelect";
import TrashIcon from "@/ui/Icons/TrashIcon";
import { Box, Grid, MenuItem, Typography } from "@mui/material";
import React from "react";
import CardDefault from "../CardDefault/CardDefault";
// import React from "react";
// import CardDefault from "../CardDefault/CardDefault";
import MessaesWrapperInvitation from "../MessaesWrapper/MessaesWrapperInvitation";
import SwitchWithHead from "../SwitchWithHead/SwitchWithHead";

interface AddMessagesProps {
  // goToFirstStep?: () => void;
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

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

const InvitationGiftDetails: React.FC<AddMessagesProps> = ({
  buttonClickNext,
  buttonClickPrev
  // goToFirstStep
}) => {
  // const router = useRouter();
  return (
    <Box className="GreeteingsEditWrp">
      <InvitaionEventStyled className="cmnOverflowGift">
        <MessaesWrapperInvitation
          leftImage={
            <CardDefault
              frontCard={assest?.cardEditorImg1}
              backCard={assest?.thankYouCardBack}
              customClass="greetingsEditors"
            />
          }
          buttonNameTxt="Gift Preference"
          buttonClickNext={buttonClickNext}
          buttonClickPrev={buttonClickPrev}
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

export default InvitationGiftDetails;
