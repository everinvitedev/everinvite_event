import { addressBookTableData } from "@/json/mock/addressBookTableData.mock";
import { AddreddBookDetailsStyled } from "@/styles/StyledComponents/AddressBookDetailsStyled";
import CustomSelect from "@/ui/Filter/CustomSelect";
import CheckedIcon from "@/ui/Icons/CheckedIcon";
import EditPenIcon from "@/ui/Icons/EditPenIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
import UncheckedIcon from "@/ui/Icons/UncheckedIcon";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  MenuItem,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography
} from "@mui/material";
import Link from "next/link";

const AddressBookDetails = () => {
  return (
    <AddreddBookDetailsStyled>
      <Stack
        className="address_book_details_top"
        direction="row"
        alignItems="center"
        justifyContent="space-between"
      >
        <Box className="checkbox_wrap">
          <FormControlLabel
            control={
              <Checkbox
                disableRipple
                icon={<UncheckedIcon />}
                checkedIcon={<CheckedIcon />}
              />
            }
            label="Select All"
          />
        </Box>
        <Box className="select_group">
          <Typography className="select_text">Group</Typography>
          <CustomSelect initialValue="All">
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Selected">Selected</MenuItem>
          </CustomSelect>
        </Box>
      </Stack>
      <Box className="address_table_wrap">
        <TableContainer>
          <Table aria-label="simple table">
            <TableBody>
              {addressBookTableData.map((item, index) => (
                <TableRow key={`table_${index + 1}`}>
                  <TableCell className="select_td">
                    <FormControlLabel
                      control={
                        <Checkbox
                          disableRipple
                          icon={<UncheckedIcon />}
                          checkedIcon={<CheckedIcon />}
                        />
                      }
                      label={item.name}
                    />
                  </TableCell>
                  <TableCell className="email_td">
                    <Link href={`mailto:${item.email}`}>{item.email}</Link>
                  </TableCell>
                  <TableCell className="phone_td">
                    <Link href={`tel:${item.phone}`}>{item.phone}</Link>
                  </TableCell>
                  <TableCell className="btn_td">
                    <Stack direction="row" className="btn_holder">
                      <Button type="button">
                        <EditPenIcon />
                      </Button>
                      <Button type="button">
                        <TrashIcon />
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </AddreddBookDetailsStyled>
  );
};

export default AddressBookDetails;
