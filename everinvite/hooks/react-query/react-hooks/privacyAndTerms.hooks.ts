import { getPrivecyAndTermsDetails } from "@/api/functions/user.api";
import { useQuery } from "@tanstack/react-query";
import { GET_PRIVACY_AND_TERMS } from "../react-key/privacyAndTerms.keys";

export const useGetPrivacyAndTermsDetails = (slug: string) =>
  useQuery({
    queryFn: () => getPrivecyAndTermsDetails(slug),
    staleTime: 0,
    gcTime: 0,
    queryKey: [GET_PRIVACY_AND_TERMS, slug],
    select: (response) => response?.data?.data || undefined
  });
