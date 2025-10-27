/* eslint-disable unused-imports/no-unused-vars */
/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unused-prop-types */
import { CustomDialog } from "@/styles/StyledComponents/CustomDialog";
import { Button, PaperProps } from "@mui/material";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import CloseIconModal from "../Icons/CloseIconModal";
import CrossIcon2 from "../Icons/CrossIcon2";

interface MuiModalWrapperProps {
  open: boolean;
  onClose?: () => void;
  scroll?: "paper" | "body";
  children: JSX.Element | JSX.Element[];
  title?: string;
  paperprops?: PaperProps;
  isClose?: boolean;
  className?: string;
  isCloseIcon?: boolean;
  chatHeader?: boolean;
  noHeader?: boolean;
}

export default function MuiModalWrapper({
  open,
  onClose,
  scroll,
  children,
  title,
  paperprops,
  isClose,
  className,
  isCloseIcon,
  noHeader
}: MuiModalWrapperProps) {
  const theme = useTheme();

  return (
    <CustomDialog
      open={open}
      onClose={onClose}
      scroll={scroll}
      className={className}
      aria-labelledby="responsive-dialog-title"
      PaperProps={
        paperprops || {
          sx: {
            width: "100%",
            maxWidth: "515px",
            borderRadius: "30px",
            margin: { xs: 1, sm: 4 },
            maxHeight: "calc(100% - 64px)",
            height: { xs: "auto" }
          }
        }
      }
      slotProps={{
        root: {
          className: "modal_backdrop"
        }
      }}
    >
      {!noHeader && (
        <Stack direction="column" spacing={2} className="modal_header">
          {isCloseIcon && (
            <Button>
              <CrossIcon2 />
            </Button>
          )}

          <Typography>{title}</Typography>
          {/* <Typography variant="caption">{subText}</Typography> */}
          {isClose ? (
            <IconButton onClick={onClose} autoFocus className="close_icon">
              <CloseIconModal />
            </IconButton>
          ) : null}
        </Stack>
      )}
      <DialogContent>{children}</DialogContent>
    </CustomDialog>
  );
}
