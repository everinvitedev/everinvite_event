import RightArrwoIcon from "@/ui/Icons/RightArrwoIcon";
import { Button, Link, TableCell, TableRow } from "@mui/material";

interface EventCardInterface {
  name: string;
  email: string;
  phone: string;
  ViewDetailsClick?: () => void;
}
function EventDetailsCard({
  name,
  email,
  phone,
  ViewDetailsClick
}: EventCardInterface) {
  return (
    <TableRow>
      <TableCell component="td" scope="row" className="nameListTd">
        {name}
      </TableCell>
      <TableCell component="td" scope="row" className="emailListTd">
        <Link href={`mailto: ${email}`}>{email}</Link>
      </TableCell>

      <TableCell component="td" scope="row" className="telListTd">
        <Link href={`tel:+${phone.replace(/[()\s-]/g, "")}`}>{phone}</Link>
      </TableCell>

      <TableCell component="td" scope="row" className="buttonListTd">
        <Button
          className="viewDetailsBtn"
          variant="text"
          color="primary"
          endIcon={<RightArrwoIcon />}
          onClick={ViewDetailsClick}
        >
          View Details
        </Button>
      </TableCell>
    </TableRow>
  );
}

export default EventDetailsCard;
