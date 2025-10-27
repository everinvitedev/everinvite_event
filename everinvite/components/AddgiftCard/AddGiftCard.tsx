import { AddGiftCardStyled } from "@/styles/StyledComponents/AddGiftCardStyled";
import { Box } from "@mui/material";
import AddGiftRightCard from "../AddGiftRightCard/AddGiftRightCard";
import CanvasComp from "../CanvasComp/CanvasComp";

interface AddGiftCardInterface {
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

const AddGiftCard = ({
  buttonClickNext,
  buttonClickPrev
}: AddGiftCardInterface) => {
  return (
    <AddGiftCardStyled>
      <Box className="GreeteingsEditWrp">
        <Box className="add_gift_wrapper cmnOverflowGift">
          <Box className="add_gift_left_part">
            <CanvasComp />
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

export default AddGiftCard;
