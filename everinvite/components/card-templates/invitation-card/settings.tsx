import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { setActiveCardStep } from "@/reduxtoolkit/slices/cardTemplateSlice";
import { InvitaionEventStyled } from "@/styles/StyledComponents/InvitaionEventStyled";
import { SwitchWithHeadStyled } from "@/styles/StyledComponents/SwitchWithHeadStyled";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import { primaryColors } from "@/themes/_muiPalette";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CustomSwitch from "@/ui/CustomSwitch/CustomSwitch";
import CrossIcon2 from "@/ui/Icons/CrossIcon2";
import EditPenIcon from "@/ui/Icons/EditPenIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  List,
  ListItem,
  Radio,
  RadioGroup,
  Stack,
  Typography
} from "@mui/material";
import React, { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
// import MessaesWrapperInvitation from "../MessaesWrapper/MessaesWrapperInvitation";
// import TemplatePreviewWithCard from "./components/template-preview-with-card";
import {
  useCardSettingDelete,
  useCardSettingUpdate
} from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import { useQueryClient } from "@tanstack/react-query";
import { GET_GREETING_CARD_DETAILS } from "@/hooks/react-query/react-key/greetingCard.keys";
import MessaesWrapperInvitation from "@/components/MessaesWrapper/MessaesWrapperInvitation";
import InvitationTemplateCardPreview from "./invitation-template-card-preview";
import BtnLoader from "@/components/BtnLoader/BtnLoader";
// import BtnLoader from "../BtnLoader/BtnLoader";
// import FreezedUploadYourOwnInvitationCard from "./components/freezed-upload-your-own-invitation-card";

const Settings = () => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );

  const [isUserAddingQuestions, setIsUserAddingQuestions] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userSelectedQuestion, setUserSelectedQuestion] = useState<any>({
    question: "",
    options: [""]
  });

  const { mutate: addQustions, isPending: addQuestionLoader } =
    useCardSettingUpdate();
  const { mutate: deleteQustions, isPending: deleteQuestionLoader } =
    useCardSettingDelete();

  const { eventRelatedQuestionsListByAdmin, eventRelatedQuestionsListByUser } =
    useMemo(() => {
      if (
        !!cardTemplateDetails &&
        !!cardTemplateDetails?.card_question_data &&
        cardTemplateDetails?.card_question_data.length > 0
      ) {
        let adminFilteredQuestions: any = [];
        let userFilteredQuestions: any = [];
        cardTemplateDetails?.card_question_data?.map((_ques: any) => {
          if (_ques?.added_by == "Admin") {
            adminFilteredQuestions.push(_ques);
          } else {
            userFilteredQuestions.push(_ques);
          }
        });
        return {
          eventRelatedQuestionsListByAdmin: adminFilteredQuestions,
          eventRelatedQuestionsListByUser: userFilteredQuestions
        };
      } else {
        return {
          eventRelatedQuestionsListByAdmin: [],
          eventRelatedQuestionsListByUser: []
        };
      }
    }, [cardTemplateDetails]);

  const navigateToNextModule = useCallback(() => {
    dispatch(
      setActiveCardStep({
        name: "add_guest",
        step: 3
      })
    );
  }, []);
  const navigateToPrevModule = useCallback(() => {
    dispatch(
      setActiveCardStep({
        // name: "gifting",
        // step: 2
        name: "event_details",
        step: 1
      })
    );
  }, []);

  const userAddingQuesHandler = () =>
    setIsUserAddingQuestions(!isUserAddingQuestions);

  const userDeleteQuestionModalHandler = () =>
    setIsDeleteModalOpen(!isDeleteModalOpen);

  const userSelectedQuestionHandler = (_action: string, _ques: any) => {
    const { question, options, _id } = _ques || {};
    setUserSelectedQuestion({ question, options, _id });
    if (_action == "edit") {
      userAddingQuesHandler();
    } else {
      userDeleteQuestionModalHandler();
    }
  };

  const addOption = () => {
    setUserSelectedQuestion({
      ...userSelectedQuestion,
      options: [...(userSelectedQuestion?.options || []), ""]
    });
  };

  const userGivenQuestHandler = (_type: any, _value: any, _index: any) => {
    setUserSelectedQuestion({
      ...userSelectedQuestion,
      question: _value
    });
  };

  const userGivenOptionHandler = (_value: any, _index: any) => {
    setUserSelectedQuestion({
      ...userSelectedQuestion,
      options: userSelectedQuestion?.options?.map((_option: any, _indx: any) =>
        _index == _indx ? _value : _option
      )
    });
  };

  const addQuestionBtnHandler = useMemo(() => {
    const { question, options, _id } = userSelectedQuestion || {};
    console.log(
      "showwwwwwwwwwwwwwwwwww====================",
      !!question,
      options
    );

    const updatedValidOptions =
      options?.length > 0 ? options?.map((_opt: string) => _opt.trim()) : [];

    const savedQues: any =
      eventRelatedQuestionsListByUser &&
      eventRelatedQuestionsListByUser?.length > 0
        ? eventRelatedQuestionsListByUser?.filter(
            (_ques: any) => _ques?._id == _id
          )
        : [];
    if (!!_id) {
      const { question: savedQuestion, options: savedOptions } =
        savedQues[0] || {};
      if (
        !!question &&
        !!question?.trim() &&
        question == savedQuestion &&
        JSON.stringify(savedOptions) == JSON.stringify(options) &&
        updatedValidOptions?.includes("")
      ) {
        return true;
      } else {
        return false;
      }
    } else {
      if (
        !!question &&
        !!question?.trim() &&
        options?.length > 0 &&
        !updatedValidOptions?.includes("")
      ) {
        return false;
      } else {
        return true;
      }
    }
  }, [userSelectedQuestion, eventRelatedQuestionsListByUser]);

  const userSubmitQuestion = () => {
    const { question, options, _id } = userSelectedQuestion || {};

    addQustions(
      {
        question,
        options,
        ...(!!_id
          ? { card_envelope_question_id: _id }
          : !!cardTemplateDetails?.card_envelope_id
          ? { card_envelope_id: cardTemplateDetails?.card_envelope_id }
          : {})
      },
      {
        onSuccess: () => {
          userAddingQuesHandler();
          setUserSelectedQuestion({ question: "", options: [""] });
          queryClient.invalidateQueries({
            queryKey: [GET_GREETING_CARD_DETAILS]
          });
        },
        onError: () => {}
      }
    );
  };

  const userDeleteQuestion = () => {
    const { _id } = userSelectedQuestion || {};
    deleteQustions(
      { id: _id },
      {
        onSuccess: () => {
          userDeleteQuestionModalHandler();
          setUserSelectedQuestion({ question: "", options: [""] });
          queryClient.invalidateQueries({
            queryKey: [GET_GREETING_CARD_DETAILS]
          });
        },
        onError: () => {}
      }
    );
  };

  const onCloseAddQuestionModal = () => {
    userAddingQuesHandler();
    setUserSelectedQuestion({ question: "", options: [""] });
  };
  const deleteOptionHandler = (_option: any) => {
    setUserSelectedQuestion({
      ...userSelectedQuestion,
      options: userSelectedQuestion?.options?.filter(
        (_opt: any) => _option != _opt
      )
    });
  };

  const enableAdminQuationHandler = useCallback(
    (_id: any, _status: any) => {
      addQustions(
        {
          card_envelope_question_id: _id,
          isEnabled: _status
        },
        {
          onSuccess: (response) => {
            // userAddingQuesHandler();
            // setUserSelectedQuestion({ question: "", options: [""] });
            queryClient.invalidateQueries({
              queryKey: [GET_GREETING_CARD_DETAILS]
            });
          },
          onError: () => {}
        }
      );
    },
    [eventRelatedQuestionsListByAdmin]
  );

  console.log("showwwwwwwwwwwwwwwww(((((((((((", userSelectedQuestion);

  return (
    <Box
      className="GreeteingsEditWrp"
      sx={{
        ...(!!cardTemplateDetails?.background?.color
          ? cardTemplateDetails?.background?.color?.includes("#")
            ? { backgroundColor: cardTemplateDetails?.background?.color }
            : {
                background: `url(${
                  process.env.NEXT_APP_BASE_URL +
                  "/uploads/texture/" +
                  cardTemplateDetails?.background?.color
                }) no-repeat 0 0`,
                backgroundSize: "cover"
              }
          : {})
      }}
    >
      <InvitaionEventStyled className="cmnOverflowGift">
        <MessaesWrapperInvitation
          // leftImage={<TemplatePreviewWithCard customClass="greetingsEditors" />}
          leftImage={
            <InvitationTemplateCardPreview isAutoAnimationInactive={true} />
          }
          buttonNameTxt="Setting"
          buttonClickNext={navigateToNextModule}
          buttonClickPrev={navigateToPrevModule}
          extraClass="invitationwrapEdit"
          buttonWithNext="Add Guest"
          hidenext
          isArrowCustom="Add Guest"
        >
          <Box className="eventDetailsWrppr">
            <Typography variant="h4" className="eventHead">
              Settings
            </Typography>
            <Box className="eventDetailsInnr">
              {!!eventRelatedQuestionsListByAdmin &&
                eventRelatedQuestionsListByAdmin?.length > 0 &&
                eventRelatedQuestionsListByAdmin?.map(
                  (_adminQues: any) =>
                    _adminQues?.question !=
                      "Want to add how many guest coming in the event question?" && (
                      <Box className="cmnBackBox foodSelectWish">
                        <SwitchWithHeadStyled>
                          <Box className="enableSwitchGift">
                            <Box className="enableSwitchGiftLf">
                              <Typography variant="body1">
                                {_adminQues?.question || ""}
                              </Typography>
                            </Box>
                            <Box className="enableSwitchGiftRt">
                              <CustomSwitch
                                checked={!!_adminQues?.isEnabled}
                                // checked={checkedAdminSetQuesIds.includes(`${_adminQues?._id}`)}
                                onChange={(e) => {
                                  // setCheckedAdminSetQuesIds(e.target.checked);
                                  // console.log("showwwwwwwwwwwww", e.target.checked);
                                  enableAdminQuationHandler(
                                    _adminQues?._id,
                                    e.target.checked
                                  );
                                }}
                              />
                            </Box>
                          </Box>
                        </SwitchWithHeadStyled>
                        <Box className="foodpreferncSlct">
                          <RadioGroup
                            aria-labelledby="demo-radio-buttons-group-label"
                            name="radio-buttons-group"
                          >
                            {_adminQues?.options &&
                              _adminQues?.options?.length > 0 &&
                              _adminQues?.options?.map((options: any) => (
                                <FormControlLabel
                                  value={options || ""}
                                  control={<Radio />}
                                  label={options || ""}
                                />
                              ))}
                          </RadioGroup>
                        </Box>
                      </Box>
                    )
                )}

              {!!eventRelatedQuestionsListByUser &&
                eventRelatedQuestionsListByUser?.length > 0 &&
                eventRelatedQuestionsListByUser?.map((_userQuestion: any) => (
                  <Box className="cmnBackBox extraQuestion">
                    <Box className="questionEditTop">
                      <Box className="questionEditTopLft">
                        <Typography variant="h6">
                          {_userQuestion?.question || ""}
                        </Typography>
                      </Box>

                      <Box className="questionEditTopRtt">
                        <List>
                          <ListItem>
                            <Button
                              onClick={() =>
                                userSelectedQuestionHandler(
                                  "edit",
                                  _userQuestion
                                )
                              }
                            >
                              <EditPenIcon
                                IconColor={primaryColors?.primary2}
                              />
                            </Button>
                          </ListItem>

                          <ListItem>
                            <Button
                              onClick={() =>
                                userSelectedQuestionHandler(
                                  "delete",
                                  _userQuestion
                                )
                              }
                            >
                              <TrashIcon IconColor={primaryColors?.primary2} />
                            </Button>
                          </ListItem>
                        </List>
                      </Box>
                    </Box>
                    <Box className="foodpreferncSlct">
                      <RadioGroup
                        aria-labelledby="demo-radio-buttons-group-label"
                        name="radio-buttons-group"
                      >
                        {_userQuestion?.options &&
                          _userQuestion?.options?.length > 0 &&
                          _userQuestion?.options?.map((_option: any) => (
                            <FormControlLabel
                              value={_option}
                              control={<Radio />}
                              label={_option || ""}
                            />
                          ))}
                      </RadioGroup>
                    </Box>
                  </Box>
                ))}

              <CustomButtonPrimary
                variant="contained"
                color="primary"
                className="addQuestnBtn"
                onClick={userAddingQuesHandler}
              >
                {`Add ${
                  eventRelatedQuestionsListByUser?.length > 0 ? "More " : ""
                }Question`}
              </CustomButtonPrimary>
            </Box>
          </Box>
        </MessaesWrapperInvitation>
      </InvitaionEventStyled>
      {/* Add Question */}
      <MuiModalWrapper
        open={isUserAddingQuestions}
        onClose={onCloseAddQuestionModal}
        noHeader
        className="createPollModal cmnModalStyled"
      >
        <Box className="modalHead">
          <Typography variant="h2">
            {userSelectedQuestion?._id ? "Update" : "Add"} Question
          </Typography>
          <Button
            type="button"
            className="crossBtn"
            disableRipple
            onClick={userAddingQuesHandler}
          >
            <CrossIcon2 />
          </Button>
        </Box>
        <BtoBModalWrap className="createPollWrapper">
          <Grid container spacing={2.5} className="createPoll">
            <Grid item xs={12} className="createPollInput eventlistedInput">
              <InputFieldCommon
                value={userSelectedQuestion?.question || ""}
                placeholder="Enter poll subject"
                isHeading
                headingText="Question"
                className="cmnPadding"
                onChange={(e) =>
                  userGivenQuestHandler("question", e.target.value, "")
                }
              />
            </Grid>
            <Grid item xs={12} className="createPollInput radioGrpCustom">
              <FormControl className="optionSec">
                <FormLabel id="demo-controlled-radio-buttons-group">
                  Option
                </FormLabel>
                {!!userSelectedQuestion?.options &&
                  userSelectedQuestion?.options?.length > 0 &&
                  userSelectedQuestion?.options?.map(
                    (_option: any, _index: any) => (
                      <InputFieldCommon
                        value={_option || ""}
                        placeholder="Enter poll Option"
                        onChange={(e) =>
                          userGivenOptionHandler(e.target.value, _index)
                        }
                        className="cmnPadding"
                        adorMentIcon={
                          <Box className="editDeleteBtn">
                            {userSelectedQuestion?.options?.length > 1 && (
                              <List sx={{ display: "flex" }}>
                                <ListItem sx={{ padding: "8px 0" }}>
                                  <Button
                                    sx={{ minWidth: "40px" }}
                                    onClick={() => deleteOptionHandler(_option)}
                                  >
                                    <TrashIcon />
                                  </Button>
                                </ListItem>
                              </List>
                            )}
                          </Box>
                        }
                        sx={{
                          ...(userSelectedQuestion?.options?.length > 0
                            ? { marginBottom: "12px" }
                            : {})
                        }}
                      />
                    )
                  )}
              </FormControl>
            </Grid>
          </Grid>
          <Button className="addNew" onClick={addOption}>
            Add New Option
          </Button>
          <Stack
            direction="column"
            alignItems="center"
            className="Btn_Stack createPollBtn"
          >
            {!addQuestionLoader ? (
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                fullWidth
                disabled={addQuestionBtnHandler}
                onClick={userSubmitQuestion}
              >
                Add Question
              </CustomButtonPrimary>
            ) : (
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                fullWidth
              >
                <BtnLoader
                  btnText={`${
                    userSelectedQuestion?._id ? "Updating" : "Adding"
                  } Question...`}
                />
              </CustomButtonPrimary>
            )}
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper>

      {/* DELETE CONFIRMATION MODAL */}
      <MuiModalWrapper
        open={isDeleteModalOpen}
        onClose={userDeleteQuestionModalHandler}
        noHeader
        className="cmnModalStyled greetingsSendModal"
      >
        <BtoBModalWrap className="greetingSent top">
          <Box className="greetingsSentTxt">
            <Typography variant="h2" className="greetingsSentHead">
              Delete Question?
            </Typography>
            <Typography className="greetingsSentPara">
              Are you sure to delete {userSelectedQuestion?.question}? This will
              permanently remove the question from your list. Are you sure you
              want to proceed?
            </Typography>
          </Box>
          <Stack
            direction="column"
            alignItems="center"
            className="Btn_Stack gapmarginTop"
          >
            {!deleteQuestionLoader ? (
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                onClick={userDeleteQuestion}
                fullWidth
                type="submit"
                disableRipple
              >
                Yes
              </CustomButtonPrimary>
            ) : (
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                fullWidth
                disableRipple
              >
                <BtnLoader btnText={`Deleting Question...`} />
              </CustomButtonPrimary>
            )}
            <CustomButtonPrimary
              variant="text"
              color="primary"
              fullWidth
              onClick={userDeleteQuestionModalHandler}
              disableRipple
            >
              No
            </CustomButtonPrimary>
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper>
    </Box>
  );
};

export default memo(Settings);
