import { Box, Grid, Skeleton, styled } from "@mui/material";
import React from "react";
import { useFavouriteCardList } from "@/hooks/react-query/react-hooks/categorialPages.hooks";
import { isPending } from "@reduxjs/toolkit";
import MyFavouriteCard from "../MyFavouriteCard/MyFavouriteCard";

const MyFavouriteListStyled = styled(Box)``;

type favouriteCardProps = {
  mostRated?: boolean;
  img: string;
  title: string;
  desc: string;
};

interface MyFavouriteListProps {
  favouriteList?: favouriteCardProps[];
}

const MyFavouriteList: React.FC<MyFavouriteListProps> = ({ favouriteList }) => {
  const {
    data: favouriteCardList,
    isLoading,
    refetch
  } = useFavouriteCardList();
  console.log("data==============", favouriteList, isLoading);

  return (
    <MyFavouriteListStyled>
      <Grid
        container
        rowSpacing={{ lg: 3.8, xs: 3 }}
        columnSpacing={{ lg: 2.8, xs: 2 }}
      >
        {!!favouriteCardList &&
          favouriteCardList?.length > 0 &&
          favouriteCardList.map((item: any, index: number) => (
            <Grid
              item
              lg={4}
              md={4}
              sm={6}
              xs={6}
              key={`favouriteList_${index + 1}`}
            >
              <MyFavouriteCard {...item} refetch={refetch} />
            </Grid>
          ))}
        {!isPending &&
          [1, 2, 3, 4, 5, 6, 7, 8, 9].map((_) => (
            <div key={_}>
              <Skeleton variant="rounded" />
              <Skeleton variant="text" />
              <Skeleton variant="text" />
            </div>
          ))}
      </Grid>
    </MyFavouriteListStyled>
  );
};

export default MyFavouriteList;
