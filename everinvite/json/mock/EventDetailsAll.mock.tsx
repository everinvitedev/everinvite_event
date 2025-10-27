import AttendIcon from "@/ui/Icons/AttendIcon";
import assest from "../assest";
import NotAttendIcon from "@/ui/Icons/NotAttendIcon";
import NotReplyIcon from "@/ui/Icons/NotReplyIcon";

export const activeEventsList = [
  {
    image: `${assest?.eventActiveImg1}`,
    name: "Event Name Goes Here",
    date: "Tue Jul 16, 2024",
    host: "Hosted by you"
  },
  {
    image: `${assest?.eventActiveImg2}`,
    name: "Event Name Goes Here",
    date: "Thu Jul 18, 2024",
    host: "Guest"
  },
  {
    image: `${assest?.eventActiveImg3}`,
    name: "Event Name Goes Here",
    date: "Wed Jul 24, 2024",
    host: "Hosted by you"
  },
  {
    image: `${assest?.eventActiveImg4}`,
    name: "Event Name Goes Here",
    date: "Fri Jul 24, 2024",
    host: "Guest"
  },
  {
    image: `${assest?.eventActiveImg5}`,
    name: "Event Name Goes Here",
    date: "Sun Jul 26, 2024",
    host: "Hosted by you"
  }
];

export const closeEventsList = [
  {
    image: `${assest?.eventActiveImg1}`,
    name: "Event Name Goes Here",
    date: "Tue Jul 16, 2024",
    host: "Hosted by you",
    attendList: [
      {
        nameHead: "Attend",
        nameList: "250"
      },
      {
        nameHead: "Not attend",
        nameList: "20"
      }
    ]
  },
  {
    image: `${assest?.eventActiveImg2}`,
    name: "Event Name Goes Here",
    date: "Thu Jul 18, 2024",
    host: "Guest",
    attendList: [
      {
        nameHead: "",
        nameList: "out"
      }
    ]
  },
  {
    image: `${assest?.eventActiveImg3}`,
    name: "Event Name Goes Here",
    date: "Wed Jul 24, 2024",
    host: "Hosted by you",
    attendList: [
      {
        nameHead: "Attend",
        nameList: "250"
      },
      {
        nameHead: "Not attend",
        nameList: "20"
      }
    ]
  },
  {
    image: `${assest?.eventActiveImg4}`,
    name: "Event Name Goes Here",
    date: "Fri Jul 24, 2024",
    host: "Guest",
    attendList: [
      {
        nameHead: "",
        nameList: "in"
      }
    ]
  },
  {
    image: `${assest?.eventActiveImg5}`,
    name: "Event Name Goes Here",
    date: "Sun Jul 26, 2024",
    host: "Hosted by you",
    attendList: [
      {
        nameHead: "Attend",
        nameList: "250"
      },
      {
        nameHead: "Not attend",
        nameList: "20"
      }
    ]
  }
];

export const closeGreetingList = [
  {
    image: `${assest?.Greetings1}`,
    name: "Event Name Goes Here",
    date: "Tue Jul 16, 2024",
    host: "Hosted by you",
    attendList: [
      {
        nameHead: "Participants",
        nameList: "20"
      }
    ]
  },
  {
    image: `${assest?.Greetings2}`,
    name: "Event Name Goes Here",
    date: "Tue Jul 16, 2024",
    host: "Hosted by you",
    attendList: [
      {
        nameHead: "Participants",
        nameList: "20"
      }
    ]
  },
  {
    image: `${assest?.Greetings3}`,
    name: "Event Name Goes Here",
    date: "Tue Jul 16, 2024",
    host: "Hosted by you",
    attendList: [
      {
        nameHead: "Participants",
        nameList: "20"
      }
    ]
  }
];

export const eventAttendList = [
  {
    icon: <AttendIcon />,
    name: "Attend",
    count: "250"
  },
  {
    icon: <NotAttendIcon />,
    name: "Not Attend",
    count: "20"
  },
  {
    icon: <NotReplyIcon />,
    name: "Not Yet Replied",
    count: "60"
  }
];

export const closeEventList = [
  {
    icon: <AttendIcon />,
    name: "Attend",
    count: "250"
  },
  {
    icon: <NotAttendIcon />,
    name: "Not Attend",
    count: "20"
  }
];

export const eventDetailsAttendList = [
  {
    name: "Cristofer George",
    email: "willie.jennings@example.com",
    phone: "(405) 555-0128"
  },
  {
    name: "Ashlynn Rosser",
    email: "alma.lawson@example.com",
    phone: "(239) 555-0108"
  },
  {
    name: "Emerson Franci",
    email: "kenzi.lawson@example.com",
    phone: "(208) 555-0112"
  },

  {
    name: "Davis Workman",
    email: "michelle.rivera@example.com",
    phone: "(480) 555-0103"
  },
  {
    name: "Maria Rosser",
    email: "deanna.curtis@example.com",
    phone: "(808) 555-0111"
  },
  {
    name: "Livia Torff",
    email: "dolores.chambers@example.com",
    phone: "(704) 555-0127"
  },
  {
    name: "Roger Donin",
    email: "felicia.reid@example.com",
    phone: "(684) 555-0102"
  },
  {
    name: "Lydia Bergson",
    email: "curtis.weaver@example.com",
    phone: "(505) 555-0125"
  },
  {
    name: "Hanna Bator",
    email: "debbie.baker@example.com",
    phone: "(405) 555-0128"
  },
  {
    name: "Alfredo Dias",
    email: "tim.jennings@example.com",
    phone: "(229) 555-0109"
  }
];

export const guestCommentList = [
  {
    image: `${assest?.clntcmnts1}`,
    name: "Peter Kevin",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. "
  },
  {
    image: `${assest?.clntcmnts2}`,
    name: "Kierra Stanton",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. "
  },
  {
    image: `${assest?.clntcmnts3}`,
    name: "Alfonso Septimus",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. "
  },
  {
    image: `${assest?.clntcmnts4}`,
    name: "Jordyn Lipshutz",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. "
  },
  {
    image: `${assest?.clntcmnts5}`,
    name: "Cheyenne Kenter",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. "
  }
];

export const preferSectionDetails = [
  {
    heading: "What kind of food do you like?",
    answer: "Vegetarian"
  },
  {
    heading: "How many members are coming in the party alongside you?",
    answer: "3"
  }
];
