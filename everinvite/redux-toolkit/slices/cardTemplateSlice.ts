import assest from "@/json/assest";
import { createSlice } from "@reduxjs/toolkit";

const initialState: any = {
  cardTemplateDetails: {
    variant: "free",
    templateCardfile: "",
    templateCardfileType: "",
    card_envelope_id: "",
    isEnvelopePreselectedByAdmin: false,
    card_background_id: "",
    cardImage: "",
    background: { _id: "", color: "" },
    envelope: {
      _id: "",
      color: "",
      image: "",
      liner: {
        _id: "",
        image: ""
      },
      seal: {
        _id: "",
        image: ""
      },
      stamp: { _id: "", image: "" },
      sticker: { _id: "", image: "" }
    },
    recipient: []
  },

  activeCardStep: { name: "customization", step: 0 },
  activeCardCustomizationStep: "card-design",
  currentRecipientId: "",
  envelopeStickerPositions: [],
  savedEnvelopeStickerPositions: [],
  stickerPositionsPayload: [],
  isBackdropSavingLoading: false,
  isGreetingCardTemplatedDetailsApiCalled: false,
  userGivenGlobalMsg: "",
  userSavedGlobalMsg: "",
  userGivenGlobalMsgColor: "",
  userSavedGlobalMsgColor: "",
  userGivenGlobalMsgTextStyle: "",
  userSavedGlobalMsgTextStyle: "",
  userGivenSavedCardTemplateDetails: {
    variant: "free",
    card_envelope_id: "",
    isEnvelopePreselectedByAdmin: false,
    card_background_id: "",
    cardImage: "",
    background: { _id: "", color: "" },
    envelope: {
      _id: "",
      color: "",
      image: "",
      liner: {
        _id: "",
        image: ""
      },
      seal: {
        _id: "",
        image: ""
      },
      stamp: { _id: "", image: "" },
      sticker: { _id: "", image: "" }
    },
    recipient: []
  },
  isTemplateCardSend: false,
  isLoginModalOpen: false,
  messageDetails: {},
  userSavedMessageDetails: {}
};

export const cardTemplateSlice = createSlice({
  name: "cardTemplateSlice",
  initialState,
  reducers: {
    setCardTemplateDetails: (state, { payload }: { payload: any }) => {
      state.cardTemplateDetails = payload;
    },
    setActiveCardStep: (state, { payload }: { payload: any }) => {
      state.activeCardStep = payload;
    },
    setActiveCardCustomizationStep: (state, { payload }: { payload: any }) => {
      state.activeCardCustomizationStep = payload;
    },
    setCurrentRecipientId: (state, { payload }: { payload: any }) => {
      state.currentRecipientId = payload;
    },
    setEnvelopeStickerPositions: (state, { payload }: { payload: any }) => {
      state.envelopeStickerPositions = payload;
    },
    setSavedEnvelopeStickerPositions: (
      state,
      { payload }: { payload: any }
    ) => {
      state.savedEnvelopeStickerPositions = payload;
    },
    setStickerPositionsPayload: (state, { payload }: { payload: any }) => {
      state.stickerPositionsPayload = payload;
    },
    setIsBackdropSavingLoading: (state, { payload }: { payload: any }) => {
      state.isBackdropSavingLoading = payload;
    },
    setIsGreetingCardTemplatedDetailsApiCalled: (
      state,
      { payload }: { payload: any }
    ) => {
      state.isGreetingCardTemplatedDetailsApiCalled = payload;
    },
    setUserGivenSavedCardTemplateDetails: (
      state,
      { payload }: { payload: any }
    ) => {
      state.userGivenSavedCardTemplateDetails = payload;
    },
    setUserGivenGlobalMsg: (state, { payload }: { payload: any }) => {
      state.userGivenGlobalMsg = payload;
    },
    setUserSavedGlobalMsg: (state, { payload }: { payload: any }) => {
      state.userSavedGlobalMsg = payload;
    },
    setUserGivenGlobalMsgColor: (state, { payload }: { payload: any }) => {
      state.userGivenGlobalMsgColor = payload;
    },
    setUserSavedGlobalMsgColor: (state, { payload }: { payload: any }) => {
      state.userSavedGlobalMsgColor = payload;
    },
    setUserGivenGlobalMsgTextStyle: (state, { payload }: { payload: any }) => {
      state.userGivenGlobalMsgTextStyle = payload;
    },
    setUserSavedGlobalMsgTextStyle: (state, { payload }: { payload: any }) => {
      state.userSavedGlobalMsgTextStyle = payload;
    },
    setIsTemplateCardSend: (state, { payload }: { payload: any }) => {
      state.isTemplateCardSend = payload;
    },
    setIsLoginModalOpen: (state, { payload }: { payload: any }) => {
      state.isLoginModalOpen = payload;
    },
    setMessageDetails: (state, { payload }: { payload: any }) => {
      state.messageDetails = payload;
    },
    setUserSavedMessageDetails: (state, { payload }: { payload: any }) => {
      state.userSavedMessageDetails = payload;
    },
  },
  extraReducers: {}
});

export const {
  setCardTemplateDetails,
  setActiveCardStep,
  setActiveCardCustomizationStep,
  setCurrentRecipientId,
  setEnvelopeStickerPositions,
  setSavedEnvelopeStickerPositions,
  setStickerPositionsPayload,
  setIsBackdropSavingLoading,
  setIsGreetingCardTemplatedDetailsApiCalled,
  setUserGivenSavedCardTemplateDetails,
  setUserGivenGlobalMsg,
  setUserSavedGlobalMsg,
  setUserGivenGlobalMsgTextStyle,
  setUserSavedGlobalMsgTextStyle,
  setIsTemplateCardSend,
  setIsLoginModalOpen,
  setMessageDetails,
  setUserSavedMessageDetails,
  setUserGivenGlobalMsgColor,
  setUserSavedGlobalMsgColor
} = cardTemplateSlice.actions;

export default cardTemplateSlice.reducer;
