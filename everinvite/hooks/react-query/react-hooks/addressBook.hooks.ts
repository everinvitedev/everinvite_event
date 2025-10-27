import {
  addContact,
  addGroup,
  deleteContact,
  getContactList,
  getGroupList,
  getSearchContact
} from "@/api/functions/user.api";
import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import {
  ADD_CONTACT,
  ADD_GROUP,
  DELETE_CONTACT,
  GET_CONTACT_LIST,
  GET_CONTACT_SEARCH,
  GET_GROUP_LIST
} from "../react-key/addressBook.keys";

export const useContactList = (
  per_page: number,
  debouncedValue: string,
  userSelectedType: string
) =>
  useInfiniteQuery({
    queryKey: [GET_CONTACT_LIST, debouncedValue, userSelectedType],
    queryFn: ({ pageParam }) =>
      getContactList(pageParam, per_page, debouncedValue, userSelectedType),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages, lastPageParam, allPageParams) => {
      const currentPage = !!lastPage?.data?.data?.page
        ? lastPage?.data?.data?.page
        : 0;
      const totalPages = !!lastPage?.data?.data?.pages
        ? lastPage?.data?.data?.pages
        : 0;
      return totalPages >= currentPage ? currentPage + 1 : undefined;
    },
    getPreviousPageParam: (firstPage) => {
      console.log("firstPage", firstPage);
      return null;
    },
    staleTime: 0,
    gcTime: 0
  });

export const useGroupList = () =>
  useInfiniteQuery({
    queryKey: [GET_GROUP_LIST],
    queryFn: ({ pageParam }) => getGroupList(pageParam),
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

export const useAddContact = () =>
  useMutation({
    mutationFn: addContact,
    mutationKey: [ADD_CONTACT]
  });

export const useAddGroup = () =>
  useMutation({
    mutationFn: addGroup,
    mutationKey: [ADD_GROUP]
  });

export const useDeleteContact = () =>
  useMutation({
    mutationFn: deleteContact,
    mutationKey: [DELETE_CONTACT]
  });

export const useSearchUserContact = (_search: string) =>
  useQuery({
    queryFn: () => getSearchContact(_search),
    queryKey: [GET_CONTACT_SEARCH, _search],
    enabled: !!_search,
    select: (response) => response?.data?.data?.docs || undefined,
    staleTime: 0,
    gcTime: 0
  });
