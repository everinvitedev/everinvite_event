import assest from "@/json/assest";
import { AddgiftRightCardStyled } from "@/styles/StyledComponents/AddGiftRightCardStyled";
import CustomSwitch from "@/ui/CustomSwitch/CustomSwitch";
import BackArrowIocn from "@/ui/Icons/BackArrowIocn";
import {
  Box,
  Button,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import Image from "next/image";
import { useState } from "react";
import { ButtonSize } from "typescript/enums";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { setActiveCardStep } from "@/reduxtoolkit/slices/groupGreetingCardSlice";
import FlowCommonButton from "@/components/RecipientComponent/FlowCommonButton";

const amounts = [
  {
    value: "30",
    label: "30"
  },
  {
    value: "50",
    label: "50"
  },
  {
    value: "100",
    label: "100"
  }
];

interface AddGiftRightCardInterface {
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
  isBtnMobile?: boolean | string;
  buttonDetailsName?: boolean | string;
  isNextHide?: boolean | string;
}

const AddGiftRightCard = ({
  buttonClickNext,
  buttonClickPrev,
  buttonDetailsName,
  isBtnMobile,
  isNextHide
}: AddGiftRightCardInterface) => {
  const dispatch = useDispatch();


  const [value, setValue] = useState("non_veg");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue((event.target as HTMLInputElement).value);
  };

  const [cardOpen, cardOpenUpdate] = useState(false);

  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));

  const handleBack=()=>dispatch(setActiveCardStep({ name: 'customization', step: 0 }));
  const handleNext=()=>dispatch(setActiveCardStep({ name: 'recipient', step: 2 }));

  return (
    <AddgiftRightCardStyled>
      <Box
        className={
          cardOpen ? "gift_card_inner_top active" : "gift_card_inner_top"
        }
      >
        <Box className="switch_wrap cmn_box_wrap">
          <Typography className="switch_text">Include Gift Card</Typography>
          <Box className="switch_div">
            <CustomSwitch />
          </Box>
        </Box>
        <Box className="retailer_info cmn_box_wrap">
          <Box className="retailer_img">
            <Image
              src={assest.retailer_image}
              width={387}
              height={236}
              alt=""
            />
          </Box>
          <Stack direction="row" justifyContent="center">
            <Button type="button" className="change_btn" disableRipple>
              Change Retailer
            </Button>
          </Stack>
        </Box>
        <Box className="cmn_box_wrap gift_voucher_wrap">
          <Typography className="voucher_head">
            Add Gift Voucher Amount
          </Typography>
          <Stack
            className="gift_amount"
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Button type="button" className="incr_dcr_btn">
              -
            </Button>
            <Box className="input_wrap">
              <TextField
                value="50"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">$</InputAdornment>
                  )
                }}
              />
            </Box>
            <Button type="button" className="incr_dcr_btn">
              +
            </Button>
          </Stack>
          <Box className="amt_radio_group">
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
              value={value}
              onChange={handleChange}
            >
              {amounts.map((item, index) => (
                <Box className="form_label_wrap">
                  <FormControlLabel
                    key={`ammount_${index + 1}`}
                    value={item.value}
                    control={<Radio />}
                    label={`$${item.label}`}
                  />
                </Box>
              ))}
            </RadioGroup>
          </Box>
        </Box>

        <Box
          className="mblOpenBtn mblOpenBtnGlbl"
          sx={{ marginTop: "18px", display: { xs: "block", lg: "none" } }}
        >
          <IconButton className="backbtnCmnDesign" onClick={handleBack}>
            <BackArrowIocn />
          </IconButton>
          <FlowCommonButton
            btnText="Next"
            ButtonSize={ButtonSize.LARGE}
            normalText={isBtnMobile && isBtnMobile}
            buttonClickNext={handleNext}
            buttonClickPrev={handleBack}
          />
        </Box>
      </Box>
      <Box className="btm_nav_one cmnpaddingFooter">
        {/* <Box className="leftNavSec" sx={{ display: { xs: "", lg: "none" } }}>
          <Button
            className="leftNavSecArrow"
            onClick={() => cardOpenUpdate(!cardOpen)}
          >
            <KeyboardArrowRightIcon />
          </Button>
        </Box> */}

        <Box className={isNextHide ? "RttNavSec hidenext" : "RttNavSec"}>
          <FlowCommonButton
            isBack
            btnText="Add Recipients"
            mobileMenuArrow={
              isLargeScreen ? null : (
                <IconButton
                  className="nextbtnMbls"
                  onClick={() => cardOpenUpdate(!cardOpen)}
                >
                  {buttonDetailsName}
                </IconButton>
              )
            }
            ButtonSize={ButtonSize.LARGE}
            buttonClickNext={handleNext}
            buttonClickPrev={handleBack}
          />
        </Box>
      </Box>
    </AddgiftRightCardStyled>
  );
};

export default AddGiftRightCard;
