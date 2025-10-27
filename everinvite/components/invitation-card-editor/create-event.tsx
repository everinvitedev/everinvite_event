import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { InvitaionEventStyled } from "@/styles/StyledComponents/InvitaionEventStyled";
import { Box } from "@mui/material";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import MessageWrapperEvent from "../MessaesWrapper/MessageWrapperEvent";
import EventDetailsRightSection from "./components/add-event-section";
import TemplatePreviewWithCard from "./components/template-preview-with-card";
import { useDispatch } from "react-redux";
import {
  setActiveInvitaionCardModule,
  setIsBackdropSavingLoading
} from "@/reduxtoolkit/slices/invitationCardSlice";
import { toast } from "sonner";
import { useCardEventDetailsUpdate } from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import { useQueryClient } from "@tanstack/react-query";
import { GET_GREETING_CARD_DETAILS } from "@/hooks/react-query/react-key/greetingCard.keys";
import FreezedUploadYourOwnInvitationCard from "./components/freezed-upload-your-own-invitation-card";

const AddEvent = () => {
  // const router = useRouter();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const { invitationCardDetails, activeCustomizationStep }: any =
    useAppSelector((s) => s.invitationCardSlice);

  const [userGivenFormData, setUserGivenFormData] = useState<any>({
    event_name: "",
    event_date: "",
    event_time: 0,
    event_timezone: "EST",
    event_location: null,
    notes: "",
    lat: "",
    long: ""
  });
  const [errMsg, setErrMsg] = useState<any>({
    event_name: null,
    event_date: null,
    event_time: 0,
    event_timezone: "EST",
    event_location: null,
    notes: null,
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
      lat,
      long
    } = errMsg || {};
    if (
      !!event_name &&
      event_date &&
      !!`${event_time}` &&
      !!event_timezone &&
      !!event_location &&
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
        notes,
        lat,
        long
      } = userGivenFormData;
      // const { card_envelope_event_id, ...rest } =
      //   invitationCardDetails?.card_envelope_event_data || {};

      console.log("show me DATA Co-ordinates", lat, long);

      if (userGivenFormData) {
        if (_actionStatus == "next") {
          console.log("came here");
          
          dispatch(
            setActiveInvitaionCardModule({
              step: "add_guest",
              value: 2
            })
          );
        } else {
          dispatch(
            setActiveInvitaionCardModule({
              step: "customize",
              value: 0
            })
          );
        }
      } else {
        dispatch(setIsBackdropSavingLoading(true));
        updateEventDetails(
          {
            // ...(card_envelope_event_id
            //   ? {
            //       card_envelope_event_id: card_envelope_event_id
            //     }
            //   : {
            //       card_envelope_id:
            //         invitationCardDetails?.card_envelope_id || ""
            //     }),
            event_name,
            event_date,
            event_time,
            event_timezone,
            event_location,
            notes,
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
                  setActiveInvitaionCardModule({
                    step: "add_guest",
                    value: 2
                  })
                );
              } else {
                dispatch(
                  setActiveInvitaionCardModule({
                    step: "customize",
                    value: 0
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
        notes: errMsg?.notes || "",
        lat: errMsg?.lat || "",
        long: errMsg?.long || ""
      });
      toast.error("Please fill up your event details.");
    }
  }, [areAllUserGivenDataValid, errMsg]);
  const navigateToPrevModule = useCallback(() => {
    if (!!areAllUserGivenDataValid) {
      updateEventDetailsHandler("prev");
    } else {
      setErrMsg({
        event_name: errMsg?.event_name || "",
        event_date: errMsg?.event_date || "",
        event_time: errMsg?.event_time || 0,
        event_timezone: errMsg?.event_timezone || "EST",
        event_location: errMsg?.event_location || "",
        notes: errMsg?.notes || "",
        lat: errMsg?.lat || "",
        long: errMsg?.long || ""
      });
      toast.error("Please fill up your event details.");
    }
  }, [areAllUserGivenDataValid, errMsg]);

  useEffect(() => {
    if (
      !!invitationCardDetails &&
      !!invitationCardDetails?.card_envelope_event_data &&
      Object.keys(invitationCardDetails?.card_envelope_event_data || {})
        .length > 0
    ) {
      const {
        event_name,
        event_date,
        event_time,
        event_timezone,
        event_location,
        notes,
        long,
        lat
      } = invitationCardDetails?.card_envelope_event_data || {};
      setUserGivenFormData({
        // card_envelope_event_id,
        event_name,
        event_date,
        event_time: event_time || 0,
        event_timezone: event_timezone || "EST",
        event_location,
        notes,
        long,
        lat
      });
      setErrMsg({
        // card_envelope_event_id,
        event_name,
        event_date,
        event_time: event_time || 0,
        event_timezone: event_timezone || "EST",
        event_location,
        notes,
        long,
        lat
      });
    }
  }, [invitationCardDetails]);

  console.log("show me DATA inside", invitationCardDetails);

  return (
     <Box
      className="GreeteingsEditWrp"
     
    >
       <InvitaionEventStyled className="cmnOverflowGift">
       <MessageWrapperEvent
   
          buttonNameTxt="Event Listing"
          buttonClickNext={() => {
            navigateToNextModule();
          }}
        
          extraClass="invitationwrapEdit"
          buttonWithNext="Ticket"
          hidenext
          isArrowHide={true}
          isArrowCustom={false}
          // isArrowCustom="Ticket"
        >
          
       <EventDetailsRightSection
            getUserGivenLocationDetails={getUserGivenLocationDetails}
            getUserGivenData={getUserGivenData}
            userGivenFormData={userGivenFormData}
            errMsg={errMsg}
          />
            </MessageWrapperEvent>
            </InvitaionEventStyled>
    </Box>

    // <Box
    //   className="GreeteingsEditWrp"
     
    // >
    //   <InvitaionEventStyled className="cmnOverflowGift">
    //     <MessaesWrapperInvitation
   
    //       buttonNameTxt="Event Listing"
    //       buttonClickNext={() => {
    //         navigateToNextModule();
    //       }}
        
    //       extraClass="invitationwrapEdit"
    //       buttonWithNext="Ticket"
    //       hidenext
    //       isArrowCustom="Ticket"
    //     >
          
    //       <EventDetailsRightSection
    //         getUserGivenLocationDetails={getUserGivenLocationDetails}
    //         getUserGivenData={getUserGivenData}
    //         userGivenFormData={userGivenFormData}
    //         errMsg={errMsg}
    //       />
    //     </MessaesWrapperInvitation>
    //   </InvitaionEventStyled>
    // </Box>
  );
};

export default memo(AddEvent);
