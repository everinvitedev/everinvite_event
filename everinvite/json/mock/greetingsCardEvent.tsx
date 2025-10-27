import ActiveGreeting from "@/components/ActiveGreeting/ActiveGreeting";
import ClosedGreeting from "@/components/ClosedGreeting/ClosedGreeting";
import { TabPanelProps } from "@/components/CommonTab/CommonTab";
import CloseDetailsTabOne from "@/components/EventDetails/CloseDetailsTabOne";
import EventDetailsTabOne from "@/components/EventDetails/EventDetailsTabOne";
import EventDetailsTabThree from "@/components/EventDetails/EventDetailsTabThree";
import EventsOne from "@/components/EventsAllWrapComp/EventsOne";
import EventsTwo from "@/components/EventsAllWrapComp/EventsTwo";

export const cardTabList: TabPanelProps[] = [
  {
    label: "Active Greetings  ",
    value: "Active",
    children: <ActiveGreeting />
  },
  {
    label: "Closed Greetings",
    value: "Closed",
    children: <ClosedGreeting />
  }
];

export const EventTabList = [
  {
    label: "Active Events",
    children: <EventsOne />
  },
  {
    label: "Closed Events",
    children: <EventsTwo />
  }
];

export const AttendedTabList = [
  {
    label: "Attend",
    children: <EventDetailsTabOne />
  },
  {
    label: "Not Attend",
    children: "content coming soon"
  },
  {
    label: "Not Yet Replied",
    children: "content coming soon"
  },
  {
    label: "Guest Comments",
    children: <EventDetailsTabThree />
  }
];

export const ClosedTabListed = [
  {
    label: "Attend",
    children: <CloseDetailsTabOne />
  },
  {
    label: "Not Attend",
    children: <CloseDetailsTabOne />
  }
];
