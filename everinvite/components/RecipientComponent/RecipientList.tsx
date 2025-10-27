import { RecipientListProps } from "@/reduxtoolkit/interfaces/interfaces";
import { RecipientListTable } from "@/styles/StyledComponents/AddRecipientsStyled";
import PencilIcon from "@/ui/Icons/PencilIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
import { Grid, IconButton, Link, Stack, Typography } from "@mui/material";
import React from "react";

const RecipientList: React.FC<RecipientListProps & { onRemove: any }> = ({
  name,
  email,
  phone,
  recipientId,
  onRemove,
  ...other
}) => {

  return (
    <RecipientListTable {...other}>
      <Grid container spacing={1} alignItems="center">
        <Grid item lg={3.5} xs={12}>
          <Typography variant="body1">{name}</Typography>
        </Grid>
        <Grid item lg={3.5} xs={12}>
          <Typography variant="body1" className="linkedAnc email">
            <Link href={`mailto:${email}`}>{email}</Link>
          </Typography>
        </Grid>
        <Grid item lg={3} xs={12}>
          <Typography variant="body1" className="linkedAnc phone">
            <Link href={`tel:+${phone.replace(/\D/g, "")}`}>{phone}</Link>
          </Typography>
        </Grid>
        <Grid item lg={2} xs={12}>
          <Stack
            direction="row"
            justifyContent="flex-end"
            className="iconbtn-group"
          >
            <IconButton>
              <PencilIcon />
            </IconButton>
            <IconButton onClick={() => onRemove(recipientId)}>
              <TrashIcon />
            </IconButton>
          </Stack>
        </Grid>
      </Grid>
    </RecipientListTable>
  );
};

export default RecipientList;
