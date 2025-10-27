import MyFavouriteCard from "@/components/MyFavouriteCard/MyFavouriteCard";
import { useFavouriteCardList } from "@/hooks/react-query/react-hooks/categorialPages.hooks";
import { pageTabMock } from "@/json/mock/page-tab-description.mock";
import DashboardWrapper from "@/layout/DashboardWrapper/DashboardWrapper";
import { MyFavouriteStyled } from "@/styles/StyledComponents/MyFavouriteStyled";
import { primaryColors } from "@/themes/_muiPalette";
import { Box, Grid, Skeleton, Typography, styled } from "@mui/material";
import { useEffect, useMemo } from "react";
import { useInView } from "react-intersection-observer";

const MyFavouriteListStyled = styled(Box)`
  .noCardMock {
    background: ${primaryColors?.colorE5F2F2};
    min-height: 300px;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 25px;
    @media (max-width: 599px) {
      min-height: 200px;
      border-radius: 10px;
    }
  }
`;

const Index = () => {
  const { ref, inView } = useInView({
    /* Optional options */
    threshold: 0
  });

  // const { data: favouriteCardList, isLoading } = useFavouriteCardList();
  const {
    data: favouriteCardList,
    fetchNextPage,
    hasNextPage,
    isLoading
  } = useFavouriteCardList();

  const favouriteListdata = useMemo(() => {
    if (
      !!favouriteCardList &&
      !!favouriteCardList?.pages &&
      favouriteCardList?.pages?.length > 0
    ) {
      return [
        ...favouriteCardList?.pages
          ?.map((_cat) => _cat?.data?.data?.docs || [])
          ?.flat()
      ];
    } else {
      return [];
    }
  }, [favouriteCardList]);

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView]);
  console.log("data==============", favouriteListdata);
  return (
    <DashboardWrapper
      pageName={pageTabMock.myFavourite.name}
      pageDescription={pageTabMock.myFavourite.description}
      heading="My Favourite"
    >
      <MyFavouriteStyled>
        {/* <MyFavouriteList favouriteList={myFavouriteData} /> */}
        <MyFavouriteListStyled className="favoutiteBox">
          <Grid
            container
            rowSpacing={{ lg: 3.8, xs: 3 }}
            columnSpacing={{ lg: 2.8, xs: 2 }}
          >
            {!!favouriteListdata && favouriteListdata?.length > 0
              ? favouriteListdata.map((item: any, index: number) => (
                  <Grid
                    item
                    lg={4}
                    md={4}
                    sm={6}
                    xs={6}
                    key={`favouriteList_${index + 1}`}
                  >
                    <MyFavouriteCard {...item} />
                  </Grid>
                ))
              : !isLoading && (
                  <Grid item xs={12} md={12}>
                    <Box className="noCardMock">
                      <Typography variant="h3">No Data Found</Typography>
                    </Box>
                  </Grid>
                )}
            {isLoading &&
              [1, 2, 3, 4, 5, 6, 7, 8, 9].map((_) => (
                <Grid
                  item
                  lg={4}
                  md={4}
                  sm={6}
                  xs={6}
                  key={`favouriteList_sk_${_}`}
                >
                  <Skeleton
                    className="SkeletonImg"
                    variant="rounded"
                    // width={250}
                    height="308px"
                  />
                  <div
                    className="btmSkeletonTxt"
                    // style={{
                    //   display: "flex",
                    //   justifyContent: "center",
                    //   alignItems: "center"
                    // }}
                  >
                    <Skeleton variant="text" width={200} height={30} />
                    <Skeleton variant="text" />
                  </div>
                </Grid>
              ))}
          </Grid>
          {isLoading && <div className="list_loader"></div>}
          {!!hasNextPage && favouriteListdata?.length > 0 && <div ref={ref} />}
          {/* <StyleData>
            <Pagination
              count={10}
              renderItem={(item) => (
                <PaginationItem
                  slots={{
                    previous: PaginationPrev,
                    next: PaginationNext
                  }}
                  {...item}
                />
              )}
              // onChange={handlePaginationChange}
            />
          </StyleData> */}
        </MyFavouriteListStyled>
      </MyFavouriteStyled>
    </DashboardWrapper>
  );
};

export default Index;
