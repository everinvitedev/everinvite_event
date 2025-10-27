import assest from "@/json/assest";
import { addrguestList } from "@/json/mock/demo.mock";
import { RecipientListProps } from "@/reduxtoolkit/interfaces/interfaces";
import { AddGuestStyled } from "@/styles/StyledComponents/AddGuestStyled";
import {
  AddRecipientStack,
  ButtonStack,
  RecipientListTable,
  RecipientRight
} from "@/styles/StyledComponents/AddRecipientsStyled";
import {
  Box,
  Button,
  Grid,
  IconButton,
  Link,
  List,
  ListItem,
  Paper,
  Stack,
  StackProps,
  Theme,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import Image from "next/image";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { ButtonSize } from "typescript/enums";
// import FlowCommonButton from "../RecipientComponent/FlowCommonButton";
// import GuestSidebar from "../RecipientComponent/GuestSidebar";
import {
  setActiveCardStep,
  setCardTemplateDetails,
  setIsBackdropSavingLoading
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { useDispatch } from "react-redux";
// import AddGuestLeftSidebar from "./components/add-guest-left-sidebar";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import PencilIcon from "@/ui/Icons/PencilIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
// import EditGuestModal from "./modals/edit-guest-modal";
// import AddGuestModal from "./modals/add-guest-modal";
// import DeleteGuestModal from "./modals/delete-guest-modal";
import {
  useAddRecipient,
  useRemoveRecipient
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { GET_GREETING_CARD_DETAILS } from "@/hooks/react-query/react-key/greetingCard.keys";
import { decryptID } from "@/lib/functions/_helpers.lib";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import BackArrowIocn from "@/ui/Icons/BackArrowIocn";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { toast } from "sonner";
import AddRecipientsModal from "../common/modals/add-recipients-modal";
import DeleteRecipientModal from "../common/modals/delete-recipient-modal";
import EditRecipientsModal from "../common/modals/edit-recipients-modal";
import AddGuestLeftSection from "./add-guest-left-section";

interface AddRecipientsInterface {
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

type AddRecipientsProps = StackProps & AddRecipientsInterface;

const AddGuest = () => {
  const [recipientList, setRecipientList] = useState(false);

  const handleClick = () => {
    setRecipientList(true);
  };

  const [recipients, setRecipients] =
    useState<RecipientListProps[]>(addrguestList);

  const handleRemoveRecipient = (id: number) => {
    setRecipients(
      recipients.filter((recipient) => recipient.recipientId !== id)
    );
  };

  const [cardOpen, setCardOpenUpdate] = useState(false);

  const cardOpenPop = () => {
    setCardOpenUpdate(false);
  };

  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));

  const router = useRouter();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const { cardTemplateDetails, userGivenSavedCardTemplateDetails }: any =
    useAppSelector((s) => s.cardTemplateSlice);

  const isSmallScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down(1200)
  );

  const [isDeleteRecipientModalOpen, setIsDeleteRecipientModalOpen] =
    useState(false);
  const [isAddContactModalOpen, setIsAddContactModalOpen] = useState(false);
  const [modalActionType, setModalActionType] = useState("");
  const [isEditRecipientModalOpen, setIsEditRecipientModalOpen] =
    useState(false);
  const [selectedRecipientDetails, setSelectedRecipientDetails] = useState<any>(
    {}
  );
  const [cardTemplateId, setCardTemplateId] = useState("");

  const { mutate: addRecipient, isPending } = useAddRecipient();
  const { mutate: removeRecipient, isPending: removeRecipentLoader } =
    useRemoveRecipient();

  const userSavedRecipientList = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient.length > 0
    ) {
      return cardTemplateDetails?.recipient;
    } else {
      return [];
    }
  }, [cardTemplateDetails]);

  const showSavingBackdropLoadingHandler = () => {
    console.log("cameeeeeeeeeeeeeeeeeee");
    // dispatch(setIsBackdropSavingLoading(true));
    // if (!!isBackdropSavingLoading) {
    setTimeout(() => {
      dispatch(setIsBackdropSavingLoading(false));
    }, 2000);
    // }
  };

  const addRecipientList = (_callback = () => {}) => {
    const {
      recipient: userSavedRecipientData,
      isGuestListVisible: userSavedGuestListVisibleStatus
    } = userGivenSavedCardTemplateDetails || {};
    const {
      recipient: userUpdatedRecipientData,
      isGuestListVisible: userUpdateGuestListVisibleStatus
    } = cardTemplateDetails || {};
    const modifiedUserSavedRecipientData =
      !!userSavedRecipientData && userSavedRecipientData?.length > 0
        ? userSavedRecipientData?.map((_recipient: any) => ({
            ...(!!_recipient?._id ? { _id: _recipient?._id } : {}),
            name: _recipient?.name,
            email: _recipient?.email,
            number: _recipient?.number
          }))
        : [];
    const modifiedUserUpdatedRecipientData =
      !!userUpdatedRecipientData && userUpdatedRecipientData?.length > 0
        ? userUpdatedRecipientData?.map((_recipient: any) => ({
            ...(!!_recipient?._id ? { _id: _recipient?._id } : {}),
            name: _recipient?.name,
            email: _recipient?.email,
            number: _recipient?.number
          }))
        : [];

    console.log(
      "showwwwwwwwwwww when update",
      JSON.stringify(modifiedUserSavedRecipientData) !=
        JSON.stringify(modifiedUserUpdatedRecipientData),
      modifiedUserSavedRecipientData,
      modifiedUserUpdatedRecipientData,
      userGivenSavedCardTemplateDetails
    );

    if (
      JSON.stringify(modifiedUserSavedRecipientData) !=
        JSON.stringify(modifiedUserUpdatedRecipientData) ||
      JSON.stringify(userSavedGuestListVisibleStatus) !=
        JSON.stringify(userUpdateGuestListVisibleStatus)
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      const getNewlyAddedRecipient = (array1: any, array2: any) => {
        return array2.filter((item2: any) => {
          // Check if any item in array1 matches item2
          return !array1.some((item1: any) => {
            // Match based on '_id' or fallback to 'name', 'email', and 'number'
            return (
              item1._id === item2._id ||
              (item1.name === item2.name &&
                item1.email === item2.email &&
                item1.number === item2.number)
            );
          });
        });
      };

      const updatedPayload = getNewlyAddedRecipient(
        !!userSavedRecipientData && userSavedRecipientData?.length > 0
          ? userSavedRecipientData
          : [],
        !!userUpdatedRecipientData && userUpdatedRecipientData?.length > 0
          ? userUpdatedRecipientData
          : []
      );
      const addRecipientPayload = {
        card_envelope_id: cardTemplateDetails?.card_envelope_id,
        template_id: cardTemplateId || "",
        envelope_id: cardTemplateDetails?.envelope?._id || "",
        recipient_type: "Normal",

        ...(JSON.stringify(modifiedUserSavedRecipientData) !=
        JSON.stringify(modifiedUserUpdatedRecipientData)
          ? {
              recipients_arr:
                !!updatedPayload && updatedPayload?.length > 0
                  ? updatedPayload
                  : []
            }
          : {}),
        ...(JSON.stringify(userSavedGuestListVisibleStatus) !=
        JSON.stringify(userUpdateGuestListVisibleStatus)
          ? { isGuestListVisible: !!cardTemplateDetails?.isGuestListVisible }
          : {})
      };
      console.log("addRecipientPayload=============", addRecipientPayload);

      addRecipient(addRecipientPayload, {
        onSuccess: () => {
          _callback();
          queryClient.invalidateQueries({
            queryKey: [GET_GREETING_CARD_DETAILS]
          });
          showSavingBackdropLoadingHandler();
        },
        onError: () => showSavingBackdropLoadingHandler()
      });
    } else {
      _callback();
    }
  };

  const navigateToNextModule = useCallback(() => {
    console.log("userSavedRecipientList", cardTemplateDetails?.recipient);
    if (!(cardTemplateDetails?.recipient?.length > 0)) {
      toast.error("Please add guest.");
      return false;
    }
    addRecipientList(() => {
      dispatch(
        setActiveCardStep({
          name: "review_and_send",
          step: 4
        })
      );
    });
  }, [userGivenSavedCardTemplateDetails, cardTemplateDetails]);
  const navigateToPrevModule = useCallback(() => {
    addRecipientList(() => {
      // userSavedRecipientList?.length > 0
      //   ? dispatch(
      //       setActiveCardStep({
      //         name: "settings",
      //         step: 3
      //       })
      //     )
      //   : toast.error("Please add recipient");
      dispatch(
        setActiveCardStep({
          name: "settings",
          step: 2
        })
      );
    });
  }, [userGivenSavedCardTemplateDetails, cardTemplateDetails]);

  const editModalHandler = useCallback(
    () => setIsEditRecipientModalOpen(!isEditRecipientModalOpen),
    [isEditRecipientModalOpen]
  );

  const getSelectedRecipientDetails = (_details: any) => {
    const { name, email, number, _id } = _details || {};
    setSelectedRecipientDetails({ _id, fullName: name, email, phone: number });
  };

  const handelAddContactModal = (_type: string) => {
    setIsAddContactModalOpen(!isAddContactModalOpen);
    setModalActionType(_type);
    if (!_type && isSmallScreen) {
      setCardOpenUpdate(!cardOpen);
    }
  };

  const deleteContactModalHandler = (_details: any) => {
    const { name, email, number, _id } = _details || {};
    setIsDeleteRecipientModalOpen(!isDeleteRecipientModalOpen);
    setSelectedRecipientDetails({ _id, name, email, phone: number });
  };

  const contactDeleteHandler = () => {
    const { _id }: any = selectedRecipientDetails || {};
    if (!!_id) {
      removeRecipient(
        { recipient_id: _id },
        {
          onSuccess: () => {
            const { recipient: userSavedRecipientData } =
              userGivenSavedCardTemplateDetails || {};
            const { recipient: userUpdatedRecipientData } =
              cardTemplateDetails || {};
            const modifiedUserSavedRecipientData =
              !!userSavedRecipientData && userSavedRecipientData?.length > 0
                ? userSavedRecipientData?.map((_recipient: any) => ({
                    ...(!!_recipient?._id ? { _id: _recipient?._id } : {}),
                    name: _recipient?.name,
                    email: _recipient?.email,
                    number: _recipient?.number
                  }))
                : [];
            const modifiedUserUpdatedRecipientData =
              !!userUpdatedRecipientData && userUpdatedRecipientData?.length > 0
                ? userUpdatedRecipientData?.map((_recipient: any) => ({
                    ...(!!_recipient?._id ? { _id: _recipient?._id } : {}),
                    name: _recipient?.name,
                    email: _recipient?.email,
                    number: _recipient?.number
                  }))
                : [];
            if (
              JSON.stringify(modifiedUserSavedRecipientData) !=
              JSON.stringify(modifiedUserUpdatedRecipientData)
            ) {
              const updatedRecipentPayload = userSavedRecipientList?.filter(
                (_contact: any) => _contact?._id != _id
              );
              const updatedPayload = {
                ...cardTemplateDetails,
                recipient: updatedRecipentPayload
              };
              dispatch(setCardTemplateDetails(updatedPayload));
            } else {
              queryClient.invalidateQueries({
                queryKey: [GET_GREETING_CARD_DETAILS]
              });
            }
            setIsDeleteRecipientModalOpen(!isDeleteRecipientModalOpen);
          }
        }
      );
    } else {
      console.log("came here");

      const selectedContact = {
        name: selectedRecipientDetails?.name || "",
        email: selectedRecipientDetails?.email || "",
        number: selectedRecipientDetails?.phone || ""
      };
      const updatedRecipentPayload = userSavedRecipientList?.filter(
        (_contact: any) => {
          const { type, ...rest } = _contact || {};
          return JSON.stringify(rest) !== JSON.stringify(selectedContact);
        }
      );
      console.log("came here", userSavedRecipientList, selectedContact);
      const updatedPayload = {
        ...cardTemplateDetails,
        recipient: updatedRecipentPayload
      };
      dispatch(setCardTemplateDetails(updatedPayload));
      setIsDeleteRecipientModalOpen(!isDeleteRecipientModalOpen);
    }
  };

  useEffect(() => {
    const { query }: any = router;
    if (
      !!query &&
      !!query?.params &&
      query?.params?.length == 2 &&
      !!query?.params[1]
    ) {
      const template_id = decryptID(query?.params[1] || "");
      console.log("404 in", template_id);
      if (!!template_id) {
        setCardTemplateId(template_id);
      } else {
      }
    } else {
    }
  }, [router]);

  console.log("showwwwwwwwwwww when add", cardTemplateDetails?.recipient);
  console.log(
    "selectedRecipientDetails---------------------------------------------------->",
    selectedRecipientDetails
  );

  return (
    <Box className="GreeteingsEditWrp greyBack">
      <AddGuestStyled className="invitationGuestStyld addInviteGuest cmnOverflowGift">
        <AddRecipientStack
          className="invitationWrapEdit"
          direction="row"
          flexWrap="wrap"
        >
          {/* <GuestSidebar
            recipientListShow={handleClick}
            className="active"
            crossModalClose={cardOpenPop}
            NextClickCard={navigateToNextModule}
            prevClickCard={navigateToPrevModule}
          /> */}
          <AddGuestLeftSection
            recipientListShow={handleClick}
            className={cardOpen ? "active" : ""}
            crossModalClose={cardOpenPop}
            NextClickCard={navigateToNextModule}
            prevClickCard={navigateToPrevModule}
            handelAddContactModal={handelAddContactModal}
            _callBackAction={() =>
              isSmallScreen ? setCardOpenUpdate(!cardOpen) : null
            }
          />
          <RecipientRight className="rttPanel">
            <Paper elevation={0} className="shadow-primary right-paper-section">
              {userSavedRecipientList?.length > 0 ? (
                <Box className="recipient-list-wrapper">
                  <Stack direction="row" className="recipentRownw">
                    <Typography variant="h3">Recipient List</Typography>
                    {!isLargeScreen && (
                      <CustomButtonPrimary
                        variant="contained"
                        color="primary"
                        className="outline-backBtn outlineCardUpdate"
                        onClick={() => setCardOpenUpdate(!cardOpen)}
                      >
                        Add Recipient
                      </CustomButtonPrimary>
                    )}
                  </Stack>

                  <List disablePadding>
                    {userSavedRecipientList.map((_item: any) => (
                      <ListItem disablePadding key={_item.recipientId}>
                        {/* <RecipientList
                          {...item}
                          onRemove={handleRemoveRecipient}
                        /> */}
                        <RecipientListTable>
                          <Grid container spacing={1} alignItems="center">
                            <Grid item lg={3.5} xs={12}>
                              <Typography variant="body1">
                                {_item?.name}
                              </Typography>
                            </Grid>
                            <Grid item lg={3.5} xs={12}>
                              <Typography
                                variant="body1"
                                className="linkedAnc email"
                              >
                                <Link href={`mailto:${_item?.email}`}>
                                  {_item?.email}
                                </Link>
                              </Typography>
                            </Grid>
                            <Grid item lg={3} xs={12}>
                              <Typography
                                variant="body1"
                                className="linkedAnc phone"
                              >
                                <Link href={`tel:${_item?.number}`}>
                                  {_item?.number}
                                </Link>
                              </Typography>
                            </Grid>
                            <Grid item lg={2} xs={12}>
                              <Stack
                                direction="row"
                                justifyContent="flex-end"
                                className="iconbtn-group"
                              >
                                <IconButton
                                  onClick={() => {
                                    getSelectedRecipientDetails(_item);
                                    editModalHandler();
                                  }}
                                >
                                  <PencilIcon />
                                </IconButton>
                                <IconButton
                                  onClick={() =>
                                    deleteContactModalHandler(_item)
                                  }
                                >
                                  <TrashIcon />
                                </IconButton>
                              </Stack>
                            </Grid>
                          </Grid>
                        </RecipientListTable>
                      </ListItem>
                    ))}
                  </List>
                </Box>
              ) : (
                <Stack
                  alignItems="center"
                  justifyContent="center"
                  className="send-gift-content"
                >
                  <Box className="inner-mid-box">
                    <i>
                      <Image
                        src={assest?.guestrefIcon}
                        width={212}
                        height={138}
                        alt="no image"
                      />
                    </i>
                    <Typography variant="h1">
                      Your Guest List Will Appear Here
                    </Typography>
                    <Typography variant="body1">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
                      cursus commodo at sit mi sed gravida et imperdiet
                    </Typography>
                  </Box>
                </Stack>
              )}
            </Paper>

            <Box className="cmn_flowBtms cmnpaddingFooter">
              <Box className="cmn_flowBtmsRtt hidenext">
                <ButtonStack
                  direction="row"
                  alignItems="center"
                  justifyContent="flex-end"
                  ButtonSize={ButtonSize.LARGE}
                >
                  <IconButton
                    className="outline-backBtn"
                    onClick={navigateToPrevModule}
                  >
                    <BackArrowIocn />
                  </IconButton>
                  {isLargeScreen ? null : (
                    <IconButton
                      className="nextbtnMbls"
                      onClick={() =>
                        userSavedRecipientList?.length > 0
                          ? navigateToNextModule()
                          : setCardOpenUpdate(!cardOpen)
                      }
                    >
                      {userSavedRecipientList?.length > 0
                        ? "Review & Send"
                        : "Add Reciepent"}
                    </IconButton>
                  )}
                  <Button
                    className="contained-btn arrowBtnprt"
                    onClick={navigateToNextModule}
                  >
                    <>
                      <span className="nxtarrow">
                        Next<span className="dotNxt">:</span>
                      </span>{" "}
                      <span className="origianlTxt">{"Review & Send"}</span>{" "}
                    </>
                  </Button>
                </ButtonStack>
              </Box>
            </Box>
          </RecipientRight>
        </AddRecipientStack>
      </AddGuestStyled>

      <AddRecipientsModal
        open={isAddContactModalOpen}
        modalActionType={modalActionType}
        modalHandler={handelAddContactModal}
      />
      <EditRecipientsModal
        open={isEditRecipientModalOpen}
        selectedRecipientDetails={selectedRecipientDetails}
        modalHandler={editModalHandler}
      />
      {/* DELETE MODAL */}
      <DeleteRecipientModal
        open={isDeleteRecipientModalOpen}
        modalHandler={deleteContactModalHandler}
        callBack={contactDeleteHandler}
        btnLoading={removeRecipentLoader}
      />
      {/* <AddGuestModal
        open={isAddContactModalOpen}
        modalActionType={modalActionType}
        modalHandler={handelAddContactModal}
      />
      <EditGuestModal
        open={isEditRecipientModalOpen}
        selectedRecipientDetails={selectedRecipientDetails}
        modalHandler={editModalHandler}
      />
      <DeleteGuestModal
        open={isDeleteRecipientModalOpen}
        modalHandler={deleteContactModalHandler}
        callBack={contactDeleteHandler}
        btnLoading={removeRecipentLoader}
      /> */}
    </Box>
  );
};

export default memo(AddGuest);
