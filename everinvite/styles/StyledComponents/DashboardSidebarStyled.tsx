import { primaryColors } from "@/themes/_muiPalette";
import { Box, styled } from "@mui/material";

export const DashboardSidebarStyled = styled(Box)`
  border: 1px solid ${primaryColors?.colorEBEBEB};
  border-radius: 20px;
  position: sticky;
  top: 5px;
  left: 0;

  @media (max-width: 1199px) {
    position: relative;
    border: 0;
    border-radius: 0;
    height: 100%;
    top: 0;
  }
  .sidebarMenuSec {
    padding: 31px 28px;
    margin: 0;
    min-height: 448px;
    max-height: 448px;
    overflow-y: auto;
    @media (max-width: 1199px) {
      min-height: auto;
      max-height: calc(100vh - 55px);
      height: calc(100vh - 55px);
      padding: 40px 16px;
    }
    ul {
      margin: 0;
      padding: 0;

      li {
        margin: 0;
        padding: 0;
        margin-bottom: 28px;
        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }

  .menuIconLink {
    display: flex;
    color: ${primaryColors?.primary};
    font-weight: 400;
    font-size: 16px;
    line-height: 1.2;
    i {
      line-height: 0;
    }
    .rtSdMn {
      align-self: center;
      font-size: 100%;
      line-height: 1.1;
      padding-left: 13px;
      color: ${primaryColors?.primary};
      font-weight: 400;
    }
    &:hover,
    &.active {
      color: ${primaryColors?.color198C8C};
      .rtSdMn {
        color: ${primaryColors?.color198C8C};
      }
    }
    &.signOut {
      color: ${primaryColors?.color198C8C};
      .rtSdMn {
        color: ${primaryColors?.color198C8C};
      }
      &:hover {
        color: ${primaryColors?.primary};
        i {
          svg {
            path {
              fill: ${primaryColors?.primary};
            }
          }
        }
        .rtSdMn {
          color: ${primaryColors?.primary};
        }
      }
    }
  }
  .sidebarMenuBtms {
    padding: 22px 28px;
    border-top: 1px solid ${primaryColors?.colorEBEBEB};

    @media (max-width: 1199px) {
      padding: 16px;
    }
  }
`;
