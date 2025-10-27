import { getContactUsDetails, submitContactUs } from "@/api/functions/user.api";
import { useMutation, useQuery } from "@tanstack/react-query";
import { GET_CONTACT_US_DETAILS, SUBMIT_CONTACT_US } from "../react-key/contactUs.keys";

export const usePostCreatorList = () =>
  useMutation({
    mutationFn: submitContactUs,
    mutationKey: [SUBMIT_CONTACT_US]
  });


  export const useGetContactUsDetails = () =>
  useQuery({
    queryFn: () => getContactUsDetails(),
    queryKey: [GET_CONTACT_US_DETAILS],
    select: (response) => response?.data?.data || undefined
  });