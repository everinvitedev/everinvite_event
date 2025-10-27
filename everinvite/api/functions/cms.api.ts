import { LoginResponseRoot } from "@/interface/login.interfaces";
import axiosInstance from "../axiosInstance";
import { endpoints } from "../endpoints";

export const signUpMutation = async (body: any) => {
  const res = await axiosInstance.post(endpoints.auth.signup, body);
  return res;
};

export const loginMutation = async (body: any) => {
  const res = await axiosInstance.post<LoginResponseRoot>(
    endpoints.auth.login,
    body
  );
  return res.data;
};

export const fetchAboutUs = async () => {
  const res = await axiosInstance.get(endpoints.cms.about);
  return res;
};

// Faq
export const faqQuery = () => {
  const res = axiosInstance.get(endpoints.cms.faq);

  return res;
};


export const forgetPasswordGenerateOtp = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.auth.forget_password,
    body
  );
  return res.data;
};

export const verifyOtp = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.auth.verify_otp,
    body
  );
  return res.data;
};

export const resetPassword = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.auth.reset_password,
    body
  );
  return res.data;
};

export const socailLogin = async (body: any) => {
  const res = await axiosInstance.post<any>(
    endpoints.auth.social_login,
    body
  );
  return res.data;
};


export const getHomePageSeo = async () => {
  const res = await axiosInstance.get(endpoints.cms.homeSeo);
  return res;
};