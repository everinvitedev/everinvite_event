import BtnLoader from "@/components/BtnLoader/BtnLoader";
import {
  useAddGroup,
  useGroupList
} from "@/hooks/react-query/react-hooks/addressBook.hooks";
import {
  GET_CONTACT_LIST,
  GET_GROUP_LIST
} from "@/hooks/react-query/react-key/addressBook.keys";
import validationText from "@/json/messages/validationText";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CustomSelect from "@/ui/Filter/CustomSelect";
import GroupManIcon from "@/ui/Icons/GroupManIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Grid, MenuItem, Stack, Typography } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { memo, useCallback, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as yup from "yup";

interface AddEditContactPayload {
  groupName: string;
}

const addEditContactSchema = yup.object().shape({
  groupName: yup.string().trim().required(validationText.error.groupName)
});

const AddGroupModal = ({
  type = "create",
  open = false,
  modalHandler,
  selectedContacts,
  callBack
}: any) => {
  const queryClient = useQueryClient();
  const [selectedGroupNameId, setSelectedGroupNameId] = useState<any>({});
  const {
    data: groupList,
    fetchNextPage: groupFetchNextPage,
    hasNextPage: groupHasNextPage,
    isLoading: groupIsLoading
  } = useGroupList();
  const { mutate: addGroup, isPending } = useAddGroup();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<AddEditContactPayload>({
    resolver: yupResolver(addEditContactSchema)
  });

  const onAddGroupFormSubmit = (data: AddEditContactPayload) => {
    console.log("onAddGroupFormSubmit", data);
    addGroup(
      { name: data?.groupName || "", contact: selectedContacts },
      {
        onSuccess: (response) => {
          reset();
          callBack();
          toast.success(response?.data?.message || "");
          queryClient.invalidateQueries({ queryKey: [GET_GROUP_LIST] });
          modalHandler("");
        },
        onError: (error: any) => {
          toast.error(error?.response?.data?.message || "");
        }
      }
    );
  };

  const groupListdata = useMemo(() => {
    if (!!groupList && !!groupList?.pages && groupList?.pages?.length > 0) {
      return [
        ...groupList?.pages?.map((_cat) => _cat?.data?.data?.docs || [])?.flat()
      ];
    } else {
      return [];
    }
  }, [groupList]);

  const getUserSelectedGroupName = (_id: string, _groupName: string) =>
    setSelectedGroupNameId({ id: _id, name: _groupName });

  const addToGroupHandler = useCallback(() => {
    addGroup(
      { ...selectedGroupNameId, contact: selectedContacts },
      {
        onSuccess: (response: any) => {
          console.log("response============================", response);
          callBack();
          modalHandler("");
        },
        onError: (error: any) => {
          console.log("error============================", error);
        }
      }
    );
  }, [selectedContacts, selectedGroupNameId]);

  return (
    <MuiModalWrapper
      open={open}
      onClose={() => modalHandler("")}
      className="cmnModalStyled"
    >
      <BtoBModalWrap>
        <Box className="secheadingModal">
          <Typography variant="h2" className="HeadingModalHd">
            {type == "create"
              ? "New Group"
              : groupListdata?.length > 0
              ? "Add to Group"
              : "No Groups Found"}
          </Typography>
          <Typography variant="body1">
            {type == "create"
              ? "Lorem ipsum dolor sit amet, consectetur adipiscing elit cursuscommodo at sit mi sed gravida et imperdiet"
              : groupListdata?.length > 0
              ? "Lorem ipsum dolor sit amet, consectetur adipiscing elit cursuscommodo at sit mi sed gravida et imperdiet"
              : "You don’t have any groups yet. Create a new group to start organizing your contacts!u"}
          </Typography>
        </Box>
        {type == "create" ? (
          <form onSubmit={handleSubmit(onAddGroupFormSubmit)}>
            <Grid container spacing={2.5} className="editProfile">
              <Grid item xs={12} className="editProfileInput">
                <InputFieldCommon
                  placeholder="Enter group name"
                  isHeading
                  headingText="Group Name"
                  className="cmnPadding"
                  adorMentIcon={<GroupManIcon />}
                  {...register("groupName")}
                />
                {!!errors && !!errors?.groupName?.message && (
                  <span className="errMsg">{errors?.groupName?.message}</span>
                )}
              </Grid>
            </Grid>
            <Stack
              direction="column"
              alignItems="center"
              className="Btn_Stack gapmarginTop"
            >
              {!isPending ? (
                <CustomButtonPrimary
                  variant="contained"
                  color="primary"
                  fullWidth
                  type="submit"
                >
                  Add Group
                </CustomButtonPrimary>
              ) : (
                <CustomButtonPrimary
                  variant="contained"
                  color="primary"
                  fullWidth
                >
                  <BtnLoader btnText="Adding Group" />
                </CustomButtonPrimary>
              )}
              <CustomButtonPrimary
                variant="text"
                color="primary"
                fullWidth
                onClick={() => modalHandler("")}
              >
                Cancel
              </CustomButtonPrimary>
            </Stack>
          </form>
        ) : (
          <>
            {groupListdata && groupListdata?.length > 0 && (
              <>
                <Grid container spacing={2.5} className="editProfile">
                  <Grid
                    item
                    xs={12}
                    className="editProfileInput customslctPaper"
                  >
                    <CustomSelect
                      initialValue="Select group to add selected contacts"
                      MenuProps={{
                        classes: { paper: "custom-menu-paper" } // Add custom class
                      }}
                    >
                      {!!groupListdata &&
                        groupListdata?.length > 0 &&
                        groupListdata?.map((_group: any) => (
                          <MenuItem
                            value={`${_group?.name || ""}`}
                            onClick={() =>
                              getUserSelectedGroupName(
                                _group?._id || "",
                                _group?.name || ""
                              )
                            }
                          >
                            {_group?.name || ""}
                          </MenuItem>
                        ))}
                    </CustomSelect>
                  </Grid>
                </Grid>
                <Stack
                  direction="column"
                  alignItems="center"
                  className="Btn_Stack gapmarginTop"
                >
                  {!isPending ? (
                    <CustomButtonPrimary
                      variant="contained"
                      color="primary"
                      fullWidth
                      onClick={addToGroupHandler}
                    >
                      Add to Group
                    </CustomButtonPrimary>
                  ) : (
                    <CustomButtonPrimary
                      variant="contained"
                      color="primary"
                      fullWidth
                    >
                      <BtnLoader btnText="Adding to Group" />
                    </CustomButtonPrimary>
                  )}
                  <CustomButtonPrimary
                    variant="text"
                    color="primary"
                    fullWidth
                    onClick={() => modalHandler("")}
                  >
                    Cancel
                  </CustomButtonPrimary>
                </Stack>
              </>
            )}
          </>
        )}
      </BtoBModalWrap>
    </MuiModalWrapper>
  );
};

export default memo(AddGroupModal);
