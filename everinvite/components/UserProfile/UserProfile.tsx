import { profileMediaUrl } from "@/api/endpoints";
import {
  useGetProfile,
  useUserPasswordChange,
  useUserProfileUpdate
} from "@/hooks/react-query/react-hooks/authPage.hook";
import assest from "@/json/assest";
import validationText from "@/json/messages/validationText";
import { setLoginData } from "@/reduxtoolkit/slices/userSlice";
import {
  UserProfileCardStyled,
  UserProfileStyled
} from "@/styles/StyledComponents/UserProfileCardStyled";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CallingIcon from "@/ui/Icons/CallingIcon";
import MailIcon from "@/ui/Icons/MailIcon";
import ProfileIcon from "@/ui/Icons/ProfileIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import { yupResolver } from "@hookform/resolvers/yup";
import EditIcon from "@mui/icons-material/Edit";
import { Box, Button, Grid, Stack, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import * as yup from "yup";
import BtnLoader from "../BtnLoader/BtnLoader";
import CustomImagePreviewer from "../custom-image-previewer";
import { userGivenNumberValidationFunc } from "@/lib/functions/_helpers.lib";

type InputBasic = {
  first_name: string;
  last_name: string;
  full_name: string;
  email: string;
  phone: string;
};

type InputPassword = {
  old_password?: string;
  new_password?: string;
  confirm_password?: string;
};

const nameRegex = /^[A-Za-z\s]+$/;
// const phoneRegex = /^[0-9]+$/;

const validationSchemaBasic = yup.object().shape({
  first_name: yup
    .string()
    .trim()
    .required(validationText.error.first_name)
    .matches(nameRegex, validationText.error.name_alphabets),
  last_name: yup
    .string()
    .trim()
    .required(validationText.error.last_name)
    .matches(nameRegex, validationText.error.name_alphabets),
  // full_name: yup
  //   .string()
  //   .trim()
  //   .required(validationText.error.fullName)
  //   .matches(nameRegex, validationText.error.name_alphabets),
  email: yup.string().email(validationText.error.email_format)
  // phone: yup
  //   .string()
  //   .required(validationText.error.phone_required) // Phone number is required
  //   .matches(/^[0-9]*$/, validationText.error.phone_invalid) // Only digits allowed
  //   .min(10, "Phone number must be at least 10 digits") // Minimum length
  //   .max(15, "Phone number must be at most 15 digits")
});

const validationSchemaPassword = yup.object().shape({
  old_password: yup
    .string()
    .required(validationText.error.enter_password)
    .min(8, validationText.error.min_8_char),
  new_password: yup
    .string()
    .required(validationText.error.enter_password)
    .min(8, validationText.error.min_8_char),
  confirm_password: yup
    .string()
    .required(validationText.error.enter_confirm_password)
    .oneOf([yup.ref("new_password"), null], validationText.error.password_match)
    .min(8, validationText.error.min_8_char)
});

const UserProfile = () => {
  const dispatch = useDispatch();

  const [editProfile, setEditProfile] = useState(false);
  const [changePassword, setChangePassword] = useState(false);
  const [userGivenImage, setUserGivenImage] = useState<any>(null);

  const {
    register: registerBasic,
    handleSubmit: handleBasicSubmit,
    formState: { errors: BasicErrors },
    control,
    setValue,
    reset: resetProfileData
  } = useForm<InputBasic>({
    resolver: yupResolver(validationSchemaBasic)
  });

  const formValues = useWatch({ control });

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: PasswordErrors },
    reset
  } = useForm<InputPassword>({
    resolver: yupResolver(validationSchemaPassword)
  });

  const handelEditProfileOpen = () => {
    setEditProfile(true);
  };

  const handelEditProfileClose = () => {
    setEditProfile(false);
    setUserGivenImage(null);
    resetProfileData();
  };
  const handleChangePasswordModalOpen = () => {
    setChangePassword(true);
  };

  const handleChangePasswordModalClose = () => {
    setChangePassword(false);
    reset();
  };

  const userGivenProfileImageChangeHandler = (e: any) => {
    const file: any = e.target.files[0];
    if (!!file) {
      setUserGivenImage(file);
    }
  };

  const { data: profileData, refetch } = useGetProfile();
  const { mutate: passwordchange, isPending: passwordchangePending } =
    useUserPasswordChange();
  const { mutate: profileUpdate, isPending: profileUpdatePending } =
    useUserProfileUpdate();

  useEffect(() => {
    refetch();
  }, []);
  console.log(profileUpdatePending);

  useEffect(() => {
    if (profileData?.data && editProfile) {
      const { fullName, email, phone, profile_image, last_name, first_name } =
        profileData.data;
      setValue("first_name", first_name || "");
      setValue("last_name", last_name || "");
      // setValue("full_name", fullName || "");
      setValue("email", email || "");
      setValue("phone", phone || "");
      setUserGivenImage(profile_image);
    }
  }, [profileData?.data, editProfile]);

  const handleProfileUpdate = (data: InputBasic) => {
    const requestedData: any = {
      fullName: data.full_name,
      phone: data.phone
    };

    const formData: FormData = new FormData();
    formData.append("first_name", data.first_name);
    formData.append("last_name", data.last_name);
    // formData.append("fullName", data.full_name);
    formData.append("phone", data.phone);
    if (
      !!userGivenImage &&
      !!profileData &&
      userGivenImage != profileData.data.fullName
    ) {
      formData.append("profile_image", userGivenImage);
    }

    profileUpdate(formData, {
      onSuccess: (response: any) => {
        if (response.status === 200) {
          refetch();
          handelEditProfileClose();
          dispatch(setLoginData(response.data));
          reset();
        }
      },
      onError: (error: any) => {
        toast.error(
          error?.response?.data?.message || "An unexpected error occurred."
        );
      }
    });
  };

  const handleChangePassword = (data: InputPassword) => {
    const requestedData: any = {
      old_password: data.old_password,
      new_password: data.confirm_password
    };

    passwordchange(requestedData, {
      onSuccess: (response) => {
        // const { data } = response || {};
        if (response.status === 200) {
          refetch();
          handleChangePasswordModalClose();
          reset();
        }
      },
      onError: (error: any) => {
        toast.error(
          error?.response?.data?.message || "An unexpected error occurred."
        );
      }
    });
  };

  const getUserNameInitials = useMemo(
    () =>
      (!!profileData?.data?.fullName
        ? profileData?.data?.fullName
        : "Anonymous User"
      )
        .split(" ")
        .map((word: any) => word.charAt(0).toUpperCase())
        .join(""),
    [profileData?.data]
  ); // Join them back

  const isButtonDisable = useMemo(() => {
    const {
      phone: USER_SAVED_phone,
      profile_image: USER_SAVED_profile_image,
      last_name: USER_SAVED_last_name,
      first_name: USER_SAVED_first_name
    } = profileData?.data || {};
    const {
      phone: USER_GIVEN_phone,
      last_name: USER_GIVEN_last_name,
      first_name: USER_GIVEN_first_name
    } = formValues || {};
    if (
      USER_SAVED_phone != USER_GIVEN_phone ||
      USER_SAVED_last_name != USER_GIVEN_last_name ||
      USER_SAVED_first_name != USER_GIVEN_first_name ||
      USER_SAVED_profile_image != userGivenImage
    ) {
      return false;
    } else {
      return true;
    }
  }, [userGivenImage, formValues, profileData?.data]);

  return (
    <UserProfileStyled>
      <UserProfileCardStyled className="details_one">
        <Stack
          className="profile_details "
          direction="row"
          spacing={{ lg: 2, xs: 0 }}
          flexWrap="wrap"
          alignItems="center"
          justifyContent="space-between"
        >
          <Stack direction="row" alignItems="center" className="pr_person">
            <Box className="profile_image">
              <Image
                src={
                  profileData?.data?.profile_image
                    ? profileMediaUrl(profileData?.data?.profile_image)
                    : assest.nouser
                }
                alt=""
                width={49}
                height={49}
              />
              {/* <Typography variant="caption" className="userNameTxt">
                SD
              </Typography> */}
            </Box>
            <Box className="pr_block">
              <Typography className="title_text">Name</Typography>
              <Typography className="sub_text">
                {profileData?.data?.fullName}
              </Typography>
            </Box>
          </Stack>

          <Box className="pr_block">
            <Typography className="title_text">Email</Typography>

            <Link
              href={`mailto:${profileData?.data?.email}`}
              className="sub_text"
            >
              {profileData?.data?.email}
            </Link>
          </Box>
          <Box className="pr_block">
            <Typography className="title_text">Phone</Typography>

            <Link href={`tel:${profileData?.data?.phone}`} className="sub_text">
              {/* (239) 555-0108 */}
              {profileData?.data?.phone}
            </Link>
          </Box>
          <Button
            type="button"
            className="edit_btn"
            onClick={handelEditProfileOpen}
          >
            Edit
          </Button>
        </Stack>
      </UserProfileCardStyled>
      <UserProfileCardStyled className="details_two">
        <Stack
          className="profile_details"
          direction="row"
          spacing={{ lg: 2, xs: 0 }}
          flexWrap="wrap"
          alignItems="center"
          justifyContent="space-between"
        >
          <Box className="pr_block">
            <Typography className="title_text">Password</Typography>
            <Typography className="sub_text">**********</Typography>
          </Box>
          <Button
            type="button"
            className="edit_btn"
            onClick={handleChangePasswordModalOpen}
          >
            Change Password
          </Button>
        </Stack>
      </UserProfileCardStyled>
      {/* Edit Profile Modal */}
      <MuiModalWrapper
        open={editProfile}
        onClose={handelEditProfileClose}
        className="cmnModalStyled paddingBtmLow"
      >
        <BtoBModalWrap>
          <Box className="secheadingModal">
            <Box className="searchingfig">
              <figure className="searchingFigInnr">
                {!!userGivenImage ? (
                  <CustomImagePreviewer
                    src={
                      !!userGivenImage
                        ? typeof userGivenImage == "string"
                          ? userGivenImage
                          : URL.createObjectURL(userGivenImage || {})
                        : ""
                    }
                    width={180}
                    height={180}
                    page="user"
                    isStatic={typeof userGivenImage != "string"}
                  />
                ) : (
                  <span>{getUserNameInitials}</span>
                )}
              </figure>
              <i className="cameraicon">
                <EditIcon />
                <input
                  type="file"
                  className="camerafieldInput"
                  onChange={userGivenProfileImageChangeHandler}
                />
              </i>
            </Box>
            <Typography variant="h2" className="HeadingModalHd">
              Edit Profile
            </Typography>
            <Typography variant="body1">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
              commodo at sit mi sed gravida et imperdiet
            </Typography>
          </Box>
          <form>
            <Grid container spacing={2.5} className="editProfile">
              <Grid item xs={12}>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <InputFieldCommon
                      placeholder="Enter first name "
                      isHeading
                      adorMentIcon={<ProfileIcon />}
                      headingText="First Name"
                      {...registerBasic("first_name")}
                      error={!!BasicErrors.first_name}
                      helperText={BasicErrors.first_name?.message as string}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <InputFieldCommon
                      placeholder="Enter last name "
                      isHeading
                      adorMentIcon={<ProfileIcon />}
                      headingText="Last Name"
                      {...registerBasic("last_name")}
                      error={!!BasicErrors.last_name}
                      helperText={BasicErrors.last_name?.message as string}
                    />
                  </Grid>
                </Grid>
              </Grid>
              {/* <Grid item xs={12} className="editProfileInput">
                <InputFieldCommon
                  placeholder="Enter name"
                  isHeading
                  headingText="Name"
                  className="cmnPadding"
                  adorMentIcon={<ManIcon />}
                  {...registerBasic("full_name")}
                  error={!!BasicErrors.full_name}
                  helperText={BasicErrors.full_name?.message}
                />
              </Grid> */}
              <Grid item xs={12} className="editProfileInput">
                <InputFieldCommon
                  placeholder="Enter email address"
                  isHeading
                  headingText="Email Address"
                  className="cmnPadding"
                  // adorMentIcon={<VerifyBtn />}
                  adorMentIcon={<MailIcon />}
                  readOnly
                  {...registerBasic("email")}
                  error={!!BasicErrors.email}
                  helperText={BasicErrors.email?.message}
                />
              </Grid>
              <Grid item xs={12} className="editProfileInput">
                <InputFieldCommon
                  placeholder="Enter phone number"
                  isHeading
                  headingText="Mobile Number"
                  adorMentIcon={<CallingIcon />}
                  className="cmnPadding"
                  {...registerBasic("phone")}
                  error={!!BasicErrors.phone}
                  helperText={BasicErrors.phone?.message}
                  onKeyPress={userGivenNumberValidationFunc}
                  // maxLength={10}
                />
              </Grid>
            </Grid>
            <Stack direction="column" alignItems="center" className="Btn_Stack">
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                fullWidth
                onClick={handleBasicSubmit(handleProfileUpdate)}
                disabled={isButtonDisable || profileUpdatePending}
              >
                {!profileUpdatePending ? (
                  "Save"
                ) : (
                  <BtnLoader btnText="Saving..." />
                )}
              </CustomButtonPrimary>
              <CustomButtonPrimary
                variant="text"
                color="primary"
                fullWidth
                onClick={handelEditProfileClose}
              >
                Cancel
              </CustomButtonPrimary>
            </Stack>
          </form>
        </BtoBModalWrap>
      </MuiModalWrapper>

      {/* chnagePassword Modal */}
      <MuiModalWrapper
        open={changePassword}
        onClose={handleChangePasswordModalClose}
        className="cmnModalStyled paddingBtmLow"
      >
        <BtoBModalWrap>
          <Box className="secheadingModal">
            <Typography variant="h2" className="HeadingModalHd">
              Change Password
            </Typography>
            <Typography variant="body1">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
              commodo at sit mi sed gravida et imperdiet
            </Typography>
          </Box>
          <form>
            <Grid container spacing={2.5} className="changePass">
              <Grid item xs={12} className="changePassInput">
                <InputFieldCommon
                  placeholder="*******"
                  isHeading
                  headingText="Old Password"
                  isPassword
                  className="cmnPadding"
                  {...registerPassword("old_password")}
                  error={!!PasswordErrors.old_password}
                  helperText={PasswordErrors.old_password?.message}
                />
              </Grid>
              <Grid item xs={12} className="changePassInput">
                <InputFieldCommon
                  placeholder="******* "
                  isHeading
                  isPassword
                  headingText="New Password"
                  className="cmnPadding"
                  {...registerPassword("new_password")}
                  error={!!PasswordErrors.new_password}
                  helperText={PasswordErrors.new_password?.message}
                />
              </Grid>
              <Grid item xs={12} className="changePassInput">
                <InputFieldCommon
                  placeholder="*******"
                  isHeading
                  headingText="Confirm Password"
                  isPassword
                  className="cmnPadding"
                  {...registerPassword("confirm_password")}
                  error={!!PasswordErrors.confirm_password}
                  helperText={PasswordErrors.confirm_password?.message}
                />
              </Grid>
            </Grid>
            <Stack direction="column" alignItems="center" className="Btn_Stack">
              <CustomButtonPrimary
                variant="contained"
                color="primary"
                fullWidth
                onClick={handlePasswordSubmit(handleChangePassword)}
              >
                {!passwordchangePending ? (
                  "Save"
                ) : (
                  <BtnLoader btnText="Loading..." />
                )}
              </CustomButtonPrimary>
              <CustomButtonPrimary
                variant="text"
                color="primary"
                fullWidth
                onClick={handleChangePasswordModalClose}
              >
                Cancel
              </CustomButtonPrimary>
            </Stack>
          </form>
        </BtoBModalWrap>
      </MuiModalWrapper>
    </UserProfileStyled>
  );
};

export default UserProfile;
