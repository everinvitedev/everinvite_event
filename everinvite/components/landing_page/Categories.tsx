import { useCategoryList } from "@/hooks/react-query/react-hooks/landingPage.hook";
import assest from "@/json/assest";
// import { categoryList } from "@/json/mock/CategoryMock";
import { CategoriesWrap } from "@/styles/StyledComponents/CategoriesWrap";
import { Box, Container, Grid, Skeleton, Typography } from "@mui/material";
import Image from "next/image";
import CustomImagePreviewer from "../custom-image-previewer";
import { useRouter } from "next/router";
import { useAppDispatch } from "@/hooks/redux/useAppDispatch";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { useCallback } from "react";
import { setUserSelectedCategoryData } from "@/reduxtoolkit/slices/userSlice";

const Categories = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { type } = useAppSelector((state) => state.userSlice);
  const { data: categoryList, isLoading } = useCategoryList(9);

  const redirectionalHandler = useCallback(
    (_item: any) => {
      const { _id, slug, title } = _item || {};
      dispatch(setUserSelectedCategoryData({ _id, slug, title }));

      router.push(
        `/${
          !!type && type == "Invitations" ? "invitation-card" : "greeting-card"
        }/trending`
      );
    },
    [type]
  );

  return (
    <CategoriesWrap>
      {!!categoryList &&
        categoryList?.pages &&
        categoryList?.pages?.length > 0 && (
          <>
            <Image
              src={assest.Shuttel}
              width={55}
              height={56}
              alt=""
              className="suhuttel"
            />
            <Image
              src={assest.pinkLeaf}
              width={106}
              height={140}
              alt=""
              className="leaf"
            />
            <Image
              src={assest.smallPinkDot}
              width={8}
              height={8}
              alt=""
              className="small_dot1"
            />
            <Image
              src={assest.smallPinkDot}
              width={8}
              height={8}
              alt=""
              className="small_dot2"
            />
            <Container fixed>
              <Box className="cmn_gap">
                <Typography variant="h2">Categories</Typography>
                <Box className="lower_wrap">
                  <Grid container spacing={{ lg: 3.8, xs: 1.5 }}>
                    {!isLoading
                      ? !!categoryList &&
                        categoryList?.pages[0] &&
                        categoryList?.pages[0]?.data?.data?.docs?.map(
                          (item: any, index: number) => (
                            <Grid
                              item
                              lg={3}
                              md={6}
                              sm={6}
                              xs={12}
                              key={`cat_${index + 1}`}
                            >
                              <Box
                                className="inner_box_icon"
                                onClick={() => redirectionalHandler(item)}
                                sx={{ cursor: "pointer" }}
                              >
                                <CustomImagePreviewer
                                  src={item?.image || ""}
                                  // alt,
                                  width={80}
                                  height={80}
                                  page="landing"
                                />
                                <Typography variant="body1">
                                  {item?.title || ""}
                                </Typography>
                              </Box>
                            </Grid>
                          )
                        )
                      : [1, 2, 3, 4, 5, 6, 7, 8].map(
                          (item: any, index: number) => (
                            <Grid
                              item
                              lg={3}
                              md={6}
                              sm={6}
                              xs={12}
                              key={`cat_${index + 1}`}
                            >
                              <Box className="inner_box_icon">
                                <Skeleton
                                  variant="rounded"
                                  width="80px"
                                  height="80px"
                                  style={{ border: "0px", borderRadius: "25%" }}
                                />
                                <Typography variant="body1">
                                  <Skeleton variant="text" width={150} />
                                </Typography>
                              </Box>
                            </Grid>
                          )
                        )}
                    {/* {categoryList.map((data, index) => (
                <Grid
                  item
                  lg={3}
                  md={6}
                  sm={6}
                  xs={12}
                  key={`cat_${index + 1}`}
                >
                  <Box className="inner_box_icon">
                    <i>{data.icon}</i>
                    <Typography variant="body1">{data.label}</Typography>
                  </Box>
                </Grid>
              ))} */}
                  </Grid>
                </Box>
              </Box>
            </Container>
          </>
        )}
    </CategoriesWrap>
  );
};

export default Categories;
