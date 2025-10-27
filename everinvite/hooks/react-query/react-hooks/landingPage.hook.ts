import {
  b2bCollaboration,
  getBannerSliderList,
  getCategoryList,
  getFeturedTheme
} from "@/api/functions/user.api";
import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import {
  B2B_COLLABORATION,
  GET_BANNER_LIST,
  GET_CATEGORY_LIST,
  GET_FEATURED_THEME
} from "../react-key/landingPage.keys";

// export const useCategoryList = (page: number = 1, perPage: number = 10) =>
//   useQuery({
//     queryFn: () => getCategoryList(page, perPage),
//     queryKey: [GET_CATEGORY_LIST, page, perPage],
//     select: (response) => response?.data?.data?.docs || undefined
//   });

export const useBannerSliderList = () =>
  useQuery({
    queryFn: () => getBannerSliderList(),
    queryKey: [GET_BANNER_LIST],
    select: (response) => response?.data?.data || undefined
  });

export const useFeaturedThemeList = () =>
  useQuery({
    queryFn: () => getFeturedTheme(),
    queryKey: [GET_FEATURED_THEME],
    select: (response) => response?.data?.data?.docs || undefined
  });

export const useCategoryList = (per_page = 8) =>
  useInfiniteQuery({
    queryKey: [GET_CATEGORY_LIST],
    queryFn: ({ pageParam }) => getCategoryList(pageParam, per_page),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages, lastPageParam, allPageParams) => {
      const currentPage = !!lastPage?.data?.data?.page
        ? lastPage?.data?.data?.page
        : 0;
      const totalPages = !!lastPage?.data?.data?.pages
        ? lastPage?.data?.data?.pages
        : 0;
      console.log(
        "lastPage",
        lastPage,
        totalPages,
        currentPage,
        "-------",
        lastPage,
        allPages,
        lastPageParam,
        allPageParams
        // totalPages >= currentPage ? currentPage + 1 : false
      );
      return totalPages >= currentPage ? currentPage + 1 : undefined;
    },
    getPreviousPageParam: (firstPage) => {
      console.log("firstPage", firstPage);
      return null;
    },
    staleTime: 0,
    gcTime: 0
  });

  export const usePostB2BCollaboration = () =>
  useMutation({
    mutationFn: b2bCollaboration,
    mutationKey: [B2B_COLLABORATION]
  });
