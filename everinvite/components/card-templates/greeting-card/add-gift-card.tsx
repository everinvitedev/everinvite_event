import AddGiftRightCard from "@/components/AddGiftRightCard/AddGiftRightCard";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { AddGiftCardStyled } from "@/styles/StyledComponents/AddGiftCardStyled";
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
import { memo, useMemo, useState } from "react";
import TemplateCardFreezedEnvelopeFront from "../common/components/template-card-freezed-envelope-front";
import { AddgiftRightCardStyled } from "@/styles/StyledComponents/AddGiftRightCardStyled";
import CustomSwitch from "@/ui/CustomSwitch/CustomSwitch";
import Image from "next/image";
import assest from "@/json/assest";
import { setActiveCardStep } from "@/reduxtoolkit/slices/cardTemplateSlice";
import { useDispatch } from "react-redux";
import BackArrowIocn from "@/ui/Icons/BackArrowIocn";
import FlowCommonButton from "@/components/RecipientComponent/FlowCommonButton";
import { ButtonStack } from "@/styles/StyledComponents/AddRecipientsStyled";
import { ButtonSize } from "typescript/enums";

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

const AddGiftCard = () => {
  const dispatch = useDispatch();
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );

  const [cardOpen, cardOpenUpdate] = useState(false);

  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));
  const { _background } = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      Object.keys(cardTemplateDetails || {})?.length > 0
    ) {
      const { background } = cardTemplateDetails || {};
      const { color: _background } = background || {};
      return {
        _background
      };
    } else {
      return {
        _background: ""
      };
    }
  }, [cardTemplateDetails]);

  const handleBack = () =>
    dispatch(setActiveCardStep({ name: "customization", step: 0 }));
  const handleNext = () =>
    dispatch(setActiveCardStep({ name: "recipient", step: 2 }));
  return (
    <AddGiftCardStyled>
      <Box
        className="GreeteingsEditWrp"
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
        <Box className="add_gift_wrapper cmnOverflowGift">
          <Box className="add_gift_left_part">
            <TemplateCardFreezedEnvelopeFront />
          </Box>
          <Box className="add_gift_right_part giftoverflowcmn newMobile btntxtClr">
            {/* <AddGiftRightCard
              buttonClickNext={buttonClickNext}
              buttonClickPrev={buttonClickPrev}
              buttonDetailsName="gift card details"
              isNextHide
              isBtnMobile="Add Recipents"
            /> */}

            <AddgiftRightCardStyled>
              <Box
                className={
                  cardOpen
                    ? "gift_card_inner_top active"
                    : "gift_card_inner_top"
                }
              >
                <Box className="switch_wrap cmn_box_wrap">
                  <Typography className="switch_text">
                    Include Gift Card
                  </Typography>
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
                  sx={{
                    marginTop: "18px",
                    display: { xs: "block", lg: "none" }
                  }}
                >
                  <IconButton className="backbtnCmnDesign" onClick={handleBack}>
                    <BackArrowIocn />
                  </IconButton>

                  <ButtonStack
                    direction="row"
                    alignItems="center"
                    justifyContent="flex-end"
                    ButtonSize={ButtonSize.LARGE}
                  >
                    <Button
                      className="contained-btn arrowBtnprt"
                      onClick={handleNext}
                    >
                      <span className="nxtarrow">
                        Next<span className="dotNxt">:</span>
                      </span>{" "}
                      <span className="origianlTxt">{"Next"}</span>
                    </Button>
                  </ButtonStack>
                </Box>
              </Box>
              <Box className="btm_nav_one cmnpaddingFooter">
                <Box className={"RttNavSec hidenext"}>
                  <ButtonStack
                    direction="row"
                    alignItems="center"
                    justifyContent="flex-end"
                    ButtonSize={ButtonSize.LARGE}
                  >
                    <IconButton
                      className="outline-backBtn"
                      onClick={handleBack}
                    >
                      <BackArrowIocn />
                    </IconButton>
                    {isLargeScreen ? null : (
                      <IconButton
                        className="nextbtnMbls"
                        onClick={() => cardOpenUpdate(!cardOpen)}
                      >
                        gift card details
                      </IconButton>
                    )}
                    <Button
                      className="contained-btn arrowBtnprt"
                      onClick={handleNext}
                    >
                      <span className="nxtarrow">
                        Next<span className="dotNxt">:</span>
                      </span>{" "}
                      <span className="origianlTxt">{"Add Recipients"}</span>
                    </Button>
                  </ButtonStack>
                </Box>
              </Box>
            </AddgiftRightCardStyled>
          </Box>
        </Box>
      </Box>
    </AddGiftCardStyled>
  );
};

export default memo(AddGiftCard);
