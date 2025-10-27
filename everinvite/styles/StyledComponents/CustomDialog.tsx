import { primaryColors } from "@/themes/_muiPalette";
import { Dialog, styled } from "@mui/material";

export const CustomDialog = styled(Dialog)`
  width: 100%;
  /* .MuiPaper-root {
    overflow: hidden;
  } */

  .trackModal {
    .trackId {
      .tickIcon {
        display: table;
        margin: 0 auto;
        margin-bottom: 10px;
      }
      .trackIdtext {
        text-align: center;
        margin-bottom: 20px;
        .trackId {
          text-align: center;
          padding-bottom: 4px;
        }
        .trackNo {
          text-align: center;
          color: ${primaryColors.color198C8C};
          font-weight: 400;
          padding-bottom: 10px;
        }
        .trackIdPara {
          text-align: center;
        }
      }
    }
    .copyBtn {
      .MuiInputBase-root {
        padding: 0;
        .MuiInputBase-input {
          padding: 17px;
          font-weight: 500;
          color: ${primaryColors.primary} !important;
          text-overflow: ellipsis;
          overflow: hidden;
        }
        .MuiButtonBase-root {
          button {
            background-color: ${primaryColors.primary2};
          }
        }
      }
    }
  }

  &.shareLinksec {
    .MuiPaper-root {
      max-width: 557px;
    }
  }

  &.viewDataModal {
    .MuiPaper-root {
      max-width: 750px !important;
      width: 100%;
    }
  }

  .shareLinkModal {
    /* padding: 15px 42px 35px; */
    .copyBtn {
      .MuiInputBase-root {
        padding: 0 4px;
        .MuiInputBase-input {
          padding: 17px 0 17px 17px;
          font-weight: 300;
          color: ${primaryColors.primary} !important;
          overflow: hidden;
          text-overflow: ellipsis;
          @media (max-width: 599px) {
            padding: 15px 0 15px 15px;
          }
        }
        .MuiButtonBase-root {
          button {
            background-color: ${primaryColors.primary2};
          }
        }
      }
    }
  }
  .modalHead {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 46px 35px;
    border-bottom: 1px solid #edeff2;
    @media (max-width: 599px) {
      padding: 0 30px 30px;
    }
    @media (max-width: 479px) {
      padding: 0 20px 20px;
    }
    .crossBtn {
      min-width: 0;
      padding: 0;
      &:hover {
        background-color: transparent;
      }
    }
  }

  .greetingSent {
    /* padding: 35px 31px; */
    &.top {
      .cancelBtn {
        margin-top: 15px;
      }
    }
    .greetingsSentIcon {
      max-width: 60px;
      margin: 0 auto;
      margin-bottom: 15px;
    }
    .greetingsSentTxt {
      text-align: center;
      .greetingsSentHead {
        text-align: center;
        padding-bottom: 10px;
      }
    }
  }

  .changePass {
    .changePassInput {
      .MuiFormControl-root {
        .MuiInputBase-root {
          .MuiInputBase-input {
            padding: 8.5px 14px;
          }
        }
      }
    }
  }

  .editProfile {
    .editProfileInput {
      .MuiFormControl-root {
        .MuiInputBase-root {
          padding: 6.5px 10px;
          .MuiInputBase-input {
            padding: 8.5px 8px;
          }
        }
      }
    }
  }

  .optionSec {
    width: 100%;
    .MuiFormLabel-root {
      font-size: 16px;
      font-weight: 500;
      margin-bottom: 12px;
    }
    .MuiFormGroup-root {
      .MuiFormControlLabel-root {
        margin-left: 0;
        margin-right: 0;
        width: 100%;
        padding: 22px 20px;
        border-radius: 8px;
        border: 1px solid #dfe5ee;
        margin-bottom: 12px;
        position: relative;
        overflow: hidden;
        .MuiButtonBase-root {
          position: absolute;
          padding: 0;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          border-radius: 0;
          svg {
            display: none;
          }
          &.Mui-checked {
            /* background-color: red; */
            background: ${primaryColors.colorE8F4F4};
            /* svg{
              display: none;
            } */
          }
        }
        .MuiTypography-root {
          font-size: 16px;
          font-weight: 300;
          color: ${primaryColors.color919B9B};
          position: relative;
          z-index: 5;
        }
      }
    }
  }

  .addNew {
    font-size: 16px;
    font-weight: 500;
    display: block;
    text-align: right;
    text-decoration: none;
    color: ${primaryColors.primary2};
    transition: all 0.3s ease-in-out 0s;
    &:hover {
      color: ${primaryColors.primary1};
    }
  }

  &.forgtModal {
    .MuiDialogContent-root {
      padding: 0 51px;
    }
    .MuiInputBase-input {
      padding: 8.5px 14px;
    }
    .MuiBox-root {
      padding: 0;
    }
  }

  &.msgModal {
    .MuiPaper-root {
      max-width: 924px;

      .MuiDialogContent-root {
        margin: 0;
        padding: 0;
        .MuiBox-root {
          padding: 0;
          .chatBox {
            position: relative;
            padding-bottom: 120px;
            @media (max-width: 1399px) {
              padding-bottom: 88px;
            }
            @media (max-width: 599px) {
              padding-bottom: 68px;
            }
            .msgTop {
              display: flex;
              align-items: center;
              justify-content: space-between;
              background: ${primaryColors.primary2};
              padding: 28px 41px;
              @media (max-width: 1399px) {
                padding: 20px 30px;
              }
              @media (max-width: 599px) {
                padding: 15px 15px;
              }
              .msgTopLeft {
                display: flex;
                align-items: center;
                .userName {
                  margin-left: 15px;
                  p {
                    color: ${primaryColors.white};
                  }
                }
              }
              .msgTopRgt {
                .chatCrossBtn {
                  min-width: 0;
                  padding: 0;
                  &:hover {
                    background-color: transparent;
                  }
                }
              }
            }

            .chatList {
              padding: 19px 41px 35px;
              position: relative;
              height: calc(100vh - 380px);
              overflow: auto;
              @media (max-width: 1399px) {
                height: calc(100vh - 290px);
              }
              @media (max-width: 599px) {
                height: calc(100vh - 250px);
                padding: 20px 15px;
              }
              .msgBtm {
                overflow-y: auto;
                .senderMsg {
                  margin-bottom: 30px;
                  .name {
                    font-size: 16px;
                    font-weight: 300;
                    color: ${primaryColors.color919B9B};
                    margin-bottom: 5px;
                  }
                  .msgBtmLeft {
                    width: 48px;
                    height: 48px;
                    min-width: 48px;
                    background-color: ${primaryColors.colorF3B2CD};
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    @media (max-width: 599px) {
                      width: 35px;
                      height: 35px;
                      min-width: 35px;
                    }
                  }
                  .msgBtmRgt {
                    margin-left: 16px;
                    .textMsg {
                      background-color: ${primaryColors.colorF2F3F3};
                      padding: 15px 53px;
                      width: auto;
                      font-size: 16px;
                      font-weight: 400;
                      border-radius: 0px 30px 30px 30px;
                      max-width: max-content;
                      @media (max-width: 599px) {
                        padding: 15px 33px;
                      }
                      @media (max-width: 479px) {
                        border-radius: 0px 10px 10px 10px;
                        padding: 15px 20px;
                      }
                    }
                  }
                  .imgText {
                    max-width: 148px;
                    border-radius: 12px;
                    overflow: hidden;
                    img {
                      width: 100%;
                      display: block;
                    }
                    &.mulipleImgtext {
                      width: 148px;
                      height: 148px;
                      position: relative;
                      background-color: #f2f3f3;

                      img {
                        width: 100%;
                        height: 100%;
                        object-fit: contain;
                      }
                      figcaption {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        padding: 9px;
                        background: rgba(0, 0, 0, 0.7);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-weight: 700;
                      }
                    }
                  }
                }
                .selfMsg {
                  display: flex;
                  flex-direction: column;
                  align-items: flex-end;
                  .time {
                    font-size: 16px;
                    font-weight: 300;
                    color: ${primaryColors.color919B9B};
                    margin-top: 25px;
                    margin-bottom: 5px;
                    text-align: right;
                  }
                  .msgSelft {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-end;
                    margin-bottom: 5px;
                    .textContent {
                      display: flex;
                      flex-direction: column;
                      align-items: flex-end;
                      .slefTextMsg {
                        background-color: ${primaryColors.colorF2F3F3};
                        padding: 15px 53px;
                        width: auto;
                        font-size: 16px;
                        font-weight: 400;
                        border-radius: 30px 0 30px 30px;
                        max-width: max-content;
                        @media (max-width: 599px) {
                          padding: 15px 33px;
                        }
                        @media (max-width: 479px) {
                          border-radius: 10px 0 10px 10px;
                          padding: 15px 20px;
                        }
                      }
                      .imgText {
                        max-width: 148px;
                        border-radius: 12px;
                        overflow: hidden;
                        img {
                          width: 100%;
                          display: block;
                        }
                        &.mulipleImgtext {
                          width: 148px;
                          height: 148px;
                          position: relative;
                          background-color: #f2f3f3;

                          img {
                            width: 100%;
                            height: 100%;
                            object-fit: contain;
                          }
                          figcaption {
                            position: absolute;
                            top: 0;
                            left: 0;
                            width: 100%;
                            height: 100%;
                            padding: 9px;
                            background: rgba(0, 0, 0, 0.7);
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            font-weight: 700;
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
            .inputPart {
              padding: 0;
              display: flex;
              align-items: center;
              position: absolute;
              left: 41px;
              right: 41px;
              bottom: 40px;
              @media (max-width: 1399px) {
                bottom: 20px;
              }
              @media (max-width: 599px) {
                left: 15px;
                right: 15px;
              }
              .inputBox {
                display: flex;
                align-items: center;
                background: ${primaryColors.colorEEF3F3};
                border-radius: 56px;
                padding: 3px 0 3px 20px;
                flex-grow: 1;
                @media (max-width: 599px) {
                  padding: 3px 0 3px 10px;
                }
                button {
                  padding: 0;
                  min-width: auto;
                }
                .msgInput {
                  .MuiInputBase-root {
                    border: none;
                    background-color: transparent;
                    @media (max-width: 599px) {
                      min-height: 40px;
                    }
                    .MuiInputBase-input {
                      padding: 0;
                    }
                    .MuiInputAdornment-root {
                      display: none;
                    }
                  }
                }
              }
              .galleryIcon {
                width: 65px;
                height: 65px;
                min-width: 65px;
                background: ${primaryColors.colorEEF3F3};
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                margin: 0 10px;
                @media (max-width: 599px) {
                  width: 40px;
                  height: 40px;
                  min-width: 40px;
                }
                .galleryBtn {
                  min-width: 0;
                  padding: 0;
                  width: 100%;
                  height: 100%;
                  &:hover {
                    background-color: transparent;
                  }
                }
                .gallaryFile {
                  position: absolute;
                  left: 0;
                  top: 0;
                  width: 100%;
                  height: 100%;
                  cursor: pointer;
                  opacity: 0;
                }
              }
              .plusIcon {
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                width: 65px;
                height: 65px;
                min-width: 65px;
                background: ${primaryColors.primary2};
                @media (max-width: 599px) {
                  width: 40px;
                  height: 40px;
                  min-width: 40px;
                }
                .plusBtn {
                  min-width: 0;
                  padding: 0;
                  width: 100%;
                  height: 100%;
                  &:hover {
                    background-color: transparent;
                  }
                }
              }
            }
          }

          .pollSec {
            padding: 33px 30px;
            background-color: ${primaryColors.colorF2F3F3};
            width: 100%;
            border-radius: 12px;
            @media (max-width: 599px) {
              padding: 25px 20px;
            }
            .pollCnt {
              font-weight: 500;
              color: ${primaryColors.primary};
              margin-bottom: 28px;
              @media (max-width: 599px) {
                margin-bottom: 20px;
              }
            }
            .option {
              display: flex;
              align-items: center;
              justify-content: space-between;
              background-color: ${primaryColors.white};
              padding: 8px 9px 8px 23px;
              border-radius: 12px;
              margin-bottom: 8px;
              width: 100%;
              text-transform: none;
              text-align: left;
              .optionSec {
                font-weight: 400;
              }
              .numSec {
                width: 46px;
                height: 46px;
                background-color: ${primaryColors.primary2};
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                &.numSec1 {
                  background-color: ${primaryColors.colorEEF3F3};
                  .num {
                    color: ${primaryColors.primary2};
                  }
                }
                &.numSec2 {
                  background: ${primaryColors.color8ACFCF};
                  .num {
                    color: ${primaryColors.primary};
                  }
                }
                .num {
                  font-weight: 400;
                  color: ${primaryColors.white};
                }
              }
            }
            .viewDetails {
              text-decoration: none;
              font-size: 16px;
              font-weight: 500;
              text-align: center;
              display: block;
              color: ${primaryColors.primary2};
              margin-top: 28px;
              @media (max-width: 599px) {
                margin-top: 20px;
              }
              &:hover {
                color: ${primaryColors.primary};
              }
            }
          }
        }
      }
    }
  }

  /* .close_icon {
    position: absolute;
    top: 10px;
    right: 10px;
    margin-top: 0;

    &:hover {
      background-color: transparent;
      opacity: 0.6;
    }
  } */
  /* .MuiDialogContent-root {
    padding: 0px;
    margin-top: 15px;
  } */
  .switchboxversion {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 34px;
    margin-bottom: 15px;
    @media (max-width: 599px) {
      margin-top: 20px;
    }
    h5 {
      color: ${primaryColors?.primary};
    }
    .MuiSwitch-root {
      width: 51px;
      height: 32px;
      .MuiSwitch-switchBase {
        transform: translate(4px, 3.5px);

        .MuiSwitch-thumb {
          width: 24px;
          height: 24px;
        }
        &.Mui-checked {
          transform: translate(23px, 3.5px);
        }
      }
      .MuiSwitch-track {
        border-radius: 20px;
      }
    }
  }

  .modalPara {
    text-align: center;
    max-width: 390px;
    margin: 0 auto;
  }

  .MuiSwitch-root {
  }
  .modalImg {
    padding: 0px 34px;
    /* background: ${primaryColors.colorEDEDF3}; */
    border-radius: 30px;
    text-align: center;
    @media (max-width: 599px) {
      padding: 30px 20px;
    }
    img {
      /* width: 100%; */
      height: auto;
      box-shadow: 0 0 18px -6px #000;
      border-radius: 14px;
    }
    video {
      /* width: 100%; */
      width: auto;
      height: auto;
      object-fit: contain;
      box-shadow: 0 0 18px -6px #000;
      border-radius: 14px;
      max-height: 300px;
    }
  }
  .modal_header {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    /* margin-top: 40px; */
    /* button {
      position: absolute;
      top: 3%;
      right: 3%;
      padding: 0;
    } */

    p {
      font-size: 40px;
      color: ${primaryColors.primary1};
      font-weight: 400;
      text-align: center;
    }
    span {
      display: block;
      width: 420px;
      margin: 0 auto;
      font-size: 16px;
      font-weight: 300;
      color: ${primaryColors.primary};
      text-align: center;
    }
  }

  &.noHeader {
    .modal_header {
      display: none;
    }
  }

  .secheadingModal {
    text-align: center;
    margin-bottom: 32px;
    @media (max-width: 599px) {
      margin-bottom: 25px;
    }
    .HeadingModalHd {
    }
  }

  &.cmnModalStyled {
    .MuiDialogContent-root {
      padding: 0 50px;

      @media (max-width: 599px) {
        padding: 0 30px;
      }
      @media (max-width: 479px) {
        padding: 0 20px;
      }
    }
    &.importContactAddress {
      .MuiDialogContent-root {
        padding-bottom: 30px;
      }
    }
    .MuiPaper-root {
      padding: 44px 0;
      max-height: calc(100% - 64px);
      height: auto;
      max-width: 515px;
      overflow-x: hidden;
      @media (max-width: 599px) {
        padding: 34px 0;
        border-radius: 15px;
      }
      @media (max-width: 479px) {
        padding: 30px 0;
      }
    }
    &.cmnwithCloseModal {
      .modal_header {
        display: inline-block;
        padding: 0 17px;
        p {
          &:empty {
            display: none;
          }
        }
        .close_icon {
          background: transparent;
          padding: 0;
          margin: 0;
          margin-left: auto;
          display: table;
          line-height: 0;
          &:hover {
            svg {
              path {
                fill: ${primaryColors?.primary2};
              }
            }
          }
        }
      }
      .MuiPaper-root {
        padding-top: 14px;
      }
    }
    &.paddingBtmLow {
      .MuiPaper-root {
        padding-bottom: 16px;
      }
    }
  }

  .MuiModal-backdrop {
    background: rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(14px);
  }

  &.babyModal {
    .MuiPaper-root {
      border-radius: 0;
      max-width: 570px;
      /* .MuiBox-root {
        padding-top: 0;
      } */
    }
  }
  &.createPollModal {
    .MuiDialogContent-root {
      padding: 0;
    }
    .createPollWrapper {
      padding: 0 50px;
      padding-top: 28px;
      @media (max-width: 599px) {
        padding: 20px 30px 0 30px;
      }
      @media (max-width: 599px) {
        padding: 20px 20px 0 20px;
      }
    }
    .MuiPaper-root {
      padding-top: 40px;
      @media (max-width: 599px) {
        padding-top: 34px;
      }
      @media (max-width: 479px) {
        padding-top: 30px;
      }
    }
  }
  &.uploadCsvModal_newWrapper {
    .MuiPaper-root {
      max-width: 900px;
    }
    .table_blk {
      @media (max-width: 899px) {
        overflow-x: auto;
      }
      table {
        @media (max-width: 899px) {
          width: 800px;
        }
      }
    }
    .btn_wrap {
      @media (max-width: 599px) {
        flex-wrap: wrap;
        button {
          width: 100%;
        }
      }
    }
  }
  &.importContact {
    .close_icon {
      svg {
        path {
          fill: ${primaryColors?.primary2} !important;
        }
      }
      &:hover {
        svg {
          path {
            fill: ${primaryColors?.primary} !important;
          }
        }
      }
    }
  }
  &.greetingsSendModal {
    .MuiPaper-root {
      max-width: 557px;
      padding: 70px 0;
      @media (max-width: 599px) {
        padding: 50px 0;
      }
    }
  }
  &.shareLinksec {
    .MuiPaper-root {
      max-width: 557px;
      padding: 50px 0;
    }
  }
  .searchingfig {
    display: table;
    margin: 0 auto;
    margin-bottom: 20px;
    position: relative;
    .searchingFigInnr {
      width: 120px;
      height: 120px;
      position: relative;
      border-radius: 50%;
      overflow: hidden;
      margin: 0 auto;
      span {
        width: 100%;
        height: 100%;
        text-align: center;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        background: ${primaryColors.primary2};
      }
      img {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top center;
      }
    }
    .cameraicon {
      width: 30px;
      height: 30px;
      background: #e1e1e1;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      position: absolute;
      right: 0;
      bottom: 0;
      .camerafieldInput {
        position: absolute;
        width: 100%;
        height: 100%;
        left: 0;
        top: 0;
        opacity: 0;
      }
      svg {
        font-size: 17px;
        path {
          color: ${primaryColors?.primary};
        }
      }
    }
  }
`;
