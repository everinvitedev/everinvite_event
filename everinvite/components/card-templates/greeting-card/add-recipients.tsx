// import RecipientSidebar from "@/components/RecipientComponent/RecipientSidebar";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import {
  setActiveCardStep,
  setCardTemplateDetails,
  setIsBackdropSavingLoading
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import {
  AddRecipientStack,
  ButtonStack,
  RecipientRight
} from "@/styles/StyledComponents/AddRecipientsStyled";
import { AddreddBookDetailsStyled } from "@/styles/StyledComponents/AddressBookDetailsStyled";
import BigEmailIcon from "@/ui/Icons/BigEmailIcon";
import EditPenIcon from "@/ui/Icons/EditPenIcon";
import TrashIcon from "@/ui/Icons/TrashIcon";
import {
  Box,
  Button,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Theme,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import Link from "next/link";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { ButtonSize } from "typescript/enums";
// import FlowCommonButton from "../RecipientComponent/FlowCommonButton";
// import AddRecipientsModal from "./modals/add-recipients-modal";
// import EditRecipientsModal from "./modals/edit-recipients-modal";
import {
  useAddRecipient,
  useRemoveRecipient
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { GET_GREETING_CARD_DETAILS } from "@/hooks/react-query/react-key/greetingCard.keys";
import { useQueryClient } from "@tanstack/react-query";
// import BtnLoader from "../BtnLoader/BtnLoader";
// import DeleteRecipientModal from "./modals/delete-recipient-modal";
import { decryptID } from "@/lib/functions/_helpers.lib";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import BackArrowIocn from "@/ui/Icons/BackArrowIocn";
import { useRouter } from "next/router";
import AddRecipientsModal from "../common/modals/add-recipients-modal";
import DeleteRecipientModal from "../common/modals/delete-recipient-modal";
import EditRecipientsModal from "../common/modals/edit-recipients-modal";
import RecipientSidebar from "./RecipientSidebar";

interface AddRecipientsInterface {
  buttonClickNext?: () => void;
  buttonClickPrev?: () => void;
}

const AddRecipients = ({ buttonClickNext, buttonClickPrev, ...props }: any) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const { cardTemplateDetails, userGivenSavedCardTemplateDetails }: any =
    useAppSelector((s) => s.cardTemplateSlice);

  const isSmallScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down(1200)
  );

  const [isAddContactModalOpen, setIsAddContactModalOpen] = useState(false);
  const [modalActionType, setModalActionType] = useState("");

  const showSavingBackdropLoadingHandler = () => {
    console.log("cameeeeeeeeeeeeeeeeeee");
    // dispatch(setIsBackdropSavingLoading(true));
    // if (!!isBackdropSavingLoading) {
    setTimeout(() => {
      dispatch(setIsBackdropSavingLoading(false));
    }, 2000);
    // }
  };

  const handelAddContactModal = (_type: string) => {
    setIsAddContactModalOpen(!isAddContactModalOpen);
    setModalActionType(_type);

    if (!_type && isSmallScreen) {
      cardOpenUpdate(!cardOpen);
    }
  };

  const [cardOpen, cardOpenUpdate] = useState(false);

  const cardOpenPop = () => {
    cardOpenUpdate(false);
  };

  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));

  const { mutate: addRecipient, isPending } = useAddRecipient();
  const { mutate: removeRecipient, isPending: removeRecipentLoader } =
    useRemoveRecipient();

  const [selectedRecipientDetails, setSelectedRecipientDetails] = useState<any>(
    {}
  );
  const [isEditRecipientModalOpen, setIsEditRecipientModalOpen] =
    useState(false);
  const [isDeleteRecipientModalOpen, setIsDeleteRecipientModalOpen] =
    useState(false);
  const [cardTemplateId, setCardTemplateId] = useState("");

  const deleteContactModalHandler = (_details: any) => {
    const { name, email, number, _id } = _details || {};
    setIsDeleteRecipientModalOpen(!isDeleteRecipientModalOpen);
    setSelectedRecipientDetails({ _id, name, email, phone: number });
  };

  const userSavedRecipientList = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.recipient &&
      cardTemplateDetails?.recipient?.length > 0
    ) {
      return cardTemplateDetails?.recipient;
    } else {
      return [];
    }
  }, [cardTemplateDetails]);

  const editModalHandler = useCallback(
    () => setIsEditRecipientModalOpen(!isEditRecipientModalOpen),
    [isEditRecipientModalOpen]
  );

  const getSelectedRecipientDetails = (_details: any) => {
    const { name, email, number, _id } = _details || {};
    setSelectedRecipientDetails({ _id, fullName: name, email, phone: number });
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

  const addRecipientList = (_callback = () => {}) => {
    const { recipient: userSavedRecipientData } =
      userGivenSavedCardTemplateDetails || {};
    const { recipient: userUpdatedRecipientData } = cardTemplateDetails || {};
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
        userSavedRecipientData,
        userUpdatedRecipientData
      );
      const addRecipientPayload = {
        card_envelope_id: cardTemplateDetails?.card_envelope_id,
        template_id: cardTemplateId || "",
        envelope_id: cardTemplateDetails?.envelope?._id || "",
        recipient_type: "Normal",
        recipients_arr:
          !!updatedPayload && updatedPayload?.length > 0 ? updatedPayload : []
      };
      console.log("addRecipientPayload=============", addRecipientPayload);

      addRecipient(addRecipientPayload, {
        onSuccess: () => {
          _callback();
          queryClient.invalidateQueries({
            queryKey: [GET_GREETING_CARD_DETAILS]
          });
        },
        onError: () => showSavingBackdropLoadingHandler()
      });
    } else {
      _callback();
    }
  };

  const handleBack = () => {
    addRecipientList(() => {
      dispatch(
        setActiveCardStep({
          // name: "giftcard",
          name: "customization",
          step: 0
        })
      );
    });

    // dispatch(setActiveCardStep({ name: "giftcard", step: 1 }));
  };
  const handleNext = () => {
    addRecipientList(() => {
      userSavedRecipientList?.length > 0
        ? dispatch(
            setActiveCardStep({
              name: "message",
              // step: 3
              step: 2
            })
          )
        : toast.error("Please add recipient");
    });

    // userSavedRecipientList?.length > 0
    //   ? dispatch(setActiveCardStep({ name: "message", step: 3 }))
    //   : toast.error("Please add recipient");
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
  console.log(
    "selectedRecipientDetails============",
    userSavedRecipientList,
    selectedRecipientDetails
  );

  return (
    <>
      <Box className="GreeteingsEditWrp greyBack">
        <AddRecipientStack
          direction="row"
          flexWrap="wrap"
          {...props}
          className="reciepentsWrapper reciepntscroll"
        >
          <RecipientSidebar
            className={cardOpen ? "active" : ""}
            crossModalClose={cardOpenPop}
            NextClickCard={handleNext}
            prevClickCard={handleNext}
            isButtonMobile="Add Messages"
            handelAddContactModal={handelAddContactModal}
            _callBackAction={() =>
              isSmallScreen ? cardOpenUpdate(!cardOpen) : null
            }
          />
          <RecipientRight className="rttReciepnts">
            <Paper elevation={0} className="shadow-primary right-paper-section">
              <Stack
                // alignItems="center"
                // justifyContent="center"
                className="send-gift-content"
              >
                {userSavedRecipientList?.length > 0 ? (
                  <AddreddBookDetailsStyled>
                    {isSmallScreen && (
                      <CustomButtonPrimary
                        variant="contained"
                        color="primary"
                        className="outline-backBtn outlineCardUpdate"
                        onClick={() => cardOpenUpdate(!cardOpen)}
                      >
                        Add Recipient
                      </CustomButtonPrimary>
                    )}
                    <Box className="address_table_wrap scrollableY">
                      <TableContainer>
                        <Table aria-label="simple table">
                          <TableBody>
                            {userSavedRecipientList?.map(
                              (item: any, index: number) => (
                                <TableRow key={`table_${index + 1}`}>
                                  <TableCell className="select_td">
                                    <Typography variant="caption">
                                      {item.name}
                                    </Typography>
                                  </TableCell>
                                  <TableCell className="email_td">
                                    <Link href={`mailto:${item.email}`}>
                                      {item.email}
                                    </Link>
                                  </TableCell>
                                  <TableCell className="phone_td">
                                    <Link href={`tel:${item.number}`}>
                                      {item.number}
                                    </Link>
                                  </TableCell>
                                  <TableCell className="btn_td">
                                    <Stack
                                      direction="row"
                                      className="btn_holder"
                                    >
                                      <Button
                                        type="button"
                                        onClick={() => {
                                          getSelectedRecipientDetails(item);
                                          editModalHandler();
                                        }}
                                      >
                                        <EditPenIcon />
                                      </Button>
                                      <Button
                                        type="button"
                                        onClick={() =>
                                          deleteContactModalHandler(item)
                                        }
                                      >
                                        <TrashIcon />
                                      </Button>
                                    </Stack>
                                  </TableCell>
                                </TableRow>
                              )
                            )}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Box>
                  </AddreddBookDetailsStyled>
                ) : (
                  <Box className="utr_img_blk">
                    <Box className="inner-mid-box">
                      <i>
                        <BigEmailIcon />
                      </i>
                      <Typography variant="h1">
                        Send Gift Card Via Email
                      </Typography>
                      <Typography variant="body1">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit
                        cursus commodo at sit mi sed gravida et imperdiet{" "}
                      </Typography>
                    </Box>
                  </Box>
                )}
              </Stack>
            </Paper>
            <Box className="cmn_flowBtms cmnpaddingFooter">
              <Box className="cmn_flowBtmsRtt hidenext btntxtClr">
                <ButtonStack
                  direction="row"
                  alignItems="center"
                  justifyContent="flex-end"
                  ButtonSize={ButtonSize.LARGE}
                >
                  <IconButton className="outline-backBtn" onClick={handleBack}>
                    <BackArrowIocn />
                  </IconButton>

                  {isLargeScreen ? null : (
                    <IconButton
                      className="nextbtnMbls"
                      onClick={() =>
                        userSavedRecipientList?.length > 0
                          ? handleNext()
                          : cardOpenUpdate(!cardOpen)
                      }
                    >
                      {userSavedRecipientList?.length > 0
                        ? "Add Messages"
                        : "Add Reciepent"}
                    </IconButton>
                  )}
                  <IconButton
                    className="contained-btn arrowBtnprt"
                    onClick={handleNext}
                  >
                    <span className="nxtarrow">
                      Next<span className="dotNxt">:</span>
                    </span>{" "}
                    <span className="origianlTxt">{"Add Messages"}</span>
                  </IconButton>
                </ButtonStack>
              </Box>
            </Box>
          </RecipientRight>
        </AddRecipientStack>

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
      </Box>
    </>
  );
};

export default memo(AddRecipients);
