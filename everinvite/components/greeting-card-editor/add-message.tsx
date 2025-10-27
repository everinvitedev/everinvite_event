import { useAppSelector } from "@/hooks/redux/useAppSelector";
import {
  setActiveCardStep,
  setGreetingCardsDetails,
  setIsBackdropSavingLoading,
  setUserGivenGlobalMsg,
  setUserGivenGlobalMsgTextStyle
} from "@/reduxtoolkit/slices/cardsSlice";
import CustomAccordian from "@/ui/CustomAccordian/CustomAccordian";
import {
  Box,
  Button,
  InputLabel,
  List,
  ListItem,
  MenuItem,
  Stack,
  Typography
} from "@mui/material";
import { memo, useEffect, useMemo } from "react";
import { useDispatch } from "react-redux";
import FlipInputSec from "../FlipInputSec/FlipInputSec";
import MessaesWrapper from "../MessaesWrapper/MessaesWrapper";
import EditPenIcon from "@/ui/Icons/EditPenIcon";
import { MessageDetailsBox } from "@/styles/StyledComponents/AddMessagesStyled";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomSelect from "@/ui/Filter/CustomSelect";
import { useQueryClient } from "@tanstack/react-query";
import { GET_GREETING_CARD_DETAILS } from "@/hooks/react-query/react-key/greetingCard.keys";
import {
  useUpdateGlobalMessage,
  useUpdateRecipientMessage
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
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

const AddMessage = ({
  buttonClickNext,
  buttonClickPrev,
  goToFirstStep
}: any) => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const {
    greetingCard,
    currentRecipientId,
    userGivenGlobalMsg,
    userSavedGlobalMsg,
    userGivenGlobalMsgTextStyle,
    userGivenSavedGreetingCardTemplateDetails,
    userSavedGlobalMsgTextStyle
  }: any = useAppSelector((s) => s.cardsSlice);
  const { userData }: any = useAppSelector((s) => s.userSlice);

  const { mutate: updateGlobalMessage } = useUpdateGlobalMessage();
  const { mutate: updateRecipientMessage } = useUpdateRecipientMessage();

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

  const userGivenGlobalTextStyle = useMemo(() => {
    const { fontFamily } =
      (!!userGivenGlobalMsgTextStyle &&
        JSON.parse(userGivenGlobalMsgTextStyle)) ||
      {};
    return fontFamily || "";
  }, [userGivenGlobalMsgTextStyle]);

  const showSavingBackdropLoadingHandler = () => {
    console.log("cameeeeeeeeeeeeeeeeeee");
    // dispatch(setIsBackdropSavingLoading(true));
    // if (!!isBackdropSavingLoading) {
    setTimeout(() => {
      dispatch(setIsBackdropSavingLoading(false));
    }, 2000);
    // }
  };

  const updateCardGlobalMessageHandler = (_callback: any = () => {}) => {
    if (
      userSavedGlobalMsg != userGivenGlobalMsg ||
      userGivenGlobalMsgTextStyle != userSavedGlobalMsgTextStyle
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      updateGlobalMessage(
        {
          card_envelope_id: greetingCard?.card_envelope_id,
          global_message: userGivenGlobalMsg || "",
          global_text: userGivenGlobalMsgTextStyle || ""
        },
        {
          onSuccess: () => {
            _callback();
          },
          onError: () => showSavingBackdropLoadingHandler()
        }
      );
    } else {
      _callback();
    }
  };
  const updateRecipientMessageHandler = (_callback: any = () => {}) => {
    const { recipient: userSavedRecipientData } =
      userGivenSavedGreetingCardTemplateDetails || {};
    const { recipient: userUpdatedRecipientData } = greetingCard || {};
    const modifiedUserSavedRecipientData =
      !!userSavedRecipientData && userSavedRecipientData?.length > 0
        ? userSavedRecipientData?.map((_recipient: any) => ({
            ...(!!_recipient?._id ? { _id: _recipient?._id } : {}),
            name: _recipient?.name,
            email: _recipient?.email,
            number: _recipient?.number,
            message: _recipient?.message,
            text: _recipient?.text,
            type: _recipient?.type
          }))
        : [];
    const modifiedUserUpdatedRecipientData =
      !!userUpdatedRecipientData && userUpdatedRecipientData?.length > 0
        ? userUpdatedRecipientData?.map((_recipient: any) => ({
            ...(!!_recipient?._id ? { _id: _recipient?._id } : {}),
            name: _recipient?.name,
            email: _recipient?.email,
            number: _recipient?.number,
            message: _recipient?.message,
            text: _recipient?.text,
            type: _recipient?.type
          }))
        : [];
    if (
      JSON.stringify(modifiedUserSavedRecipientData) !=
      JSON.stringify(modifiedUserUpdatedRecipientData)
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      const updatedPayload = greetingCard?.recipient?.map(
        (_recipient: any) => ({
          _id: _recipient?._id,
          message:
            _recipient?.type == "Global"
              ? userGivenGlobalMsg
              : _recipient?.message,
          type: _recipient?.type || "Global",
          text: _recipient?.text || ""
        })
      );
      updateRecipientMessage(
        {
          // card_envelope_id: greetingCard?.card_envelope_id,
          // template_id: "66e999786334a34c11e09564",
          // envelope_id: greetingCard?.envelope?._id || "",
          recipients_arr: updatedPayload
        },
        {
          onSuccess: () => {
            _callback();
          },
          onError: () => showSavingBackdropLoadingHandler()
        }
      );
    } else {
      console.log(
        "userSavedGlobalMsg != userGivenGlobalMsg 55555555555555555",
        userSavedGlobalMsg,
        userGivenGlobalMsg
      );
      _callback();
    }
  };

  const handleBack = () => {
    updateCardGlobalMessageHandler(() =>
      updateRecipientMessageHandler(() => {
        dispatch(setActiveCardStep({ name: "recipient", step: 2 }));
        // dispatch(setActiveCardStep({ name: step, step: index }));
        showSavingBackdropLoadingHandler();
        // setActiveStep(index);
        queryClient.invalidateQueries({
          queryKey: [GET_GREETING_CARD_DETAILS]
        });
      })
    );

    // dispatch(setActiveCardStep({ name: "recipient", step: 2 }));
  };
  const handleNext = () => {
    updateCardGlobalMessageHandler(() =>
      updateRecipientMessageHandler(() => {
        dispatch(setActiveCardStep({ name: "review-send", step: 4 }));
        // dispatch(setActiveCardStep({ name: step, step: index }));
        showSavingBackdropLoadingHandler();
        // setActiveStep(index);
        queryClient.invalidateQueries({
          queryKey: [GET_GREETING_CARD_DETAILS]
        });
      })
    );

    // dispatch(setActiveCardStep({ name: "review-send", step: 4 }));
  };
  console.log("userData", userData);
  const handleUserGivenCardGlobalMsg = (_msg: string) => {
    const updatedRecipient =
      !!greetingCard &&
      !!greetingCard?.recipient &&
      greetingCard?.recipient?.length > 0
        ? greetingCard?.recipient?.map((_recipient: any) =>
            // _recipient?._id == currentRecipientId
            //   ? {
            //       ..._recipient,
            //       type: !!_recipient?.type ? _recipient?.type : "Global",
            //       message:
            //         _recipient?.type == "Global" || _recipient?.type == ""
            //           ? _msg
            //           : _recipient?.message || _msg
            //     }
            //   : { ..._recipient}
            ({
              ..._recipient,
              type: !!_recipient?.type ? _recipient?.type : "Global",
              message:
                _recipient?.type == "Global" || _recipient?.type == ""
                  ? _msg
                  : _recipient?.message || _msg
            })
          )
        : [];
    // if (_msg.length <= 220) {
    const updatedPayload = {
      ...greetingCard,
      // cardDetails: {
      //   ...greetingCard?.cardDetails,
      //   globalMsg: _msg || ""
      // },
      recipient: updatedRecipient
    };
    console.log("updatedRecipient==============", updatedRecipient);
    dispatch(setGreetingCardsDetails(updatedPayload));
    dispatch(setUserGivenGlobalMsg(_msg));
    // setUserGivenData({ ...userGivenData, message: _msg });
    // }
  };
  const handleFontChangeForGlobalMsg = (_selectedFont: any) => {
    const updatedRecipient =
      !!greetingCard &&
      !!greetingCard?.recipient &&
      greetingCard?.recipient?.length > 0
        ? greetingCard?.recipient?.map((_recipient: any) => ({
            ..._recipient,
            type: !!_recipient?.type ? _recipient?.type : "Global",
            text:
              _recipient?.type == "Global"
                ? JSON.stringify({ fontFamily: _selectedFont })
                : _recipient?.text || ""
          }))
        : [];
    const updatedPayload = {
      ...greetingCard,
      recipient: updatedRecipient
    };
    console.log("updatedRecipient==============", updatedRecipient);
    dispatch(setGreetingCardsDetails(updatedPayload));
    dispatch(
      setUserGivenGlobalMsgTextStyle(
        JSON.stringify({ fontFamily: _selectedFont })
      )
    );
  };
  console.log("userSavedRecipientList%%%%%%%%%%%%%%%%", userSavedRecipientList);
  console.log(
    "userGivenGlobalTextStyle global text=========",
    // userGivenGlobalMsgTextStyle != userSavedGlobalMsgTextStyle,
    userGivenGlobalTextStyle,
    userGivenGlobalMsgTextStyle
    // userSavedGlobalMsgTextStyle
  );

  return (
    <Box className="GreeteingsEditWrp greyBack">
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
                {/* <Stack
                    className="top_label"
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Typography className="label_text"></Typography>
                  </Stack> */}
                <Typography variant="body1" className="btmgapSec">
                  Font style
                </Typography>
                <Box className="input_single select_single select_singleNewstyl">
                  <CustomSelect
                    initialValue={
                      userGivenGlobalTextStyle || "Select your font"
                    }
                    MenuProps={{
                      classes: { paper: "custom-menu-paper" } // Add custom class
                    }}
                  >
                    {fontsList?.map((_fonts) => (
                      <MenuItem
                        value={_fonts}
                        onClick={() => handleFontChangeForGlobalMsg(_fonts)}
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
                <InputLabel>Global Message</InputLabel>
                <InputFieldCommon
                  placeholder="Add your message here..."
                  multiline
                  rows={4}
                  value={userGivenGlobalMsg}
                  onChange={(e) => handleUserGivenCardGlobalMsg(e.target.value)}
                />
              </Box>
            </MessageDetailsBox>
          </Box>
          <Box className="accordinBoxMain">
            <CustomAccordian items={userSavedRecipientList} />
          </Box>
        </MessaesWrapper>
      </Box>
    </Box>
  );
};

export default memo(AddMessage);
