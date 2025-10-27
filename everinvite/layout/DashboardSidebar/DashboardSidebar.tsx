/* eslint-disable no-use-before-define */
/* eslint-disable react/no-array-index-key */
/* eslint-disable mui-path-imports/mui-path-imports */

import { DashboardSidebarStyled } from "@/styles/StyledComponents/DashboardSidebarStyled";
import { primaryColors } from "@/themes/_muiPalette";
import BookIcon from "@/ui/Icons/BookIcon";
import EventsIcon from "@/ui/Icons/EventsIcon";
import FavouriteIcon from "@/ui/Icons/FavouriteIcon";
import GreetingsCardIcon from "@/ui/Icons/GreetingsCardIcon";
import LogoutIcon from "@/ui/Icons/LogoutIcon";
import SettingIcon from "@/ui/Icons/SettingIcon";
import { Box, List, ListItem, Typography } from "@mui/material";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/router";
import { destroyCookie } from "nookies";

import React from "react";

const navItems = [
  {
    name: "My Events",
    route: "/dashboard/invitation-cards",
    icon: <EventsIcon />
  },
  {
    name: "Registrations",
    route: "/dashboard/registrations",
    icon: <EventsIcon />
  },
  {
    name: "Greeting Cards",
    route: "/dashboard/greeting-cards/",
    icon: <GreetingsCardIcon />
  },
  {
    name: "Group Greeting",
    route: "/dashboard/group-greetings/",
    icon: <GreetingsCardIcon />
  },
  {
    name: "My Favourite",
    route: "/dashboard/my-favourite/",
    icon: <FavouriteIcon />
  },
  {
    name: "Address Book",
    route: "/dashboard/address-book/",
    icon: <BookIcon />
  },
  {
    name: "Account Settings",
    route: "/dashboard/account-settings/",
    icon: <SettingIcon />
  }
];

function DashboardSidebar() {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  const router = useRouter();

  const handleLogout = async () => {
    destroyCookie(null, "everInvite_token", { path: "/" });
    // await signOut();
    // router.push("/auth/login");
    signOut({ callbackUrl: "/auth/login" }); 
  };

  return (
    <DashboardSidebarStyled>
      <Box className="sidebarMenuSec">
        <List className="sidebarMenuToplst">
          {navItems.map((item, index) => {
            const isActive = router.asPath.startsWith(item.route);
            return (
              <ListItem
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <Link
                  href={item.route}
                  className={`menuIconLink ${isActive ? "active" : ""}`}
                >
                  <i>
                    {React.cloneElement(item.icon, {
                      IconColor:
                        isActive || hoveredIndex === index
                          ? `${primaryColors?.color198C8C}`
                          : item.icon.props.IconColor
                    })}
                  </i>
                  <Typography variant="caption" className="rtSdMn">
                    {item?.name}
                  </Typography>
                </Link>
              </ListItem>
            );
          })}
        </List>
      </Box>

      <Box className="sidebarMenuBtms">
        <List className="sidebarMenuBtmsLst">
          <ListItem>
            <Link
              href="/"
              className="menuIconLink signOut"
              onClick={handleLogout}
            >
              <i>
                <LogoutIcon />
              </i>
              <Typography variant="caption" className="rtSdMn">
                Sign Out
              </Typography>
            </Link>
          </ListItem>
        </List>
      </Box>
    </DashboardSidebarStyled>
  );
}

export default DashboardSidebar;
