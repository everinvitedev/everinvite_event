import OrderHistory from "@/components/OrderHistory/OrderHistory";
import UserProfile from "@/components/UserProfile/UserProfile";
import { Typography } from "@mui/material";

export const accountSettingsTabList = [
  {
    label: "User Profile",
    children: <UserProfile />
  },
  {
    label: "Order History",
    children: <OrderHistory/>
  }
];
