import {
  Box,
  Card,
  CardContent,
  IconButton,
  TextField,
  Typography,
  Grid,
  List,
  ListItem,
  Link,
  Stack
} from "@mui/material";
import { memo, useMemo, useState } from "react";
import { Delete, Edit } from "@mui/icons-material";
import PencilIcon from "@/ui/Icons/PencilIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
import { RecipientListTable } from "@/styles/StyledComponents/AddRecipientsStyled";

interface Guest {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

interface GuestListPreviewProps {
  guests: Guest[];
  onEditGuest: (guest: Guest) => void;
  onDeleteGuest: (guestId: string) => void;
}

const GuestListPreview = ({
  guests,
  onEditGuest,
  onDeleteGuest
}: GuestListPreviewProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredGuests = useMemo(() => {
    if (!searchTerm) return guests;
    
    return guests.filter(
      (guest) =>
        guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        guest.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (guest.phone && guest.phone.includes(searchTerm))
    );
  }, [guests, searchTerm]);

  return (
    <Card 
      sx={{ 
        mb: 3,
        minHeight: 'calc(100vh - 200px)',
        display: 'flex',
        flexDirection: 'column'
      }}
      className="shadow-primary"
    >
      <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3
          }}
        >
          <Typography variant="h3" sx={{ fontWeight: 500, fontSize: '16px', color: '#000' }}>
            Recipient List
          </Typography>
          {guests.length > 0 && (
            <TextField
              size="small"
              placeholder="Search guests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ 
                width: 250,
                '& input': {
                  color: '#000'
                }
              }}
            />
          )}
        </Box>
        
        {guests.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 8, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
              No recipients added yet
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Add recipients to your event to start building your list
            </Typography>
          </Box>
        ) : filteredGuests.length === 0 && searchTerm ? (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography variant="body2" color="text.secondary">
              No recipients found matching "{searchTerm}"
            </Typography>
          </Box>
        ) : (
          <Box className="recipient-list-wrapper">
            <List disablePadding>
              {filteredGuests.map((guest) => (
                <ListItem disablePadding key={guest.id}>
                  <RecipientListTable>
                    <Grid container spacing={1} alignItems="center">
                      <Grid item lg={3.5} xs={12}>
                        <Typography variant="body1">
                          {guest.name}
                        </Typography>
                      </Grid>
                      <Grid item lg={3.5} xs={12}>
                        <Typography
                          variant="body1"
                          className="linkedAnc email"
                        >
                          <Link href={`mailto:${guest.email}`}>
                            {guest.email}
                          </Link>
                        </Typography>
                      </Grid>
                      <Grid item lg={3} xs={12}>
                        <Typography
                          variant="body1"
                          className="linkedAnc phone"
                        >
                          {guest.phone ? (
                            <Link href={`tel:${guest.phone}`}>
                              {guest.phone}
                            </Link>
                          ) : (
                            <span>-</span>
                          )}
                        </Typography>
                      </Grid>
                      <Grid item lg={2} xs={12}>
                        <Stack
                          direction="row"
                          justifyContent="flex-end"
                          className="iconbtn-group"
                        >
                          <IconButton
                            onClick={() => onEditGuest(guest)}
                          >
                            <PencilIcon />
                          </IconButton>
                          <IconButton
                            onClick={() => onDeleteGuest(guest.id)}
                          >
                            <TrashIcon />
                          </IconButton>
                        </Stack>
                      </Grid>
                    </Grid>
                  </RecipientListTable>
                </ListItem>
              ))}
            </List>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default memo(GuestListPreview);

