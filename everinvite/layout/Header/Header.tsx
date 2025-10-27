/* eslint-disable no-console */

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Toolbar from "@mui/material/Toolbar";
import * as React from "react";
import { useAppDispatch } from "@/hooks/redux/useAppDispatch";
import assest from "@/json/assest";
import { profileMediaUrl } from "@/api/endpoints";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { getCookie } from "@/lib/functions/storage.lib";
import { HeaderWrap } from "@/styles/StyledComponents/HeaderWrapper";
import CloseIconModal from "@/ui/Icons/CloseIconModal";
import HeaderMenuIcon from "@/ui/Icons/HeaderMenuIcon";
import NotificationBellIcon from "@/ui/Icons/NotificationBellIcon";
import SearchIcon from "@/ui/Icons/SearchIcon";
import SignIconPeople from "@/ui/Icons/SignIconPeople";
import { Button, Menu, MenuItem, Typography } from "@mui/material";
import { Container } from "@mui/system";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { destroyCookie } from "nookies";
import {
  setUserSelectedCategoryData,
  userGivenType
} from "@/reduxtoolkit/slices/userSlice";
import { useCategoryList } from "@/hooks/react-query/react-hooks/landingPage.hook";
import { useDispatch } from "react-redux";
import SearchFieldCmn from "@/components/SearchFieldCmn/SearchFieldCmn";
import { signOut } from "next-auth/react";

// const CustomButton = dynamic(() => import("@/ui/Buttons/CustomButton"));

const drawerWidth = 240;

const navItems = [
  {
    name: "My Events",
    route: "/dashboard/invitation-cards"
  },
  {
    name: "Registrations",
    route: "/dashboard/registrations"
  },
  {
    name: "Greeting Cards",
    route: "/dashboard/greeting-cards/"
  },
  {
    name: "Group Greeting",
    route: "/dashboard/group-greetings/"
  },
  {
    name: "My Favourite",
    route: "/dashboard/my-favourite/"
  },
  {
    name: "Address Book",
    route: "/dashboard/address-book/"
  },
  {
    name: "Account Settings",
    route: "/dashboard/account-settings/"
  }
];

interface HeaderInterface {
  isLoggedIn?: boolean;
  dasBoardHeader?: boolean;
}

export default function Header({
  isLoggedIn,
  dasBoardHeader
}: HeaderInterface) {
  const router = useRouter();

  const SearchMenu = [
    {
      name: "Invitations",
      route: "/"
    },
    {
      name: "Greeting Card",
      route: "/greeting-card"
    },
     {
      name: "Event Registration",
      route: "/dashboard/add-event"
    }
  ];

  // const { type } = useAppSelector((state) => state.userSlice);

  // const { window } = props;
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileSeacrh, setMobileSeacrh] = React.useState(false);
  const dispatch = useAppDispatch();
  const { userData, type, userSelectedCategoryData } = useAppSelector(
    (state) => state.userSlice
  );

  const { data: categoryList, isLoading } = useCategoryList(9);

  console.log("catttttttttttttttttttdata=============>", categoryList);

  const categoryLinkPageHandler = React.useMemo(
    () =>
      !!type && type == "Invitations" ? "invitation-card" : "greeting-card",
    [type]
  );

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // const handleLogout = () => {
  //   dispatch(logout());
  //   router.push("/auth/login/");
  // };

  // const handleLogout = async () => {
  //   destroyCookie(null, "everInvite_token", { path: "/" });
  //   await signOut();
  //   router.push("/auth/login");
  // };
  const handleLogout = () => {
    destroyCookie(null, "everInvite_token", { path: "/" });
    signOut({ callbackUrl: "/auth/login" }); // This will handle redirection
  };

  const handelMobileSrchOpen = () => {
    setMobileSeacrh(!mobileSeacrh);
  };

  const token = getCookie("everInvite_token");

  const [topMenuLink, setTopMenuLink] = React.useState<string>(
    type || "Invitations"
  );

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = (_link = "") => {
    setAnchorEl(null);
    _link && router.push(_link);
  };

  const getCategoryId = (_item: any) => {
    const { _id, slug, title } = _item || {};
    if (!!_id && !!slug && !!title) {
      dispatch(setUserSelectedCategoryData({ _id, slug, title }));
    }
  };

  const drawer = (
    <Box sx={{ textAlign: "center" }} className="mainMenuHeader">
      <Link href="/" className="headerLogo">
        <Image src={assest.mainLogo} width={185} height={56} alt="Logo" />
      </Link>
      <Button
        type="button"
        className="closeBtnMenu"
        onClick={handleDrawerToggle}
      >
        <CloseIconModal />
      </Button>
      <List disablePadding>
        {/* <ListItem>
          <Link
            className={
              userSelectedCategoryData?._id == "trending" ? "active" : ""
            }
            href={`/${categoryLinkPageHandler}/trending`}
            onClick={() =>
              getCategoryId({
                _id: "trending",
                slug: "trending",
                title: "Trending"
              })
            }
          >
            Trending
          </Link>
        </ListItem> */}
        {!!categoryList &&
          categoryList?.pages &&
          categoryList?.pages?.length > 0 &&
          categoryList?.pages[0] &&
          categoryList?.pages[0]?.data?.data?.docs?.map((item: any) => (
            <ListItem disablePadding key={item?.title}>
              <Link
                href={`/${categoryLinkPageHandler}/${item?.link || "#"}`}
                className={
                  userSelectedCategoryData?._id == item?._id &&
                  (router.pathname.includes("invitation-card") ||
                    router.pathname.includes("greeting-card"))
                    ? "active"
                    : ""
                }
                onClick={() => getCategoryId(item)}
              >
                {item?.title}
              </Link>
            </ListItem>
          ))}
        {/* <ListItem>
          <Link href={`/${categoryLinkPageHandler}/upload-your-own`}>
            Upload Your Own
          </Link>
        </ListItem> */}
      </List>
    </Box>
  );

  const getUserGivenType = (_type: string) => {
    setTopMenuLink(_type);
    dispatch(userGivenType(_type));
    console.log("show111111111111111111", router.asPath);
    if (
      !router.asPath.includes("/dashboard") &&
      (router.asPath.includes("invitation-card") ||
        router.asPath.includes("greeting-card"))
    ) {
      if (_type == "Invitations") {
        router.push(`/invitation-card/${router.query.page || ""}`);
      } else {
        router.push(`/greeting-card/${router.query.page || ""}`);
      }
    }
  };

  const renderCategoryList = React.useMemo(
    () =>
      categoryList &&
      categoryList?.pages &&
      categoryList?.pages?.length > 0 &&
      categoryList?.pages[0] &&
      categoryList?.pages[0]?.data?.data?.docs?.map(
        (item: any, index: number) => (
          <ListItem key={index}>
            <Link
              href={`/${
                !!type && type == "Invitations"
                  ? "invitation-card"
                  : "greeting-card"
              }/${item?.link || "#"}`}
              onClick={() => getCategoryId(item)}
              className={
                userSelectedCategoryData?._id == item?._id &&
                (router.pathname.includes("invitation-card") ||
                  router.pathname.includes("greeting-card"))
                  ? "active"
                  : ""
              }
            >
              {item?.title}
            </Link>
          </ListItem>
        )
      ),
    [categoryList, router, userSelectedCategoryData, type]
  );

  React.useEffect(() => {
    if (
      !isLoading &&
      !!categoryList &&
      !!categoryList?.pages &&
      categoryList?.pages?.length > 0 &&
      !!categoryList?.pages[0] &&
      !!categoryList?.pages[0]?.data?.data?.docs &&
      categoryList?.pages[0]?.data?.data?.docs?.length > 0 &&
      !userSelectedCategoryData?._id
    ) {
      const { _id, slug, title } = categoryList?.pages[0]?.data?.data?.docs[0];
      dispatch(setUserSelectedCategoryData({ _id, slug, title }));
    }
  }, [categoryList, isLoading, router]);

  console.log("show categoryList=====================", categoryList);

  return (
    <HeaderWrap
      sx={{ display: "flex" }}
      className={dasBoardHeader ? "main_head dashboardHeader" : "main_head"}
    >
      <AppBar
        component="nav"
        position="static"
        elevation={0}
        className="headerContainer"
      >
        <Box className="HeaderWrapperAll">
          <Box className="topHeader">
            <Container className="fullwidth" fixed>
              <Toolbar className="headerWrapBox">
                <Link href="/" className="headerLogo">
                  <Image
                    src={assest.mainLogo}
                    width={185}
                    height={56}
                    alt="Logo"
                  />
                </Link>
                <Box
                  className={
                    mobileSeacrh ? "seachTemplate active" : "seachTemplate"
                  }
                >
                  <Button
                    className="closeSearch"
                    type="button"
                    onClick={handelMobileSrchOpen}
                    disableRipple
                  >
                    <CloseIconModal />
                  </Button>
                  <SearchFieldCmn />
                  <Box className="searchHolderSub">
                    <List>
                      {SearchMenu.map((item, index) => (
                        <ListItem key={index}>
                          {/* <Link
                            className={
                              item.route === "topMenuLink" ? "active" : ""
                            }
                            href={item?.route}
                          >
                            {item?.name}
                          </Link> */}

                          <Button
                            onClick={() => {
                              if (item.name === "Event Registration") {
                                router.push(item.route);
                              } else if (item.name === "Events") {
                                router.push(item.route);
                              } else {
                                getUserGivenType(item.name);
                              }
                            }}
                            className={
                              item.name === topMenuLink ? "active" : ""
                            }
                          >
                            {item.name}
                          </Button>
                        </ListItem>
                      ))}
                    </List>
                  </Box>
                </Box>
                <Button
                  className="searchBtnMobile"
                  onClick={handelMobileSrchOpen}
                >
                  <SearchIcon />
                </Button>
                {token ? (
                  <Box className="navbar">
                    <Box className="headerLoggedInsec">
                      <List>
                        {/* <ListItem>
                          <Button className="notificationBell">
                            <NotificationBellIcon />
                          </Button>
                        </ListItem> */}
                        <ListItem>
                          <Box className="profileIconSc">
                            {!!userData?.profile_image ? (
                              <Button
                                id="basic-button"
                                aria-controls={open ? "basic-menu" : undefined}
                                aria-haspopup="true"
                                aria-expanded={open ? "true" : undefined}
                                onClick={handleClick}
                              >
                                <Image
                                  src={
                                    userData?.profile_image
                                      ? profileMediaUrl(userData?.profile_image)
                                      : assest.nouser
                                  }
                                  width={33}
                                  height={33}
                                  alt="no image"
                                />
                              </Button>
                            ) : (
                              <Typography
                                onClick={handleClick}
                                sx={{ cursor: "pointer" }}
                              >
                                {`${userData?.first_name?.[0] || ""} ${
                                  userData?.last_name?.[0] || ""
                                }`}
                              </Typography>
                            )}

                            <Menu
                              id="basic-menu"
                              anchorEl={anchorEl}
                              open={open}
                              onClose={() => handleClose("")}
                              MenuListProps={{
                                "aria-labelledby": "basic-button"
                              }}
                            >
                              {/* <MenuItem onClick={handleClose}>Profile</MenuItem>
                              <MenuItem onClick={handleClose}>
                                My account
                              </MenuItem> */}
                              {navItems?.map((_item) => (
                                <MenuItem
                                  onClick={() => handleClose(_item?.route)}
                                >
                                  {_item?.name}
                                </MenuItem>
                              ))}
                              <MenuItem onClick={handleLogout}>Logout</MenuItem>
                            </Menu>
                          </Box>
                        </ListItem>
                      </List>
                    </Box>
                  </Box>
                ) : (
                  <Box className="signInSec">
                    <Link href="/auth/login" className="signInSecIcn">
                      <i className="iconNm">
                        <SignIconPeople />
                      </i>
                      Sign in
                    </Link>
                  </Box>
                )}
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{ mr: 2, display: { md: "none", xs: "flex" } }}
                  className="iconTollbrSec"
                >
                  <HeaderMenuIcon />
                </IconButton>
              </Toolbar>
            </Container>
          </Box>

          <Box
            className="btmHeader"
            sx={{ display: { xs: "none", md: "block" } }}
          >
            <Container className="fullwidth" fixed>
              <List>
                {/* <ListItem>
                  <Link
                    className={
                      userSelectedCategoryData?._id == "trending"
                        ? "active"
                        : ""
                    }
                    href={`/${categoryLinkPageHandler}/trending`}
                    onClick={() =>
                      getCategoryId({
                        _id: "trending",
                        slug: "trending",
                        title: "Trending"
                      })
                    }
                  >
                    Trending
                  </Link>
                </ListItem> */}
                {renderCategoryList}
                {/* <ListItem>
                  <Link href={`/${categoryLinkPageHandler}/upload-your-own`}>
                    Upload Your Own
                  </Link>
                </ListItem> */}
              </List>
            </Container>
          </Box>
        </Box>
      </AppBar>
      <Box component="nav">
        <Drawer
          anchor={"right"}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true // Better open performance on mobile.
          }}
          sx={{
            display: { xs: "block", lg: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth
            }
          }}
        >
          {drawer}
        </Drawer>
      </Box>
      <Toolbar />
    </HeaderWrap>
  );
}
