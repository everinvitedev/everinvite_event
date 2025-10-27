import { primaryColors } from "@/themes/_muiPalette";
// import GmailIcon from "@/ui/Icons/GmailIcon";
import PasteIcon from "@/ui/Icons/PasteIcon";
import styled from "@emotion/styled";
import { Button, Typography } from "@mui/material";
import { Box } from "@mui/system";

import ImportContactByCsv from "../address-book/components/import-contact-by-csv";
import UserGivenContactByJson from "../address-book/components/user-given-contact-by-json";

export const ImportContactSecWrapper = styled(Box)`
  .headBtn {
    .importHead {
      font-size: 16px;
      font-weight: 500;
      margin-bottom: 12px;
    }
    button {
      width: 100%;
      border: 1px solid #dfe5ee;
      border-radius: 8px;
      padding: 11px 0;
      text-transform: none;
      margin-bottom: 20px;
      &:hover {
        background-color: transparent;
      }
      .importPlace {
        font-size: 16px;
        font-weight: 300;
        color: ${primaryColors.color919B9B};
        padding: 0 9px;
      }
    }
  }
  .woBtnHead {
    button {
      width: 100%;
      text-transform: none;
      border: 1px solid #dfe5ee;
      padding: 20px 0;
      border-radius: 8px;
      margin-bottom: 20px;
      &:hover {
        background: transparent;
      }
      .paste {
        font-size: 16px;
        font-weight: 500;
        padding: 0 6px;
      }
    }
  }

  .upload {
    .uploadText {
      font-size: 16px;
      font-weight: 500;
      margin-bottom: 12px;
    }
    .uploadFileSec {
      border: 1px solid #dfe5ee;
      border-radius: 8px;
      position: relative;
      transition: 0.3s ease-in-out;
      &:hover {
        .uploadFileInner {
          button {
            background: ${primaryColors.primary2};
            color: ${primaryColors.white};
          }
        }
      }
      input {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        appearance: none;
        font-size: 0;
        opacity: 0;
        cursor: pointer;
        z-index: 1;
      }
      .uploadFileInner {
        padding: 31px 0;
        max-width: 189px;
        margin: 0 auto;
        i {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
        }
        .dragTxt {
          text-align: center;
          font-weight: 300;
          color: ${primaryColors.color919B9B};
          margin-bottom: 12px;
        }
        .or {
          text-align: center;
          font-size: 14px;
          font-weight: 300;
          color: ${primaryColors.color919B9B};
          margin-bottom: 12px;
          position: relative;
          z-index: 10;
          &::before {
            content: "";
            content: "";
            position: absolute;
            border-bottom: 1px solid #dfe5ee;
            width: 100%;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            z-index: -1;
          }
          &::after {
            content: "";
            position: absolute;
            width: 30px;
            height: 30px;
            background-color: ${primaryColors.white};
            border-radius: 50%;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            z-index: -1;
          }
        }
        button {
          width: 100%;
          text-transform: none;
          border: 1px solid #198c8c;
          border-radius: 46px;
          min-width: 0;
          padding: 3px 49.5px;

          color: ${primaryColors.primary2};
          &:hover {
            background: ${primaryColors.primary2};
            color: ${primaryColors.white};
          }
        }
      }
    }
    .draggedFile {
      border-width: 2px;
      border-color: #60a5fa;
      border-style: dashed;
    }
  }
`;

const ImportContactSec = () => {
  return (
    <ImportContactSecWrapper>
      {/* <Box className="headBtn">
        <Typography className="importHead">Import From Gmail</Typography>
        <Button disableRipple>
          <Typography className="importPlace">Import From</Typography>
          <GmailIcon />
        </Button>
      </Box> */}
      <UserGivenContactByJson />

      <ImportContactByCsv />
    </ImportContactSecWrapper>
  );
};

export default ImportContactSec;
