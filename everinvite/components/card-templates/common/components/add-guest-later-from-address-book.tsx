import {
  useContactList,
  useGroupList
} from "@/hooks/react-query/react-hooks/addressBook.hooks";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { useDebounce } from "@/hooks/utils/useDebounce";
import { AddreddBookDetailsStyled } from "@/styles/StyledComponents/AddressBookDetailsStyled";
import { AddressBookStyled } from "@/styles/StyledComponents/AddressBookStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CustomSelect from "@/ui/Filter/CustomSelect";
import CheckedIcon from "@/ui/Icons/CheckedIcon";
import DownArrowSort from "@/ui/Icons/DownArrowSort";
import SearchIcon from "@/ui/Icons/SearchIcon";
import UncheckedIcon from "@/ui/Icons/UncheckedIcon";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  MenuItem,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography
} from "@mui/material";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useInView } from "react-intersection-observer";
import { useDispatch } from "react-redux";
import { setCardTemplateDetails } from "@/reduxtoolkit/slices/cardTemplateSlice";
import { toast } from "sonner";
import { useAddGuestLater } from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import {
  GET_BOOKING_INVITATION_CARD_ATTENDEES_LIST,
  GET_BOOKING_INVITATION_CARD_DETAILS
} from "@/hooks/react-query/react-key/invitationalCard.keys";
import { useQueryClient } from "@tanstack/react-query";

const AddGuestLaterFromAddressBook = ({
  modalHandler,
  card_envelope_id,
  hostEmail
}: any) => {
  const { ref, inView } = useInView({
    /* Optional options */
    threshold: 0
  });
  const { ref: groupRef, inView: groupInView } = useInView({
    /* Optional options */
    threshold: 0
  });

  const [userSelectedRecipientList, setUserSelectedRecipientList] =
    useState<any>([]);

  const [userSelectedType, setUserSelectedType] = useState("All");
  const [selectedGroup, setSelectedGroup] = useState("All");
  const [selectedContacts, setSelectedContacts] = useState<any>([]);
  const [userSearchedContact, setUserSearchedContact] = useState<any>("");
  const debouncedValue = useDebounce(userSearchedContact, 1000);

  const {
    data: contactList,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetching
  } = useContactList(10, debouncedValue, userSelectedType);

  const {
    data: groupList,
    fetchNextPage: groupFetchNextPage,
    hasNextPage: groupHasNextPage,
    isLoading: groupIsLoading
  } = useGroupList();

  const { mutate: addGuestLater, isPending } = useAddGuestLater();

  const contactListdata = useMemo(() => {
    if (
      !!contactList &&
      !!contactList?.pages &&
      contactList?.pages?.length > 0
    ) {
      return [
        ...contactList?.pages
          ?.map((_cat) => _cat?.data?.data?.docs || [])
          ?.flat()
      ];
    } else {
      return [];
    }
  }, [contactList]);

  // const isAnyContactLeft=

  const groupListdata = useMemo(() => {
    if (!!groupList && !!groupList?.pages && groupList?.pages?.length > 0) {
      return [
        ...groupList?.pages?.map((_cat) => _cat?.data?.data?.docs || [])?.flat()
      ];
    } else {
      return [];
    }
  }, [groupList]);

  const userGivenContactHandler = (_value: string) =>
    setUserSearchedContact(_value);

  const saveContactToRecipientList = (_contact: string) => {
    setUserSelectedRecipientList([...userSelectedRecipientList, _contact]);
    setUserSearchedContact("");
  };
  const deleteContactToRecipientList = (_id: string) => {
    const updatedRecipientList = userSelectedRecipientList?.filter(
      (_contact: any) => _contact?._id != _id
    );
    setUserSelectedRecipientList(updatedRecipientList);
  };

  const selectedContactListHandler = useCallback(
    (checked: boolean, item: any) => {
      const { _id } = item || {};
      if (!!checked) {
        setSelectedContacts([...selectedContacts, _id]);
        saveContactToRecipientList(item);
      } else {
        setSelectedContacts(
          selectedContacts?.filter((_con: string) => _con != _id)
        );
        deleteContactToRecipientList(_id);
      }
    },
    [selectedContacts, userSelectedRecipientList, userSearchedContact]
  );

  const selectAllContactHandler = (_check: boolean) =>
    !!_check
      ? setSelectedContacts(contactListdata?.map((_con) => _con?._id || ""))
      : setSelectedContacts([]);

  const getUserSelectedType = (_id: string, _name: string) => {
    setUserSelectedType(_id);
    setSelectedContacts([]);
    setSelectedGroup(!!_name ? _name : "All");
  };

  useEffect(() => {
    if (inView) {
      fetchNextPage();
    }
  }, [inView]);
  useEffect(() => {
    if (groupInView) {
      groupFetchNextPage();
    }
  }, [groupInView]);

  const queryClient = useQueryClient();
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );

  const userSavedRecipientList = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient.length > 0
    ) {
      return cardTemplateDetails?.recipient;
    } else {
      return [];
    }
  }, [cardTemplateDetails]);

  const checkArrays = (main: any[], second: any[]) => {
    for (let item of second) {
      // Check if an object with the same name, email, and number exists
      const isObjectSimilar = main.some(
        (mainItem) =>
          mainItem.name === item.fullName &&
          mainItem.email === item.email &&
          mainItem.number === item.phone
      );

      // Check if an object with the same email exists
      const isEmailExists = main.some(
        (mainItem) => mainItem.email === item.email
      );

      if (isObjectSimilar) {
        toast.error(`Duplicate object found: ${item.fullName} (${item.email})`);
        return false; // Exit if a duplicate object is found
      }

      if (isEmailExists) {
        toast.error(`Email already exists: ${item.email}`);
        return false; // Exit if an email already exists
      }
    }

    // Return true only if no duplicates or matching emails are found
    return true;
  };

  const addContactsInReciepientListHandler = () => {
    if (hostEmail) {
      const isHostInGuestList = userSelectedRecipientList.some(
        (recipient: any) => recipient?.email === hostEmail
      );

      if (isHostInGuestList) {
        toast.error(
          `You cannot add the host email (${hostEmail}) as a guest for this event. Please use a different email address.`
        );
        return false;
      }
    }
    const isNoDublicateContactExist = checkArrays(
      userSavedRecipientList,
      userSelectedRecipientList
    );
    if (!!isNoDublicateContactExist) {
      const updatedValidData = userSelectedRecipientList.map((_data: any) => ({
        name: _data?.fullName,
        email: _data?.email,
        number: _data?.phone
      }));
      addGuestLater(
        { card_envelope_id, recipients_arr: updatedValidData },
        {
          onSuccess: (response: any) => {
            toast.success(response?.data?.message || "");
            queryClient.invalidateQueries({
              queryKey: [GET_BOOKING_INVITATION_CARD_ATTENDEES_LIST]
            });
            modalHandler();
          },
          onError: (error: any) => {
            toast.error(error?.response?.data?.message || "");
          }
        }
      );
      modalHandler("");
      setUserSelectedRecipientList([]);
    }
  };
  const closeModalCloseHandler = () => {
    modalHandler("");
    setUserSearchedContact("");
    setUserSelectedRecipientList([]);
  };

  return (
    <Box className="secheadingModal">
      <AddressBookStyled>
        <Stack
          className="search_section"
          direction="row"
          alignItems="center"
          flexWrap="wrap"
          spacing={1}
        >
          <Box className="search_group">
            <InputFieldCommon
              value={userSearchedContact}
              placeholder="Search Contact"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon IconWidth="16" IconHeight="16" IconColor="" />
                  </InputAdornment>
                )
              }}
              onChange={(e) => userGivenContactHandler(e.target.value)}
            />
          </Box>
        </Stack>
        <AddreddBookDetailsStyled>
          {!isLoading && (
            <Stack
              className="address_book_details_top new"
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Box className="checkbox_wrap">
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={
                        selectedContacts?.length == contactListdata?.length
                      }
                      disableRipple
                      icon={<UncheckedIcon />}
                      checkedIcon={<CheckedIcon />}
                      onChange={(e) =>
                        selectAllContactHandler(e.target.checked)
                      }
                    />
                  }
                  label="Select All"
                />
              </Box>
              <Box className="select_group groupslct">
                <Typography className="select_text">Group</Typography>
                {groupListdata && groupListdata?.length > 0 && (
                  <CustomSelect
                    initialValue={selectedGroup}
                    MenuProps={{
                      classes: { paper: "custom-menu-paper" } // Add custom class
                    }}
                    value={selectedGroup}
                  >
                    <MenuItem
                      value="All"
                      onClick={() => getUserSelectedType("", "")}
                    >
                      All
                    </MenuItem>
                    {!!groupListdata &&
                      groupListdata?.length > 0 &&
                      groupListdata?.map((_group: any) => (
                        <MenuItem
                          value={`${_group?.name || ""}`}
                          onClick={() =>
                            getUserSelectedType(
                              _group?._id,
                              `${_group?.name || ""}`
                            )
                          }
                        >
                          {_group?.name || ""}
                        </MenuItem>
                      ))}
                    {!!(groupIsLoading || groupHasNextPage) &&
                      [1, 2, 3, 4, 5].map((_i) => (
                        <MenuItem key={_i} ref={groupRef}>
                          <Skeleton variant="text" width={"100px"} />
                        </MenuItem>
                      ))}
                  </CustomSelect>
                )}
              </Box>
            </Stack>
          )}
          <Box className="address_table_wrap newtbl scrollableY">
            <TableContainer>
              <Table aria-label="simple table">
                <TableBody>
                  {!!contactListdata &&
                    contactListdata?.length > 0 &&
                    contactListdata?.map((item, index) => (
                      <TableRow key={`table_${index + 1}`}>
                        <TableCell className="select_td">
                          <FormControlLabel
                            control={
                              <Checkbox
                                disableRipple
                                checked={selectedContacts.includes(item?._id)}
                                icon={<UncheckedIcon />}
                                checkedIcon={<CheckedIcon />}
                                onChange={(e) =>
                                  selectedContactListHandler(
                                    e.target.checked,
                                    item
                                  )
                                }
                              />
                            }
                            label={item?.fullName || ""}
                          />
                        </TableCell>
                        <TableCell className="email_td">
                          <Link href={`mailto:${item.email || ""}`}>
                            {item.email || ""}
                          </Link>
                        </TableCell>
                        <TableCell className="phone_td">
                          <Link href={`tel:${item.phone || ""}`}>
                            {item.phone || ""}
                          </Link>
                        </TableCell>
                      </TableRow>
                    ))}
                  {!!isLoading &&
                    [1, 2, 3, 4, 5, 6].map((index) => (
                      <TableRow key={`table_${index + 1}`}>
                        <TableCell className="select_td">
                          <Skeleton variant="circular" width={20} height={20} />
                        </TableCell>
                        <TableCell className="email_td">
                          <Link href="#">
                            <Skeleton variant="text" width={"300px"} />
                          </Link>
                        </TableCell>
                        <TableCell className="phone_td">
                          <Link href="#">
                            <Skeleton variant="text" width={"200px"} />
                          </Link>
                        </TableCell>
                        <TableCell className="btn_td">
                          <Stack direction="row" className="btn_holder">
                            <Button type="button">
                              <Skeleton
                                variant="circular"
                                width={20}
                                height={20}
                              />
                            </Button>
                            <Button type="button">
                              <Skeleton
                                variant="circular"
                                width={20}
                                height={20}
                              />
                            </Button>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                  {!isLoading && hasNextPage && <span ref={ref} />}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
          <Box sx={{ mt: 3 }}>
            <Stack
              direction="column"
              alignItems="center"
              className="Btn_Stack gapmarginTop"
            >
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                fullWidth
                onClick={addContactsInReciepientListHandler}
                sx={{ mb: 1 }}
              >
                Submit
              </CustomButtonPrimary>
              <CustomButtonPrimary
                variant="text"
                color="primary"
                onClick={closeModalCloseHandler}
                fullWidth
              >
                Cancel
              </CustomButtonPrimary>
            </Stack>
            {/* <Button
              type="button"
              variant="contained"
              color="primary"
              onClick={addContactsInReciepientListHandler}
            >
              Submit
            </Button>
            <Button
              type="button"
              className="otherBtn"
              onClick={closeModalCloseHandler}
            >
              Cancel
            </Button> */}
          </Box>
        </AddreddBookDetailsStyled>
      </AddressBookStyled>
    </Box>
  );
};

export default AddGuestLaterFromAddressBook;
