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
import { memo, useState } from "react";
import { toast } from "sonner";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";

interface DataItem {
  name: string;
  email: string;
  number: string;
}

interface AddGuestFromListProps {
  onAddGuests: (guests: Array<{ name: string; email: string; phone?: string }>) => void;
  onCancel: () => void;
  existingGuests: Array<{ email: string }>;
}

const AddGuestFromList = ({ onAddGuests, onCancel, existingGuests }: AddGuestFromListProps) => {
  const [validData, setValidData] = useState<DataItem[]>([]);
  const [errorList, setErrorList] = useState<string[]>([]);

  const verifyString = (inputText: string) => {
    const errors: string[] = [];
    const validEmails: { name: string; email: string; number: string }[] = [];

    if (!inputText || typeof inputText !== "string") {
      setValidData([]);
      setErrorList([]);
      return;
    }

    const emailList = inputText
      .split(",")
      .map((email) => email.trim());

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    emailList.forEach((email) => {
      if (!email) return; // Skip empty strings
      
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
  };

  const addUserGivenContacts = () => {
    // Check for duplicates
    const duplicates: string[] = [];
    validData.forEach((item) => {
      const emailExists = existingGuests.some(
        (guest) => guest.email.toLowerCase() === item.email.toLowerCase()
      );
      if (emailExists) {
        duplicates.push(item.email);
      }
    });

    if (duplicates.length > 0) {
      toast.error(`Email already exists: ${duplicates.join(", ")}`);
      return;
    }

    const guestsToAdd = validData.map((data) => ({
      name: data.name,
      email: data.email,
      phone: data.number || undefined
    }));

    onAddGuests(guestsToAdd);
    setValidData([]);
    setErrorList([]);
    toast.success(`${guestsToAdd.length} guest(s) added successfully`);
  };

  const resetData = () => {
    setValidData([]);
    setErrorList([]);
    onCancel();
  };

  return (
    <>
      <Box className="data_blk">
        <InputFieldCommon
          placeholder="Put down your contacts here"
          multiline
          rows={6}
          className="dataPaste"
          onChange={(e: any) => verifyString(e.target.value)}
        />
        {validData?.length > 0 && (
          <Box className="table_blk">
            <Table aria-label="simple table">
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
            {errorList?.map((_err, index) => (
              <List key={index} disablePadding>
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

export default memo(AddGuestFromList);

