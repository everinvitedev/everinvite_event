import CommonTab from "@/components/CommonTab/CommonTab";
import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomPagination from "@/components/CustomPagination/CustomPagination";
import OrderHistory from "@/components/OrderHistory/OrderHistory";
import OrderHistoryCard from "@/components/OrderHistoryCard/OrderHistoryCard";
import UserProfile from "@/components/UserProfile/UserProfile";
import { useOrderHistoryList } from "@/hooks/react-query/react-hooks/authPage.hook";
import { pageTabMock } from "@/json/mock/page-tab-description.mock";
// import { accountSettingsTabList } from "@/json/mock/accountSettingsTab.mock";
import DashboardWrapper from "@/layout/DashboardWrapper/DashboardWrapper";
import { AccountSettingsStyled } from "@/styles/StyledComponents/AccountSettingsStyled";
import { CommonTabStyled } from "@/styles/StyledComponents/CommonTabStyled";
import { DashboardEventsStyled } from "@/styles/StyledComponents/DashboardEventsStyled";
import { OrderHistoryWrap } from "@/styles/StyledComponents/OrderHistoryWrap";
import { Box, Chip, Grid, Stack, Tab, Tabs, Typography } from "@mui/material";
import Image from "next/image";
import { useMemo, useState } from "react";

const tablist = ["User Profile", "Order History"];
const Index = () => {
  const [tabValue, setTabValue] = useState("User Profile");
  const [currentPage, setCurrentPage] = useState(1);

  const { data: orderHistoryData } = useOrderHistoryList(
    currentPage,
    10,
    tabValue == "Order History"
  );

  const tabValueHandler = (event: React.SyntheticEvent, newValue: string) => {
    setTabValue(newValue);
    setCurrentPage(1);
  };

  const currentPageHandler = (e: any, _value: number) => {
    setCurrentPage(_value);
  };

  const { orderList, pages, total } = useMemo(
    () =>
      orderHistoryData
        ? {
            ...orderHistoryData,
            orderList: orderHistoryData?.docs || []
          }
        : {},
    [orderHistoryData]
  );

  const renderItemsListCountPerPage = useMemo(() => {
    if (total) {
      const guestsPerPage = 10; // Number of guests per page
      const start = (currentPage - 1) * guestsPerPage + 1;
      const end = Math.min(currentPage * guestsPerPage, total);
      return `Showing ${start}-${end} of ${total} order${total > 1 ? "s" : ""}`;
    } else {
      return "";
    }
  }, [currentPage, total]);

  const renderTabPannel = useMemo(() => {
    switch (tabValue) {
      case "User Profile":
        return <UserProfile />;
      case "Order History":
        return (
          <>
            <OrderHistoryWrap>
              <Grid container spacing={2.5}>
                {!!orderList && orderList?.length > 0 ? (
                  orderList.map((_order: any) => {
                    const {
                      thumbnail_image,
                      price,
                      title,
                      description,
                      _id,
                      template_type,
                      sending_type,
                      template_title,
                      event_name,
                      template_description
                    } = _order || {};

                    const cardType = !!template_type
                      ? sending_type == "single"
                        ? "Greeting"
                        : "Group Greeting"
                      : "Invitation";
                    return (
                      <Grid item xs={12} key={_id}>
                        <DashboardEventsStyled>
                          <Box className="EventCardWrppr">
                            <Box className="EventCardFigr">
                              <figure className="main_img">
                                {!!thumbnail_image && (
                                  <CustomImagePreviewer
                                    src={thumbnail_image}
                                    width={66}
                                    height={95}
                                    alt="no image"
                                    page=""
                                  />
                                )}
                              </figure>
                            </Box>
                            <Box className="EventCardCntnts">
                              <Stack
                                direction="row"
                                alignItems="center"
                                justifyContent="space-between"
                              >
                                {!!cardType && <Chip label={cardType} />}
                                {!!price && (
                                  <Typography className="priceText">
                                    ${price}
                                  </Typography>
                                )}
                              </Stack>
                              {(!!event_name || !!template_title) && (
                                <Typography variant="h5" className="eventHead">
                                  {cardType == "Invitation"
                                    ? event_name
                                    : template_title}
                                </Typography>
                              )}
                              {!!template_title && !!template_description && (
                                <Typography
                                  dangerouslySetInnerHTML={{
                                    __html: template_description || ""
                                  }}
                                />
                              )}
                            </Box>
                          </Box>
                        </DashboardEventsStyled>
                      </Grid>
                    );
                  })
                ) : (
                  <Grid item xs={12}>
                    <Typography variant="body1">
                      Currently you don't have any orders.
                    </Typography>
                  </Grid>
                )}

                <Box sx={{ marginRight: "auto", marginLeft: "auto" }}>
                  {total > 10 && (
                    <CustomPagination
                      count={pages}
                      color="primary"
                      variant="outlined"
                      page={currentPage}
                      onChange={currentPageHandler}
                    />
                  )}
                </Box>
              </Grid>
            </OrderHistoryWrap>
          </>
        );
    }
  }, [tabValue, orderList, total, currentPage, pages]);

  console.log("orderList----------------", orderHistoryData);

  console.log("tabValue---------------------", tabValue);

  return (
    <DashboardWrapper
      pageName={pageTabMock.accountSettings.name}
      pageDescription={pageTabMock.accountSettings.description}
      heading="Account Settings"
    >
      <AccountSettingsStyled>
        {/* <CommonTab tablist={accountSettingsTabList} /> */}

        <CommonTabStyled sx={{ width: "100%" }}>
          <Stack
            direction="row"
            alignItems="center"
            flexWrap="wrap"
            justifyContent="space-between"
            className={`btnTabs-wrap`}
            sx={{
              width: "auto"
            }}
          >
            <Tabs
              value={tabValue}
              onChange={tabValueHandler}
              variant="scrollable"
            >
              {tablist.map((item) => (
                <Tab label={item} key={item} value={item} />
              ))}
            </Tabs>
            {tabValue == "Order History" && (
              <Typography variant="body1">
                {renderItemsListCountPerPage}
              </Typography>
            )}
          </Stack>
          <Box className="alltablListBtm">{renderTabPannel}</Box>
        </CommonTabStyled>
      </AccountSettingsStyled>
    </DashboardWrapper>
  );
};

export default Index;
