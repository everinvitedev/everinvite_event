import {
  useContactList,
  useGroupList
} from "@/hooks/react-query/react-hooks/addressBook.hooks";
import { useDebounce } from "@/hooks/utils/useDebounce";
import { AddreddBookDetailsStyled } from "@/styles/StyledComponents/AddressBookDetailsStyled";
import { AddressBookStyled } from "@/styles/StyledComponents/AddressBookStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CustomSelect from "@/ui/Filter/CustomSelect";
import CheckedIcon from "@/ui/Icons/CheckedIcon";
import SearchIcon from "@/ui/Icons/SearchIcon";
import UncheckedIcon from "@/ui/Icons/UncheckedIcon";
import {
  Box,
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
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useInView } from "react-intersection-observer";
import { toast } from "sonner";

interface AddGuestFromAddressBookProps {
  onAddGuests: (guests: Array<{ name: string; email: string; phone?: string }>) => void;
  onCancel: () => void;
  existingGuests: Array<{ email: string }>;
}

const AddGuestFromAddressBook = ({
  onAddGuests,
  onCancel,
  existingGuests
}: AddGuestFromAddressBookProps) => {
  const { ref, inView } = useInView({
    threshold: 0
  });
  const { ref: groupRef, inView: groupInView } = useInView({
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

  const selectAllContactHandler = (_check: boolean) => {
    if (_check) {
      const selectedContactList = contactListdata?.map(
        (_con) => _con?._id || ""
      );
      setSelectedContacts(selectedContactList);
      setUserSelectedRecipientList(
        contactListdata.map((_contact) => {
          return _contact;
        })
      );
    } else {
      setSelectedContacts([]);
      setUserSelectedRecipientList([]);
    }
  };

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

  const checkArrays = (main: any[], second: any[]) => {
    for (let item of second) {
      const isObjectSimilar = main.some(
        (mainItem) =>
          mainItem.name === item.fullName &&
          mainItem.email === item.email &&
          mainItem.phone === item.phone
      );

      const isEmailExists = main.some(
        (mainItem) => mainItem.email === item.email
      );

      if (isObjectSimilar) {
        toast.error(`Duplicate object found: ${item.fullName} (${item.email})`);
        return false;
      }

      if (isEmailExists) {
        toast.error(`Email already exists: ${item.email}`);
        return false;
      }
    }

    return true;
  };

  const addContactsInReciepientListHandler = () => {
    if (userSelectedRecipientList.length === 0) {
      toast.error("Please select at least one contact");
      return;
    }

    const isNoDublicateContactExist = checkArrays(
      existingGuests,
      userSelectedRecipientList
    );
    
    if (!!isNoDublicateContactExist) {
      const updatedValidData = userSelectedRecipientList.map((_data: any) => ({
        name: _data?.fullName || _data?.name || _data?.email?.split("@")[0],
        email: _data?.email,
        phone: _data?.phone || _data?.number
      }));

      onAddGuests(updatedValidData);
      setUserSelectedRecipientList([]);
      setSelectedContacts([]);
      setUserSearchedContact("");
      toast.success(`${updatedValidData.length} guest(s) added successfully`);
    }
  };

  const closeModalCloseHandler = () => {
    setUserSearchedContact("");
    setUserSelectedRecipientList([]);
    setSelectedContacts([]);
    onCancel();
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
                ),
                sx: {
                  color: '#000',
                  '& input': {
                    color: '#000'
                  }
                }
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
                        selectedContacts?.length == contactListdata?.length && contactListdata?.length > 0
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
                      classes: { paper: "custom-menu-paper" }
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
                          key={_group?._id}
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
                            label={item?.fullName || item?.name || ""}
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
                      </TableRow>
                    ))}
                  {!isLoading && contactListdata?.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={3} align="center">
                        <Typography variant="body2" color="text.secondary" sx={{ py: 4 }}>
                          No contacts found
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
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
          </Box>
        </AddreddBookDetailsStyled>
      </AddressBookStyled>
    </Box>
  );
};

export default memo(AddGuestFromAddressBook);
