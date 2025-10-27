export const baseUrl = process.env.NEXT_APP_BASE_URL;
export const baseUrlApi = `${process.env.NEXT_APP_BASE_URL}/api/`;
export const baseUrlMedia = process.env.NEXT_APP_BASE_URL;

// api doc => https://militarymoves-admin.dedicateddevelopers.us/apidoc

export const mediaUrl = (url: string) => {
  return `${baseUrlMedia}/uploads/${url}`;
};

export const profileMediaUrl = (url: string) => {
  return `${baseUrlMedia}/uploads/user/profile_pic/${url}`;
};

export const endpoints = {
  auth: {
    signup: "user/signup",
    signUpProfile: "user/signup",
    login: "user/signin",
    profileDetails: "user/profile",
    profileUpdate: "user/update-profile",
    passwordchange: "user/change-password",
    forget_password:'user/forget-password',
    verify_otp:'user/forgot-password-verify-otp',
    reset_password:'user/reset-password',
    social_login:'user/social-signup',
    orderHistory: "card-booking/history/list"
  },
  event_registration: {
    add:'eventregistration/add',
    list: 'eventregistration/list',
    details: 'eventregistration/details'
  },
  cms: {
    about: "aboutpolicy/details",
    faq: "faq/all",
    homeSeo: "home-content/seo/details"
  },
  user: {},
  about_us: "about-us",
  faq: "faq/list",
  contact_us: {
    submit: "contact-us/submit",
    details: "contact-us/cms/details"
  },
  privacy_policy_and_terms: "/cms",
  landing_page: {
    category_list: "category/list",
    banner_slider: "home-content/list",
    featured_theme: "card-template/feature/list",
    b2b_collaboration: "business-collaboration/create"
  },
  categorial_pages: {
    themes_list: "theme/list",
    brands_list: "brand/list",
    color_list: "color/list",
    card_list: "card-template/list",
    license_list: "license/list",
    show_only_list: "show-only/list",
    favourtite_card: "card-template/favourite/add",
    favourtite_card_list: "card-template/favourite/list",
    sub_category_list: "sub-category/list",
    trending_card_list: "card-template/trending/list"
  },
  address_book: {
    contact_list: "user-contact/list",
    group_list: "user-contact/group/list",
    add_contact: "user-contact/create",
    add_group: "user-contact/group/create",
    contact_delete: "user-contact/delete"
  },
  greeting_card: {
    card_design: "card/design/add",
    envelope_color_list: "envelope/list",
    envelope_seal_list: "seal/list",
    envelope_liner_list: "liner/list",
    envelope_stamp_list: "stamp/list",
    envelope_stickers_list: "sticker/list",
    background_texture_list: "texture/list",
    envelope_stickers_add: "card/envelope/add-sticker",
    upload_envelop_liner: "liner/add",
    upload_envelop_stamp: "stamp/add",
    upload_envelop_texture: "texture/add",
    upload_envelop_sticker: "sticker/add",
    add_recipient: "recipient/add",
    greeting_card_details: "card-template/details",
    group_greeting_card_details: "card-template/multiple-details",
    add_envelope_details: "card/envelope/add",
    add_envelope_stickers_details: "card/envelope/add-sticker",
    group_greeting_add_envelope_stickers_details:
      "multiple-card/envelope/add-sticker",
    add_template_background: "card/background/add",
    group_greeting_add_template_background: "multiple-card/background/add",
    recipient_edit: "recipient/edit",
    recipient_delete: "recipient/delete",
    update_message_to_each_recipient: "recipient/update-message",
    update_message_to_each_recipient_for_group_greeting:
      "multiple-card/add/editor-response",
    update_global_message: "card/envelope/update-global-message",
    review_and_send_greeting_card: "card-booking/add",
    recipent_gets_greetings_card: "card/envelope-details",
    booked_greetings_card_list: "card-booking/list",
    delete_user_incomplete_greetings_card: "card/envelope/delete",
    delete_user_incomplete_group_greetings_card:
      "multiple-card/envelope/delete",
    group_greeting_add_envelope_details: "multiple-card/envelope/add",
    group_greeting_add_card_details_from_editor:
      "multiple-card/add/editor-response",
    booked_group_greetings_card_list: "card-booking/multiple/list",
    redeem_promo_code: "business/redeem-promo-code",
    template_price: "setting/details",
    
  },
  invitation_card: {
    card_text_update: "card-template/update",
    card_event_details: "card/envelope/event-add",
    card_settings: "card/envelope/question-add",
    card_question_delete: "card/envelope/question-delete",
    guest_attending_consent: "card/event/save-attendees",
    guest_post_questions_answer: "card/event/save-question/response",
    booked_invitation_card_list: "card/envelope/event-list",
    booked_invitation_card_details: "card/envelope/event-details",
    booked_invitation_card_attendees_list: "card/envelope/event/attend/list",
    booked_invitation_card_attendees_details:
      "card/envelope/event/user/details",
    upload_your_own_file_and_style: "card/add/upload-your-own",
    user_status_to_invitation: "card/event/attending-status",
    update_user_consent_to_invitation: "card/event/update-attendees",
    update_user_ques_ans_to_invitation: "/card/event/update-question/response",
    add_guest_later: "recipient/add/later",
    cancel_invitation: "card/envelope/event-cancel",
    update_cohost_after_booking: "recipient/co-host/add/later",
    get_recipient_details_of_event: "recipient/details",
    kick_off_guest: "recipient/delete/later",
    template_seo_details:'card-template/seo/details'
  },
  google_apis: {
    map: "https://maps.googleapis.com/maps/api/geocode/json"
  },
  global_search: {
    search: "/card-template/list/search"
  },
  chat: {
    create_room: "chat-room/create",
    chat_list: "chat/list",
    create_chat_poll: "chat-poll/create",
    send_images: "chat/save-attachments"
  }
};

export const sucessNotificationEndPoints = [
  // endpoints.auth.signup,
  endpoints.auth.signUpProfile,
  endpoints.auth.login,
  endpoints.auth.profileUpdate
];
