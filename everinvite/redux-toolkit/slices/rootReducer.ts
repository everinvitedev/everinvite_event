import cardsSlice from "./cardsSlice";
import globalSlice from "./global.slice";
import userSlice from "./userSlice";
import invitationCardSlice from "./invitationCardSlice";
import  groupGreetingCardSlice  from "./groupGreetingCardSlice";
import  cardTemplateSlice  from "./cardTemplateSlice";

const rootReducer = {
  userSlice,
  globalSlice,
  cardsSlice,
  invitationCardSlice,
  groupGreetingCardSlice,
  cardTemplateSlice
};

export default rootReducer;
