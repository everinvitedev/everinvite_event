import {
  addEnvelopeDetails,
  addEnvelopeStickerDetails,
  addEnvelopeStickers,
  addGroupGreetingDetailsFromEditor,
  addGroupGreetingEnvelopeDetails,
  addGroupGreetingEnvelopeStickerDetails,
  addGroupGreetingTemplateBackground,
  addRecipient,
  addTemplateBackground,
  deleteUserIncompleteGreetingsCard,
  deleteUserIncompleteGroupGreetingsCard,
  editRecipient,
  getBackgroundTextureList,
  getBookedGreetingCardList,
  getBookedGroupGreetingCardList,
  getEnvelopeColorList,
  getEnvelopeLinerList,
  getEnvelopeSealList,
  getEnvelopeStampList,
  getEnvelopeStickersList,
  getGreetingsCardDetails,
  getGroupGreetingsCardDetails,
  greetingCardDesign,
  recipientGetsGreetingsCard,
  redeemPromoCode,
  removeRecipient,
  reviewAndSendGreetingCard,
  templatePrice,
  updateGlobalMessage,
  updateRecipientMessage,
  updateRecipientMessageForGroupGreeting,
  uploadBackgroundTexture,
  uploadEnvelopeLiner,
  uploadEnvelopeStamp,
  uploadEnvelopeSticker
} from "@/api/functions/user.api";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  ADD_ENVELOPE_DETAILS,
  ADD_ENVELOPE_STICKERS,
  ADD_ENVELOPE_STICKERS_DETAILS,
  ADD_GROUP_GREETING_CARD_DETAILS_FROM_EDITOR,
  ADD_RECIPIENT,
  ADD_TEMPLATE_BACKGROUND,
  BACKGROUND_TEXTURE_LIST,
  CARD_DESIGN,
  DELETE_USER_INCOMPLETE_GREETING_CARD,
  DELETE_USER_INCOMPLETE_GROUP_GREETING_CARD,
  EDIT_RECIPIENTS,
  ENVELOPE_COLOR_LIST,
  ENVELOPE_LINER_LIST,
  ENVELOPE_SEAL_LIST,
  ENVELOPE_STAMP_LIST,
  ENVELOPE_STICKERS_LIST,
  GET_BOOKING_GREETINGS_CARD_LIST,
  GET_BOOKING_GROUP_GREETINGS_CARD_LIST,
  GET_GREETING_ADD_ENVELOPE_STICKERS_DETAILS,
  GET_GREETING_CARD_DETAILS,
  GET_GROUP_GREETING_CARD_DETAILS,
  GROUP_GREETING_ADD_ENVELOPE_DETAILS,
  RECIPIENT_GETS_GREETINGS_CARD,
  REDEEM_PROMO_CODE,
  REMOVE_RECIPIENTS,
  REVIEW_AND_SEND_GREETING_CARD,
  TEMPLATE_PRICE,
  UPDATE_GLOBAL_MESSAGE,
  UPDATE_RECIPIENT_MESSAGE,
  UPDATE_RECIPIENT_MESSAGE_FOR_GROUP_GREETING,
  UPLOAD_BACKGROUND_TEXTURE,
  UPLOAD_ENVELOPE_LINER,
  UPLOAD_ENVELOPE_STAMP,
  UPLOAD_ENVELOPE_STICKER
} from "../react-key/greetingCard.keys";

export const useUpdateGreetingCardDesign = () =>
  useMutation({
    mutationFn: greetingCardDesign,
    mutationKey: [CARD_DESIGN]
  });

export const useEnvelopeColorList = () =>
  useQuery({
    queryFn: () => getEnvelopeColorList(),
    queryKey: [ENVELOPE_COLOR_LIST],
    select: (response) => response?.data?.data || undefined
  });
export const useEnvelopeSealList = () =>
  useQuery({
    queryFn: () => getEnvelopeSealList(),
    queryKey: [ENVELOPE_SEAL_LIST],
    select: (response) => response?.data?.data || undefined
  });
export const useEnvelopeLinerList = () =>
  useQuery({
    queryFn: () => getEnvelopeLinerList(),
    queryKey: [ENVELOPE_LINER_LIST],
    select: (response) => response?.data?.data || undefined
  });
export const useEnvelopeStampList = () =>
  useQuery({
    queryFn: () => getEnvelopeStampList(),
    queryKey: [ENVELOPE_STAMP_LIST],
    select: (response) => response?.data?.data || undefined
  });

export const useBackgroundTextureList = () =>
  useQuery({
    queryFn: () => getBackgroundTextureList(),
    queryKey: [BACKGROUND_TEXTURE_LIST],
    select: (response) => response?.data?.data || undefined
  });
export const useEnvelopeStickersList = () =>
  useQuery({
    queryFn: () => getEnvelopeStickersList(),
    queryKey: [ENVELOPE_STICKERS_LIST],
    select: (response) => response?.data?.data || undefined
  });

export const useAddEnvelopeStickers = () =>
  useMutation({
    mutationFn: addEnvelopeStickers,
    mutationKey: [ADD_ENVELOPE_STICKERS]
  });

export const useEnvelopeList = () =>
  useQuery({
    queryFn: () => getEnvelopeColorList(),
    queryKey: [ENVELOPE_COLOR_LIST]
    // select: (response) => response?.data?.data || undefined
  });

export const useUploadEnvelopeLiner = () =>
  useMutation({
    mutationFn: uploadEnvelopeLiner,
    mutationKey: [UPLOAD_ENVELOPE_LINER]
  });

export const useUploadEnvelopeStamp = () =>
  useMutation({
    mutationFn: uploadEnvelopeStamp,
    mutationKey: [UPLOAD_ENVELOPE_STAMP]
  });

export const useUploadBackgroundTexture = () =>
  useMutation({
    mutationFn: uploadBackgroundTexture,
    mutationKey: [UPLOAD_BACKGROUND_TEXTURE]
  });

export const useUploadEnvelopeSticker = () =>
  useMutation({
    mutationFn: uploadEnvelopeSticker,
    mutationKey: [UPLOAD_ENVELOPE_STICKER]
  });

export const useAddRecipient = () =>
  useMutation({
    mutationFn: addRecipient,
    mutationKey: [ADD_RECIPIENT]
  });

export const useGreetingCardDetails = (
  greetingCardId: string,
  card_envelope_id: string,
  isEnable: boolean = false,
  page: number,
  perPage: number
) =>
  useQuery({
    queryFn: () =>
      getGreetingsCardDetails(greetingCardId, card_envelope_id, page, perPage),
    queryKey: [GET_GREETING_CARD_DETAILS],
    enabled: isEnable,
    select: (response) => response?.data?.data || undefined,
    staleTime: 0,
    gcTime: 0
  });

export const useAddEnvelopeDetails = () =>
  useMutation({
    mutationFn: addEnvelopeDetails,
    mutationKey: [ADD_ENVELOPE_DETAILS]
  });

export const useAddEnvelopeStickersDetails = () =>
  useMutation({
    mutationFn: addEnvelopeStickerDetails,
    mutationKey: [ADD_ENVELOPE_STICKERS_DETAILS]
  });

export const useAddTemplateBackgroundDetails = () =>
  useMutation({
    mutationFn: addTemplateBackground,
    mutationKey: [ADD_TEMPLATE_BACKGROUND]
  });

export const useEditRecipient = () =>
  useMutation({
    mutationFn: editRecipient,
    mutationKey: [EDIT_RECIPIENTS]
  });

export const useRemoveRecipient = () =>
  useMutation({
    mutationFn: removeRecipient,
    mutationKey: [REMOVE_RECIPIENTS]
  });

export const useUpdateGlobalMessage = () =>
  useMutation({
    mutationFn: updateGlobalMessage,
    mutationKey: [UPDATE_GLOBAL_MESSAGE]
  });

export const useUpdateRecipientMessage = () =>
  useMutation({
    mutationFn: updateRecipientMessage,
    mutationKey: [UPDATE_RECIPIENT_MESSAGE]
  });

export const useReviewAndSendGreetingCard = () =>
  useMutation({
    mutationFn: reviewAndSendGreetingCard,
    mutationKey: [REVIEW_AND_SEND_GREETING_CARD]
  });

export const useRecipientGetsGreetingCard = () =>
  useMutation({
    mutationFn: recipientGetsGreetingsCard,
    mutationKey: [RECIPIENT_GETS_GREETINGS_CARD]
  });

export const useBookingGreetingsCardList = (
  type: string,
  // isEnable: boolean = false,
  page: number,
  perPage: number
) =>
  useQuery({
    queryFn: () => getBookedGreetingCardList(type, page, perPage),
    queryKey: [GET_BOOKING_GREETINGS_CARD_LIST, type, page],
    // enabled: isEnable,
    select: (response) => response?.data?.data || undefined,
    staleTime: 0,
    gcTime: 0
  });

export const useDeleteUserIncompleteGreetingCard = () =>
  useMutation({
    mutationFn: deleteUserIncompleteGreetingsCard,
    mutationKey: [DELETE_USER_INCOMPLETE_GREETING_CARD]
  });

export const useGroupGreetingCardDetails = (
  greetingCardId: string,
  card_envelope_id: string,
  isEnable: boolean = false,
  page: number,
  perPage: number,
  host_id: string = ""
) =>
  useQuery({
    queryFn: () =>
      getGroupGreetingsCardDetails(
        greetingCardId,
        card_envelope_id,
        page,
        perPage,
        host_id
      ),
    queryKey: [GET_GROUP_GREETING_CARD_DETAILS],
    enabled: isEnable,
    select: (response) => response?.data?.data || undefined,
    staleTime: 0,
    gcTime: 0
  });

export const useAddEnvelopeForGroupGreetingDetails = () =>
  useMutation({
    mutationFn: addGroupGreetingEnvelopeDetails,
    mutationKey: [GROUP_GREETING_ADD_ENVELOPE_DETAILS]
  });

export const useGroupGreetingAddEnvelopeStickersDetails = () =>
  useMutation({
    mutationFn: addGroupGreetingEnvelopeStickerDetails,
    mutationKey: [GET_GREETING_ADD_ENVELOPE_STICKERS_DETAILS]
  });

export const useGroupGreetingAddTemplateBackgroundDetails = () =>
  useMutation({
    mutationFn: addGroupGreetingTemplateBackground,
    mutationKey: [GET_GREETING_ADD_ENVELOPE_STICKERS_DETAILS]
  });

export const useDeleteUserIncompleteGroupGreetingCard = () =>
  useMutation({
    mutationFn: deleteUserIncompleteGroupGreetingsCard,
    mutationKey: [DELETE_USER_INCOMPLETE_GROUP_GREETING_CARD]
  });

export const useUpdateRecipientMessageForGroupGreeting = () =>
  useMutation({
    mutationFn: updateRecipientMessageForGroupGreeting,
    mutationKey: [UPDATE_RECIPIENT_MESSAGE_FOR_GROUP_GREETING]
  });

export const useAddGroupGreetingDetailsFromEditor = () =>
  useMutation({
    mutationFn: addGroupGreetingDetailsFromEditor,
    mutationKey: [ADD_GROUP_GREETING_CARD_DETAILS_FROM_EDITOR]
  });

export const useBookingGroupGreetingsCardList = (
  type: string,
  // isEnable: boolean = false,
  page: number,
  perPage: number
) =>
  useQuery({
    queryFn: () => getBookedGroupGreetingCardList(type, page, perPage),
    queryKey: [GET_BOOKING_GROUP_GREETINGS_CARD_LIST, type, page],
    // enabled: !!type && !!page,
    select: (response) => response?.data?.data || undefined,
    staleTime: 0,
    gcTime: 0
  });

export const useRedeemPromoCode = () =>
  useMutation({
    mutationFn: redeemPromoCode,
    mutationKey: [REDEEM_PROMO_CODE]
  });

export const useTempaltePice = () =>
  useQuery({
    queryFn: () => templatePrice(),
    queryKey: [TEMPLATE_PRICE],
    // enabled: !!type && !!page,
    select: (response) => response?.data?.data || undefined,
    staleTime: 0,
    gcTime: 0
  });
