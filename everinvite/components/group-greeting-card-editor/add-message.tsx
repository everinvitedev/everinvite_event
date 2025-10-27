import { useUpdateRecipientMessageForGroupGreeting } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import {
  GET_GREETING_CARD_DETAILS,
  GET_GROUP_GREETING_CARD_DETAILS
} from "@/hooks/react-query/react-key/greetingCard.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import {
  setActiveCardStep,
  setGreetingCardsDetails,
  setIsBackdropSavingLoading,
  setMessageDetails,
  setUserGivenGlobalMsg,
  setUserGivenGlobalMsgTextStyle
} from "@/reduxtoolkit/slices/groupGreetingCardSlice";
import { MessageDetailsBox } from "@/styles/StyledComponents/AddMessagesStyled";
import { UploadWrapper } from "@/styles/StyledComponents/UploadWrapper";
import { primaryColors } from "@/themes/_muiPalette";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomSelect from "@/ui/Filter/CustomSelect";
import AddImageIcon from "@/ui/Icons/AddImageIcon";
import AddStickerIcon from "@/ui/Icons/AddStickerIcon";
import PencilIcon from "@/ui/Icons/PencilIcon";
import {
  Box,
  Button,
  InputLabel,
  List,
  ListItem,
  MenuItem,
  styled,
  Typography
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { memo, useMemo, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import MessaesWrapper from "../MessaesWrapper/MessaesWrapper";
import CardDesignReplayOverview from "./components/card-design-replay-overview";
import FreezedUploadYourOwnCardDesign from "./components/freezed-upload-your-own-card-design";

interface AddMessagesProps {
  goToFirstStep?: () => void;
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

const fontsList = [
  "Arial",
  "Aboreto",
  "Abril Fatface",
  "Alex Brush",
  "Allura",
  "Arvo",
  "Bangers",
  "Barlow Semi Condensed",
  "Bodoni Moda SC",
  "Bungee",
  "Bungee Inline",
  "Bungee Shade",
  "Calistoga",
  "Chelsea Market",
  "Chewy",
  "Dancing Script",
  "Fjalla One",
  "Glegoo",
  "Gloock",
  "Gorditas",
  "Graduate",
  "Gwendolyn",
  "IBM Plex Mono",
  "IBM Plex Sans",
  "Josefin Sans",
  "Judson",
  "Lilita One",
  "Merienda",
  "Montaga",
  "MonteCarlo",
  "Montez",
  "Montserrat Subrayada",
  "Montserrat Underline",
  "Montserrat",
  "New Amsterdam",
  "New Rocker",
  "Nova Cut",
  "Pacifico",
  "Permanent Marker",
  "Pinyon Script",
  "Playball",
  "Playfair",
  "Playwrite NZ",
  "Poppins",
  "Quicksand",
  "Roboto",
  "Rye",
  "Sansita",
  "Sarala",
  "Sen",
  "Send Flowers",
  "Shrikhand",
  "Sigmar",
  "Sigmar One",
  "Silkscreen",
  "Smokum",
  "Sniglet",
  "Spectral",
  "Spicy Rice",
  "Suez One",
  "UnifrakturCook",
  "Vesper Libre",
  "Vollkorn",
  "Zen Loop"
];

export const StyledUploadedFile = styled(Box)`
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  height: 120px;
  &.up_sticker {
    border: 1px dashed ${primaryColors.color919B9B};
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    img {
      width: 90px;
      height: 70px;
      object-fit: cover;
      border-radius: 8px;
    }
  }
  .edit_btn {
    position: absolute;
    top: 15px;
    right: 15px;
    width: 30px;
    height: 30px;
    border-radius: 10px;
    align-items: center;
    justify-content: center;
    min-width: auto;
    padding: 0;
    background: ${primaryColors.primary};
    svg {
      width: 18px;
      path {
        fill: #fff;
      }
    }
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const AddMessage = ({
  buttonClickNext,
  buttonClickPrev,
  goToFirstStep
}: any) => {
  const imageRef = useRef<any>(null);
  const stickerRef = useRef<any>(null);
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  const {
    greetingCard,
    currentRecipientId,
    userGivenGlobalMsg,
    userSavedGlobalMsg,
    userGivenGlobalMsgTextStyle,
    userGivenSavedGreetingCardTemplateDetails,
    userSavedGlobalMsgTextStyle,
    messageDetails,
    userSavedMessageDetails
  }: any = useAppSelector((s) => s.groupGreetingCardSlice);
  const { userData }: any = useAppSelector((s) => s.userSlice);

  const [userGivenData, setUserGivenData] = useState({
    messageStyle: "",
    messageText: "",
    image: "",
    sticker: "",
    signature: ""
  });

  const { mutate: updateRecipientMessageGroupGreeting } =
    useUpdateRecipientMessageForGroupGreeting();

  const userSavedRecipientList = useMemo(() => {
    if (
      !!greetingCard &&
      !!greetingCard?.recipient &&
      greetingCard?.recipient.length > 0
    ) {
      const validatedRecipientList = greetingCard?.recipient?.map(
        (_recipient: any) => ({
          ..._recipient,
          type: !!_recipient?.type ? _recipient?.type : "Global"
        })
      );
      // return greetingCard?.recipient;
      return validatedRecipientList;
    } else {
      return [];
    }
  }, [greetingCard]);

  const getRecipientNames = useMemo(() => {
    return !!userSavedRecipientList && userSavedRecipientList?.length > 0
      ? userSavedRecipientList.map((_recipent: any) => _recipent?.name)
      : [];
  }, []);
  const {
    multiple_card_envelope_id,
    editor_id,
    message,
    image,
    sticker_img,
    signature,
    message_style
  } = useMemo(() => {
    return !!messageDetails
      ? messageDetails
      : {
          multiple_card_envelope_id: "",
          editor_id: "",
          message: "",
          image: "",
          sticker_img: "",
          signature: "",
          message_style: ""
        };
  }, [messageDetails]);

  const userGivenGlobalTextStyle = useMemo(() => {
    const { fontFamily } =
      (!!userGivenGlobalMsgTextStyle &&
        JSON.parse(userGivenGlobalMsgTextStyle)) ||
      {};
    return fontFamily || "";
  }, [userGivenGlobalMsgTextStyle]);

  const userGivenMsgHandeler = (field: any, value: any) => {
    dispatch(setMessageDetails({ ...messageDetails, [field]: value }));
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        resolve(reader.result as string);
      };

      reader.onerror = (error) => reject(error);

      reader.readAsDataURL(file);
    });
  };
  const base64ToFile = (base64String: string, fileName: string): File => {
    const arr = base64String.split(",");
    const mimeMatch = arr[0].match(/:(.*?);/);
    if (!mimeMatch) {
      throw new Error("Invalid base64 string");
    }

    const mime = mimeMatch[1];
    const byteString = atob(arr[1]);
    const byteNumbers = new Array(byteString.length);

    for (let i = 0; i < byteString.length; i++) {
      byteNumbers[i] = byteString.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    return new File([byteArray], fileName, { type: mime });
  };

  const getMimeTypeFromDataURL = (dataURL: string): string | null => {
    const match = dataURL.match(/^data:([^;]+);base64,/);
    console.log("match==========", match);

    return match ? match[1].split("/")[1] : null;
  };

  const userGivenFileHandler = async (field: any, event: any) => {
    const file: any = event.target.files[0];
    if (file) {
      const base64 = await fileToBase64(file);
      dispatch(setMessageDetails({ ...messageDetails, [field]: base64 }));
    }
  };

  const handleBack = () => {
    const {
      message_style: msgStyle,
      message: msg,
      // image: img,
      // sticker_img: strImg,
      signature: sng
    } = messageDetails || {};
    const {
      message_style: UserSavedMsgStyle,
      message: UserSavedMsg,
      // image: UserSavedImg,
      // sticker_img: UserSavedStrImg,
      signature: UserSavedSng
    } = userSavedMessageDetails || {};

    if (
      msgStyle != UserSavedMsgStyle ||
      msg != UserSavedMsg ||
      // img != UserSavedImg ||
      // strImg != UserSavedStrImg ||
      sng != UserSavedSng
    ) {
      // const imageFile = base64ToFile(
      //   img,
      //   `${userData?._id}_image.${getMimeTypeFromDataURL(img)}`
      // );
      // const stickerFile = base64ToFile(
      //   strImg,
      //   `${userData?._id}_sticker.${getMimeTypeFromDataURL(strImg)}`
      // );
      const formData: FormData = new FormData();
      formData.append("card_envelope_id", greetingCard?.card_envelope_id || "");
      formData.append("response_type", "Host");
      formData.append("message", msg);
      formData.append("message_style", msgStyle);
      // formData.append("image", imageFile);
      // formData.append("sticker_img", stickerFile);
      formData.append("signature", sng);

      

      updateRecipientMessageGroupGreeting(formData, {
        onSuccess: (response) => {
          queryClient.invalidateQueries({
            queryKey: [GET_GROUP_GREETING_CARD_DETAILS]
          });
          dispatch(setActiveCardStep({ name: "recipient", step: 2 }));
        }
      });
    } else {
      queryClient.invalidateQueries({
        queryKey: [GET_GROUP_GREETING_CARD_DETAILS]
      });
      dispatch(setActiveCardStep({ name: "recipient", step: 2 }));
    }
  };
  const handleNext = () => {
    const {
      message_style: msgStyle,
      message: msg,
      image: img,
      sticker_img: strImg,
      signature: sng
    } = messageDetails || {};
    const {
      message_style: UserSavedMsgStyle,
      message: UserSavedMsg,
      image: UserSavedImg,
      sticker_img: UserSavedStrImg,
      signature: UserSavedSng
    } = userSavedMessageDetails || {};

    if (
      msgStyle != UserSavedMsgStyle ||
      msg != UserSavedMsg ||
      // img != UserSavedImg ||
      // strImg != UserSavedStrImg ||
      sng != UserSavedSng
    ) {
     
      // const imageFile = base64ToFile(
      //   img,
      //   `${userData?._id}_image.${getMimeTypeFromDataURL(img)}`
      // );
      // const stickerFile = base64ToFile(
      //   strImg,
      //   `${userData?._id}_sticker.${getMimeTypeFromDataURL(strImg)}`
      // );
      const formData: FormData = new FormData();
      formData.append("card_envelope_id", greetingCard?.card_envelope_id || "");
      formData.append("response_type", "Host");
      formData.append("message", msg);
      formData.append("message_style", msgStyle);
      // formData.append("image", imageFile);
      // formData.append("sticker_img", stickerFile);
      formData.append("signature", sng);

      // console.log(
      //   "userGivenData===========================",
      //   `${userData?._id}_sticker.${getMimeTypeFromDataURL(strImg)}`,
      //   `${userData?._id}_image.${getMimeTypeFromDataURL(img)}`
      // );

      updateRecipientMessageGroupGreeting(formData, {
        onSuccess: (response) => {
          queryClient.invalidateQueries({
            queryKey: [GET_GROUP_GREETING_CARD_DETAILS]
          });
          dispatch(setActiveCardStep({ name: "review-send", step: 4 }));
        }
      });
    } else {
      queryClient.invalidateQueries({
        queryKey: [GET_GROUP_GREETING_CARD_DETAILS]
      });
      dispatch(setActiveCardStep({ name: "review-send", step: 4 }));
    }
  };

  const triggerImageInputHandler = () => {
    if (imageRef.current) {
      imageRef.current?.click();
    }
  };

  const triggerStickerInputHandler = () => {
    if (stickerRef.current) {
      stickerRef.current?.click();
    }
  };

  const { _background } = useMemo(() => {
    if (!!greetingCard && Object.keys(greetingCard || {})?.length > 0) {
      const { background } = greetingCard || {};
      const { color: _background } = background || {};
      return {
        _background
      };
    } else {
      return {
        _background: ""
      };
    }
  }, [greetingCard]);
  
  console.log("_background=======================================", _background);

  return (
    <Box
      className="GreeteingsEditWrp"
      sx={{
        ...(!!_background
          ? _background?.includes("#")
            ? { backgroundColor: _background }
            : {
                background: `url(${
                  process.env.NEXT_APP_BASE_URL +
                  "/uploads/texture/" +
                  _background
                }) no-repeat 0 0`,
                backgroundSize: "cover"
              }
          : {})
      }}
    >
      <Box className="cmnOverflowGift">
        <MessaesWrapper
          leftImage={
            greetingCard?.categoryName == "upload_your_own" ? (
              <FreezedUploadYourOwnCardDesign />
            ) : (
              <CardDesignReplayOverview />
            )
          }
          buttonClickNext={handleNext}
          buttonClickPrev={handleBack}
          buttonNameTxt="Message Details"
          hidenext
          isArrowCustom="Review & Send"
        >
          <Box className="topSenderBox" sx={{ marginBottom: "20px" }}>
            <Box className="con-box">
              <Typography variant="body1">Sent To</Typography>
              <List disablePadding>
                {getRecipientNames?.map((_recipent: string) => (
                  <ListItem disablePadding>{_recipent}</ListItem>
                ))}
              </List>
            </Box>
            <Box className="con-box">
              <Typography variant="body1">From</Typography>
              <List disablePadding>
                <ListItem disablePadding>{userData?.fullName}</ListItem>
              </List>
            </Box>
            <Box className="con-box">
              <Box className="form_group">
                <Typography variant="body1" className="btmgapSec">
                  Font style
                </Typography>
                <Box className="input_single select_single select_singleNewstyl">
                  <CustomSelect
                    initialValue={
                      message_style || "Select your font"
                    }
                    MenuProps={{
                      classes: { paper: "custom-menu-paper" } // Add custom class
                    }}
                  >
                    {fontsList?.map((_fonts) => (
                      <MenuItem
                        value={_fonts}
                        onClick={
                          () => userGivenMsgHandeler("message_style", _fonts)
                          // handleFontChangeForGlobalMsg(_fonts)
                        }
                        sx={{
                          fontFamily: _fonts,
                          transition: "font-family 0.3s ease"
                        }}
                      >
                        {_fonts}
                      </MenuItem>
                    ))}
                    {/* <MenuItem value="Normal">Normal</MenuItem>
                    <MenuItem value="Italic">Italic</MenuItem> */}
                  </CustomSelect>
                </Box>
              </Box>
            </Box>
            {/* <Box className="sndNameRowRtt">
              <Button className="editBtnSectn">
                <EditPenIcon />
              </Button>
            </Box> */}
          </Box>
          <Box className="topSenderBox">
            <MessageDetailsBox>
              <Box className="wrapper_innerInfo">
                <InputLabel>Add Message</InputLabel>
                <InputFieldCommon
                  value={message || ""}
                  multiline
                  placeholder="Add your message here..."
                  onChange={(e: any) =>
                    userGivenMsgHandeler("message", e.target.value)
                  }
                />
              </Box>
            </MessageDetailsBox>
          </Box>
          {/* <Box className="topSenderBox">
            <MessageDetailsBox>
              <Box className="wrapper_innerInfo">
                <InputLabel>Add Image</InputLabel>
                {!!image ? (
                  <StyledUploadedFile>
                    <Button
                      className="edit_btn"
                      onClick={triggerImageInputHandler}
                    >
                      <PencilIcon />
                    </Button>
                    <img
                      src={
                        !!image
                          ? // ? !image.includes("data:image/png;base64")
                            !/^data:image\/(png|jpeg|jpg|gif|webp|bmp|svg\+xml);base64,/.test(
                              image
                            )
                            ? process.env.NEXT_APP_BASE_URL +
                              "/uploads/multiple_card/" +
                              image
                            : image
                          : ""
                      }
                    />
                  </StyledUploadedFile>
                ) : (
                  <UploadWrapper
                    className="upload_div full"
                    onClick={triggerImageInputHandler}
                  >
                    <Button className="upload_btn" disableRipple>
                      <i className="icon">
                        <AddImageIcon />
                      </i>
                      <Typography>Add Image</Typography>
                    </Button>
                  </UploadWrapper>
                )}
                <input
                  className="inputUpload"
                  ref={imageRef}
                  type="file"
                  onChange={(e: any) => userGivenFileHandler("image", e)}
                />
              </Box>
            </MessageDetailsBox>
          </Box> */}
          {/* <Box className="topSenderBox">
            <MessageDetailsBox>
              <Box className="wrapper_innerInfo">
                <InputLabel>Add Sticker</InputLabel>
                {!!sticker_img ? (
                  <StyledUploadedFile className="up_sticker">
                    <Button
                      className="edit_btn"
                      onClick={triggerStickerInputHandler}
                    >
                      <PencilIcon />
                    </Button>
                    <Box className="image">
                      <img
                        src={
                          !!sticker_img
                            ? !/^data:image\/(png|jpeg|jpg|gif|webp|bmp|svg\+xml);base64,/.test(
                                sticker_img
                              )
                              ? process.env.NEXT_APP_BASE_URL +
                                "/uploads/multiple_card/" +
                                sticker_img
                              : sticker_img
                            : ""
                        }
                      />
                    </Box>
                  </StyledUploadedFile>
                ) : (
                  <UploadWrapper
                    className="upload_div full"
                    onClick={triggerStickerInputHandler}
                  >
                    <Button className="upload_btn" disableRipple>
                      <i className="icon">
                        <AddStickerIcon />
                      </i>
                      <Typography>Add Stricker</Typography>
                    </Button>
                  </UploadWrapper>
                )}
                <input
                  className="inputUpload"
                  ref={stickerRef}
                  type="file"
                  onChange={(e: any) => userGivenFileHandler("sticker_img", e)}
                />
              </Box>
            </MessageDetailsBox>
          </Box> */}

          <Box className="topSenderBox">
            <MessageDetailsBox>
              <Box className="wrapper_innerInfo">
                <InputLabel>Add Signature</InputLabel>
                <UploadWrapper className="upload_div full textarea_wrap">
                  <Box className="inner_textarea">
                    <Box className="textarea_div">
                      <textarea
                        style={{
                          ...(!!signature ? { fontFamily: "Great Vibes" } : {})
                        }}
                        placeholder="Add Signature"
                        value={signature || ""}
                        name=""
                        id=""
                        onChange={(e: any) =>
                          userGivenMsgHandeler("signature", e.target.value)
                        }
                      />
                    </Box>
                  </Box>
                </UploadWrapper>
              </Box>
            </MessageDetailsBox>
          </Box>
        </MessaesWrapper>
      </Box>
    </Box>
  );
};

export default memo(AddMessage);
