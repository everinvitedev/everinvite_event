/* eslint-disable react/no-array-index-key */
import { useAddContact } from "@/hooks/react-query/react-hooks/addressBook.hooks";
import { GET_CONTACT_LIST } from "@/hooks/react-query/react-key/addressBook.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { setCardTemplateDetails } from "@/reduxtoolkit/slices/cardTemplateSlice";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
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
import { useQueryClient } from "@tanstack/react-query";
import { memo, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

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

const ImportContactFromString = ({ modalHandler, typeHandler }: any) => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );
  const [isUserGivenContacts, setIsUserGivenContacts] = useState(false);
  const [input, setInput] = useState("");
  const [validData, setValidData] = useState<DataItem[]>([]);
  const [error, setError] = useState("");
  const [errorList, setErrorList] = useState<string[]>([]);

  const { mutate: addContact, isPending } = useAddContact();

  const getUserGivenJson = (_json: any) => setInput(_json);
  const handleUserGivingJson = () =>
    setIsUserGivenContacts(!isUserGivenContacts);
  const validateArray = () => {
    setError("");
    setValidData([]);

    try {
      const parsedArray = JSON.parse(input);

      if (!Array.isArray(parsedArray)) {
        throw new Error("Input is not a valid array");
      }

      const validItems: DataItem[] = [];
      const emails = new Set();

      parsedArray.forEach((item: any, index: number) => {
        if (typeof item !== "object" || item === null) {
          throw new Error(`Item at index ${index} is not a valid object`);
        }

        if (!("name" in item && "email" in item)) {
          throw new Error(`Item at index ${index} is missing required keys`);
        }

        if (!item.name || !item.email) {
          throw new Error(`Item at index ${index} has empty values`);
        }

        // Email validation
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.email)) {
          throw new Error(`Invalid email format at index ${index}`);
        }

        // Check for duplicate email
        if (emails.has(item.email)) {
          throw new Error(`Duplicate email found at index ${index}`);
        }
        emails.add(item.email);

        // Number validation (optional)
        if (item.number) {
          const numberLength = item.number.replace(/\D/g, "").length; // Remove non-numeric characters to check length
          if (numberLength < 8 || numberLength > 12) {
            throw new Error(
              `Invalid number length at index ${index}. Number must be between 8 and 12 digits.`
            );
          }
        }

        validItems.push(item as DataItem);
      });

      setValidData(validItems);
      handleUserGivingJson();
    } catch (err: any) {
      setError(err.message);
    }
  };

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

  const checkArrays = (main: any, second: any) => {
    for (let item of second) {
      // Check if an object with the same name, email, and number exists
      const isObjectSimilar = main.some(
        (mainItem: any) =>
          mainItem.name === item.name &&
          mainItem.email === item.email &&
          mainItem.number === item.number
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

  // const addUserGivenContacts = () => {
  //   const isNoDublicateContactExist = checkArrays(
  //     userSavedRecipientList,
  //     validData
  //   );
  //   if (!!isNoDublicateContactExist) {
  //     const updatedValidData = validData.map((_data) => ({
  //       ..._data
  //     }));
  //     const updatedPayload = {
  //       ...cardTemplateDetails,
  //       recipient: [...updatedValidData, ...cardTemplateDetails?.recipient]
  //     };
  //     console.log("updatedPayload", updatedPayload);
  //     dispatch(setCardTemplateDetails(updatedPayload));
  //     setInput("");
  //     setValidData([]);
  //     setError("");
  //     modalHandler("");
  //   }
  // };

  const addUserGivenContacts = () => {
    // const isNoDublicateContactExist = checkArrays(
    //   userSavedRecipientList,
    //   validData
    // );
    // if (!!isNoDublicateContactExist) {
    const updatedValidData = validData.map((_data) => ({
      fullName: _data?.name,
      email: _data?.email,
      phone: _data?.number
    }));

    addContact(
      { contacts_arr: updatedValidData },
      {
        onSuccess: (response) => {
          toast.success(response?.data?.message || "");
          queryClient.invalidateQueries({ queryKey: [GET_CONTACT_LIST] });
          setInput("");
          setValidData([]);
          setError("");
          modalHandler();
          typeHandler("All");
        },
        onError: (error: any) => {
          toast.error(error?.response?.data?.message || "");
        }
      }
    );
  };

  const resetData = () => {
    setInput("");
    setValidData([]);
    setError("");
    modalHandler("");
    typeHandler("All");
  };

  const verifyString = (_userGivenContactString: string) => {
    if(_userGivenContactString){
      typeHandler("string");
    }else{
      typeHandler("All");
      setErrorList([])
    }
    const errors: string[] = [];
    const validEmails: { name: string; email: string; number: string }[] = [];

    if (
      !_userGivenContactString ||
      typeof _userGivenContactString !== "string"
    ) {
      errors.push("Invalid input format: Input must be a non-empty string.");
      return { validEmails, errors };
    }

    const emailList = _userGivenContactString
      .split(",")
      .map((email) => email.trim());

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    emailList.forEach((email) => {
      if (!emailRegex.test(email)) {
        errors.push(`Invalid email format: ${email}`);
      } else {
        const name = email.split("@")[0];
        validEmails.push({ name, email, number: "" });
      }
    });
    if (validEmails?.length > 0) {
      setValidData(validEmails);
    } else {
      setValidData([]);
    }
    if (errors?.length > 0) {
      setErrorList(errors);
    } else {
      setErrorList([]);
    }

    console.log("show result ------------->", { validEmails, errors });

    // return { validEmails, errors };
  };

  return (
    <>
      <Box className="data_blk">
        <InputFieldCommon
          placeholder="Put down your contacts here"
          multiline
          rows={6}
          className="dataPaste"
          //   onChange={(e: any) => getUserGivenJson(e.target.value)}
          onChange={(e: any) => verifyString(e.target.value)}
        />
        {validData?.length > 0 && (
          <Box className="table_blk">
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell align="left">Name</TableCell>
                  <TableCell align="left">Email</TableCell>
                  <TableCell align="left">Phone</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {validData.map((item, index) => (
                  <TableRow
                    key={index}
                    sx={{
                      "&:last-child td, &:last-child th": { border: 0 }
                    }}
                  >
                    <TableCell align="left">{item.name}</TableCell>
                    <TableCell align="left">{item.email}</TableCell>
                    <TableCell align="left">{item.number}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        )}
        {!!errorList && errorList?.length > 0 && (
          <Box className="error_blk">
            {errorList?.map((_err) => (
              <List disablePadding>
                <ListItem disablePadding>{_err}</ListItem>
              </List>
            ))}
          </Box>
        )}
      </Box>
      {validData?.length > 0 && (
        <Box className="btn_wrap">
          <CustomButtonPrimary
            variant="contained"
            color="primary"
            onClick={addUserGivenContacts}
          >
            Add
          </CustomButtonPrimary>
          <Button className="cancelBtn" onClick={resetData}>
            Cancel
          </Button>
        </Box>
      )}
    </>
  );
};

export default memo(ImportContactFromString);
