/* eslint-disable react/no-array-index-key */
import BtnLoader from "@/components/BtnLoader/BtnLoader";
import {
  useGetLatLongOfAddress,
  useGoogleLocDetails
} from "@/hooks/react-query/react-hooks/googleApis.hooks";
import {
  useCancelInvitation,
  useCardEventDetailsUpdate,
  useGetRecipentDetailsOfEvent,
  useUpdateCohostAfterBooking
} from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import {
  GET_BOOKING_INVITATION_CARD_ATTENDEES_LIST,
  GET_BOOKING_INVITATION_CARD_DETAILS
} from "@/hooks/react-query/react-key/invitationalCard.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { useDebounce } from "@/hooks/utils/useDebounce";
import assest from "@/json/assest";
import validationText from "@/json/messages/validationText";
import { handleKeyPress, handlePhonePaste } from "@/lib/functions/_helpers.lib";
import { emailRegex } from "@/lib/regex";
import { BtoBModalWrap, ViewDataModal } from "@/styles/layout/ModalWrapper";
import { GridColBox } from "@/styles/StyledComponents/AddRecipientsStyled";
import { InvitaionEventStyled } from "@/styles/StyledComponents/InvitaionEventStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import Datepickersection from "@/ui/Datepicker/Datepickersection";
import CustomSelect from "@/ui/Filter/CustomSelect";
import AddGuestIcon from "@/ui/Icons/AddGuestIcon";
import CalendarIconNew from "@/ui/Icons/CalendarIconNew";
import CloseIcon3 from "@/ui/Icons/CloseIcon3";
import EditPenIcon from "@/ui/Icons/EditPenIcon";
import EmailIcon from "@/ui/Icons/EmailIcon";
import FileUploadIcon from "@/ui/Icons/FileUploadIcon";
import Location from "@/ui/Icons/Location";
import ManIcon from "@/ui/Icons/ManIcon";
import PasteIcon from "@/ui/Icons/PasteIcon";
import PhoneIcon from "@/ui/Icons/PhoneIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
import UserBookIcon from "@/ui/Icons/UserBookIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Box,
  Button,
  Grid,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Skeleton,
  Stack,
  styled,
  Typography
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import moment from "moment-timezone";
import Image from "next/image";
import { useRouter } from "next/router";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as yup from "yup";
import AddContactFromJson from "../components/add-contact-from-json";
import AddGuestLaterFromAddressBook from "../components/add-guest-later-from-address-book";
import AddGuestLaterFromCsv from "../components/add-guest-later-from-csv";
import AddGuestLaterFromString from "../components/add-guest-later-from-string";
import ManualAddGuestLater from "../components/manual-add-guest-later";
// import AddContactFromCsv from "../components/add-contact-from-csv";
// import AddContactFromJson from "../components/add-contact-from-json";
// import SearchContactFromAddresssBook from "../components/search-contact-from-addresss-book";

interface tableHeadDataProps {
  name: string;
  email: string;
  address: string;
}

interface tableBodyDataProps {
  name: string;
  email: string;
  address: string;
}

export const tableHeadData: tableHeadDataProps[] = [
  {
    name: "Name",
    email: "Email",
    address: "Address"
  }
];

export const tableBodyData: tableBodyDataProps[] = [
  {
    name: "Aditya",
    email: "yopmail@123",
    address: "New york"
  }
];
interface DataItem {
  name: string;
  email: string;
  number: string;
}

const EventDetailsWrapper = styled(Box)`
  .eventlistedInput {
    position: relative;
    .dropdown {
      position: absolute;
      left: 2px;
      border-radius: 8px;
      box-shadow: 0 2px 4px 4px #99999999;
      background-color: white;
      z-index: 10;
      max-height: 250px;
      overflow-y: scroll;
    }
  }
  .disabledButton {
    .Mui-disabled {
      -webkit-text-fill-color: #292d32;
    }
  }
  .stackeventNotes {
    @media (max-width: 599px) {
      display: block;
    }
    > .MuiButtonBase-root {
      @media (max-width: 599px) {
        margin: 0;
        margin-bottom: 10px;
        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }
`;

const timeList = [
  { label: "12:00 am", value: 0 },
  { label: "1:00 am", value: 1 },
  { label: "2:00 am", value: 2 },
  { label: "3:00 am", value: 3 },
  { label: "4:00 am", value: 4 },
  { label: "5:00 am", value: 5 },
  { label: "6:00 am", value: 6 },
  { label: "7:00 am", value: 7 },
  { label: "8:00 am", value: 8 },
  { label: "9:00 am", value: 9 },
  { label: "10:00 am", value: 10 },
  { label: "11:00 am", value: 11 },
  { label: "12:00 pm", value: 12 },
  { label: "1:00 pm", value: 13 },
  { label: "2:00 pm", value: 14 },
  { label: "3:00 pm", value: 15 },
  { label: "4:00 pm", value: 16 },
  { label: "5:00 pm", value: 17 },
  { label: "6:00 pm", value: 18 },
  { label: "7:00 pm", value: 19 },
  { label: "8:00 pm", value: 20 },
  { label: "9:00 pm", value: 21 },
  { label: "10:00 pm", value: 22 },
  { label: "11:00 pm", value: 23 }
];

const timeType: any = [
  { value: "EST" },
  { value: "CST" },
  { value: "MST" },
  { value: "PST" }
  // { value: "UTC" }, // Coordinated Universal Time
  // { value: "GMT" }, // Greenwich Mean Time
  // { value: "PT" }, // Pacific Time (USA)
  // { value: "MT" }, // Mountain Time (USA)
  // { value: "CT" }, // Central Time (USA)
  // { value: "ET" }, // Eastern Time (USA)
  // { value: "BST" }, // British Summer Time
  // { value: "CET" }, // Central European Time
  // { value: "EET" }, // Eastern European Time
  // { value: "IST" }, // Indian Standard Time
  // { value: "AEST" }, // Australian Eastern Standard Time
  // { value: "ACST" }, // Australian Central Standard Time
  // { value: "AWST" }, // Australian Western Standard Time
  // { value: "HKT" }, // Hong Kong Time
  // { value: "JST" }, // Japan Standard Time
  // { value: "KST" }, // Korea Standard Time
  // { value: "NZST" }, // New Zealand Standard Time
  // { value: "PST" }, // Philippine Standard Time
  // { value: "WET" }, // Western European Time
  // { value: "CST" }, // China Standard Time
  // { value: "AST" }, // Atlantic Standard Time
  // { value: "AKST" }, // Alaska Standard Time
  // { value: "HST" }, // Hawaii Standard Time
  // { value: "MSK" }, // Moscow Standard Time
  // { value: "SAST" }, // South Africa Standard Time
  // { value: "WAT" }, // West Africa Time
  // { value: "CAT" }, // Central Africa Time
  // { value: "EAT" }, // East Africa Time
  // { value: "PDT" }, // Pacific Daylight Time (USA)
  // { value: "MDT" }, // Mountain Daylight Time (USA)
  // { value: "CDT" }, // Central Daylight Time (USA)
  // { value: "EDT" }, // Eastern Daylight Time (USA)
  // { value: "AEDT" }, // Australian Eastern Daylight Time
  // { value: "NZDT" } // New Zealand Daylight Time
];

interface Inputs {
  name: string;
  email: string;
}

const addCohostSchema = yup.object().shape({
  name: yup.string().trim().required(validationText.error.fullName),
  email: yup
    .string()
    .trim()
    .email(validationText.error.email_format)
    .required(validationText.error.enter_email)
    .matches(emailRegex, validationText.error.email_format)
});

const InvitationalEventActionHandler = ({
  // card_envelope_id,
  // card_envelope_event_id,
  // role,
  invitationDetails
}: any) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { userData }: any = useAppSelector((s) => s.userSlice);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [isEditEventModalOpen, setIsEditEventModalOpen] = useState(false);
  const [modalActionType, setModalActionType] = useState("");
  const [isOpenEventActionMenus, setIsOpenEventActionMenus] =
    useState<null | HTMLElement>(null);

  const [userGivenFormData, setUserGivenFormData] = useState<any>({
    event_name: "",
    event_date: "",
    event_time: 0,
    event_timezone: "EST",
    event_location: null,
    host_name: "",
    host_phone: "",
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
    host_name: null,
    // host_phone: null,
    notes: null,
    lat: "",
    long: ""
  });

  const [userGivenAddress, setUserGivenAddress] = useState("");
  const [userSelectedAddress, setUserSelectedAddress] = useState("");
  const debounceValue = useDebounce(userGivenAddress, 500);

  const [isAddCoHostModalOpen, setIsAddCoHostModalOpen] = useState(false);
  const [selecetedCoHost, setSelecetedCoHost] = useState<any>(null);

  const { data: addressList, isLoading } = useGoogleLocDetails(debounceValue);
  const {
    data: latLongDetails,
    isSuccess,
    isError
  } = useGetLatLongOfAddress(userSelectedAddress);

  const { mutate: updateEventDetails } = useCardEventDetailsUpdate();
  const { mutate: updateCohost } = useUpdateCohostAfterBooking();

  const { mutate: cancelInvitation, isPending } = useCancelInvitation();

  const { data: recipientDetails } = useGetRecipentDetailsOfEvent(
    invitationDetails?.card_envelope_data?._id,
    !["Co-host", "Host"].includes(invitationDetails?.role)
  );

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors }
  } = useForm<Inputs>({
    resolver: yupResolver(addCohostSchema)
  });

  const {
    // host_name,
    event_name,
    // event_date,
    // event_time,
    // event_timezone,
    // event_location,
    // location,
    role,
    // attend_count,
    // not_attend_count,
    // not_replied_count,
    // mergedQuestions,
    // card_envelope_data,
    // file,
    // upload_type,
    // varient,
    // isChatRoomCreated,
    // upload_own_file,
    // upload_own_file_style,
    card_envelope_id,
    card_envelope_event_id,
    isResponded,
    user_data
  } = useMemo(() => {
    const {
      host_name,
      event_name,
      event_date,
      event_time,
      event_timezone,
      event_location,
      location,
      role,
      attend_count,
      not_attend_count,
      not_replied_count,
      mergedQuestions,
      card_envelope_data,
      file,
      upload_type,
      varient,
      isChatRoomCreated,
      upload_own_file,
      upload_own_file_style,
      isResponded,
      user_data
    } =
      !!invitationDetails && Object.keys(invitationDetails || {})?.length > 0
        ? invitationDetails
        : {};
    const card_envelope_id = invitationDetails?.card_envelope_data?._id || "";
    const card_envelope_event_id = invitationDetails?._id;

    return {
      card_envelope_id,
      card_envelope_event_id,
      role,
      event_name,
      isResponded,
      user_data
    };
  }, [invitationDetails]);

  const OpenEventActionMenu = Boolean(isOpenEventActionMenus);
  const eventActionMenuHandlerClose = () => {
    setIsOpenEventActionMenus(null);
  };
  const eventActionMenuHandlerOpen = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    setIsOpenEventActionMenus(event.currentTarget);
  };

  const coHostModalHandler = () =>
    setIsAddCoHostModalOpen(!isAddCoHostModalOpen);

  const editEventHandler = (isClose: any) => {
    setIsEditEventModalOpen(!isEditEventModalOpen);
    console.log("isClose-----------------------", isClose);

    if (isClose) {
      setUserGivenFormData({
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
      setErrMsg({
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
      setUserGivenAddress("");
      setUserSelectedAddress("");
    }
  };
  const handelAddContactModal = (_type: string) => setModalActionType(_type);
  const modalOpenHandler = () => {
    setIsModalOpen(!isModalOpen);
    setModalActionType("");
    eventActionMenuHandlerClose();
  };
  const cancelEventModalHandler = () => {
    setIsCancelModalOpen(!isCancelModalOpen);
    eventActionMenuHandlerClose();
  };

  const cancelEventHAndler = () => {
    cancelInvitation(
      { card_envelope_event_id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: [GET_BOOKING_INVITATION_CARD_DETAILS]
          });
          setIsCancelModalOpen(false);
        }
      }
    );
  };

  const renderModalActionSection = useMemo(() => {
    if (modalActionType) {
      switch (modalActionType) {
        case "address-book":
          return (
            <AddGuestLaterFromAddressBook
              modalHandler={modalOpenHandler}
              card_envelope_id={card_envelope_id}
              hostEmail={user_data?.email || ""}
            />
          );
        // case "paste-json":
        //   return (
        //     <Box className="secheadingModal">
        //       <Typography variant="h2" className="HeadingModalHd">
        //         Add Contacts
        //       </Typography>
        //       <Box className="data_blk">
        //         <AddContactFromJson modalHandler={modalOpenHandler}  hostEmail={'tim.david@yopmail.com'}/>
        //       </Box>
        //     </Box>
        //   );
        case "upload-csv":
          return (
            <Box className="secheadingModal">
              <Typography variant="h2" className="HeadingModalHd">
                Add Contacts
              </Typography>
              <Box className="data_blk">
                <AddGuestLaterFromCsv
                  modalHandler={modalOpenHandler}
                  card_envelope_id={card_envelope_id}
                  hostEmail={user_data?.email || ""}
                />
              </Box>
            </Box>
          );
        case "paste-string":
          return (
            <Box className="secheadingModal">
              <Typography variant="h2" className="HeadingModalHd">
                Add Contacts
              </Typography>
              <Box className="data_blk">
                <AddGuestLaterFromString
                  modalHandler={modalOpenHandler}
                  card_envelope_id={card_envelope_id}
                  hostEmail={user_data?.email || ""}
                />
              </Box>
            </Box>
          );
        default:
          return <Box />;
      }
    } else {
      return <Box />;
    }
  }, [modalActionType, modalOpenHandler, card_envelope_id, user_data]);

  const renderEventTimeRelatedErrMsg = useMemo(() => {
    const { event_time, event_timezone } = errMsg || {};
    if (!`${event_time}` && !event_timezone) {
      return "Please select even time and time type";
    } else if (!`${event_time}` || !event_timezone) {
      return !`${event_time}`
        ? "Please select even time"
        : !event_timezone
        ? "Please select time type"
        : "";
    } else {
      return "";
    }
  }, [errMsg]);

  const isUpdateButtonDisable = useMemo(() => {
    const {
      event_name,
      event_date,
      event_time,
      event_timezone,
      event_location,
      host_name,
      host_phone,
      notes,
      co_hosts
    } = userGivenFormData || {};

    const {
      event_name: USER_SAVED_event_name,
      event_date: USER_SAVED_event_date,
      event_time: USER_SAVED_event_time,
      event_timezone: USER_SAVED_event_timezone,
      event_location: USER_SAVED_event_location,
      host_name: USER_SAVED_host_name,
      host_phone: USER_SAVED_host_phone,
      notes: USER_SAVED_notes
    } = invitationDetails || {};

    let isAnyMandetoryGivenDataAreEmpty = false;
    let isAnyCohostAdded = false;
    let isAnyFieldGetsupdated = false;

    const {
      event_name: event_name_err,
      event_date: event_date_err,
      event_time: event_time_err,
      event_timezone: event_timezone_err,
      event_location: event_location_err,
      host_name: host_name_err,
      lat: lat_err,
      long: long_err
    } = errMsg || {};
    if (
      !!event_name_err &&
      !!event_date_err &&
      !!`${event_time_err}` &&
      !!event_timezone_err &&
      !!event_location_err &&
      !!host_name_err &&
      // !!host_phone &&
      !!lat_err &&
      !!long_err
    ) {
      isAnyMandetoryGivenDataAreEmpty = false;
    } else {
      isAnyMandetoryGivenDataAreEmpty = true;
    }
    if (co_hosts && co_hosts?.length > 0) {
      isAnyCohostAdded = true;
    } else {
      isAnyCohostAdded = false;
    }

    if (
      event_name == USER_SAVED_event_name &&
      event_date == USER_SAVED_event_date &&
      event_time == USER_SAVED_event_time &&
      event_timezone == USER_SAVED_event_timezone &&
      event_location == USER_SAVED_event_location &&
      host_name == USER_SAVED_host_name &&
      host_phone == USER_SAVED_host_phone &&
      notes == USER_SAVED_notes
    ) {
      isAnyFieldGetsupdated = false;
    } else {
      isAnyFieldGetsupdated = true;
    }

    return isAnyMandetoryGivenDataAreEmpty
      ? true
      : isAnyFieldGetsupdated
      ? false
      : isAnyCohostAdded
      ? false
      : true;
    // (isAnyMandetoryGivenDataAreEmpty
    //   ? isAnyMandetoryGivenDataAreEmpty
    //   : isAnyCohostAdded
    //   ? false
    //   : isAnyMandetoryGivenDataAreEmpty) ||
    // (event_name == USER_SAVED_event_name &&
    //   event_date == USER_SAVED_event_date &&
    //   event_time == USER_SAVED_event_time &&
    //   event_timezone == USER_SAVED_event_timezone &&
    //   event_location == USER_SAVED_event_location &&
    //   host_name == USER_SAVED_host_name &&
    //   host_phone == USER_SAVED_host_phone &&
    //   notes == USER_SAVED_notes)
  }, [userGivenFormData, invitationDetails, errMsg]);

  console.log("isUpdateButtonDisable", isUpdateButtonDisable);

  const getUserGivenData = useCallback(
    (_key: string, _value: any) => {
      setUserGivenFormData({ ...userGivenFormData, [_key]: _value });
      setErrMsg({ ...errMsg, [_key]: _value });
    },
    [errMsg, userGivenFormData]
  );

  const getUserGivenAddress = (_address: any) => {
    setUserGivenAddress(_address);
    setUserSelectedAddress("");
    getUserGivenLocationDetails({
      long: "",
      lat: "",
      event_location: ""
    });
  };

  const getUserGivenLocationDetails = useCallback(
    (_locationData: any) => {
      setUserGivenFormData({ ...userGivenFormData, ..._locationData });
      setErrMsg({ ...errMsg, ..._locationData });
    },
    [errMsg, userGivenFormData]
  );

  const userSelectedAddressHandler = (_selectedAddress: string) => {
    setUserSelectedAddress(_selectedAddress);
    setUserGivenAddress("");
  };

  const updateEventDetailsHandler = () => {
    console.log("cohost-------------------------", userGivenFormData?.co_hosts);

    if (
      !!userGivenFormData?.co_hosts &&
      userGivenFormData?.co_hosts?.length > 0
    ) {
      updateCohost(
        {
          card_envelope_id,
          co_hosts_arr: userGivenFormData?.co_hosts?.map((_cohost: any) => ({
            ..._cohost,
            number: ""
          }))
        },
        {
          onSuccess: () => {
            const {
              event_name,
              event_date,
              event_time,
              event_timezone,
              event_location,
              host_name,
              host_phone,
              notes,
              lat,
              long
            } = userGivenFormData || {};
            updateEventDetails(
              {
                card_envelope_event_id,
                event_name,
                event_date,
                event_time,
                event_timezone,
                event_location,
                host_name,
                host_phone,
                notes,
                lat,
                long,
                event_update_type: "after_booking"
              },
              {
                onSuccess: () => {
                  queryClient.invalidateQueries({
                    queryKey: [GET_BOOKING_INVITATION_CARD_DETAILS]
                  });
                  queryClient.invalidateQueries({
                    queryKey: [GET_BOOKING_INVITATION_CARD_ATTENDEES_LIST]
                  });
                  editEventHandler(true);
                },
                onError: (error: any) => {
                  toast.error(error?.response?.data?.message || "");
                }
              }
            );
          },
          onError: (error: any) => {
            toast.error(error?.response?.data?.message || "");
          }
        }
      );
    } else {
      const {
        event_name,
        event_date,
        event_time,
        event_timezone,
        event_location,
        host_name,
        host_phone,
        notes,
        lat,
        long
      } = userGivenFormData || {};
      updateEventDetails(
        {
          card_envelope_event_id,
          event_name,
          event_date,
          event_time,
          event_timezone,
          event_location,
          host_name,
          host_phone,
          notes,
          lat,
          long,
          event_update_type: "after_booking"
        },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({
              queryKey: [GET_BOOKING_INVITATION_CARD_DETAILS]
            });
            queryClient.invalidateQueries({
              queryKey: [GET_BOOKING_INVITATION_CARD_ATTENDEES_LIST]
            });
            editEventHandler(true);
          },
          onError: (error: any) => {
            toast.error(error?.response?.data?.message || "");
          }
        }
      );
    }

    // const {
    //   event_name,
    //   event_date,
    //   event_time,
    //   event_timezone,
    //   event_location,
    //   host_name,
    //   host_phone,
    //   notes,
    //   lat,
    //   long
    // } = userGivenFormData || {};
    // updateEventDetails(
    //   {
    //     card_envelope_event_id,
    //     event_name,
    //     event_date,
    //     event_time,
    //     event_timezone,
    //     event_location,
    //     host_name,
    //     host_phone,
    //     notes,
    //     want_to_add_co_host: false,
    //     co_hosts_arr: [],
    //     lat,
    //     long
    //   },
    //   {
    //     onSuccess: () => {
    //       queryClient.invalidateQueries({
    //         queryKey: [GET_BOOKING_INVITATION_CARD_DETAILS]
    //       });
    //       editEventHandler(true);
    //     },
    //     onError: (error: any) => {
    //       toast.error(error?.response?.data?.message || "");
    //     }
    //   }
    // );
  };

  const closeModalHandler = () => {
    coHostModalHandler();
    setSelecetedCoHost(null);
    reset();
  };
  const getUserSelectedCoHost = (_selectedCoHost: any) => {
    const { name, email } = _selectedCoHost || {};
    setSelecetedCoHost(_selectedCoHost);
    setValue("name", name);
    setValue("email", email);
    coHostModalHandler();
  };

  const onAddCoHostHandler = (data: Inputs) => {
    const { email, name } = data || {};
    if (email && name) {
      if (
        !selecetedCoHost &&
        userGivenFormData?.co_hosts &&
        userGivenFormData?.co_hosts?.length > 0 &&
        JSON.stringify(userGivenFormData?.co_hosts).includes(email)
      ) {
        toast.error("this email is already existed");
        return false;
      }
      let updatedCoHostList: any = [];
      if (!!selecetedCoHost) {
        // updatedCoHostList = userGivenFormData?.co_hosts?.map((_coHost: any) => {
        //   if (JSON.stringify(_coHost) == JSON.stringify(selecetedCoHost)) {
        //     return data;
        //   } else {
        //     return _coHost;
        //   }
        // });
        console.log(
          "updatedCoHostList-------------------------------",
          name,
          email,
          userGivenFormData?.co_hosts,
          userGivenFormData?.co_hosts?.filter(
            (_coHost: any) => _coHost?.name != name && _coHost?.email != email
          )
        );

        const { email: userSelectedEmail, name: userSelectedName } =
          selecetedCoHost || {};
        updatedCoHostList = userGivenFormData?.co_hosts?.map((_coHost: any) =>
          _coHost?.name == userSelectedName &&
          _coHost?.email == userSelectedEmail
            ? { name, email }
            : _coHost
        );
      } else {
        updatedCoHostList = [
          ...(userGivenFormData?.co_hosts || []),
          { email, name }
        ];
      }

      console.log(
        "updatedCoHostList-------------------------------",
        updatedCoHostList
      );

      getUserGivenData("co_hosts", updatedCoHostList);
      coHostModalHandler();
      reset();
      setSelecetedCoHost(null);

      console.log(
        "_dataaaaaaaaaaaaaaaaaa-------------------",
        updatedCoHostList,
        data,
        userGivenFormData?.co_hosts
      );
    }
  };

  const deleteCoHostHandler = (_selectedCoHost: any) => {
    const { _id, name, email }: any = _selectedCoHost || {};
    const updatedCoHostList = userGivenFormData?.co_hosts?.filter(
      (_coHost: any) => name != _coHost?.name && email != _coHost?.email
    );
    getUserGivenData("co_hosts", updatedCoHostList);
  };

  const { isEditUpdateEventButton, recipientId, recipientEmail } =
    useMemo(() => {
      const { _id, email } = recipientDetails || {};
      if (["Co-host", "Host"].includes(role)) {
        return {
          isEditUpdateEventButton: true,
          recipientId: _id,
          recipientEmail: email
        };
      } else {
        if (isResponded == "Not Responded") {
          return {
            isEditUpdateEventButton: false,
            recipientId: _id,
            recipientEmail: email
          };
        } else {
          return {
            isEditUpdateEventButton: true,
            recipientId: _id,
            recipientEmail: email
          };
        }
      }
    }, [role, isResponded, recipientDetails]);

  useEffect(() => {
    if (isEditEventModalOpen) {
      const {
        host_name,
        host_phone,
        notes,
        event_name,
        event_date,
        event_time,
        event_timezone,
        event_location,
        location,
        role,
        attend_count,
        not_attend_count,
        not_replied_count,
        mergedQuestions,
        card_envelope_data,
        file,
        upload_type,
        varient,
        isChatRoomCreated,
        upload_own_file,
        upload_own_file_style
      } =
        !!invitationDetails && Object.keys(invitationDetails || {})?.length > 0
          ? invitationDetails
          : {};
      const [long, lat] = location?.coordinates || [];
      setUserGivenFormData({
        event_name,
        event_date,
        event_time,
        event_timezone,
        event_location,
        host_name,
        host_phone,
        notes,
        lat,
        long
      });
      setErrMsg({
        event_name,
        event_date,
        event_time,
        event_timezone,
        event_location,
        host_name,
        host_phone,
        notes,
        lat,
        long
      });
    }
  }, [invitationDetails, isEditEventModalOpen]);

  useEffect(() => {
    const { lat, lng } = latLongDetails || {};
    if (!!userSelectedAddress && !!lat && !!lng) {
      getUserGivenLocationDetails({
        long: lng,
        lat,
        event_location: userSelectedAddress
      });
    }
  }, [isSuccess, isError, latLongDetails]);

  useEffect(() => {
    const { event_location } = userGivenFormData || {};
    if (!!event_location && event_location != userSelectedAddress) {
      setUserGivenAddress(event_location);
    }
  }, [userGivenFormData]);

  console.log(
    "###invitationDetails----------------------------------------",
    invitationDetails
  );

  return (
    <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }}>
      {/* <Button
        className="detailsInfoBtn"
        id="basic-button"
        aria-controls={isOpenEventActionMenus ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={isOpenEventActionMenus ? "true" : undefined}
        onClick={eventActionMenuHandlerOpen}
      >
        <HamburgerIcon />
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={isOpenEventActionMenus}
        open={OpenEventActionMenu}
        onClose={eventActionMenuHandlerClose}
        MenuListProps={{
          "aria-labelledby": "basic-button"
        }}
        className="menuListedEditBtn"
      >
        <MenuItem onClick={modalOpenHandler}>
          <i className="iconSecMn">
            <AddGuestIcon IconWidth="16" IconHeight="16" IconColor="#001919" />
          </i>{" "}
          Add Guest
        </MenuItem>
        <MenuItem onClick={cancelEventModalHandler}>
          <i className="iconSecMn">
            <CloseIcon3 />
          </i>{" "}
          Cancel Event
        </MenuItem>
      </Menu> */}
      <Stack
        direction="row"
        justifyContent="flex-end"
        alignItems="center"
        gap="20px"
        width="100%"
        className="eventsDetailsbutton"
      >
        {/* {isEditUpdateEventButton && ( */}
        <CustomButtonPrimary
          variant="outlined"
          color="primary"
          onClick={
            () =>
              ["Co-host", "Host"].includes(role)
                ? editEventHandler(false)
                : router.push(
                    `${process.env.NEXTAUTH_URL}/card/invitation/6HDuTsfY6w${card_envelope_id}JYBIOlqJaI-recipientId=${recipientId}-recipientEmail=${recipientEmail}`
                  )
            // () => {
            //   alert('hiiii')
            //     router.push(
            //       `${process.env.NEXTAUTH_URL}/card/invitation/''${card_envelope_id}''-recipientId=${userData?._id}`
            //     );
            //   }
          }
          buttonType="small"
          sx={{ minWidth: "40px!important", height: "40px" }}
        >
          <i
            className="iconSecMn"
            style={{
              marginRight: "10px",
              display: "flex",
              alignItems: "center"
            }}
          >
            <EditPenIcon
              IconWidth="16"
              IconHeight="16"
              IconColor="currentColor"
            />
          </i>
          <Typography color="currentcolor">
            {["Co-host", "Host"].includes(role)
              ? "Edit Event"
              : isEditUpdateEventButton
              ? "Update Response"
              : "Give Response"}
          </Typography>
        </CustomButtonPrimary>
        {/* )} */}
        {["Co-host", "Host"].includes(role) && (
          <>
            <CustomButtonPrimary
              variant="outlined"
              color="primary"
              onClick={modalOpenHandler}
              buttonType="small"
              sx={{ minWidth: "40px!important", height: "40px" }}
            >
              <i
                className="iconSecMn"
                style={{
                  marginRight: "10px",
                  display: "flex",
                  alignItems: "center"
                }}
              >
                <AddGuestIcon
                  IconWidth="16"
                  IconHeight="16"
                  IconColor="currentColor"
                />
              </i>
              <Typography color="currentcolor">Add Guest</Typography>
            </CustomButtonPrimary>
            <CustomButtonPrimary
              variant="outlined"
              color="error"
              onClick={cancelEventModalHandler}
              buttonType="small"
              sx={{ minWidth: "40px!important", height: "40px" }}
            >
              <i
                className="iconSecMn"
                style={{
                  marginRight: "10px",
                  display: "flex",
                  alignItems: "center"
                }}
              >
                <CloseIcon3
                  IconWidth="16"
                  IconHeight="16"
                  IconColor="currentColor"
                />
              </i>
              <Typography color="currentcolor">Cancel Event</Typography>
            </CustomButtonPrimary>
          </>
        )}
      </Stack>
      <MuiModalWrapper
        open={isModalOpen}
        onClose={() => modalOpenHandler()}
        title=""
        isClose
        className="cmnModalStyled cmnwithCloseModal importContact importContactAddress"
      >
        <ViewDataModal>
          {modalActionType ? (
            renderModalActionSection
          ) : (
            <>
              <ManualAddGuestLater
                modalHandler={modalOpenHandler}
                card_envelope_id={card_envelope_id}
                hostEmail={user_data?.email || ""}
              />

              <Box className="orglobal">
                <Typography variant="caption">Or</Typography>
              </Box>
              <Button
                startIcon={<PasteIcon />}
                className="shadow-primary paste-list pastedLink"
                fullWidth
                // onClick={() => handelAddContactModal("paste-json")}
                onClick={() => handelAddContactModal("paste-string")}
              >
                Paste a List
              </Button>
              <GridColBox>
                <Grid container spacing={1.5}>
                  <Grid item xs={6}>
                    <Button
                      className="square-paper paperSecAddress sqrBtnStyld shadow-primary"
                      onClick={() => handelAddContactModal("address-book")}
                    >
                      <Box className="sqrPaperInner">
                        <i>
                          <UserBookIcon />
                        </i>
                        <Typography variant="body1">
                          Search From Address Book
                        </Typography>
                      </Box>
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
                    <Stack
                      alignItems="center"
                      justifyContent="center"
                      className="square-paper paperSecAddress shadow-primary"
                    >
                      <Box
                        className="sqrPaperInner"
                        onClick={() => handelAddContactModal("upload-csv")}
                      >
                        {/* <input type="file" hidden id="customUpload" /> */}
                        <label htmlFor="customUpload" className="upload-label">
                          <i>
                            <FileUploadIcon />
                          </i>
                          <Typography variant="body1">
                            Upload CSV/XLS File
                          </Typography>
                        </label>
                      </Box>
                    </Stack>
                  </Grid>
                </Grid>
              </GridColBox>
            </>
          )}
        </ViewDataModal>
      </MuiModalWrapper>
      <MuiModalWrapper
        open={isCancelModalOpen}
        onClose={() => cancelEventModalHandler()}
        title=""
        isClose
        className="cmnModalStyled cmnwithCloseModal importContact viewDataModal"
      >
        <BtoBModalWrap className="greetingSent top">
          <Box className="greetingsSentIcon">
            <Image
              src={assest?.crossIconRed}
              width={80}
              height={80}
              alt="no image"
            />
          </Box>
          <Box className="greetingsSentTxt">
            <Typography variant="h2" className="greetingsSentHead">
              Cancel Event
            </Typography>
            <Typography className="greetingsSentPara">
              Are you sure to cacel this event?
            </Typography>
          </Box>
          <Stack
            direction="column"
            alignItems="center"
            className="Btn_Stack gapmarginTop"
          >
            {!isPending ? (
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                onClick={cancelEventHAndler}
                fullWidth
                type="submit"
                disableRipple
              >
                Ok
              </CustomButtonPrimary>
            ) : (
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                fullWidth
                disableRipple
              >
                <BtnLoader btnText="Loading..." />
              </CustomButtonPrimary>
            )}

            <CustomButtonPrimary
              variant="text"
              color="primary"
              fullWidth
              onClick={cancelEventModalHandler}
              disableRipple
            >
              Cancel
            </CustomButtonPrimary>
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper>

      {/* EDIT EVENT MODAL ACTION */}
      <MuiModalWrapper
        open={isEditEventModalOpen}
        onClose={() => editEventHandler(true)}
        title=""
        isClose
        className="cmnModalStyled cmnwithCloseModal importContact viewDataModal"
      >
        <BtoBModalWrap className="greetingSent top">
          <EventDetailsWrapper className="eventDetailsWrppr">
            <Typography variant="h4" className="eventHead" textAlign="center">
              Event Details
            </Typography>
            <Box className="eventDetailsInnr">
              <Box className="cmnBackBox eventListedBox">
                <Grid container spacing={2.2}>
                  <Grid item lg={12} xs={12}>
                    <Box className="eventlistedInput">
                      <InputFieldCommon
                        value={userGivenFormData?.event_name || ""}
                        placeholder="Your event title"
                        isHeading
                        headingText="Event Name"
                        onChange={(e) =>
                          getUserGivenData("event_name", e.target.value)
                        }
                      />
                      {errMsg?.event_name == "" && (
                        <span className="errMsg">
                          Please enter the event name
                        </span>
                      )}
                    </Box>
                  </Grid>

                  <Grid item lg={12} xs={12}>
                    <Box className="eventlistedInput">
                      <Datepickersection
                        laleblName="Event Date"
                        CalendarPropsIcon={CalendarIconNew}
                        label="Your event date"
                        value={dayjs(
                          userGivenFormData?.event_date.split("T")[0]
                        )}
                        // value={dayjs('2025-04-30')}
                        getSelecteDate={(_date: string) => {
                          getUserGivenData(
                            "event_date",
                            moment
                              .tz(
                                _date,
                                Intl.DateTimeFormat().resolvedOptions().timeZone
                              )
                              .format("YYYY-MM-DD")
                          );
                        }}
                      />
                      {errMsg?.event_date == "" && (
                        <span className="errMsg">
                          Please enter the event date
                        </span>
                      )}
                    </Box>
                  </Grid>

                  <Grid item lg={12} xs={12}>
                    <Box className="Input_heading">
                      <Typography variant="body1">Event Time</Typography>
                    </Box>

                    <Grid container spacing={2.2}>
                      <Grid item lg={6} xs={12}>
                        <Box className="eventSelectEditr">
                          <CustomSelect
                            initialValue={
                              timeList[userGivenFormData?.event_time].label ||
                              "Select time"
                            }
                          >
                            {timeList.map((data, index) => (
                              <MenuItem
                                value={data.value}
                                key={`timlist_${index + 1}`}
                                onClick={() =>
                                  getUserGivenData("event_time", data.value)
                                }
                              >
                                {data.label}
                              </MenuItem>
                            ))}
                          </CustomSelect>
                        </Box>
                      </Grid>

                      <Grid item lg={6} xs={12}>
                        <Box className="eventSelectEditr">
                          <CustomSelect
                            initialValue={
                              userGivenFormData?.event_timezone ||
                              "Select time type"
                            }
                          >
                            {timeType.map((data: any, index: any) => (
                              <MenuItem
                                value={data.value}
                                key={`timtype_${index + 1}`}
                                onClick={() =>
                                  getUserGivenData("event_timezone", data.value)
                                }
                              >
                                {data.value}
                              </MenuItem>
                            ))}
                          </CustomSelect>
                        </Box>
                      </Grid>
                    </Grid>
                    {!!renderEventTimeRelatedErrMsg && (
                      <span className="errMsg">
                        {renderEventTimeRelatedErrMsg}
                      </span>
                    )}
                  </Grid>

                  <Grid item lg={12} xs={12}>
                    <Box className="eventlistedInput">
                      <InputFieldCommon
                        value={userSelectedAddress || userGivenAddress}
                        placeholder="Your event location"
                        isHeading
                        headingText="Event Location"
                        adorMentIcon={<Location />}
                        onChange={(e) => getUserGivenAddress(e.target.value)}
                      />
                      {!!debounceValue &&
                        debounceValue != userGivenFormData?.event_location && (
                          <Box className="dropdown">
                            <List>
                              {!isLoading ? (
                                !!addressList && addressList?.length > 0 ? (
                                  addressList?.map((_address: any) => (
                                    <ListItem
                                      disablePadding
                                      onClick={() =>
                                        userSelectedAddressHandler(
                                          _address?.description || ""
                                        )
                                      }
                                    >
                                      <ListItemButton>
                                        <ListItemIcon>
                                          <Location />
                                        </ListItemIcon>
                                        <ListItemText
                                          primary={_address?.description || ""}
                                        />
                                      </ListItemButton>
                                    </ListItem>
                                  ))
                                ) : (
                                  <ListItem disablePadding>
                                    <ListItemButton>
                                      <ListItemText
                                        primary={
                                          "No match found in the United States."
                                        }
                                      />
                                    </ListItemButton>
                                  </ListItem>
                                )
                              ) : (
                                [1, 2, 3, 4].map((_sk) => (
                                  <ListItem disablePadding key={_sk}>
                                    <ListItemButton>
                                      <ListItemIcon>
                                        <Skeleton
                                          variant="circular"
                                          width={20}
                                          height={20}
                                        />
                                      </ListItemIcon>
                                      <Skeleton variant="text" width={275} />
                                    </ListItemButton>
                                  </ListItem>
                                ))
                              )}
                            </List>
                          </Box>
                        )}
                      {errMsg?.event_location == "" && (
                        <span className="errMsg">
                          Please enter the location
                        </span>
                      )}
                    </Box>
                  </Grid>

                  <Grid item lg={12} xs={12}>
                    <Box className="eventlistedInput">
                      <InputFieldCommon
                        value={userGivenFormData?.host_name || ""}
                        placeholder="Enter host name"
                        isHeading
                        headingText="Host Name"
                        // adorMentIcon={<Location />}
                        onChange={(e) =>
                          getUserGivenData("host_name", e.target.value)
                        }
                      />
                      {errMsg?.host_name == "" && (
                        <span className="errMsg">
                          Please enter the host name
                        </span>
                      )}
                    </Box>
                  </Grid>

                  <Grid item lg={12} xs={12}>
                    <Box className="eventlistedInput">
                      <InputFieldCommon
                        value={userGivenFormData?.host_phone || ""}
                        placeholder="Enter host phone number"
                        isHeading
                        headingText="Phone Number"
                        adorMentIcon={<PhoneIcon />}
                        onChange={(e: any) =>
                          e.target.value?.length <= 15 &&
                          getUserGivenData("host_phone", e.target.value)
                        }
                        onKeyPress={handleKeyPress}
                        onPaste={handlePhonePaste}
                        // maxLength={10}
                      />
                    </Box>
                  </Grid>

                  <Grid item lg={12} xs={12}>
                    <Box className="eventlistedInput textarea small">
                      <InputFieldCommon
                        placeholder="Enter additional notes"
                        multiline
                        isHeading
                        headingText="Additional Notes"
                        onChange={(e) =>
                          getUserGivenData("notes", e.target.value)
                        }
                      />
                    </Box>
                  </Grid>

                  <Grid item xs={12}>
                    <InvitaionEventStyled>
                      <Box className="cmnBackBox eventCoHost">
                        <Box className="eventCoHostTop">
                          <Typography variant="h4" className="eventHeadDtl">
                            Do you want to add Co-host?
                          </Typography>
                          <CustomButtonPrimary
                            variant="contained"
                            color="primary"
                            className="addCustmBtn"
                            onClick={coHostModalHandler}
                          >
                            {userGivenFormData?.co_hosts?.length > 0
                              ? "Add more"
                              : "Add"}
                          </CustomButtonPrimary>
                        </Box>

                        {!!userGivenFormData?.co_hosts &&
                          userGivenFormData?.co_hosts?.length > 0 &&
                          userGivenFormData?.co_hosts?.map((_coHost: any) => (
                            <Box className="eventCoHostBtm">
                              <Box className="eventlistedInput boldInput">
                                <InputFieldCommon
                                  disabled
                                  className="disabledButton"
                                  value={_coHost?.name}
                                  placeholder="Co-host name here"
                                  adorMentIcon={
                                    <Box className="editDeleteBtn">
                                      <List>
                                        <ListItem>
                                          <Button
                                            onClick={() =>
                                              getUserSelectedCoHost(_coHost)
                                            }
                                          >
                                            <EditPenIcon />
                                          </Button>
                                        </ListItem>
                                        <ListItem>
                                          <Button
                                            onClick={() =>
                                              deleteCoHostHandler(_coHost)
                                            }
                                          >
                                            <TrashIcon />
                                          </Button>
                                        </ListItem>
                                      </List>
                                    </Box>
                                  }
                                />
                              </Box>
                            </Box>
                          ))}
                      </Box>
                    </InvitaionEventStyled>
                  </Grid>

                  <Grid item xs={12}>
                    <Stack
                      direction="row"
                      spacing={2}
                      className="stackeventNotes"
                    >
                      <CustomButtonPrimary
                        variant="outlined"
                        color="primary"
                        fullWidth
                        onClick={() => editEventHandler(true)}
                      >
                        Cancel
                      </CustomButtonPrimary>
                      <CustomButtonPrimary
                        variant="contained"
                        color="primary"
                        fullWidth
                        disabled={isUpdateButtonDisable}
                        onClick={updateEventDetailsHandler}
                      >
                        Update
                      </CustomButtonPrimary>
                    </Stack>
                  </Grid>
                </Grid>
              </Box>
            </Box>
          </EventDetailsWrapper>
        </BtoBModalWrap>
      </MuiModalWrapper>

      {/* Add Co-Host */}
      <MuiModalWrapper
        open={isAddCoHostModalOpen}
        onClose={closeModalHandler}
        className="cmnModalStyled paddingBtmLow"
      >
        <BtoBModalWrap>
          <form onSubmit={handleSubmit(onAddCoHostHandler)}>
            <Box className="secheadingModal">
              <Typography variant="h2" className="HeadingModalHd">
                {!!selecetedCoHost ? "Edit" : "Add"} Co-Host
              </Typography>
              <Typography variant="body1">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
                commodo at sit mi sed gravida et imperdiet
              </Typography>
            </Box>
            <Grid container spacing={2.5} className="editProfile">
              <Grid item xs={12} className="editProfileInput">
                <InputFieldCommon
                  placeholder="Enter name"
                  isHeading
                  headingText="Name*"
                  className="cmnPadding"
                  adorMentIcon={<ManIcon />}
                  {...register("name")}
                />
                {!!errors && !!errors?.name?.message && (
                  <span className="errMsg">{errors?.name?.message}</span>
                )}
              </Grid>
              <Grid item xs={12} className="editProfileInput">
                <InputFieldCommon
                  placeholder="Enter email address"
                  isHeading
                  headingText="Email Address *"
                  className="cmnPadding"
                  adorMentIcon={<EmailIcon />}
                  {...register("email")}
                />
                {!!errors && !!errors?.email?.message && (
                  <span className="errMsg">{errors?.email?.message}</span>
                )}
              </Grid>
            </Grid>
            <Stack
              direction="column"
              alignItems="center"
              className="Btn_Stack cmnMargin"
            >
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                fullWidth
                type="submit"
              >
                {`${!!selecetedCoHost ? "Update" : "Add"} Co-Host`}
              </CustomButtonPrimary>
              <CustomButtonPrimary
                variant="text"
                color="primary"
                fullWidth
                onClick={closeModalHandler}
              >
                Cancel
              </CustomButtonPrimary>
            </Stack>
          </form>
        </BtoBModalWrap>
      </MuiModalWrapper>
    </ListItem>
  );
};

export default memo(InvitationalEventActionHandler);
