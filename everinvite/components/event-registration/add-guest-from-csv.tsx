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
import { ChangeEvent, DragEvent, memo, useRef, useState } from "react";
import { toast } from "sonner";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import UploadIcon2 from "@/ui/Icons/UploadIcon2";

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

interface AddGuestFromCsvProps {
  onAddGuests: (guests: Array<{ name: string; email: string; phone?: string }>) => void;
  onCancel: () => void;
  existingGuests: Array<{ email: string }>;
}

const AddGuestFromCsv = ({ onAddGuests, onCancel, existingGuests }: AddGuestFromCsvProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [validData, setValidData] = useState<ValidRow[]>([]);
  const [invalidData, setInvalidData] = useState<InvalidRow[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleButtonClick = () => {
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
      if (fileExtension === "csv") {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          processCSV(content);
        };
        reader.readAsText(droppedFile);
      } else {
        toast.error("Unsupported file. Please upload a CSV file.");
      }
    }
  };

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file: any = event.target.files?.[0];

    if (file) {
      const fileName = file.name;
      const fileExtension = fileName.split(".").pop()?.toLowerCase();
      if (fileExtension === "csv") {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          processCSV(content);
        };
        reader.readAsText(file);
      } else {
        toast.error("Unsupported file. Please upload a CSV file.");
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
          error: `Row ${index + 1} is empty`,
        });
      } else if (name && email) {
        // Validate number if provided
        if (number && (number.length < 8 || number.length > 12)) {
          invalidRows.push({
            rowNumber: index + 1,
            error: `Row ${index + 1}: Phone number must be between 8 and 12 characters.`,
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
    setInvalidData([]);
    toast.success(`${guestsToAdd.length} guest(s) added successfully`);
  };

  const resetData = () => {
    setValidData([]);
    setInvalidData([]);
    onCancel();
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
      console.error("Failed to download CSV template", error);
      toast.error("Failed to download CSV template");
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
                    key={index}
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
              {invalidData.map((row: any, index: number) => (
                <ListItem key={index} disablePadding>
                  {row.error}
                </ListItem>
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

export default memo(AddGuestFromCsv);

