import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { AddGiftCardStyled } from "@/styles/StyledComponents/AddGiftCardStyled";
import { Box } from "@mui/material";
import { memo, useMemo } from "react";
import CustomEnvelopeFront from "./components/custom-envelope-front";
import AddGiftRightCard from "./components/AddGiftRightCard";

interface AddGiftCardInterface {
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

const AddGiftCard = ({
  buttonClickNext,
  buttonClickPrev
}: AddGiftCardInterface) => {
  const { greetingCard }: any = useAppSelector((s) => s.groupGreetingCardSlice);
  const { _background } = useMemo(() => {
    if (!!greetingCard && Object.keys(greetingCard || {})?.length > 0) {
      const { background } = greetingCard || {};
      const { color: _background } = background || {};
      return {
        _background
      };
    } else {
      return {
        _background: ""
      };
    }
  }, [greetingCard]);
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
            <CustomEnvelopeFront />
          </Box>
          <Box className="add_gift_right_part giftoverflowcmn newMobile btntxtClr">
            <AddGiftRightCard
              buttonClickNext={buttonClickNext}
              buttonClickPrev={buttonClickPrev}
              buttonDetailsName="gift card details"
              isNextHide
              isBtnMobile="Add Recipents"
            />
          </Box>
        </Box>
      </Box>
    </AddGiftCardStyled>
  );
};

export default memo(AddGiftCard);
