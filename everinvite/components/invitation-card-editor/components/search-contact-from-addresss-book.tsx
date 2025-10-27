import { useContactList, useSearchUserContact } from "@/hooks/react-query/react-hooks/addressBook.hooks";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { useDebounce } from "@/hooks/utils/useDebounce";
import { setInvitationCardDetails } from "@/reduxtoolkit/slices/invitationCardSlice";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import TrashIcon from "@/ui/Icons/TrashIcon";
import {
  Box,
  Button,
  List,
  ListItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import { memo, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

const SearchContactFromAddresssBook = ({ modalHandler }: any) => {
  const dispatch = useDispatch();
  const { invitationCardDetails }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );

  const [userSelectedRecipientList, setUserSelectedRecipientList] =
    useState<any>([]);
  const [userSearchedContact, setUserSearchedContact] = useState<any>("");
  const debouncedValue = useDebounce(userSearchedContact, 1000);

  const { data: contactList } = useSearchUserContact(debouncedValue);

  const contactListdata = useMemo(
    () => (!!contactList && contactList.length > 0 ? contactList : []),
    [contactList]
  );

  const userSavedRecipientList = useMemo(() => {
    if (
      !!invitationCardDetails &&
      !!invitationCardDetails?.recipient &&
      invitationCardDetails?.recipient.length > 0
    ) {
      return invitationCardDetails?.recipient;
    } else {
      return [];
    }
  }, [invitationCardDetails]);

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

  const checkArrays = (main: any, second: any) => {
    for (let item of second) {
      // Check if an object with the same name, email, and number exists
      const isObjectSimilar = main.some(
        (mainItem: any) =>
          mainItem.fullName === item.fullName &&
          mainItem.email === item.email &&
          mainItem.phone === item.phone
      );

      // Check if an object with the same email exists
      const isEmailExists = main.some(
        (mainItem: any) => mainItem.email === item.email
      );

      if (isObjectSimilar) {
        toast.error(`Duplicate object found: ${JSON.stringify(item)}`);
        return false;
      }

      if (isEmailExists) {
        toast.error(`Email already exists: ${item.email}`);
        return false;
      }
      return true;
    }
  };

  const addContactsInReciepientListHandler = () => {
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
      const updatedPayload = {
        ...invitationCardDetails,
        recipient: [...updatedValidData, ...invitationCardDetails?.recipient]
      };
      console.log("updatedPayload", updatedPayload);
      dispatch(setInvitationCardDetails(updatedPayload));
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
    <>
      <Box className="secheadingModal">
        <Typography variant="h2" className="HeadingModalHd">
          Search From Address Book
        </Typography>
      </Box>
      <Box className="wrapper_srchListInfo">
        <Box className="wrapperInputFld">
          <InputFieldCommon
            value={userSearchedContact}
            placeholder="Search your contact here...."
            onChange={(e: any) => userGivenContactHandler(e.target.value)}
          />
        </Box>
        {!!userSearchedContact && (
          <>
            {!!contactListdata && contactListdata?.length > 0 ? (
              <Box className="wrapperListTxtInfo">
                <List disablePadding>
                  {contactListdata?.map((_contact: any) => (
                    <ListItem
                      disablePadding
                      key={`search-${_contact?._id || ""}`}
                    >
                      <Button
                        type="button"
                        onClick={() => saveContactToRecipientList(_contact)}
                        disableRipple
                      >
                        <Typography variant="caption">
                          {_contact?.fullName}
                        </Typography>
                        <Typography variant="caption">
                          {_contact?.email}
                        </Typography>
                        <Typography variant="caption">
                          {_contact?.phone}
                        </Typography>
                      </Button>
                    </ListItem>
                  ))}
                </List>
              </Box>
            ) : (
              <>
                <Typography variant="caption">
                  There is no contact in your address book.
                </Typography>
              </>
            )}
          </>
        )}
        {!!userSelectedRecipientList &&
          userSelectedRecipientList?.length > 0 && (
            <>
              <Box className="table_blk">
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                  <TableHead>
                    <TableRow>
                      <TableCell align="left">Name</TableCell>
                      <TableCell align="left">Email</TableCell>
                      <TableCell align="left">Phone</TableCell>
                      <TableCell align="left"></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {userSelectedRecipientList.map((_contact: any) => (
                      <TableRow
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 }
                        }}
                        key={`list-${_contact?._id || ""}`}
                      >
                        <TableCell align="left">{_contact?.fullName}</TableCell>
                        <TableCell align="left">{_contact?.email}</TableCell>
                        <TableCell align="left">{_contact?.phone}</TableCell>
                        <TableCell align="left">
                          <span
                            style={{ cursor: "pointer" }}
                            onClick={() =>
                              deleteContactToRecipientList(_contact?._id || "")
                            }
                          >
                            <TrashIcon />
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
              <Box className="btnWrapperLis">
                <Button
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
                </Button>
              </Box>
            </>
          )}
      </Box>
    </>
  );
};

export default memo(SearchContactFromAddresssBook);
