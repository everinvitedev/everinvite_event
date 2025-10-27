import { MessageDetailsBox } from "@/styles/StyledComponents/AddMessagesStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import StickerFour from "@/ui/Icons/StickerFour";
import StickerOne from "@/ui/Icons/StickerOne";
import StickerThree from "@/ui/Icons/StickerThree";
import StickerTwo from "@/ui/Icons/StickerTwo";
import UploadImgIcon from "@/ui/Icons/UploadImgIcon";
import {
  Box,
  Button,
  InputLabel,
  List,
  ListItem,
  Typography
} from "@mui/material";

const AccordianMessageDetails = () => {
  return (
    <MessageDetailsBox>
      <Box className="wrapper_innerInfo">
        <InputLabel>Add Message</InputLabel>
        <InputFieldCommon
          placeholder="Add your message here..."
          multiline
          rows={4}
        />
        <Box className="addImgBox">
          <InputLabel>Add Image</InputLabel>
          <Box className="wrapper_UploadBox">
            <i>
              <UploadImgIcon />
            </i>
            <Typography variant="body1">Add Image </Typography>
            <input type="file" />
          </Box>
        </Box>
        <Box className="stickerWrap">
          <InputLabel>Stricter</InputLabel>
          <List disablePadding>
            <ListItem disablePadding>
              <Button type="button" disableRipple>
                <StickerOne />
              </Button>
            </ListItem>
            <ListItem disablePadding>
              <Button type="button" disableRipple>
                <StickerTwo />
              </Button>
            </ListItem>
            <ListItem disablePadding>
              <Button type="button" disableRipple>
                <StickerThree />
              </Button>
            </ListItem>
            <ListItem disablePadding>
              <Button type="button" disableRipple>
                <StickerFour />
              </Button>
            </ListItem>
          </List>
        </Box>
        <Box className="signature_boxWrap">
          <InputLabel>Add Signature</InputLabel>

          <InputFieldCommon
            placeholder="Add your message here..."
            multiline
            rows={4}
          />
        </Box>
      </Box>
    </MessageDetailsBox>
  );
};

export default AccordianMessageDetails;
