import {
  addGuestLater,
  cancelInvitation,
  cardEventDetailsUpdate,
  cardSettingDelete,
  cardSettingUpdate,
  cardTextUpdate,
  getAttendeeDetails,
  getBookedInvitationCardAttendeesList,
  getBookedInvitationCardDetails,
  getBookedInvitationCardList,
  getDetailsOfRecipient,
  guestAttendingConsent,
  guestAttendingUpdateConsent,
  guestPostQuestionsAnswer,
  guestUpdateQuesAns,
  kickOffGuest,
  updateCohostAfterBooking,
  uploadYourOwnFileAndStyle,
  userResponseToInvitation
} from "@/api/functions/user.api";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  ADD_GUEST_LATER,
  CANCEL_INVITATION,
  CARD_EVENT_DETAILS,
  CARD_SETTING,
  CARD_SETTING_DELETE,
  CARD_TEXT_UPDATE,
  GET_ATTENDEE_DETAILS,
  GET_BOOKING_INVITATION_CARD_ATTENDEES_LIST,
  GET_BOOKING_INVITATION_CARD_DETAILS,
  GET_BOOKING_INVITATION_CARD_LIST,
  GUEST_ATTENDING_CONSENT,
  GUEST_POST_QUESTIONS_ANSWER,
  KICK_OFF_GUEST,
  RECIPIENT_DETAILS_OF_EVENT,
  UPDATE_CO_HOST_AFTER_BOOKING,
  UPDATE_GUEST_QUES_ANS_TO_INVITATION,
  UPDATE_USER_CONSENT_TO_INVITATION,
  UPLOAD_YOUR_OWN,
  USER_RESPONSE_TO_INVITATION
} from "../react-key/invitationalCard.keys";

export const useCardTextUpdate = () =>
  useMutation({
    mutationFn: cardTextUpdate,
    mutationKey: [CARD_TEXT_UPDATE]
  });

export const useCardEventDetailsUpdate = () =>
  useMutation({
    mutationFn: cardEventDetailsUpdate,
    mutationKey: [CARD_EVENT_DETAILS]
  });

export const useCardSettingUpdate = () =>
  useMutation({
    mutationFn: cardSettingUpdate,
    mutationKey: [CARD_SETTING]
  });

export const useCardSettingDelete = () =>
  useMutation({
    mutationFn: cardSettingDelete,
    mutationKey: [CARD_SETTING_DELETE]
  });

export const useGuestAttendingConcent = () =>
  useMutation({
    mutationFn: guestAttendingConsent,
    mutationKey: [GUEST_ATTENDING_CONSENT]
  });

export const useGuestQuestionResponse = () =>
  useMutation({
    mutationFn: guestPostQuestionsAnswer,
    mutationKey: [GUEST_POST_QUESTIONS_ANSWER]
  });

export const useBookingInvitationCardList = (
  type: string,
  // isEnable: boolean = false,
  page: number,
  perPage: number
) =>
  useQuery({
    queryFn: () => getBookedInvitationCardList(type, page, perPage),
    queryKey: [GET_BOOKING_INVITATION_CARD_LIST, type, page],
    // enabled: isEnable,
    select: (response) => response?.data?.data || undefined,
    staleTime: 0,
    gcTime: 0
  });

export const useBookingInvitationCardDetials = (_id: string) =>
  useQuery({
    queryFn: () => getBookedInvitationCardDetails(_id),
    queryKey: [GET_BOOKING_INVITATION_CARD_DETAILS, _id],
    enabled: !!_id,
    select: (response) => response?.data?.data || undefined,
    staleTime: 0,
    gcTime: 0
  });

export const useBookingInvitationCardAttendeesList = (
  _id: string,
  type: string,
  currentPage: any
) =>
  useQuery({
    queryFn: () => getBookedInvitationCardAttendeesList(_id, type, currentPage),
    queryKey: [
      GET_BOOKING_INVITATION_CARD_ATTENDEES_LIST,
      _id,
      type,
      currentPage
    ],
    enabled: !!_id,
    select: (response) => response?.data?.data || undefined,
    staleTime: 0,
    gcTime: 0
  });

export const useAttendeeDetials = (event_id: string, user_id: string) =>
  useQuery({
    queryFn: () => getAttendeeDetails(event_id, user_id),
    queryKey: [GET_ATTENDEE_DETAILS, event_id, user_id],
    enabled: !!event_id && !!user_id,
    select: (response) => response?.data?.data || undefined,
    staleTime: 0,
    gcTime: 0
  });

export const useUploadYourOwn = () =>
  useMutation({
    mutationFn: uploadYourOwnFileAndStyle,
    mutationKey: [UPLOAD_YOUR_OWN]
  });

export const useUserResponseToInvitation = () =>
  useMutation({
    mutationFn: userResponseToInvitation,
    mutationKey: [USER_RESPONSE_TO_INVITATION]
  });

export const useGuestAttendingUpdateConcent = () =>
  useMutation({
    mutationFn: guestAttendingUpdateConsent,
    mutationKey: [UPDATE_USER_CONSENT_TO_INVITATION]
  });

export const useUpdateGuestQuesAns = () =>
  useMutation({
    mutationFn: guestUpdateQuesAns,
    mutationKey: [UPDATE_GUEST_QUES_ANS_TO_INVITATION]
  });

export const useAddGuestLater = () =>
  useMutation({
    mutationFn: addGuestLater,
    mutationKey: [ADD_GUEST_LATER]
  });

export const useCancelInvitation = () =>
  useMutation({
    mutationFn: cancelInvitation,
    mutationKey: [CANCEL_INVITATION]
  });

export const useKickOffGuest = () =>
  useMutation({
    mutationFn: kickOffGuest,
    mutationKey: [KICK_OFF_GUEST]
  });

export const useUpdateCohostAfterBooking = () =>
  useMutation({
    mutationFn: updateCohostAfterBooking,
    mutationKey: [UPDATE_CO_HOST_AFTER_BOOKING]
  });

export const useGetRecipentDetailsOfEvent = (
  card_envelope_id: string,
  enabled: boolean
) =>
  useQuery({
    queryFn: () => getDetailsOfRecipient(card_envelope_id),
    queryKey: [RECIPIENT_DETAILS_OF_EVENT, card_envelope_id],
    enabled: enabled && !!card_envelope_id,
    select: (response) => response?.data?.data || undefined,
    staleTime: 0,
    gcTime: 0
  });
