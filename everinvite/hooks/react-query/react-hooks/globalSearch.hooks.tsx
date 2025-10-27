import { useQuery } from "@tanstack/react-query";
import { GLOBAL_SEARCH_CARD_LIST } from "../react-key/globalSearch.keys";
import { getSearchList } from "@/api/functions/user.api";

export const useSearchList = (search: string = "") =>
  useQuery({
    queryFn: () => getSearchList(search),
    queryKey: [GLOBAL_SEARCH_CARD_LIST, search],
    enabled: !!search,
    select: (response) => response?.data?.data || undefined
  });
