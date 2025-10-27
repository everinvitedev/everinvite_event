import { IFormInput } from "@/interface/common.interface";

import { IgetSignUpQuery } from "@/interface/apiresp.interfaces";
import { LoginResponseRoot } from "@/interface/login.interfaces";
import { ProfileDetails } from "@/interface/user.interfaces";
import axiosInstance from "../axiosInstance";
import { endpoints } from "../endpoints";

export const GetProfileDetails = async () => {
  const res = await axiosInstance.get<ProfileDetails>(
    endpoints.auth.profileDetails
  );
  return res;
};

export const signUpProfileMutation = async (body: IFormInput) => {
  const res = await axiosInstance.post<IgetSignUpQuery>(
    endpoints.auth.signUpProfile,
    body
  );
  return res;
};

export const userProfileUpdateMutation = async (body: FormData) => {
  const res = await axiosInstance.post<LoginResponseRoot>(
    endpoints.auth.profileUpdate,
    body
  );
  return res.data;
};

export const passwordChangeMutation = async (body: IFormInput) => {
  const res = await axiosInstance.post<IgetSignUpQuery>(
    endpoints.auth.passwordchange,
    body
  );
  return res;
};

export const getAboutUsDetails = async () => {
  const res = await axiosInstance.get<any>(endpoints.about_us);
  return res;
};

export const getFaqList = async () => {
  const res = await axiosInstance.get<any>(endpoints.faq);
  return res;
};

export const submitContactUs = async (body: IFormInput) => {
  const res = await axiosInstance.post<any>(endpoints.contact_us.submit, body);
  return res;
};

export const getContactUsDetails = async () => {
  const res = await axiosInstance.get<any>(endpoints.contact_us.details);
  return res;
};
export const getPrivecyAndTermsDetails = async (slug: string) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.privacy_policy_and_terms}/${slug}`
  );
  return res;
};

export const getCategoryList = async (page: number = 1, per_page = 8) => {
  const res = await axiosInstance.get<any>(`${
    endpoints.landing_page.category_list
  }${!!page ? `/?page=${page}` : ""}${
    !!page && !!per_page ? `&perpage=${per_page}` : ""
  }
`);
  return res;
};
export const getSubCategoryList = async (
  page: number = 1,
  per_page = 10,
  category_id: string
) => {
  const res = await axiosInstance.get<any>(`${
    endpoints.categorial_pages.sub_category_list
  }/?type=${category_id == "" ? "all" : "per_category"}${
    !!category_id ? `&category_id=${category_id}` : ""
  }${!!page ? `&page=${page}` : ""}${
    !!page && !!per_page ? `&perpage=${per_page}` : ""
  }
  `);
  return res;
};

export const getBannerSliderList = async () => {
  const res = await axiosInstance.get<any>(
    `${endpoints.landing_page.banner_slider}`
  );
  return res;
};

export const getTheamsList = async (page: number = 1, per_page = 1000) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.categorial_pages.themes_list}${
      !!page ? `/?page=${page}` : ""
    }${!!page && !!per_page ? `&perpage=${per_page}` : ""}`
  );
  return res;
};

export const getBrandsList = async (page: number = 1, per_page = 1000) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.categorial_pages.brands_list}${
      !!page ? `/?page=${page}` : ""
    }${!!page && !!per_page ? `&perpage=${per_page}` : ""}`
  );
  return res;
};

export const getColorList = async (page: number = 1, per_page = 10) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.categorial_pages.color_list}${!!page ? `/?page=${page}` : ""}${
      !!page && !!per_page ? `&perpage=${per_page}` : ""
    }`
  );
  return res;
};

export const getCardList = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.categorial_pages.card_list,
    body
  );
  return res;
};

export const getFeturedTheme = async (page: number = 1, per_page = 10) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.landing_page.featured_theme}${!!page ? `/?page=${page}` : ""}${
      !!page && !!per_page ? `&perpage=${per_page}` : ""
    }`
  );
  return res;
};

export const getLicenseList = async (page: number = 1, per_page = 1000) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.categorial_pages.license_list}${
      !!page ? `/?page=${page}` : ""
    }${!!page && !!per_page ? `&perpage=${per_page}` : ""}`
  );
  return res;
};

export const getShowOnlyList = async (page: number = 1, per_page = 1000) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.categorial_pages.show_only_list}${
      !!page ? `/?page=${page}` : ""
    }${!!page && !!per_page ? `&perpage=${per_page}` : ""}`
  );
  return res;
};

export const getFavouritCard = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.categorial_pages.favourtite_card,
    body
  );
  return res;
};

export const getFeturedCardList = async (page: number = 1, per_page = 10) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.categorial_pages.favourtite_card_list}${
      !!page ? `/?page=${page}` : ""
    }${!!page && !!per_page ? `&perpage=${per_page}` : ""}`
  );
  return res;
};

export const b2bCollaboration = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.landing_page.b2b_collaboration,
    body
  );
  return res;
};

export const getContactList = async (
  page: number = 1,
  per_page = 10,
  debouncedValue = "",
  userSelectedType = ""
) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.address_book.contact_list}${!!page ? `/?page=${page}` : ""}${
      !!page && !!per_page ? `&perpage=${per_page}` : ""
    }${!!debouncedValue ? `&search=${debouncedValue}` : ""}${
      !!userSelectedType && userSelectedType != "All"
        ? `&group_id=${userSelectedType}`
        : ""
    }`
  );
  return res;
};

export const getGroupList = async (page: number = 1, per_page = 10) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.address_book.group_list}${!!page ? `/?page=${page}` : ""}${
      !!page && !!per_page ? `&perpage=${per_page}` : ""
    }`
  );
  return res;
};

export const addContact = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.address_book.add_contact,
    body
  );
  return res;
};

export const addGroup = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.address_book.add_group,
    body
  );
  return res;
};

export const deleteContact = async (body: any) => {
  const res = await axiosInstance.delete<any>(
    endpoints.address_book.contact_delete,
    { data: body }
  );
  return res;
};

export const greetingCardDesign = async (body: FormData) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.card_design,
    body
  );
  return res;
};

export const getEnvelopeColorList = async (
  page: number = 1,
  per_page = 1000
) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.greeting_card.envelope_color_list}${
      !!page ? `/?page=${page}` : ""
    }${!!page && !!per_page ? `&perpage=${per_page}` : ""}`
  );
  return res;
};

export const getEnvelopeSealList = async (page: number = 1, per_page = 10) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.greeting_card.envelope_seal_list}${
      !!page ? `/?page=${page}` : ""
    }${!!page && !!per_page ? `&perpage=${per_page}` : ""}`
  );
  return res;
};
export const getEnvelopeLinerList = async (page: number = 1, per_page = 10) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.greeting_card.envelope_liner_list}${
      !!page ? `/?page=${page}` : ""
    }${!!page && !!per_page ? `&perpage=${per_page}` : ""}`
  );
  return res;
};
export const getEnvelopeStampList = async (page: number = 1, per_page = 10) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.greeting_card.envelope_stamp_list}${
      !!page ? `/?page=${page}` : ""
    }${!!page && !!per_page ? `&perpage=${per_page}` : ""}`
  );
  return res;
};
export const getBackgroundTextureList = async (
  page: number = 1,
  per_page = 10
) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.greeting_card.background_texture_list}${
      !!page ? `/?page=${page}` : ""
    }${!!page && !!per_page ? `&perpage=${per_page}` : ""}`
  );
  return res;
};
export const getEnvelopeStickersList = async (
  page: number = 1,
  per_page = 10
) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.greeting_card.envelope_stickers_list}${
      !!page ? `/?page=${page}` : ""
    }${!!page && !!per_page ? `&perpage=${per_page}` : ""}`
  );
  return res;
};

export const uploadEnvelopeLiner = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.upload_envelop_liner,
    body
  );
  return res;
};

export const uploadEnvelopeStamp = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.upload_envelop_stamp,
    body
  );
  return res;
};

export const uploadBackgroundTexture = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.upload_envelop_texture,
    body
  );
  return res;
};

export const uploadEnvelopeSticker = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.upload_envelop_sticker,
    body
  );
  return res;
};

export const addRecipient = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.add_recipient,
    body
  );
  return res;
};

export const addEnvelopeStickers = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.envelope_stickers_add,
    body
  );
  return res;
};

export const getGreetingsCardDetails = async (
  greetingCardId = "",
  card_envelope_id = "",
  page: number = 1,
  per_page = 10
) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.greeting_card.greeting_card_details}${
      greetingCardId ? `?template_id=${greetingCardId}` : ""
    }${card_envelope_id ? `&card_envelope_id=${card_envelope_id}` : ""}${
      !!greetingCardId && !!card_envelope_id && !!page ? `&page=${page}` : ""
    }${
      !!greetingCardId && !!card_envelope_id && !!page && !!per_page
        ? `&perpage=${per_page}`
        : ""
    }`
  );
  return res;
};

export const addEnvelopeDetails = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.add_envelope_details,
    body
  );
  return res;
};

export const addEnvelopeStickerDetails = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.add_envelope_stickers_details,
    body
  );
  return res;
};

export const addTemplateBackground = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.add_template_background,
    body
  );
  return res;
};

export const editRecipient = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.recipient_edit,
    body
  );
  return res;
};

export const removeRecipient = async (body: any) => {
  const { recipient_id } = body || {};
  const res = await axiosInstance.delete<any>(
    `${endpoints.greeting_card.recipient_delete}?recipient_id=${recipient_id}`
  );
  return res;
};

export const updateGlobalMessage = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.update_global_message,
    body
  );
  return res;
};

export const updateRecipientMessage = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.update_message_to_each_recipient,
    body
  );
  return res;
};

export const reviewAndSendGreetingCard = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.review_and_send_greeting_card,
    body
  );
  return res;
};

export const recipientGetsGreetingsCard = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.recipent_gets_greetings_card,
    body
  );
  return res;
};

export const getBookedGreetingCardList = async (
  type = "Active",
  page: number = 1,
  per_page = 10
) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.greeting_card.booked_greetings_card_list}${
      type ? `?type=${type}` : ""
    }${!!type && !!page ? `&page=${page}` : ""}${
      !!type && !!page && !!per_page ? `&perpage=${per_page}` : ""
    }`
  );
  return res;
};

export const deleteUserIncompleteGreetingsCard = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.delete_user_incomplete_greetings_card,
    body
  );
  return res;
};

export const cardTextUpdate = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.invitation_card.card_text_update,
    body
  );
  return res;
};

export const cardEventDetailsUpdate = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.invitation_card.card_event_details,
    body
  );
  return res;
};

export const cardSettingUpdate = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.invitation_card.card_settings,
    body
  );
  return res;
};

export const cardSettingDelete = async (body: any) => {
  const { id } = body || {};
  const res = await axiosInstance.delete<any>(
    `${endpoints.invitation_card.card_question_delete}/${id || ""}`
  );
  return res;
};

export const guestAttendingConsent = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.invitation_card.guest_attending_consent,
    body
  );
  return res;
};

export const guestPostQuestionsAnswer = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.invitation_card.guest_post_questions_answer,
    body
  );
  return res;
};

export const getBookedInvitationCardList = async (
  type = "Active",
  page: number = 1,
  per_page = 10
) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.invitation_card.booked_invitation_card_list}${
      type ? `?type=${type}` : ""
    }${!!type && !!page ? `&page_no=${page}` : ""}${
      !!type && !!page && !!per_page ? `&page_limit=${per_page}` : ""
    }`
  );
  return res;
};

export const getBookedInvitationCardDetails = async (_id: any) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.invitation_card.booked_invitation_card_details}${
      _id ? `/${_id}` : ""
    }`
  );
  return res;
};

export const getBookedInvitationCardAttendeesList = async (
  _id: string = "",
  type = "Attend",
  page: number = 1,
  per_page = 10
) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.invitation_card.booked_invitation_card_attendees_list}${
      _id ? `?card_envelope_event_id=${_id}` : ""
    }${!!_id && !!type ? `&type=${type}` : ""}${
      !!_id && !!type && !!page ? `&page_no=${page}` : ""
    }${
      !!_id && !!type && !!page && !!per_page ? `&page_limit=${per_page}` : ""
    }`
  );
  return res;
};

export const getAttendeeDetails = async (event_id: any, user_id: any) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.invitation_card.booked_invitation_card_attendees_details}${
      user_id && event_id
        ? `?card_envelope_event_id=${event_id}&user_id=${user_id}`
        : ""
    }`
  );
  return res;
};

// card_envelope_event_id
// user_id

export const getSearchList = async (search: string = "") => {
  const res = await axiosInstance.get<any>(
    `${endpoints.global_search.search}${!!search ? `/?search=${search}` : ""}`
  );
  return res;
};

export const getSearchContact = async (search: string = "") => {
  const res = await axiosInstance.get<any>(
    `${endpoints.address_book.contact_list}${
      !!search ? `/?search=${search}` : ""
    }`
  );
  return res;
};

export const postCreateRoom = async (body: any) => {
  const res = await axiosInstance.post<any>(endpoints.chat.create_room, body);
  return res;
};

export const getChatList = async (body: any) => {
  const res = await axiosInstance.post<any>(endpoints.chat.chat_list, body);
  return res;
};

export const createChatPoll = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.chat.create_chat_poll,
    body
  );
  return res;
};

export const sendImages = async (body: any) => {
  const res = await axiosInstance.post<any>(endpoints.chat.send_images, body);
  return res;
};

export const uploadYourOwnFileAndStyle = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.invitation_card.upload_your_own_file_and_style,
    body
  );
  return res;
};

export const getTrendingCardList = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.categorial_pages.trending_card_list,
    body
  );
  return res;
};

export const getGroupGreetingsCardDetails = async (
  greetingCardId = "",
  card_envelope_id = "",
  page: number = 1,
  per_page = 10,
  host_id: string = ""
) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.greeting_card.group_greeting_card_details}${
      greetingCardId ? `?template_id=${greetingCardId}` : ""
    }${card_envelope_id ? `&card_envelope_id=${card_envelope_id}` : ""}${
      !!greetingCardId && !!card_envelope_id && !!page ? `&page=${page}` : ""
    }${
      !!greetingCardId && !!card_envelope_id && !!host_id
        ? `&host_id=${host_id}`
        : ""
    }${
      !!greetingCardId && !!card_envelope_id && !!page && !!per_page
        ? `&perpage=${per_page}`
        : ""
    }`
  );
  return res;
};

export const addGroupGreetingEnvelopeDetails = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.group_greeting_add_envelope_details,
    body
  );
  return res;
};

export const addGroupGreetingEnvelopeStickerDetails = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.group_greeting_add_envelope_stickers_details,
    body
  );
  return res;
};

export const addGroupGreetingTemplateBackground = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.group_greeting_add_template_background,
    body
  );
  return res;
};

export const deleteUserIncompleteGroupGreetingsCard = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.delete_user_incomplete_group_greetings_card,
    body
  );
  return res;
};

export const updateRecipientMessageForGroupGreeting = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.update_message_to_each_recipient_for_group_greeting,
    body
  );
  return res;
};

export const addGroupGreetingDetailsFromEditor = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.group_greeting_add_card_details_from_editor,
    body
  );
  return res;
};

export const getBookedGroupGreetingCardList = async (
  type = "Active",
  page: number = 1,
  per_page = 10
) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.greeting_card.booked_group_greetings_card_list}${
      type ? `?type=${type}` : ""
    }${!!type && !!page ? `&page=${page}` : ""}${
      !!type && !!page && !!per_page ? `&perpage=${per_page}` : ""
    }`
  );
  return res;
};

export const getOrderHistoryList = async (page: number, perpage: number) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.auth.orderHistory}?page=${page}&perpage=${perpage}`
  );
  return res;
};

export const redeemPromoCode = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.greeting_card.redeem_promo_code,
    body
  );
  return res;
};

export const templatePrice = async () => {
  const res = await axiosInstance.get<any>(
    `${endpoints.greeting_card.template_price}`
  );
  return res;
};

export const userResponseToInvitation = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.invitation_card.user_status_to_invitation,
    body
  );
  return res;
};
export const guestAttendingUpdateConsent = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.invitation_card.update_user_consent_to_invitation,
    body
  );
  return res;
};
export const guestUpdateQuesAns = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.invitation_card.update_user_ques_ans_to_invitation,
    body
  );
  return res;
};

export const addGuestLater = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.invitation_card.add_guest_later,
    body
  );
  return res;
};

export const cancelInvitation = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.invitation_card.cancel_invitation,
    body
  );
  return res;
};

export const updateCohostAfterBooking = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.invitation_card.update_cohost_after_booking,
    body
  );
  return res;
};

export const getDetailsOfRecipient = async (card_envelope_id: string) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.invitation_card.get_recipient_details_of_event}${
      card_envelope_id ? `?card_envelope_id=${card_envelope_id}` : ""
    }`
  );
  return res;
};

export const kickOffGuest = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.invitation_card.kick_off_guest,
    body
  );
  return res;
};


export const getTemplateSeoDetails = async (card_envelope_id: string) => {
  const res = await axiosInstance.get<any>(
    `${endpoints.invitation_card.template_seo_details}${
      card_envelope_id ? `?card_envelope_id=${card_envelope_id}` : ""
    }`
  );
  return res;
};