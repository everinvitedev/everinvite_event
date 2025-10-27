/* eslint-disable react/no-array-index-key */
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { setGreetingCardsDetails } from "@/reduxtoolkit/slices/groupGreetingCardSlice";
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
import { ChangeEvent, DragEvent, memo, useMemo, useRef, useState } from "react";
import { useDispatch } from "react-redux";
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

const AddContactFromCsv = ({ modalHandler }: any) => {
  const dispatch = useDispatch();
  const { greetingCard }: any = useAppSelector((s) => s.groupGreetingCardSlice);

  const inputRef = useRef<HTMLInputElement>(null);

  const [validData, setValidData] = useState<ValidRow[]>([]);
  const [invalidData, setInvalidData] = useState<InvalidRow[]>([]);
  const [isDragging, setIsDragging] = useState(false);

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

  // const processCSV = (content: string) => {
  //   const lines = content.split("\n");
  //   const validRows: ValidRow[] = [];
  //   const invalidRows: InvalidRow[] = [];

  //   lines.forEach((line, index) => {
  //     if (index === 0) return; // Skip header row
  //     const [name, email, number] = line.split(",").map((item) => item.trim());

  //     if (!name && !email && !number) {
  //       invalidRows.push({
  //         rowNumber: index + 1,
  //         error: `Row ${index + 1} is empty`
  //       });
  //     } else if (name && email && number) {
  //       validRows.push({ name, email, number });
  //     } else {
  //       let error = `Row ${index + 1}: `;
  //       if (!name) error += "Name is missing. ";
  //       if (!email) error += "Email is missing. ";
  //       if (!number) error += "Number is missing.";
  //       invalidRows.push({ rowNumber: index + 1, error: error.trim() });
  //     }
  //   });

  //   setValidData(validRows);
  //   setInvalidData(invalidRows);
  // };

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
          error: `Row ${index + 1} is empty`,
        });
      } else if (name && email) {
        // Validate number if provided
        if (number && (number.length < 8 || number.length > 12)) {
          invalidRows.push({
            rowNumber: index + 1,
            error: `Row ${index + 1}: Number must be between 8 and 12 characters.`,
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
  

  const userSavedRecipientList = useMemo(() => {
    if (
      !!greetingCard &&
      !!greetingCard?.recipient &&
      greetingCard?.recipient.length > 0
    ) {
      return greetingCard?.recipient;
    } else {
      return [];
    }
  }, [greetingCard]);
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
        // message: greetingCard?.cardDetails?.globalMsg,
        // hostName: "",
        // image: greetingCard?.cardDetails?.initial?.coverImg,
        // stricter: greetingCard?.cardDetails?.initial?.stickers,
        // signature: greetingCard?.cardDetails?.initial?.envelope_signature
      }));
      const updatedPayload = {
        ...greetingCard,
        recipient: [...updatedValidData, ...greetingCard?.recipient]
      };
      console.log("updatedPayload", updatedPayload);
      dispatch(setGreetingCardsDetails(updatedPayload));
      setValidData([]);
      setInvalidData([]);
      modalHandler("");
    }
  };

  const resetData = () => {
    setValidData([]);
    setInvalidData([]);
    modalHandler("");
    modalHandler("");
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
  console.log("validData=============>>>>>>", validData);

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

export default memo(AddContactFromCsv);
