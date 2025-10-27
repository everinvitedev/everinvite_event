import assest from "@/json/assest";
import { createSlice } from "@reduxjs/toolkit";

const initialState: any = {
  activeModule: { step: "customize", value: 0 },
  activeCustomizationStep: "card-design",
  invitationCardDetails: {
    variant:'Free',
    card_text: "",
    templateCardfile: "",
    templateCardfileType: "",
    card_envelope_id: "",
    card_background_id: "",
    cardImage: "",
    isGuestListVisible: false,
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
    recipient: [],
    card_question_data: []
  },
  userGivenSavedInvitationCardTemplateDetails: {
    variant:'Free',
    card_text: "",
    templateCardfile: "",
    templateCardfileType: "",
    card_envelope_id: "",
    card_background_id: "",
    cardImage: "",
    isGuestListVisible: false,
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
    recipient: [],
    card_question_data: []
  },
  envelopeStickerPositions: [],
  stickerPositionsPayload: [],
  savedEnvelopeStickerPositions: [],
  isLoginModalOpen: false,
  // userGivenSavedInvitationCardTemplateDetails: {
  //   card_text: "",
  //   templateCardfile: "",
  //   templateCardfileType: "",
  //   card_envelope_id: "",
  //   card_background_id: "",
  //   cardImage: "",
  //   background: { _id: "", color: "" },
  //   envelope: {
  //     _id: "",
  //     color: "",
  //     image: "",
  //     liner: {
  //       _id: "",
  //       image: ""
  //     },
  //     seal: {
  //       _id: "",
  //       image: ""
  //     },
  //     stamp: { _id: "", image: "" },
  //     sticker: { _id: "", image: "" }
  //   },
  //   recipient: []
  // },
  isBackdropSavingLoading: false,
  isInvitationCardSend: false,
  guestLoginToVievCard: { page: "", url: "" }
};

export const invitationCardSlice = createSlice({
  name: "invitationCardSlice",
  initialState,
  reducers: {
    setActiveInvitaionCardModule: (state, { payload }: { payload: any }) => {
      state.activeModule = payload;
    },
    setActiveCustomizationStep: (state, { payload }: { payload: any }) => {
      state.activeCustomizationStep = payload;
    },
    setInvitationCardDetails: (state, { payload }: { payload: any }) => {
      state.invitationCardDetails = payload;
    },
    setEnvelopeStickerPositions: (state, { payload }: { payload: any }) => {
      state.envelopeStickerPositions = payload;
    },
    setStickerPositionsPayload: (state, { payload }: { payload: any }) => {
      state.stickerPositionsPayload = payload;
    },
    setSavedEnvelopeStickerPositions: (
      state,
      { payload }: { payload: any }
    ) => {
      state.savedEnvelopeStickerPositions = payload;
    },
    setIsLoginModalOpen: (state, { payload }: { payload: any }) => {
      state.isLoginModalOpen = payload;
    },
    setUserGivenSavedInvitationCardTemplateDetails: (
      state,
      { payload }: { payload: any }
    ) => {
      state.userGivenSavedInvitationCardTemplateDetails = payload;
    },
    setIsBackdropSavingLoading: (state, { payload }: { payload: any }) => {
      state.isBackdropSavingLoading = payload;
    },
    setIsInvitationCardSend: (state, { payload }: { payload: any }) => {
      state.isInvitationCardSend = payload;
    },
    setGuestLoginToVievCard: (state, { payload }: { payload: any }) => {
      state.guestLoginToVievCard = payload;
    }
  },
  extraReducers: {}
});

export const {
  setActiveInvitaionCardModule,
  setActiveCustomizationStep,
  setInvitationCardDetails,
  setEnvelopeStickerPositions,
  setStickerPositionsPayload,
  setSavedEnvelopeStickerPositions,
  setIsLoginModalOpen,
  setUserGivenSavedInvitationCardTemplateDetails,
  setIsBackdropSavingLoading,
  setIsInvitationCardSend,
  setGuestLoginToVievCard
} = invitationCardSlice.actions;

export default invitationCardSlice.reducer;
