import { useMutation, useQuery } from "@tanstack/react-query";
import { addEventRegistration, getEventRegistrationsList, getEventRegistrationDetails } from "@/api/functions/eventRegistration.api";
import {
    ADD_EVENT_REGISTRATION,
    GET_EVENT_REGISTRATIONS_LIST,
    GET_EVENT_REGISTRATION_DETAILS
  } from "../react-key/eventRegistration.keys";

export const useAddEventRegistration = () =>
  useMutation({
    mutationFn: (data: FormData) => addEventRegistration(data),
    mutationKey: [ADD_EVENT_REGISTRATION]
  });

export const useEventRegistrationsList = (userId: string) =>
  useQuery({
    queryFn: () => getEventRegistrationsList(userId),
    queryKey: [GET_EVENT_REGISTRATIONS_LIST, userId],
    select: (response) => response?.data?.data || undefined,
    enabled: !!userId,
    staleTime: 0,
    gcTime: 0
  });

export const useEventRegistrationDetails = (id: string) =>
  useQuery({
    queryKey: [GET_EVENT_REGISTRATION_DETAILS, id],
    queryFn: () => getEventRegistrationDetails(id),
    enabled: !!id
  });