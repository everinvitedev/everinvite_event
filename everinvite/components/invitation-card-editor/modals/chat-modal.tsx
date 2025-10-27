import {
  useCreateRoom,
  useGetChatList,
  useSendImages
} from "@/hooks/react-query/react-hooks/chat.hooks";
import assest from "@/json/assest";
import {
  getSocket,
  initializeSocket,
  onGetMessageResonse,
  onGetPoll,
  onGetPollResonse,
  sendMessage
} from "@/lib/socketService";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CrossIconWhite from "@/ui/Icons/CrossIconWhite";
import GalleryIcon from "@/ui/Icons/GalleryIcon";
import KeyboardIcon from "@/ui/Icons/KeyboardIcon";
import PlusIcon2 from "@/ui/Icons/PlusIcon2";
import SmileIcon from "@/ui/Icons/SmileIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import SendIcon from "@mui/icons-material/Send";
import { Box, Button, Typography } from "@mui/material";
import moment from "moment-timezone";
import Image from "next/image";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import ChatMsgArea from "../components/chat-msg-area";
import CreatePollModal from "./create-poll-modal";

const ChatModal = ({
  modalOpen,
  modalOpenHandler,
  createPollHandler,
  role,
  cardCardEventId,
  event_name,
  attend_count
}: any) => {
  const socket = getSocket();

  const inputRef = useRef<any>(null);
  const elementRef = useRef<HTMLDivElement>(null);

  const [roomId, setRoomId] = useState("");
  const [msgList, setMsgList] = useState<any>([]);
  const [isAddPollOpened, setIsAddPollOpened] = useState<any>(false);
  const [isEmojiModalOpen, setIsEmojiModalOpen] = useState<any>(false);
  const [chatPage, setChatPage] = useState<any>(1);
  const [totalPages, setTotalPages] = useState<any>(1);
  const [isScrolledToBottom, setIsScrolledToBottom] = useState<any>(false);
  const [userGivenText, setUserGivenText] = useState<any>("");

  const { mutate: createRoomHandler, isPending } = useCreateRoom();
  const { mutate: getChatList, isPending: chatListLoader } = useGetChatList();
  const { mutate: sendImage, isPending: imageLoader } = useSendImages();

  const emojiSectionHandler = () => setIsEmojiModalOpen(!isEmojiModalOpen);
  const pollModalOpenHandler = () => setIsAddPollOpened(!isAddPollOpened);

  const userGivenTexthandler = (_text: any) => setUserGivenText(_text);

  const closeChatModal = () => {
    setMsgList([]);
    modalOpenHandler();
    setRoomId("");
    setIsScrolledToBottom(false);
    setChatPage(1);
    setTotalPages(1);
  };

  const handleScroll = () => {
    elementRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setIsScrolledToBottom(true);
  };

  const sendMessageHandler = () => {
    if (!!userGivenText) {
      // Perform your action with the input value here
      sendMessage(roomId, userGivenText || "");
      setUserGivenText("");
      setIsEmojiModalOpen(false);
      setTimeout(() => handleScroll(), 300);
    }
  };

  const addPollInConversationHandler = (_poll: any) => {
    setMsgList([...msgList, _poll]);
  };

  const onEmojiClick = (emoji: any) => {
    const cursorPosition = inputRef.current.selectionStart;

    const newText =
      inputRef.current.value.slice(0, cursorPosition) +
      emoji +
      inputRef.current.value.slice(cursorPosition);
    // inputRef.current.value = newText;
    inputRef.current.selectionStart = inputRef.current.selectionEnd =
      cursorPosition + emoji.length;
    userGivenTexthandler(newText);
  };

  const getUserSelectedImageHandler = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files: any = event.target.files;
    const formData: FormData = new FormData();
    formData.append("chat_room_id", roomId);
    Array.from(files).forEach((file: any) => {
      formData.append("files", file);
    });
    sendImage(formData, {
      onSuccess: (response) => {
        console.log("showwwwwwwwwwwwwww", response);
        setMsgList([...msgList, response?.data?.data]);
      }
    });
  };

  const chatPageHandler = () => {
    setChatPage(chatPage + 1);
  };

  const processedChatArray = useMemo(
    () => groupMessagesByTime(msgList),
    [msgList]
  );

  const renderEmojiSectionHandler = useMemo(() => {
    return (
      <Box
        sx={{
          border: "1px solid",
          margin: "0 10px",
          padding: "10px 20px!important",
          borderRadius: "8px",
          height: "120px",
          position: "absolute",
          maxWidth: "692px",
          width: "77%",
          marginLeft: "41px",
          bottom: "110px",
          backdropFilter: "blur(30px)",
          "@media (max-width: 1399px)": {
            bottom: "88px"
          },
          "@media (max-width: 599px)": {
            bottom: "68px",
            marginLeft: "15px"
          }
        }}
      >
        <Box sx={{ overflowY: "scroll", height: "100%" }}>
          {Object.entries(emojiList).map(([key, value]) => (
            <Box key={key}>
              <Typography sx={{ fontWeight: "600", padding: "0 0 10px 0" }}>
                {key}
              </Typography>
              {value?.map((_emoji, index) => (
                <span
                  key={index}
                  style={{
                    cursor: "pointer",
                    marginRight: "8px"
                  }}
                  onClick={() => onEmojiClick(_emoji)}
                >
                  {_emoji}
                </span>
              ))}
            </Box>
          ))}
        </Box>
      </Box>
    );
  }, [emojiList]);

  useEffect(() => {
    if (!socket) {
      initializeSocket();
      console.log("socket====================> not connected", socket);
    } else {
      if (!!modalOpen) {
        createRoomHandler(
          { card_envelope_event_id: cardCardEventId },
          {
            onSuccess: (response) => {
              console.log("response=====================>", response);
              const { _id } = response?.data?.data || {};
              if (!!_id) {
                setRoomId(_id);
              }
            }
          }
        );
      }
      console.log("socket====================> connected", socket);
    }
  }, [socket, role, cardCardEventId, modalOpen]);

  useEffect(() => {
    !!roomId &&
      totalPages >= chatPage &&
      getChatList(
        { chat_room_id: roomId, page_no: chatPage, page_limit: 10 },
        {
          onSuccess: (response: any) => {
            const { docs, pages } = response?.data?.data || {};
            if (!!docs && docs?.length > 0) {
              setMsgList([...docs.reverse(), ...msgList]);
              setTotalPages(pages);
            }
            console.log("chat-response=============", docs);
          }
        }
      );
  }, [roomId, chatPage]);

  useEffect(() => {
    if (!!roomId) {
      onGetPollResonse(roomId, (_response: any) => {
        const { _id } = _response || {};
        const updatedMsgList =
          !!msgList && msgList?.length > 0
            ? msgList?.map((_msg: any) => {
                if (_msg?._id == _id) {
                  return _response;
                } else {
                  return _msg;
                }
              })
            : [];
        setMsgList(updatedMsgList);
        handleScroll();
      });
      console.log("helloooooo outside");
      onGetMessageResonse(roomId, (_response: any) => {
        const { _id } = _response || {};
        setMsgList([...msgList, _response]);
        handleScroll();
      });
      onGetPoll(roomId, (_response: any) => {
        setMsgList([...msgList, _response]);
        handleScroll();
      });
    }
  }, [socket, roomId, msgList]);

  useEffect(() => {
    if (
      !!roomId &&
      !!processedChatArray &&
      processedChatArray?.length > 0 &&
      !isScrolledToBottom
    ) {
      handleScroll();
    }
  }, [roomId, processedChatArray, isScrolledToBottom]);

  // useEffect(() => {
  //   if (inView) {
  //     setChatPage(chatPage + 1);
  //   }
  // }, [inView]);

  const handleBlur = () => {
    if (inputRef.current && !isAddPollOpened) {
      inputRef.current.focus(); // Refocus the input field when it loses focus
    }
  };

  // const processedChatArray = groupMessagesByTime(demoChatArray);

  console.log(
    "processedChatArray=============================>",
    processedChatArray
  );

  return (
    <>
      <MuiModalWrapper
        open={modalOpen}
        // onClose={modalOpenHandler}
        className="msgModal"
        noHeader
      >
        <BtoBModalWrap>
          <Box className="chatBox">
            <Box className="msgTop">
              <Box className="msgTopLeft">
                {/* <Box className="userImg">
                  <Image
                    src={assest.msgChatUser}
                    alt="img"
                    width={48}
                    height={48}
                  />
                </Box> */}
                <Box className="userName">
                  <Typography>{event_name || ""}</Typography>
                  <Typography>{`${
                    !attend_count
                      ? "There is no guest to chat"
                      : attend_count == 1
                      ? `${attend_count} guest`
                      : `${attend_count} guests`
                  }`}</Typography>
                </Box>
              </Box>
              <Box className="msgTopRgt">
                <Button
                  className="chatCrossBtn"
                  disableRipple
                  onClick={closeChatModal}
                >
                  <CrossIconWhite />
                </Button>
              </Box>
            </Box>
            <Box className={"chatList"}>
              <Box className="msgBtm">
                {/* {
                  // !chatListLoader &&
                  //   !!roomId &&
                  //   !!processedChatArray &&
                  //   processedChatArray?.length > 0
                  isScrolledToBottom && (
                    <Box
                      ref={chatTopRef}
                      sx={{
                        padding: "10px",
                        background: "transparent",
                        opacity: "0"
                      }}
                    />
                  )
                } */}
                {processedChatArray?.length > 10 && totalPages >= chatPage && (
                  <Typography
                    onClick={chatPageHandler}
                    variant="h6"
                    sx={{
                      textAlign: "center",
                      color: "#198C8C",
                      cursor: "pointer"
                    }}
                  >
                    Load previous messages
                  </Typography>
                )}
                {!!processedChatArray &&
                  processedChatArray?.length > 0 &&
                  processedChatArray.map((item: any, index) => (
                    <ChatMsgArea
                      _msgDetails={item}
                      roomId={roomId}
                      showTimeName={
                        item?.sender_id !=
                        processedChatArray[!!index ? index - 1 : 0]?.sender_id
                      }
                    />
                  ))}
                {!!roomId &&
                  !!processedChatArray &&
                  processedChatArray?.length > 0 && (
                    <Box
                      ref={elementRef}
                      sx={{
                        padding: "10px",
                        background: "transparent",
                        opacity: "0"
                      }}
                    />
                  )}
              </Box>
            </Box>

            {!!isEmojiModalOpen && renderEmojiSectionHandler}
            <Box className="inputPart">
              {/* {!!isEmojiModalOpen && (
                <EmojiPicker onEmojiClick={onEmojiClick} />
              )} */}

              <Box className="inputBox">
                <Button disableRipple onClick={emojiSectionHandler}>
                  {!isEmojiModalOpen ? <SmileIcon /> : <KeyboardIcon />}
                </Button>
                <InputFieldCommon
                  ref={inputRef}
                  value={userGivenText}
                  placeholder="Type a message"
                  className="msgInput"
                  onChange={(e: any) => userGivenTexthandler(e.target.value)}
                  // onKeyDown={handleSendMessege}
                  onBlur={handleBlur}
                />
                {!!userGivenText && (
                  <Button
                    disableRipple
                    sx={{
                      marginRight: "10px",
                      padding: "8px 12px!important",
                      borderRadius: "35px",
                      background: "#198c8c",
                      color: "white",
                      "&:hover": { background: "white", color: "#198c8c" }
                    }}
                    onClick={sendMessageHandler}
                  >
                    <span style={{ marginRight: "5px" }}>Send</span>{" "}
                    <SendIcon />
                  </Button>
                )}
              </Box>
              <Box className="galleryIcon">
                <Button disableRipple className="galleryBtn">
                  <GalleryIcon />
                  <input
                    type="file"
                    className="gallaryFile"
                    accept="image/*"
                    multiple
                    onChange={getUserSelectedImageHandler}
                  />
                </Button>
              </Box>
              <Box className="plusIcon">
                <Button
                  disableRipple
                  className="plusBtn"
                  onClick={pollModalOpenHandler}
                >
                  <PlusIcon2 />
                </Button>
              </Box>
            </Box>
          </Box>
        </BtoBModalWrap>
      </MuiModalWrapper>
      <CreatePollModal
        chat_room_id={roomId}
        createPollModalOpen={isAddPollOpened}
        modalOpenHandler={pollModalOpenHandler}
        addPollInConversationHandler={addPollInConversationHandler}
      />
    </>
  );
};

export default memo(ChatModal);

export const emojiList = {
  "Smileys & People": [
    "😀",
    "😃",
    "😄",
    "😁",
    "😆",
    "😅",
    "😂",
    "🤣",
    "😊",
    "😇",
    "🙂",
    "🙃",
    "😉",
    "😌",
    "😍",
    "🥰",
    "😘",
    "😗",
    "😙",
    "😚",
    "😋",
    "😛",
    "😜",
    "🤪",
    "😝",
    "🤑",
    "🤗",
    "🤭",
    "🤫",
    "🤔",
    "🤐",
    "😐",
    "😑",
    "😶",
    "😏",
    "😒",
    "🙄",
    "😬",
    "🤥",
    "😌",
    "😔",
    "😪",
    "🤤",
    "😴",
    "😷",
    "🤒",
    "🤕",
    "🤢",
    "🤮",
    "🤧",
    "🥵",
    "🥶",
    "🥴",
    "😵",
    "🤯",
    "🤠",
    "🥳",
    "😎",
    "🤓",
    "🧐",
    "🥸",
    "😕",
    "😟",
    "🙁",
    "☹️",
    "😮",
    "😯",
    "😲",
    "😳",
    "🥺",
    "😦",
    "😧",
    "😨",
    "😰",
    "😥",
    "😢",
    "😭",
    "😱",
    "😖",
    "😣",
    "😞",
    "😓",
    "😩",
    "😫",
    "🥱",
    "😤",
    "😡",
    "😠",
    "🤬",
    "😷"
  ],
  Symbols: [
    "❤️",
    "🧡",
    "💛",
    "💚",
    "💙",
    "💜",
    "🖤",
    "🤍",
    "🤎",
    "💔",
    "💕",
    "💞",
    "💓",
    "💗",
    "💖",
    "💘",
    "💝",
    "💟",
    "☮️",
    "✝️",
    "☪️",
    "🕉️",
    "☸️",
    "✡️",
    "☯️",
    "☦️",
    "🛐",
    "✴️",
    "🕎",
    "🔯"
  ],
  "Animals & Nature": [
    "🐶",
    "🐱",
    "🐭",
    "🐹",
    "🐰",
    "🐻",
    "🐼",
    "🐨",
    "🐯",
    "🦁",
    "🐮",
    "🐷",
    "🐽",
    "🐸",
    "🐵",
    "🦊",
    "🦝",
    "🐔",
    "🦄",
    "🐴",
    "🐝",
    "🐛",
    "🦋",
    "🐌",
    "🐞",
    "🐜",
    "🕷️",
    "🦂",
    "🦟",
    "🦠",
    "🌸",
    "🌷",
    "🌹",
    "🥀",
    "🌺",
    "🌻",
    "🌼",
    "🌾",
    "🌱",
    "🌲"
  ],
  "Food & Drink": [
    "🍎",
    "🍏",
    "🍊",
    "🍋",
    "🍌",
    "🍉",
    "🍇",
    "🍓",
    "🥭",
    "🍍",
    "🥥",
    "🥝",
    "🍅",
    "🥑",
    "🥦",
    "🥬",
    "🥒",
    "🌶️",
    "🌽",
    "🥕",
    "🥔",
    "🍠",
    "🧄",
    "🧅",
    "🧀",
    "🥚",
    "🥓",
    "🥩",
    "🍗",
    "🍖",
    "🌭",
    "🍔",
    "🍟",
    "🍕",
    "🥪",
    "🥙",
    "🥗",
    "🥘",
    "🥫",
    "🍝",
    "🍜",
    "🍲",
    "🍛",
    "🍣",
    "🍱",
    "🍤",
    "🍙",
    "🍚",
    "🍘",
    "🍥"
  ],
  "Travel & Places": [
    "🏠",
    "🏡",
    "🏘️",
    "🏢",
    "🏬",
    "🏣",
    "🏤",
    "🏥",
    "🏦",
    "🏨",
    "🏩",
    "🏪",
    "🏫",
    "🏗️",
    "🏛️",
    "🏠",
    "🏙️",
    "🌆",
    "🌇",
    "🌉",
    "🏞️",
    "🏜️",
    "🏝️",
    "🏔️",
    "🗻",
    "🌋",
    "🗾",
    "🏕️",
    "🛖",
    "🏛️"
  ],
  "Activities & Events": [
    "🎉",
    "🎊",
    "🎈",
    "🎁",
    "🎀",
    "🪅",
    "🪩",
    "🪄",
    "🎂",
    "🍰",
    "🧁",
    "🕯️",
    "🎭",
    "🖼️",
    "🎨",
    "🎬",
    "🎤",
    "🎧",
    "🎼",
    "🎹",
    "🥁",
    "🎷",
    "🎺",
    "🎸",
    "🎻",
    "🪕",
    "🎮",
    "🕹️",
    "🎲",
    "🧩",
    "🧸"
  ],
  Technology: [
    "💻",
    "🖥️",
    "🖨️",
    "⌨️",
    "🖱️",
    "🖲️",
    "💾",
    "💿",
    "📀",
    "📼",
    "📷",
    "📸",
    "📹",
    "🎥",
    "📽️",
    "🎞️",
    "📞",
    "☎️",
    "📟",
    "📠",
    "📺",
    "📻",
    "🧭",
    "⏰",
    "⏱️",
    "⏲️",
    "⏳",
    "🕰️",
    "📡",
    "🔋"
  ],
  Transportation: [
    "🚗",
    "🚕",
    "🚙",
    "🚌",
    "🚎",
    "🏎️",
    "🚓",
    "🚑",
    "🚒",
    "🚐",
    "🚚",
    "🚛",
    "🚜",
    "🛴",
    "🚲",
    "🛵",
    "🏍️",
    "🚨",
    "🚔",
    "🚍",
    "🚤",
    "🛳️",
    "⛴️",
    "🛥️",
    "🚢",
    "✈️",
    "🛩️",
    "🛫",
    "🛬",
    "🚀"
  ],
  Flags: ["🏳️", "🏴", "🏁", "🚩", "🏳️‍🌈", "🏳️‍⚧️"]
};

type ChatMessage = {
  _id: string;
  sender_id: string;
  sender: string;
  sender_image: string;
  room_id: string;
  message: string;
  type: string;
  files: any[];
  isDeleted: boolean;
  createdAt: string;
  localTime?: string; // Optional property to include the local time
};

export const demoChatArray: ChatMessage[] = [
  {
    _id: "6793494fec9492d635291f94",
    sender_id: "6748084bc0d795be83ef3f1d",
    sender: "Swagata Das",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Hi",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-25T08:03:27.877Z"
  },
  {
    _id: "6793494fec9492d635291f94",
    sender_id: "6748084bc0d795be83ef3f1d",
    sender: "Swagata Das",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Hello",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-25T08:03:27.877Z"
  },
  {
    _id: "6793494fec9492d635291f94",
    sender_id: "6748084bc0d795be83ef3f1d",
    sender: "Swagata Das",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Hello, this is a demo message",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-25T08:03:27.877Z"
  },
  {
    _id: "6793494fec9492d635291f94",
    sender_id: "6748084bc0d795be83ef3f1d",
    sender: "Swagata Das",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Hello, this is a demo message",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-25T08:03:27.877Z"
  },
  {
    _id: "6793494fec9492d635291f94",
    sender_id: "6748084bc0d795be83ef3f1d",
    sender: "Swagata Das",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Hello, this is a demo message",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-24T08:03:27.877Z"
  },
  {
    _id: "6793494fec9492d635291f94",
    sender_id: "6748084bc0d795be83ef3f1d",
    sender: "Swagata Das",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Hello, this is a demo message",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-24T08:03:27.877Z"
  },
  {
    _id: "6793494fec9492d635291f94",
    sender_id: "6748084bc0d795be83ef3f1d",
    sender: "Swagata Das",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Hello, this is a demo message",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-24T08:03:27.877Z"
  },
  {
    _id: "6793494fec9492d635291f94",
    sender_id: "6748084bc0d795be83ef3f1d",
    sender: "Swagata Das",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Hello, this is a demo message",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-24T08:03:27.877Z"
  },
  {
    _id: "6793494fec9492d635291f94",
    sender_id: "6748084bc0d795be83ef3f1d",
    sender: "Swagata Das",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Hello, this is a demo message",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-24T08:03:27.877Z"
  },
  {
    _id: "6793494fec9492d635291f94",
    sender_id: "6748084bc0d795be83ef3f1d",
    sender: "Swagata Das",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Hello, this is a demo message",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-24T08:03:27.877Z"
  },
  {
    _id: "6793494fec9492d635291f94",
    sender_id: "6748084bc0d795be83ef3f1d",
    sender: "Swagata Das",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Hello, this is a demo message",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-24T08:03:27.877Z"
  },
  {
    _id: "6793494fec9492d635291f95",
    sender_id: "6748084bc0d795be83ef3f1e",
    sender: "Arjun Nair",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Hey everyone!",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-24T08:05:00.877Z"
  },
  {
    _id: "6793494fec9492d635291f96",
    sender_id: "6748084bc0d795be83ef3f1e",
    sender: "Arjun Nair",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "How's everything going?",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-24T08:05:10.877Z"
  },
  {
    _id: "6793494fec9492d635291f96",
    sender_id: "6748084bc0d795be83ef3f1e",
    sender: "Arjun Nair",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "How's everything going?",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-24T08:05:10.877Z"
  },
  {
    _id: "6793494fec9492d635291f96",
    sender_id: "6748084bc0d795be83ef3f1e",
    sender: "Arjun Nair",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "How's everything going?",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-24T08:05:10.877Z"
  },
  {
    _id: "6793494fec9492d635291f96",
    sender_id: "6748084bc0d795be83ef3f1e",
    sender: "Arjun Nair",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "How's everything going?",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-24T08:05:10.877Z"
  },
  {
    _id: "6793494fec9492d635291f97",
    sender_id: "6748084bc0d795be83ef3f1f",
    sender: "Meera Shah",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Good morning!",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-23T08:00:00.877Z"
  },
  {
    _id: "6793494fec9492d635291f98",
    sender_id: "6748084bc0d795be83ef3f20",
    sender: "Rahul Singh",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Let's meet at 3 PM.",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-23T08:10:00.877Z"
  },
  {
    _id: "6793494fec9492d635291f99",
    sender_id: "6748084bc0d795be83ef3f21",
    sender: "Aditi Verma",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Sure, I’ll be there.",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-23T08:15:00.877Z"
  },
  {
    _id: "6793494fec9492d635291f9a",
    sender_id: "6748084bc0d795be83ef3f22",
    sender: "Karan Patel",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Sounds great!",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-23T08:20:00.877Z"
  },
  {
    _id: "6793494fec9492d635291f9b",
    sender_id: "6748084bc0d795be83ef3f23",
    sender: "Neha Gupta",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Here are some updates:",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-22T07:50:00.877Z"
  },
  {
    _id: "6793494fec9492d635291f9b",
    sender_id: "6748084bc0d795be83ef3f23",
    sender: "Neha Gupta",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Here are some updates:",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-22T07:50:00.877Z"
  },
  {
    _id: "6793494fec9492d635291f9b",
    sender_id: "6748084bc0d795be83ef3f23",
    sender: "Neha Gupta",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Here are some updates:",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-22T07:50:00.877Z"
  },
  {
    _id: "6793494fec9492d635291f9b",
    sender_id: "6748084bc0d795be83ef3f23",
    sender: "Neha Gupta",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Here are some updates:",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-22T07:50:00.877Z"
  },
  {
    _id: "6793494fec9492d635291f9b",
    sender_id: "6748084bc0d795be83ef3f23",
    sender: "Neha Gupta",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Here are some updates:",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-22T07:50:00.877Z"
  },
  {
    _id: "6793494fec9492d635291f9c",
    sender_id: "6748084bc0d795be83ef3f24",
    sender: "Anjali Mehta",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Can we discuss this later?",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-22T07:55:00.877Z"
  },
  {
    _id: "6793494fec9492d635291f9d",
    sender_id: "6748084bc0d795be83ef3f25",
    sender: "Rohit Kumar",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Yes, absolutely!",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-21T10:00:00.877Z"
  },
  {
    _id: "6793494fec9492d635291f9e",
    sender_id: "6748084bc0d795be83ef3f26",
    sender: "Sneha Roy",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Let me check and get back to you.",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-21T10:10:00.877Z"
  },
  {
    _id: "6793494fec9492d635291f9f",
    sender_id: "6748084bc0d795be83ef3f27",
    sender: "Vikram Singh",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Here’s the document you asked for.",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-20T09:00:00.877Z"
  },
  {
    _id: "6793494fec9492d635291fa0",
    sender_id: "6748084bc0d795be83ef3f28",
    sender: "Deepak Sharma",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Thanks, Vikram!",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-20T09:05:00.877Z"
  },
  {
    _id: "6793494fec9492d635291fa1",
    sender_id: "6748084bc0d795be83ef3f29",
    sender: "Pooja Sinha",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "No problem at all!",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-20T09:10:00.877Z"
  },
  {
    _id: "6793494fec9492d635291fa2",
    sender_id: "6748084bc0d795be83ef3f2a",
    sender: "Rajesh Malhotra",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Let’s finalize the presentation.",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-19T15:00:00.877Z"
  },
  {
    _id: "6793494fec9492d635291fa2",
    sender_id: "6748084bc0d795be83ef3f2a",
    sender: "Rajesh Malhotra",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Let’s finalize the presentation.",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-19T15:00:00.877Z"
  },
  {
    _id: "6793494fec9492d635291fa2",
    sender_id: "6748084bc0d795be83ef3f2a",
    sender: "Rajesh Malhotra",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Let’s finalize the presentation.",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-19T15:00:00.877Z"
  },
  {
    _id: "6793494fec9492d635291fa2",
    sender_id: "6748084bc0d795be83ef3f2a",
    sender: "Rajesh Malhotra",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Let’s finalize the presentation.",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-19T15:00:00.877Z"
  },
  {
    _id: "6793494fec9492d635291fa2",
    sender_id: "6748084bc0d795be83ef3f2a",
    sender: "Rajesh Malhotra",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Let’s finalize the presentation.",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-19T15:00:00.877Z"
  },
  {
    _id: "6793494fec9492d635291fa3",
    sender_id: "6748084bc0d795be83ef3f2b",
    sender: "Sanya Kapoor",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Sure, I’ll send my inputs.",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-19T15:05:00.877Z"
  },
  {
    _id: "6793494fec9492d635291fa4",
    sender_id: "6748084bc0d795be83ef3f2c",
    sender: "Manish Tiwari",
    sender_image: "",
    room_id: "679343e908562bb25c04798d",
    message: "Thanks, Sanya!",
    type: "text",
    files: [],
    isDeleted: false,
    createdAt: "2025-01-19T15:10:00.877Z"
  }
];

const groupMessagesByTime = (messages: ChatMessage[]): ChatMessage[] => {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone; // Get user's system timezone
  let lastTimeGroup: string | null = null; // To track the current time interval
  let lastDateGroup: string | null = null; // To track the current date

  // SET INITIAL LOCAL TIME
  lastTimeGroup = !!messages[0]?.createdAt
    ? moment(messages[0]?.createdAt).tz(timezone).format("HH:mm")
    : null;

  return messages.map((message, index) => {
    const localTime = moment(message.createdAt).tz(timezone).format("HH:mm");
    const localDate = moment(message.createdAt).tz(timezone).startOf("day");
    const today = moment().tz(timezone).startOf("day");
    const yesterday = moment().tz(timezone).subtract(1, "day").startOf("day");

    // // SET INITIAL LOCAL TIME
    // lastTimeGroup = localTime;

    let dateLabel: string | null = null;

    if (localDate.isSame(today)) {
      dateLabel = "Today";
    } else if (localDate.isSame(yesterday)) {
      dateLabel = "Yesterday";
    } else {
      dateLabel = localDate.format("D MMMM YYYY");
    }

    // Determine if this message starts a new date group
    if (!lastDateGroup || !localDate.isSame(lastDateGroup)) {
      lastDateGroup = localDate.format(); // Update lastDateGroup
      return { ...message, localTime, date: dateLabel }; // Add date to the first message of the day
    }

    // Determine if this message starts a new time group
    if (localTime !== lastTimeGroup) {
      lastTimeGroup = localTime;
      return { ...message, localTime };
    }

    // Otherwise, return the message without the localTime or date property
    return { ...message };
  });
};

// const groupMessagesByTime = (messages: ChatMessage[]): ChatMessage[] => {
//   const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone; // Get user's system timezone
//   let lastTimeGroup: string | null = null; // To track the current time interval
//   let lastDateGroup: string | null = null; // To track the current date

//   return messages.map((message, index) => {
//     const localTime = moment(message.createdAt).tz(timezone).format("HH:mm");
//     const localDate = moment(message.createdAt).tz(timezone).startOf("day");
//     const today = moment().tz(timezone).startOf("day");
//     const yesterday = moment().tz(timezone).subtract(1, "day").startOf("day");

//     let dateLabel: string | null = null;

//     if (localDate.isSame(today)) {
//       dateLabel = "Today";
//     } else if (localDate.isSame(yesterday)) {
//       dateLabel = "Yesterday";
//     } else {
//       dateLabel = localDate.format("D MMMM YYYY");
//     }

//     // Determine if this message is the last of its date group
//     const isLastMessageOfDay =
//       index === messages.length - 1 || // Last message overall
//       !moment(messages[index + 1].createdAt)
//         .tz(timezone)
//         .startOf("day")
//         .isSame(localDate);

//     // Determine if this message is the last of its time group
//     const isLastMessageOfTimeGroup =
//       index === messages.length - 1 || // Last message overall
//       moment(messages[index + 1].createdAt)
//         .tz(timezone)
//         .format("HH:mm") !== localTime;

//     // Add date and time only to the last message of each group
//     return {
//       ...message,
//       ...(isLastMessageOfDay && { date: dateLabel }),
//       ...(isLastMessageOfTimeGroup && { localTime })
//     };
//   });
// };
