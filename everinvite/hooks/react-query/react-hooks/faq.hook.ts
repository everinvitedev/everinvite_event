import { getAboutUsDetails, getFaqList } from "@/api/functions/user.api";
import { useQuery } from "@tanstack/react-query";
import { GET_FAQ_LIST } from "../react-key/faq.keys";

export const useGetFaqList = () =>
  useQuery({
    queryFn: () => getFaqList(),
    queryKey: [GET_FAQ_LIST],
    select: (response) => response?.data?.data || undefined
  });
