import {
  getOrderHistoryList,
  GetProfileDetails,
  passwordChangeMutation,
  userProfileUpdateMutation
} from "@/api/functions/user.api";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  FORGET_PASSWORD_GENERATE_OTP,
  RESET_PASSWORD,
  SOCIAL_LOGIN,
  ORDER_HISTORY_LIST,
  USER_CHANGE_PASSWORD,
  USER_LOGIN,
  USER_PROFILE,
  USER_PROFILE_UPDATE,
  USER_SIGNUP,
  VERIFY_OTP
} from "../react-key/authpage.keys";
import { forgetPasswordGenerateOtp, loginMutation, resetPassword, signUpMutation, socailLogin, verifyOtp } from "@/api/functions/cms.api";

export const useUserSignUp = () =>
  useMutation({
    mutationFn: signUpMutation,
    mutationKey: [USER_SIGNUP]
  });

export const useUserLogin = () =>
  useMutation({
    mutationFn: loginMutation,
    mutationKey: [USER_LOGIN]
  });

export const useUserPasswordChange = () =>
  useMutation({
    mutationFn: passwordChangeMutation,
    mutationKey: [USER_CHANGE_PASSWORD]
  });

export const useUserProfileUpdate = () =>
  useMutation({
    mutationFn: userProfileUpdateMutation,
    mutationKey: [USER_PROFILE_UPDATE]
  });

export const useGetProfile = () =>
  useQuery({
    queryFn: () => GetProfileDetails(),
    queryKey: [USER_PROFILE],
    select: (response) => response?.data || undefined
  });

  export const useForgetPasswordGenarateOtp = () =>
    useMutation({
      mutationFn: forgetPasswordGenerateOtp,
      mutationKey: [FORGET_PASSWORD_GENERATE_OTP]
    });

  export const useVerifyOtp= () =>
    useMutation({
      mutationFn: verifyOtp,
      mutationKey: [VERIFY_OTP]
    });

  export const useResetPassword= () =>
    useMutation({
      mutationFn: resetPassword,
      mutationKey: [RESET_PASSWORD]
    });

  export const useSocialLogin= () =>
    useMutation({
      mutationFn: socailLogin,
      mutationKey: [SOCIAL_LOGIN]
    });

export const useOrderHistoryList = (
  page: number,
  perpage: number,
  enabled: boolean
) =>
  useQuery({
    queryFn: () => getOrderHistoryList(page, perpage),
    queryKey: [ORDER_HISTORY_LIST, page, perpage],
    select: (response) => response?.data?.data || undefined,
    enabled
  });
