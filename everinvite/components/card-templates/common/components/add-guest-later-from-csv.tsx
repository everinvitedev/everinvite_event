/* eslint-disable jsx-a11y/no-static-element-interactions */
import { useAddContact } from "@/hooks/react-query/react-hooks/addressBook.hooks";
import { useAddGuestLater } from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import { GET_CONTACT_LIST } from "@/hooks/react-query/react-key/addressBook.keys";
import {
  GET_BOOKING_INVITATION_CARD_ATTENDEES_LIST,
  GET_BOOKING_INVITATION_CARD_DETAILS
} from "@/hooks/react-query/react-key/invitationalCard.keys";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import UploadIcon2 from "@/ui/Icons/UploadIcon2";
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
import { ChangeEvent, DragEvent, memo, useRef, useState } from "react";
import { toast } from "sonner";

interface ValidRow {
  name: string;
  email: string;
  number: string;
}

interface InvalidRow {
  rowNumber?: number;
  name?: string;
  email?: string;
  number?: string;
  error: string;
}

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

const AddGuestLaterFromCsv = ({
  card_envelope_id,
  modalHandler,
  hostEmail
}: any) => {
  const queryClient = useQueryClient();
  const inputRef = useRef<HTMLInputElement>(null);

  const [validData, setValidData] = useState<ValidRow[]>([]);
  const [invalidData, setInvalidData] = useState<InvalidRow[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const { mutate: addGuestLater, isPending } = useAddGuestLater();

  const handleButtonClick = () => {
    // Trigger the input element programmatically
    inputRef.current?.click();
  };
  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      const fileName = droppedFile.name;
      const fileExtension = fileName.split(".").pop()?.toLowerCase();
      if (fileExtension == "csv") {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          processCSV(content);
        };
        reader.readAsText(droppedFile);
      } else {
        toast.error("Unsupported file");
      }
    }
    // handleFileUpload(e)
  };

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file: any = event.target.files?.[0];

    if (file) {
      const fileName = file.name;
      const fileExtension = fileName.split(".").pop()?.toLowerCase();
      if (fileExtension == "csv") {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          processCSV(content);
        };
        reader.readAsText(file);
      } else {
        toast.error("Unsupported file");
      }
    }
  };

  const processCSV = (content: string) => {
    const lines = content.split("\n");
    const validRows: ValidRow[] = [];
    const invalidRows: InvalidRow[] = [];

    lines.forEach((line, index) => {
      if (index === 0) return; // Skip header row
      const [name, email, number] = line.split(",").map((item) => item.trim());

      if (!name && !email && !number) {
        invalidRows.push({
          rowNumber: index + 1,
          error: `Row ${index + 1} is empty`
        });
      } else if (name && email) {
        // Validate number if provided
        if (number && (number.length < 8 || number.length > 12)) {
          invalidRows.push({
            rowNumber: index + 1,
            error: `Row ${
              index + 1
            }: Number must be between 8 and 12 characters.`
          });
        } else {
          validRows.push({ name, email, number });
        }
      } else {
        let error = `Row ${index + 1}: `;
        if (!name) error += "Name is missing. ";
        if (!email) error += "Email is missing. ";
        invalidRows.push({ rowNumber: index + 1, error: error.trim() });
      }
    });

    setValidData(validRows);
    setInvalidData(invalidRows);
  };

  const checkArrays = (main: any, second: any) => {
    for (const item of second) {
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
    // if (!!isNoDublicateContactExist) {

    if (hostEmail) {
      const isHostInGuestList = validData.some(
        (recipient: any) => recipient?.email === hostEmail
      );

      if (isHostInGuestList) {
        toast.error(
          `You cannot add the host email (${hostEmail}) as a guest for this event. Please use a different email address.`
        );
        return false;
      }
    }
    const updatedValidData = validData.map((_data) => ({
      name: _data?.name,
      email: _data?.email,
      number: _data?.number
    }));

    addGuestLater(
      { card_envelope_id, recipients_arr: updatedValidData },
      {
        onSuccess: (response: any) => {
          toast.success(response?.data?.message || "");
          queryClient.invalidateQueries({
            queryKey: [GET_BOOKING_INVITATION_CARD_ATTENDEES_LIST]
          });
          setValidData([]);
          setInvalidData([]);
          modalHandler();
        },
        onError: (error: any) => {
          toast.error(error?.response?.data?.message || "");
        }
      }
    );
  };

  const resetData = () => {
    setValidData([]);
    setInvalidData([]);
    if (inputRef.current) {
      inputRef.current.value = ""; // Reset the file input
    }
    // modalHandler("");
    // modalHandler("");
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_APP_BASE_URL}/uploads/sample-csv-file.csv`
      );
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "sample-csv-file.csv");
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
        <Box className="dragDown_blk">
          <Box
            className="uploadFileSec"
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <input
              ref={inputRef}
              onChange={handleFileUpload}
              type="file"
              accept=".csv"
              id="csv-upload"
              style={{ zIndex: "999" }}
            />

            <Box className="uploadFileInner">
              <i>
                <UploadIcon2 />
              </i>
              <Typography className="dragTxt">
                Drag & drop your file here
              </Typography>
              <Typography className="or">OR</Typography>
              <Button disableRipple onClick={handleButtonClick}>
                Browse File
              </Button>
            </Box>
          </Box>
        </Box>
        <Typography className="">
          Download a sample{" "}
          <span
            style={{ color: "red", cursor: "pointer" }}
            onClick={handleDownload}
          >
            CSV template
          </span>{" "}
          to see an example of the format required.
        </Typography>
        <Box className="table_blk">
          {validData.length > 0 && (
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell align="left">Name</TableCell>
                  <TableCell align="left">Email</TableCell>
                  <TableCell align="left">Phone</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {validData.map((row, index) => (
                  <TableRow
                    //   key={index}
                    sx={{
                      "&:last-child td, &:last-child th": { border: 0 }
                    }}
                  >
                    <TableCell align="left">{row.name}</TableCell>
                    <TableCell align="left">{row.email}</TableCell>
                    <TableCell align="left">{row.number}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Box>
        {invalidData.length > 0 && (
          <Box className="error_blk">
            <List disablePadding>
              {invalidData.map((row: any) => (
                <ListItem disablePadding>{row.error}</ListItem>
              ))}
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
            disabled={isPending}
          >
            Add
          </CustomButtonPrimary>
          <Button
            className="cancelBtn"
            onClick={resetData}
            disabled={isPending}
          >
            Cancel
          </Button>
        </Box>
      )}
    </>
  );
};

export default memo(AddGuestLaterFromCsv);
