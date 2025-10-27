import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const SwitchWithHeadStyled = styled(Box)`
  margin-bottom: 15px;
  &:last-child {
    margin-bottom: 0;
  }
  .enableSwitchGift {
    display: flex;
    justify-content: space-between;
    align-items: center;
    .enableSwitchGiftLf {
      padding-right: 18px;
      p {
        font-weight: 500;
        color: ${primaryColors?.primary};
      }
    }
    .enableSwitchGiftRt {
      .MuiFormControlLabel-root {
        margin: 0;
        .MuiSwitch-root {
          margin: 0;
        }
      }
    }
  }
  &.backShowPublic {
    background: rgba(255, 255, 255, 0.7);
    border-radius: 8px;
    padding: 18px 25px;
    margin-top: 15px;
    @media (max-width: 1199px) {
      border: 1px solid ${primaryColors?.borderprimary};
    }
  }
`;
