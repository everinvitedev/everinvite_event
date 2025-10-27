/* eslint-disable react/no-array-index-key */
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { setInvitationCardDetails } from "@/reduxtoolkit/slices/invitationCardSlice";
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

const AddGuestFromJson = ({ modalHandler }: any) => {
  const dispatch = useDispatch();
  const { invitationCardDetails }: any = useAppSelector((s) => s.invitationCardSlice);
  const [isUserGivenContacts, setIsUserGivenContacts] = useState(false);
  const [input, setInput] = useState("");
  const [validData, setValidData] = useState<DataItem[]>([]);
  const [error, setError] = useState("");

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

      // parsedArray.forEach((item: any, index: number) => {
      //   if (typeof item !== "object" || item === null) {
      //     throw new Error(`Item at index ${index} is not a valid object`);
      //   }

      //   if (!("name" in item && "email" in item && "number" in item)) {
      //     throw new Error(`Item at index ${index} is missing required keys`);
      //   }

      //   if (!item.name || !item.email || !item.number) {
      //     throw new Error(`Item at index ${index} has empty values`);
      //   }

      //   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.email)) {
      //     throw new Error(`Invalid email format at index ${index}`);
      //   }

      //   if (emails.has(item.email)) {
      //     throw new Error(`Duplicate email found at index ${index}`);
      //   }

      //   emails.add(item.email);
      //   validItems.push(item as DataItem);
      // });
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
      !!invitationCardDetails &&
      !!invitationCardDetails?.recipient &&
      invitationCardDetails?.recipient.length > 0
    ) {
      return invitationCardDetails?.recipient;
    } else {
      return [];
    }
  }, [invitationCardDetails]);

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

  const addUserGivenContacts = () => {
    const isNoDublicateContactExist = checkArrays(
      userSavedRecipientList,
      validData
    );
    if (!!isNoDublicateContactExist) {
      const updatedValidData = validData.map((_data) => ({
        ..._data
        // type: "Global",
        // message:invitationCardDetails?.cardDetails?.globalMsg,
        // hostName: "",
        // image: invitationCardDetails?.cardDetails?.initial?.coverImg,
        // stricter: invitationCardDetails?.cardDetails?.initial?.stickers,
        // signature: invitationCardDetails?.cardDetails?.initial?.envelope_signature
      }));
      const updatedPayload = {
        ...invitationCardDetails,
        recipient: [...updatedValidData, ...invitationCardDetails?.recipient]
      };
      console.log("updatedPayload", updatedPayload);
      dispatch(setInvitationCardDetails(updatedPayload));
      setInput("");
      setValidData([]);
      setError("");
      modalHandler("");
    }
  };

  const resetData = () => {
    setInput("");
    setValidData([]);
    setError("");
    modalHandler("");
  };
  const handleDownload = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_APP_BASE_URL}/uploads/sample-json.txt`
      );
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "sample-json.txt");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Failed to download video", error);
    }
  };
  return (
    <>
      <Box className="data_blk">
        {!(validData?.length > 0) && (
          <>
            <InputFieldCommon
              placeholder="Paste your json here"
              multiline
              rows={6}
              className="dataPaste"
              onChange={(e: any) => getUserGivenJson(e.target.value)}
            />

            <Box className="varifyBtn_wrap">
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                onClick={validateArray}
                //   disabled={validData?.length > 0}
              >
                Verify
              </CustomButtonPrimary>
            </Box>
            <Typography className="">
              Download a sample{" "}
              <span
                style={{ color: "red", cursor: "pointer" }}
                onClick={handleDownload}
              >
                JSON format
              </span>{" "}
              to see an example of the format required.
            </Typography>
          </>
        )}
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
        {!!error && (
          <Box className="error_blk">
            <List disablePadding>
              {!!error && <ListItem disablePadding>{error}</ListItem>}
            </List>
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
  )
}

export default memo(AddGuestFromJson)
