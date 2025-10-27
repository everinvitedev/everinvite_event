import { userData } from "@/types/common.type";
import { BoxProps, StackProps } from "@mui/material";
import { ButtonSize } from "typescript/enums";

export interface userSliceData {
  isLoggedIn: boolean;
  userData: userData | null;
  type: string;
  userSelectedCategoryData?: any;
  email?: string;
}

export interface globalStateInterface {
  counter: number;
}

export interface AddRecipientsProps extends BoxProps {
  recipientListShow: () => void;
  className?: string;
  NextClickCard?: any;
  prevClickCard?: any;
  ismobileClicked?: string | boolean;
  isButtonMobile?: string | boolean;
  crossModalClose?: () => void;
  handelAddContactModal?: () => void;
}

export interface RecipientListProps extends BoxProps {
  name: string;
  email: string;
  phone: string;
  recipientId: number;
}

export interface StepperButtonProps extends StackProps {
  isBack?: boolean;
  btnText?: string | boolean;
  normalText?: string | any;
  ButtonSize: ButtonSize;
  customClass?: string;
  mobileMenuArrow?: any;
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
  onClick?: () => void;
  isLoading?: boolean;
}
