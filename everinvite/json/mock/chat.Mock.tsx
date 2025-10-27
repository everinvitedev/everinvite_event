import assest from "../assest";

// type MessageItem = { text?: string } | { photo?: string };

// Define the type for each chat message object
interface ChatMessage {
  role: "sender" | "self";
  name?: string;
  fullName?: string;
  color?: string;
  time?: string;
  msg: any[];
}
export const chatData: ChatMessage[] = [
  {
    role: "sender",
    name: "PK",
    fullName: "Peter Kevin, 12:15",
    color: "colorF3B2CD",
    msg: [
      {
        text: "Ok, got It"
      },
      {
        text: "Will be there at schedule time"
      }
    ]
  },
  {
    role: "sender",
    name: "PK",
    fullName: "Peter Kevin, 12:15",
    color: "colorF3B2CD",
    msg: [
      {
        text: "Ok, got It",
        photo: assest.chatImg
      },
      {
        text: "Will be there at schedule time",
        photo: assest.chatImg
      }
    ]
  },
  {
    role: "self",
    time: "10:15",
    msg: [
      {
        text: "Hi, guys here is an update"
      },
      {
        text: "We have changes the venue location and time "
      },
      {
        text: "I’m sharing the location image here"
      },
      {
        photo: assest.chatImg
      }
    ]
  }
];
