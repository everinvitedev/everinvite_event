import { primaryColors } from "@/themes/_muiPalette";
import { List, styled } from "@mui/material";

export const LinerOptionsStyled = styled(List)`
  margin: 0 -5px;
  display: flex;
  flex-wrap: wrap;
  @media (max-width: 1199px) {
    flex-wrap: nowrap;
    overflow-x: auto;
  }
  &.stamp_group {
    li {
      width: calc(100% / 4);
      @media (max-width: 1199px) {
        width: auto;
      }
      &.fullitem {
        width: 100%;
      }
      button {
        width: 42px;
        height: 42px;
        min-width: 42px;
        border-radius: 12px;
        &.active {
          border: 1px solid ${primaryColors.black};
        }
        img {
          border-radius: 12px;
        }
      }
      .upload_div {
        width: 42px;
        height: 42px;
        min-width: 42px;
        border-radius: 12px;
      }
    }
  }
  &.stamp_group_two {
    li {
      button {
        &:hover {
          background-color: transparent;
        }
        img {
          object-fit: contain;
        }
      }
    }
  }
  li {
    padding: 0 5px;
    margin: 5px 0;
    width: calc(100% / 5);
    @media (max-width: 1199px) {
      width: auto;
    }

    .upload_div {
      width: 34px;
      height: 34px;
      min-width: 34px;
      border-radius: 50%;
      border: 1px solid ${primaryColors.primary2};
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: ${primaryColors.colorF2F1F1};
      cursor: pointer;
      position: relative;
      img {
        cursor: pointer;
      }
      input {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 1;
        cursor: pointer;
        opacity: 0;
      }
    }
    button {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      min-width: 34px;
      padding: 0;
      &.active {
        border: 1px solid ${primaryColors.black};
      }
      img {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        object-fit: cover;
      }
    }
  }

  .nodataBox {
    .iconsc {
      width: 50px;
      line-height: 0;
      display: block;
      margin: 0 auto;
      margin-bottom: 9px;
      svg {
        width: 100%;
        height: auto;
      }
    }
  }
`;
