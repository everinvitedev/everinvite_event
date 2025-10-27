import {
  getBrandsList,
  getCardList,
  getColorList,
  getFavouritCard,
  getFeturedCardList,
  getLicenseList,
  getShowOnlyList,
  getSubCategoryList,
  getTheamsList,
  getTrendingCardList
} from "@/api/functions/user.api";
import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import {
  FAVOURITE_ACTION,
  FAVOURITE_CARD_LIST,
  GET_BRAND_LIST,
  GET_CARD_LIST,
  GET_COLOR_LIST,
  GET_LICENSE_LIST,
  GET_SHOW_ONLY_LIST,
  GET_SUB_CATEGORY_LIST,
  GET_THEMES_LIST,
  GET_TRENDING_CARD_LIST
} from "../react-key/categorialPages.keys";
import { Jersey_10 } from "next/font/google";

// export const useGetTheamsList = (page: number = 1, perPage: number = 10) =>
//   useQuery({
//     queryFn: () => getTheamsList(page, perPage),
//     queryKey: [GET_THEMES_LIST, page, perPage],
//     select: (response) => response?.data?.data?.docs || undefined
//   });

// export const useGetBrandsList = (page: number = 1, perPage: number = 10) =>
//   useQuery({
//     queryFn: () => getBrandsList(page, perPage),
//     queryKey: [GET_BRAND_LIST, page, perPage],
//     select: (response) => response?.data?.data?.docs || undefined
//   });

// export const useGetColorList = (page: number = 1, perPage: number = 10) =>
//   useQuery({
//     queryFn: () => getColorList(page, perPage),
//     queryKey: [GET_COLOR_LIST, page, perPage],
//     select: (response) => response?.data?.data?.docs || undefined
//   });

export const useGetCardList = () =>
  useMutation({
    mutationFn: getCardList,
    mutationKey: [GET_CARD_LIST]
  });

// export const useGetLicenseList = (page: number = 1, perPage: number = 10) =>
//   useQuery({
//     queryFn: () => getLicenseList(page, perPage),
//     queryKey: [GET_LICENSE_LIST, page, perPage],
//     select: (response) => response?.data?.data?.docs || undefined
//   });

// export const useGetShowOnlyList = (page: number = 1, perPage: number = 10) =>
//   useQuery({
//     queryFn: () => getShowOnlyList(page, perPage),
//     queryKey: [GET_LICENSE_LIST, page, perPage],
//     select: (response) => response?.data?.data?.docs || undefined
//   });

export const useGetTheamsList = () =>
  useInfiniteQuery({
    queryKey: [GET_THEMES_LIST],
    queryFn: ({ pageParam }) => getTheamsList(pageParam),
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

export const useGetBrandsList = () =>
  useInfiniteQuery({
    queryKey: [GET_BRAND_LIST],
    queryFn: ({ pageParam }) => getBrandsList(pageParam),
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

export const useGetColorList = () =>
  useInfiniteQuery({
    queryKey: [GET_COLOR_LIST],
    queryFn: ({ pageParam }) => getColorList(pageParam),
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

export const useGetLicenseList = () =>
  useInfiniteQuery({
    queryKey: [GET_LICENSE_LIST],
    queryFn: ({ pageParam }) => getLicenseList(pageParam),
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

export const useGetShowOnlyList = () =>
  useInfiniteQuery({
    queryKey: [GET_SHOW_ONLY_LIST],
    queryFn: ({ pageParam }) => getShowOnlyList(pageParam),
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

export const useFavouriteCard = () =>
  useMutation({
    mutationFn: getFavouritCard,
    mutationKey: [FAVOURITE_ACTION]
  });

// export const useFavouriteCardList = (page: number = 1, perPage: number = 10) =>
//   useQuery({
//     queryFn: () => getFeturedCardList(page, perPage),
//     queryKey: [FAVOURITE_CARD_LIST, page, perPage],
//     select: (response) => response?.data?.data?.docs || undefined
//   });

export const useFavouriteCardList = (per_page = 10) =>
  useInfiniteQuery({
    queryKey: [FAVOURITE_CARD_LIST],
    queryFn: ({ pageParam }) => getFeturedCardList(pageParam, per_page),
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
export const useSubCategoryList = (category_id: string) =>
  useInfiniteQuery({
    queryKey: [GET_SUB_CATEGORY_LIST, category_id],
    queryFn: ({ pageParam }) => getSubCategoryList(pageParam, 1000, category_id),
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

export const useGetTrendingCardList = () =>
  useMutation({
    mutationFn: getTrendingCardList,
    mutationKey: [GET_TRENDING_CARD_LIST]
  });
