import { parseCookies } from "nookies";
import io from "socket.io-client";

let socket: any;
const cookies = parseCookies();
const token = cookies?.everInvite_token;

// <--------------------- INITIALIZE SOCKET ------------------->
export const initializeSocket = () => {
  socket = io(process.env.NEXT_APP_BASE_URL || "", {
    // extraHeaders: { token: token, }
    extraHeaders: {
      "x-access-token": token // Add the token here
    },
    auth: {
      token: token // Alternatively, you can pass it here for server-side auth middleware
    }
  });
};

export const getSocket = () => socket;

// <------------------------ functions to handle events and emit messages ------------------->
// export const createRoom = (receiver_id: string) => {
//   const socket = getSocket();
//   socket.emit("createRoom", { receiver_id });
// };

// export const joinRoom = (room_id: string) => {
//   const socket = getSocket();
//   socket.emit("joinRoom", { room_id });
// };

export const sendMessage = (
  chat_room_id: string,
  message: string,
  user_id: string,
  event_name: string
) => {
  const socket = getSocket();

  socket.emit("send_message", { chat_room_id, message, user_id, event_name });
};

export const sendPollResponse = (
  chat_room_id: string,
  poll_id: string,
  poll_option_id: string,
  prevRespondedPollId: string
) => {
  const socket = getSocket();

  socket.emit("send_poll_response", {
    chat_room_id,
    poll_id,
    poll_option_id,
    ...(!!prevRespondedPollId
      ? { existing_poll_option_id: prevRespondedPollId }
      : {})
  });
};

// export const sendReadReceipt = (room_id: string, message_id: string) => {
//   const socket = getSocket();
//   socket.emit("readReceipt", { room_id, message_id });
// };

// export const sendUserLeftChat = (room_id: any) => {
//   const socket = getSocket();
//   socket.emit("leave", { room_id });
// };

// export const sendUserJoinedChat = (reciver_id: any, room_id: any) => {
//   const socket = getSocket();
//   socket.emit("join", { reciver_id, room_id });
// };

// <------------------------ Set up event listeners to handle incoming messages ------------------------>
export const onGetPollResonse = (chat_room_id: string, callback: any) => {
  const socket = getSocket();
  socket.on(`${chat_room_id}poll`, (data: any) => {
    const { _id } = data ?? {};
    // joinRoom(_id);
    callback(data);
  });
};
export const onGetMessageResonse = (chat_room_id: string, callback: any) => {
  const socket = getSocket();
  socket.on(`${chat_room_id}msg`, (data: any) => {
    const { _id } = data ?? {};
    // joinRoom(_id);
    console.log("####################", data);
    callback(data);
  });
};
export const onGetPoll = (chat_room_id: string, callback: any) => {
  const socket = getSocket();
  socket.on(`${chat_room_id}pollcreate`, (data: any) => {
    callback(data);
  });
};
// export const onCreateRoom = (callback: any) => {
//   const socket = getSocket();
//   socket.on("createRoom", (data: any) => {
//     const { _id } = data ?? {};
//     joinRoom(_id);
//     callback(data);
//   });
// };
// export const onMessageReceived = (room_id: string, callback: any) => {
//   const socket = getSocket();

//   socket.on(room_id, (data: any) => {
//     const { _id } = data ?? {};
//     sendReadReceipt(room_id, _id);
//     callback(data);
//   });
// };

// export const onMessageRead = (room_id: string, callback: any) => {
//   const socket = getSocket();
//   socket.on(`read_${room_id}`, (data: any) => {
//     callback(data);
//   });
// };

// export const reciverJoinedChat = (callback: any) => {
//   const socket = getSocket();
//   socket.on("roomjoin", (data: any) => {
//     const { messageContent } = data || {};

//     callback("joined", messageContent);
//   });
// };
