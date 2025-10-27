import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { InvitaionEventStyled } from "@/styles/StyledComponents/InvitaionEventStyled";
import { Box } from "@mui/material";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
// import MessaesWrapperInvitation from "../MessaesWrapper/MessaesWrapperInvitation";
// import EventDetailsRightSection from "./components/event-details-right-section";
// import TemplatePreviewWithCard from "./components/template-preview-with-card";
import { useDispatch } from "react-redux";
import {
  setActiveCardStep,
  setIsBackdropSavingLoading,
  setActiveCardCustomizationStep
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { toast } from "sonner";
import { useCardEventDetailsUpdate } from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import { useQueryClient } from "@tanstack/react-query";
import { GET_GREETING_CARD_DETAILS } from "@/hooks/react-query/react-key/greetingCard.keys";
import MessaesWrapperInvitation from "@/components/MessaesWrapper/MessaesWrapperInvitation";
import EventDetailsRightSection from "./event-details-right-section";
import InvitationTemplateCardOverview from "./invitation-template-card-overview";
import InvitationTemplateCardPreview from "./invitation-template-card-preview";
// import FreezedUploadYourOwnInvitationCard from "./components/freezed-upload-your-own-invitation-card";

const EventDetails = () => {
  // const router = useRouter();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const {
    cardTemplateDetails,
    userGivenSavedCardTemplateDetails,
    activeCardStep
  }: any = useAppSelector((s) => s.cardTemplateSlice);

  const [userGivenFormData, setUserGivenFormData] = useState<any>({
    event_name: "",
    event_date: "",
    event_time: 0,
    event_timezone: "EST",
    event_location: null,
    host_name: "",
    host_phone: "",
    notes: "",
    co_hosts: [],
    lat: "",
    long: ""
  });
  const [errMsg, setErrMsg] = useState<any>({
    event_name: null,
    event_date: null,
    event_time: 0,
    event_timezone: "EST",
    event_location: null,
    host_name: null,
    // host_phone: null,
    notes: null,
    co_hosts: [],
    lat: "",
    long: ""
  });

  const { mutate: updateEventDetails } = useCardEventDetailsUpdate();

  const getUserGivenData = useCallback(
    (_key: string, _value: any) => {
      setUserGivenFormData({ ...userGivenFormData, [_key]: _value });
      setErrMsg({ ...errMsg, [_key]: _value });
    },
    [errMsg, userGivenFormData]
  );

  const getUserGivenLocationDetails = useCallback(
    (_locationData: any) => {
      setUserGivenFormData({ ...userGivenFormData, ..._locationData });
      setErrMsg({ ...errMsg, ..._locationData });
    },
    [errMsg, userGivenFormData]
  );

  const areAllUserGivenDataValid = useMemo(() => {
    const {
      event_name,
      event_date,
      event_time,
      event_timezone,
      event_location,
      host_name,
      host_phone,
      lat,
      long
    } = errMsg || {};
    if (
      !!event_name &&
      event_date &&
      !!`${event_time}` &&
      !!event_timezone &&
      !!event_location &&
      !!host_name &&
      // !!host_phone &&
      !!lat &&
      !!long
    ) {
      return true;
    } else {
      return false;
    }
  }, [errMsg]);

  const updateEventDetailsHandler = (_actionStatus: string) => {
    if (!!_actionStatus) {
      const {
        event_name,
        event_date,
        event_time,
        event_timezone,
        event_location,
        host_name,
        host_phone,
        notes,
        co_hosts,
        lat,
        long
      } = userGivenFormData;

      const newAddedCohostArray =
        co_hosts && co_hosts?.length > 0
          ? co_hosts?.filter((_newCoHost: any) => !_newCoHost?._id)
          : [];
      const { card_envelope_event_id, ...rest } =
        cardTemplateDetails?.card_envelope_event_data || {};

      console.log("show me DATA Co-ordinates", lat, long);

      if (JSON.stringify(rest) == JSON.stringify(userGivenFormData)) {
        if (_actionStatus == "next") {
          dispatch(
            setActiveCardStep({
              // name: "gifting",
              // step: 2
              name: "settings",
              step: 2
            })
          );
        } else {
          dispatch(
            setActiveCardStep({
              name: "customization",
              step: 0
            })
          );
        }
      } else {
        dispatch(setIsBackdropSavingLoading(true));
        updateEventDetails(
          {
            ...(card_envelope_event_id
              ? {
                  card_envelope_event_id: card_envelope_event_id
                }
              : {
                  card_envelope_id: cardTemplateDetails?.card_envelope_id || ""
                }),
            event_name,
            event_date,
            event_time,
            event_timezone,
            event_location,
            host_name,
            host_phone,
            notes,
            ...(newAddedCohostArray?.length > 0
              ? { want_to_add_co_host: true, co_hosts_arr: newAddedCohostArray }
              : { want_to_add_co_host: false, co_hosts_arr: [] }),
            // co_hosts:
            //   userGivenFormData?.co_hosts?.length > 0
            //     ? JSON.stringify(userGivenFormData?.co_hosts)
            //     : "",
            lat,
            long,
            event_update_type:'before_booking'
          },
          {
            onSuccess: () => {
              dispatch(setIsBackdropSavingLoading(false));
              if (_actionStatus == "next") {
                dispatch(
                  setActiveCardStep({
                    // name: "gifting",
                    // step: 2
                    name: "settings",
                    step: 2
                  })
                );
              } else {
                dispatch(
                  setActiveCardStep({
                    name: "customization",
                    step: 0
                  })
                );
              }
              queryClient.invalidateQueries({
                queryKey: [GET_GREETING_CARD_DETAILS]
              });
            },
            onError: () => {
              dispatch(setIsBackdropSavingLoading(false));
            }
          }
        );
      }
    }
  };
  const navigateToNextModule = useCallback(() => {
    if (!!areAllUserGivenDataValid) {
      updateEventDetailsHandler("next");
    } else {
      setErrMsg({
        event_name: errMsg?.event_name || "",
        event_date: errMsg?.event_date || "",
        event_time: errMsg?.event_time || 0,
        event_timezone: errMsg?.event_timezone || "EST",
        event_location: errMsg?.event_location || "",
        host_name: errMsg?.host_name || "",
        // host_phone: errMsg?.host_phone || "",
        notes: errMsg?.notes || "",
        co_hosts: errMsg?.co_hosts?.length > 0 ? errMsg?.co_hosts : [],
        lat: errMsg?.lat || "",
        long: errMsg?.long || ""
      });
      toast.error("Please fill up your event details.");
    }
  }, [areAllUserGivenDataValid, errMsg]);
  const navigateToPrevModule = useCallback(() => {
    const {
      event_name: given_event_name,
      event_date: given_event_date,
      event_time: given_event_time,
      event_timezone: given_event_timezone,
      event_location: given_event_location,
      host_name: given_host_name,
      host_phone: given_host_phone,
      notes: given_notes,
      co_hosts: given_co_hosts,
      long: given_long,
      lat: given_lat
    } = cardTemplateDetails?.card_envelope_event_data || {};
    const {
      event_name: saved_event_name,
      event_date: saved_event_date,
      event_time: saved_event_time,
      event_timezone: saved_event_timezone,
      event_location: saved_event_location,
      host_name: saved_host_name,
      host_phone: saved_host_phone,
      notes: saved_notes,
      co_hosts: saved_co_hosts,
      long: saved_long,
      lat: saved_lat
    } = userGivenSavedCardTemplateDetails?.card_envelope_event_data || {};

    console.log(
      "showwwww conditions--------------------------------",
      !!cardTemplateDetails?.card_envelope_event_data,
      !!userGivenSavedCardTemplateDetails?.card_envelope_event_data,
      saved_event_name == given_event_name &&
        saved_event_date == given_event_date &&
        `${saved_event_time}` == `${given_event_time}` &&
        saved_event_timezone == given_event_timezone &&
        saved_event_location == given_event_location &&
        saved_host_name == given_host_name &&
        saved_host_phone == given_host_phone &&
        saved_notes == given_notes &&
        saved_co_hosts == given_co_hosts &&
        saved_long == given_long &&
        saved_lat == given_lat
    );

    if (
      !cardTemplateDetails?.card_envelope_event_data &&
      !userGivenSavedCardTemplateDetails?.card_envelope_event_data
      //    ||
      // (saved_event_name == given_event_name &&
      //   saved_event_date == given_event_date &&
      //   `${saved_event_time}` == `${given_event_time}` &&
      //   saved_event_timezone == given_event_timezone &&
      //   saved_event_location == given_event_location &&
      //   saved_host_name == given_host_name &&
      //   saved_host_phone == given_host_phone &&
      //   saved_notes == given_notes &&
      //   saved_co_hosts == given_co_hosts &&
      //   saved_long == given_long &&
      //   saved_lat == given_lat)
    ) {
      dispatch(
        setActiveCardStep({
          name: "customization",
          step: 0
        })
      );
      dispatch(setActiveCardCustomizationStep("card-design"));
    } else {
      if (!!areAllUserGivenDataValid) {
        updateEventDetailsHandler("prev");
      } else {
        setErrMsg({
          event_name: errMsg?.event_name || "",
          event_date: errMsg?.event_date || "",
          event_time: errMsg?.event_time || 0,
          event_timezone: errMsg?.event_timezone || "EST",
          event_location: errMsg?.event_location || "",
          host_name: errMsg?.host_name || "",
          // host_phone: errMsg?.host_phone || "",
          notes: errMsg?.notes || "",
          co_hosts: errMsg?.co_hosts?.length > 0 ? errMsg?.co_hosts : [],
          lat: errMsg?.lat || "",
          long: errMsg?.long || ""
        });
        toast.error("Please fill up your event details.");
      }
    }
  }, [
    areAllUserGivenDataValid,
    errMsg,
    cardTemplateDetails,
    userGivenSavedCardTemplateDetails
  ]);

  useEffect(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.card_envelope_event_data &&
      Object.keys(cardTemplateDetails?.card_envelope_event_data || {}).length >
        0
    ) {
      const {
        event_name,
        event_date,
        event_time,
        event_timezone,
        event_location,
        host_name,
        host_phone,
        notes,
        // co_hosts,
        long,
        lat
      } = cardTemplateDetails?.card_envelope_event_data || {};
      setUserGivenFormData({
        event_name,
        event_date,
        event_time: event_time || 0,
        event_timezone: event_timezone || "EST",
        event_location,
        host_name,
        host_phone,
        notes,
        co_hosts: cardTemplateDetails?.co_host_data || [],
        long,
        lat
      });
      setErrMsg({
        event_name,
        event_date,
        event_time: event_time || 0,
        event_timezone: event_timezone || "EST",
        event_location,
        host_name,
        host_phone,
        notes,
        co_hosts: cardTemplateDetails?.co_host_data || [],
        long,
        lat
      });
    }
  }, [cardTemplateDetails]);

  // useEffect(() => {
  //   const { step: currentStep } = activeCardStep || {};

  //   if (currentStep > 1) {
  //     navigateToNextModule();
  //   } else if (currentStep < 1) {
  //     navigateToPrevModule();
  //   }
  // }, [activeCardStep]);

  console.log("userGivenFormData------------------", cardTemplateDetails);

  return (
    <Box
      className="GreeteingsEditWrp"
      sx={{
        ...(!!cardTemplateDetails?.background?.color
          ? cardTemplateDetails?.background?.color?.includes("#")
            ? { backgroundColor: cardTemplateDetails?.background?.color }
            : {
                background: `url(${
                  process.env.NEXT_APP_BASE_URL +
                  "/uploads/texture/" +
                  cardTemplateDetails?.background?.color
                }) no-repeat 0 0`,
                backgroundSize: "cover"
              }
          : {})
      }}
    >
      <InvitaionEventStyled className="cmnOverflowGift">
        <MessaesWrapperInvitation
          leftImage={
            <InvitationTemplateCardPreview isAutoAnimationInactive={true} />
          }
          buttonNameTxt="Event Listing"
          buttonClickNext={() => {
            navigateToNextModule();
          }}
          buttonClickPrev={() => {
            navigateToPrevModule();
          }}
          extraClass="invitationwrapEdit"
          // buttonWithNext="Gifting"
          buttonWithNext="settings"
          hidenext
          // isArrowCustom="Gifting"
          isArrowCustom="settings"
        >
          <EventDetailsRightSection
            getUserGivenLocationDetails={getUserGivenLocationDetails}
            getUserGivenData={getUserGivenData}
            userGivenFormData={userGivenFormData}
            errMsg={errMsg}
          />
        </MessaesWrapperInvitation>
      </InvitaionEventStyled>
    </Box>
  );
};

export default memo(EventDetails);
