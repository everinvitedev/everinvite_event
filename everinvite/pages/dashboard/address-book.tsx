import AddEditContact from "@/components/address-book/modals/add-edit-contact";
import AddGroupModal from "@/components/address-book/modals/add-group-modal";
import DeleteContactModal from "@/components/address-book/modals/delete-contact-modal";
import ImportContactsModal from "@/components/address-book/modals/import-contacts-modal";
import {
  useContactList,
  useDeleteContact,
  useGroupList
} from "@/hooks/react-query/react-hooks/addressBook.hooks";
import {
  GET_CONTACT_LIST,
  GET_GROUP_LIST
} from "@/hooks/react-query/react-key/addressBook.keys";
import { useDebounce } from "@/hooks/utils/useDebounce";
import DashboardWrapper from "@/layout/DashboardWrapper/DashboardWrapper";
import { AddreddBookDetailsStyled } from "@/styles/StyledComponents/AddressBookDetailsStyled";
import { AddressBookStyled } from "@/styles/StyledComponents/AddressBookStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CustomSelect from "@/ui/Filter/CustomSelect";
import CheckedIcon from "@/ui/Icons/CheckedIcon";
import DownArrowSort from "@/ui/Icons/DownArrowSort";
import EditPenIcon from "@/ui/Icons/EditPenIcon";
import SearchIcon from "@/ui/Icons/SearchIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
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
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { useInView } from "react-intersection-observer";
import { pageTabMock } from "@/json/mock/page-tab-description.mock";

const Index = () => {
  const { ref, inView } = useInView({
    /* Optional options */
    threshold: 0
  });
  const { ref: groupRef, inView: groupInView } = useInView({
    /* Optional options */
    threshold: 0
  });

  const queryClient = useQueryClient();
  const [addContactModalIsOpen, setaddContactModalIsOpen] = useState(false);
  const [addGroupModalIsOpen, setAddGroupModalIsOpen] = useState(false);
  const [importContactModalIsOpen, setImportContact] = useState(false);
  const [groupActionType, setGroupActionType] = useState("create");
  const [contactActionType, setContactActionType] = useState("Add");
  const [deleteContactActionType, setDeleteContactActionType] =
    useState("single");
  const [deleteSingleContactId, setDeleteSingleContactId] = useState("");
  const [userSelectedType, setUserSelectedType] = useState("All");
  const [deleteModalIsOpen, setDeleteModalIsOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState("All");
  const [selectedContacts, setSelectedContacts] = useState<any>([]);
  const [selectedContactToEditDetails, setSelectedContactToEditDetails] =
    useState<any>({});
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

  const { mutate: deleteContact, isPending } = useDeleteContact();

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

  const contactModalActionHandler = useCallback(
    (type: string) => {
      setaddContactModalIsOpen(!addContactModalIsOpen);
      setContactActionType(type);
    },
    [addContactModalIsOpen, contactActionType]
  );

  // const handelAddContactModalHandler = () => {
  //   setaddContactModalIsOpen(!addContactModalIsOpen);
  // };

  const groupModalActionHandler = useCallback(
    (type: string) => {
      setAddGroupModalIsOpen(!addGroupModalIsOpen);
      setGroupActionType(type);
    },
    [addGroupModalIsOpen, groupActionType]
  );

  const handelAddGroupClose = () => {
    setAddGroupModalIsOpen(false);
  };

  const handelImportContactOpen = () => {
    setImportContact(true);
  };

  const handelImportContactClose = () => {
    setImportContact(false);
  };

  const selectedContactListHandler = useCallback(
    (checked: boolean, _id: string) => {
      console.log("showwwwwwwwwwwwwwwwww", checked, _id);

      if (!!checked) {
        setSelectedContacts([...selectedContacts, _id]);
      } else {
        setSelectedContacts(
          selectedContacts?.filter((_con: string) => _con != _id)
        );
      }
    },
    [selectedContacts]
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
  const getSelectedContactDetailsToEditHandler = useCallback(
    (_details: any) => {
      setSelectedContactToEditDetails(_details);
    },
    [selectedContactToEditDetails]
  );

  const contactDeleteHandler = useCallback(() => {
    if (!!deleteContactActionType) {
      deleteContact(
        {
          ids: !!deleteSingleContactId
            ? [deleteSingleContactId]
            : selectedContacts,
          ...(!!userSelectedType && userSelectedType != "All"
            ? { group_id: userSelectedType }
            : {})
        },
        {
          onSuccess: (response: any) => {
            console.log("response=================", response);
            queryClient.invalidateQueries({ queryKey: [GET_CONTACT_LIST] });
            queryClient.invalidateQueries({ queryKey: [GET_GROUP_LIST] });
            toast.success(response?.data?.message || "");
            setDeleteSingleContactId("");
            setDeleteModalIsOpen(!deleteModalIsOpen);
            setDeleteContactActionType("");
            setSelectedContacts([]);
          },
          onError: (error: any) => {
            console.log("error=================", error);
          }
        }
      );
    }
  }, [
    deleteContactActionType,
    deleteSingleContactId,
    deleteModalIsOpen,
    selectedContacts,
    userSelectedType,
    userSelectedType
  ]);

  const deleteContactModalHandler = useCallback(
    (_type: string = "", _id: string = "") => {
      setDeleteModalIsOpen(!deleteModalIsOpen);
      setDeleteContactActionType(_type);
      if (_type == "single") {
        setDeleteSingleContactId(_id);
      } else {
        setDeleteSingleContactId("");
      }
    },
    [deleteModalIsOpen, deleteContactActionType, deleteSingleContactId]
  );

  const resetSelectedContacts = useCallback(
    () => setSelectedContacts([]),
    [selectedContacts]
  );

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

  console.log("userSelectedType===============", userSelectedType);
  console.log("hasNextPage===============", hasNextPage);
  console.log("selectedGroup===============", selectedGroup);

  return (
    <DashboardWrapper
      pageName={pageTabMock.addressBook.name}
      pageDescription={pageTabMock.addressBook.description}
      heading="Address Book"
    >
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
          <CustomButtonPrimary
            variant="outlined"
            color="info"
            startIcon={<DownArrowSort />}
            className="importCustomIco"
            onClick={handelImportContactOpen}
          >
            Import
          </CustomButtonPrimary>
          <CustomButtonPrimary
            variant="outlined"
            color="info"
            onClick={() => contactModalActionHandler("Add")}
            disabled={selectedContacts?.length > 0}
          >
            Add Contact
          </CustomButtonPrimary>
          <CustomButtonPrimary
            variant="contained"
            color="primary"
            onClick={() => groupModalActionHandler("create")}
            disabled={selectedContacts?.length == 0}
          >
            New Group
          </CustomButtonPrimary>
        </Stack>
        {/* <AddressBookDetails /> */}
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

                {/* ACTIONS DROPDOWN WHILE USER SELECTS ANY CONTACT */}
                {selectedContacts?.length > 0 && (
                  <Box className="select_group inline">
                    <CustomSelect
                      initialValue="Actions"
                      MenuProps={{
                        classes: { paper: "custom-menu-paper" } // Add custom class
                      }}
                    >
                      <MenuItem
                        value="Add to group"
                        onClick={() => groupModalActionHandler("add")}
                      >
                        Add to group
                      </MenuItem>
                      <MenuItem
                        value="Delete contacts"
                        onClick={() =>
                          deleteContactModalHandler("multiple", "")
                        }
                      >
                        Delete contacts
                      </MenuItem>
                    </CustomSelect>
                  </Box>
                )}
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
          <Box className="address_table_wrap scrollableY">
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
                                    item?._id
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
                        <TableCell className="btn_td">
                          <Stack direction="row" className="btn_holder">
                            <Button
                              type="button"
                              onClick={() => {
                                contactModalActionHandler("Edit");
                                getSelectedContactDetailsToEditHandler(item);
                              }}
                            >
                              <EditPenIcon />
                            </Button>
                            <Button
                              type="button"
                              onClick={() =>
                                deleteContactModalHandler(
                                  "single",
                                  item?._id || ""
                                )
                              }
                            >
                              <TrashIcon />
                            </Button>
                          </Stack>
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
        </AddreddBookDetailsStyled>
      </AddressBookStyled>

      {/* ADD/EDIT CONTACT */}
      <AddEditContact
        type={contactActionType}
        open={addContactModalIsOpen}
        modalHandler={contactModalActionHandler}
        selectedContactDetails={selectedContactToEditDetails}
      />

      {/* CREATE NEW/ADD TO GROUP */}
      <AddGroupModal
        type={groupActionType}
        open={addGroupModalIsOpen}
        modalHandler={groupModalActionHandler}
        selectedContacts={selectedContacts || []}
        callBack={resetSelectedContacts}
      />

      {/* IMPORT CONTACTS MODAL*/}

      <ImportContactsModal
        open={importContactModalIsOpen}
        modalHandler={handelImportContactClose}
      />

      {/* DELETE MODAL */}
      <DeleteContactModal
        open={deleteModalIsOpen}
        modalHandler={deleteContactModalHandler}
        callBack={contactDeleteHandler}
        btnLoading={isPending}
      />
    </DashboardWrapper>
  );
};

export default Index;
