import {
  useGetLatLongOfAddress,
  useGoogleLocDetails
} from "@/hooks/react-query/react-hooks/googleApis.hooks";
import {
  useEditRecipient,
  useRemoveRecipient
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { useDebounce } from "@/hooks/utils/useDebounce";
import validationText from "@/json/messages/validationText";
import { handleKeyPress, handlePhonePaste } from "@/lib/functions/_helpers.lib";
import { emailRegex } from "@/lib/regex";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import Datepickersection from "@/ui/Datepicker/Datepickersection";
import CustomSelect from "@/ui/Filter/CustomSelect";
import CalendarIconNew from "@/ui/Icons/CalendarIconNew";
import EditPenIcon from "@/ui/Icons/EditPenIcon";
import EmailIcon from "@/ui/Icons/EmailIcon";
import Location from "@/ui/Icons/Location";
import ManIcon from "@/ui/Icons/ManIcon";
import PhoneIcon from "@/ui/Icons/PhoneIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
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
  Typography,
  styled
} from "@mui/material";
import dayjs from "dayjs";
import moment from "moment-timezone";
import { memo, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as yup from "yup";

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
`;

const EventDetailsRightSection = ({
  getUserGivenLocationDetails,
  getUserGivenData,
  userGivenFormData = {},
  errMsg = {}
}: any) => {
  const [isAddCoHostModalOpen, setIsAddCoHostModalOpen] = useState(false);
  const [selecetedCoHost, setSelecetedCoHost] = useState<any>(null);
  const [userGivenAddress, setUserGivenAddress] = useState("");
  const [userSelectedAddress, setUserSelectedAddress] = useState("");
  const debounceValue = useDebounce(userGivenAddress, 500);

  const { data: addressList, isLoading } = useGoogleLocDetails(debounceValue);
  const {
    data: latLongDetails,
    isSuccess,
    isError
  } = useGetLatLongOfAddress(userSelectedAddress);
  const { mutate: editRecipient, isPending } = useEditRecipient();
  const { mutate: removeRecipient, isPending: removeRecipentLoader } =
    useRemoveRecipient();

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

  const coHostModalHandler = () =>
    setIsAddCoHostModalOpen(!isAddCoHostModalOpen);

  const getUserGivenAddress = (_address: any) => {
    setUserGivenAddress(_address);
    setUserSelectedAddress("");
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
      if (selecetedCoHost) {
        // updatedCoHostList = userGivenFormData?.co_hosts?.map((_coHost: any) => {
        //   if (JSON.stringify(_coHost) == JSON.stringify(selecetedCoHost)) {
        //     return data;
        //   } else {
        //     return _coHost;
        //   }
        // });

        const { name, email } = data;
        const { _id } = selecetedCoHost || {};
        if (_id) {
          const editPayload = {
            recipient_id: _id,
            name,
            email
          };
          editRecipient(editPayload, {
            onSuccess: (response: any) => {
              // console.log(
              //   "response---------------",
              //   userGivenFormData?.co_hosts,
              //   userGivenFormData?.co_hosts?.map((_coHost: any) =>
              //     _coHost?._id == response?.data?.data?._id
              //       ? { ..._coHost, name, email }
              //       : _coHost
              //   )
              // );
              // return false

              updatedCoHostList = userGivenFormData?.co_hosts?.map(
                (_coHost: any) =>
                  _coHost?._id == response?.data?.data?._id
                    ? { ..._coHost, name, email }
                    : _coHost
              );

              getUserGivenData("co_hosts", updatedCoHostList);
              coHostModalHandler();
              reset();
              setSelecetedCoHost(null);
              return false;
            }
          });
        } else {
          const { email: userSelectedEmail, name: userSelectedName } =
            selecetedCoHost || {};
          updatedCoHostList = userGivenFormData?.co_hosts?.map((_coHost: any) =>
            _coHost?.name == userSelectedName &&
            _coHost?.email == userSelectedEmail
              ? { name, email }
              : _coHost
          );
        }
      } else {
        updatedCoHostList = [
          ...(userGivenFormData?.co_hosts || []),
          { email, name }
        ];
      }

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

  const getUserSelectedCoHost = (_selectedCoHost: any) => {
    const { name, email } = _selectedCoHost || {};
    setSelecetedCoHost(_selectedCoHost);
    setValue("name", name);
    setValue("email", email);
    coHostModalHandler();
  };

  const deleteCoHostHandler = (_selectedCoHost: any) => {
    const { _id, name, email }: any = _selectedCoHost || {};
    if (_id) {
      removeRecipient(
        { recipient_id: _id },
        {
          onSuccess: () => {
            const updatedCoHostList = userGivenFormData?.co_hosts?.filter(
              (_coHost: any) =>
                _coHost?._id
                  ? _coHost?._id != _id
                  : name != _coHost?.name && email != _coHost?.email
            );
            getUserGivenData("co_hosts", updatedCoHostList);
          }
        }
      );
    } else {
      const updatedCoHostList = userGivenFormData?.co_hosts?.filter(
        (_coHost: any) => name != _coHost?.name && email != _coHost?.email
      );
      getUserGivenData("co_hosts", updatedCoHostList);
    }
    // const updatedCoHostList = userGivenFormData?.co_hosts?.filter(
    //   (_coHost: any) =>
    //     JSON.stringify(_coHost) != JSON.stringify(_selectedCoHost)
    // );
    // getUserGivenData("co_hosts", updatedCoHostList);
  };
  const closeModalHandler = () => {
    coHostModalHandler();
    setSelecetedCoHost(null);
    reset();
  };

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

  const userSelectedAddressHandler = (_selectedAddress: string) => {
    setUserSelectedAddress(_selectedAddress);
    setUserGivenAddress("");
  };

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
  console.log("userGivenFormData===============>", userGivenFormData);
  console.log("addresss===============>", latLongDetails);
  console.log("cohost===============>", userGivenFormData?.co_hosts);

  return (
    <>
      <EventDetailsWrapper className="eventDetailsWrppr">
        <Typography variant="h4" className="eventHead">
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
                    <span className="errMsg">Please enter the event name</span>
                  )}
                </Box>
              </Grid>

              <Grid item lg={12} xs={12}>
                <Box className="eventlistedInput">
                  <Datepickersection
                    laleblName="Event Date"
                    CalendarPropsIcon={CalendarIconNew}
                    label="Your event date"
                    value={dayjs(userGivenFormData?.event_date.split("T")[0])}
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
                      // console.log(
                      //   "_date------------------------------",
                      //   moment
                      //     .tz(
                      //       _date,
                      //       Intl.DateTimeFormat().resolvedOptions().timeZone
                      //     )
                      //     .format("YYYY-MM-DD")
                      // );
                    }}
                  />
                  {errMsg?.event_date == "" && (
                    <span className="errMsg">Please enter the event date</span>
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
                  <span className="errMsg">{renderEventTimeRelatedErrMsg}</span>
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
                                  {/* <ListItemIcon>
                                    <Location />
                                  </ListItemIcon> */}
                                  <ListItemText primary="No match found in the United States." />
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
                    <span className="errMsg">Please enter the location</span>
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
                    <span className="errMsg">Please enter the host name</span>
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
                  {/*{errMsg?.host_phone == "" && (
                    <span className="errMsg">
                      Please enter the host's phone number
                    </span>
                  )}*/}
                  {/* {!!errMsg?.host_phone && errMsg?.host_phone?.length > 15 && (
                    <span className="errMsg">
                      Phone number must not exceed 15 digits
                    </span>
                  )} */}
                  {/* {!!errMsg?.host_phone && errMsg?.host_phone?.length < 10 && (
                    <span className="errMsg">
                      Phone number must be at least 10 digits long
                    </span>
                  )}*/}
                </Box>
              </Grid>

              <Grid item lg={12} xs={12}>
                <Box className="eventlistedInput textarea small">
                  <InputFieldCommon
                    value={userGivenFormData?.notes || ""}
                    placeholder="Enter additional notes"
                    multiline
                    isHeading
                    headingText="Additional Notes"
                    onChange={(e) => getUserGivenData("notes", e.target.value)}
                  />
                </Box>
              </Grid>
            </Grid>
          </Box>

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
                {userGivenFormData?.co_hosts?.length > 0 ? "Add more" : "Add"}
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
                                onClick={() => getUserSelectedCoHost(_coHost)}
                              >
                                <EditPenIcon />
                              </Button>
                            </ListItem>
                            <ListItem>
                              <Button
                                onClick={() => deleteCoHostHandler(_coHost)}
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
        </Box>
      </EventDetailsWrapper>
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
                {selecetedCoHost ? "Edit" : "Add"} Co-Host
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
                {`${selecetedCoHost ? "Update" : "Add"} Co-Host`}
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
    </>
  );
};

export default memo(EventDetailsRightSection);
