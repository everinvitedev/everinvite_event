import axiosInstance from "../axiosInstance";
import { endpoints } from "../endpoints";
import { EventRegistrationResponse } from "@/interface/eventRegistration.interfaces";

export const addEventRegistration = async (body: FormData) => {
  const res = await axiosInstance.post<EventRegistrationResponse>(
    endpoints.event_registration.add,
    body
  );
  return res;
};

export const getEventRegistrationsList = async (userId: string) => {
  const res = await axiosInstance.get(
    `${endpoints.event_registration.list}/${userId}`
  );
  return res;
};

export const getEventRegistrationDetails = async (id: string) => {
  const res = await axiosInstance.get(
    `${endpoints.event_registration.details}/${id}`
  );
  return res;
};