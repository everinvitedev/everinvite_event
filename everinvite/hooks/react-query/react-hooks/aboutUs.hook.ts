import { getAboutUsDetails } from "@/api/functions/user.api";
import { useQuery } from "@tanstack/react-query";
import { GET_ABOUT_US_DETAILS } from "../react-key/aboutUs.keys";


export const useGetAboutUsDetails = () =>
  useQuery({
    queryFn: () => getAboutUsDetails(),
    queryKey: [GET_ABOUT_US_DETAILS],
    select: (response) => response?.data?.data || undefined
  });