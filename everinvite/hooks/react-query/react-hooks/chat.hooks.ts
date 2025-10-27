import { useMutation } from "@tanstack/react-query";
import { CREATE_CHAT_POLL, CREATE_CHAT_ROOM, GET_CHAT_LIST, SEND_IMAGES } from "../react-key/chat.keys";
import { createChatPoll, getChatList, postCreateRoom, sendImages } from "@/api/functions/user.api";

export const useCreateRoom = () =>
  useMutation({
    mutationFn: postCreateRoom,
    mutationKey: [CREATE_CHAT_ROOM]
  });

export const useGetChatList = () =>
  useMutation({
    mutationFn: getChatList,
    mutationKey: [GET_CHAT_LIST]
  });

export const useCreateChatPoll = () =>
  useMutation({
    mutationFn: createChatPoll,
    mutationKey: [CREATE_CHAT_POLL]
  });

export const useSendImages = () =>
  useMutation({
    mutationFn: sendImages,
    mutationKey: [SEND_IMAGES]
  });
