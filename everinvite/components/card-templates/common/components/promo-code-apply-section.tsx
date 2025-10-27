import {
  useRedeemPromoCode,
  useTempaltePice
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { setCardTemplateDetails } from "@/reduxtoolkit/slices/cardTemplateSlice";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import { Chip, Stack, Typography } from "@mui/material";
import { Box } from "@mui/system";
import React, { memo, useState } from "react";
import { useDispatch } from "react-redux";
import ConfettiWrapper from "./confetti-wrapper";

const PromoCodeApplySection = ({ _price = 0 }: { _price: number }) => {
  const dispatch = useDispatch();
  const { cardTemplateDetails, userGivenSavedCardTemplateDetails }: any =
    useAppSelector((s) => s.cardTemplateSlice);
  const [isPromoCodeApplied, setIspromocodeApplied] = useState(false);
  const [userGivenPromoCode, setUserGivenPromoCode] = useState(
    cardTemplateDetails?.promoCode || ""
  );
  const { mutate: redeemPromoCode, isPending: redeemPromoCodeLoader } =
    useRedeemPromoCode();

  const redeemPromoCodeHandler = () => {
    if (!userGivenPromoCode) {
      return false;
    }
    redeemPromoCode(
      { promo_code: userGivenPromoCode || "" },
      {
        onSuccess: (res) => {
          dispatch(
            setCardTemplateDetails({
              ...cardTemplateDetails,
              // variant: "Free",
              isCouponApplied: true,
              promoCode: userGivenPromoCode
            })
          );
          setIspromocodeApplied(true);
        }
      }
    );
  };
  const handleDelete = () => {
    setIspromocodeApplied(false);
    setUserGivenPromoCode("");
    dispatch(
      setCardTemplateDetails({
        ...cardTemplateDetails,
        promoCode: "",
        // variant: "Premium"
        isCouponApplied: false
      })
    );
  };
  const getUserGivenPromoCodeHandler = (_promocode: string) => {
    setUserGivenPromoCode(_promocode);
  };

  return (
    <Box className="promocodeSec">
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        spacing={1}
      >
        {!isPromoCodeApplied ? (
          cardTemplateDetails?.variant == "Premium" && (
            <InputFieldCommon
              onChange={(e) => getUserGivenPromoCodeHandler(e.target.value)}
              placeholder="Enter Promo Code"
              disabled={redeemPromoCodeLoader}
              autoComplete="off"
              adorMentIcon={
                <>{redeemPromoCodeLoader ? "Appling..." : "Apply"}</>
              }
              adorMentCallBackFun={redeemPromoCodeHandler}
            />
          )
        ) : (
          <Stack
            sx={{ mt: 1 }}
            direction="row"
            alignItems="center"
            justifyContent="center"
            spacing={1}
          >
            <Typography variant="body1" sx={{ fontWeight: "bold" }}>
              Applied promocode:
            </Typography>
            <ConfettiWrapper />
            <Chip
              label={userGivenPromoCode || ""}
              onDelete={handleDelete}
              color="primary"
            />
          </Stack>
        )}
        {userGivenSavedCardTemplateDetails?.variant == "Premium" && (
          <Box className="sendRcpntRtt">
            <Typography variant="caption" className="rcpntsAmount">
              ${cardTemplateDetails?.promoCode ? 0 : _price || 0}
            </Typography>
          </Box>
        )}
      </Stack>
    </Box>
  );
};

export default memo(PromoCodeApplySection);
