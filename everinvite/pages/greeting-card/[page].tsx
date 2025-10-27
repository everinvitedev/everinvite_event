import { getCategoryList } from "@/api/functions/user.api";
import BabyCard from "@/components/BabyCard/BabyCard";
import { BodyStyleHandler } from "@/components/BodyStyleHandler/BodyStyleHandler";
import CommonBanner from "@/components/CommonBanner/CommonBanner";
import TemplateCardTile from "@/components/card-templates/common/components/template-card-tile";
import BrandList from "@/components/categorical-pages/brand-list";
import ColourList from "@/components/categorical-pages/colour-list";
import LicenseList from "@/components/categorical-pages/licence-list";
import ShowOnlyList from "@/components/categorical-pages/show-only-list";
import SubCategoryList from "@/components/categorical-pages/sub-category-list";
import ThemesList from "@/components/categorical-pages/themes-list";
import {
  useGetCardList,
  useGetTrendingCardList
} from "@/hooks/react-query/react-hooks/categorialPages.hooks";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import Wrapper from "@/layout/wrapper/Wrapper";
import { BabayCategoryWrap } from "@/styles/StyledComponents/BabayCategoryWrap";
import { BabyCardWrap } from "@/styles/StyledComponents/BabyCardWrap";
import { StyleData } from "@/styles/StyledComponents/StyleData";
import CustomSelect from "@/ui/Filter/CustomSelect";
import CloseIconModal from "@/ui/Icons/CloseIconModal";
import FilterIcon from "@/ui/Icons/FilterIcon";
import PaginationNext from "@/ui/Icons/PaginationNext";
import PaginationPrev from "@/ui/Icons/PaginationPrev";
import {
  Box,
  Button,
  Container,
  Grid,
  MenuItem,
  Pagination,
  PaginationItem,
  Skeleton,
  Stack,
  Typography
} from "@mui/material";
import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";

function Index({
  data: pageProps
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const { type, userSelectedCategoryData } = useAppSelector(
    (state) => state.userSlice
  );

  const [cardListFetchPayload, setCardListFetchPayload] = useState<any>({
    sub_category: "all",
    page: 1,
    sortby: "Latest",
    perpage: 36
  });
  const [{ total, pages, page }, setCardListInfo] = useState<any>({});
  const [cardListData, setCardListData] = useState<any>([]);
  const [mobileFilter, setMobileFilter] = useState(false);

  const { mutate: getCardList, isPending } = useGetCardList();
  const { mutate: getTrandingCard, isPending: trendingCardIsPending } =
    useGetTrendingCardList();

  const handelFilterOpen = () => {
    setMobileFilter(!mobileFilter);
    BodyStyleHandler();
  };

  const getPayloadDataHandler = useCallback(
    (field: string, data: any) => {
      if (field) {
        setCardListFetchPayload({
          ...cardListFetchPayload,
          [`${field}`]: data
        });
        if (field !== "page") {
          setCardListData([]);
        }
      }
    },
    [cardListFetchPayload]
  );

  const manuList = [
    {
      label: "Latest",
      value: "Latest"
    },
    {
      label: "A to Z",
      value: "A to Z"
    }
  ];

  const handlePaginationChange = useCallback(
    (event: React.ChangeEvent<unknown>, value: number) => {
      if (value != (cardListFetchPayload?.page || 1)) {
        setCardListFetchPayload({
          ...cardListFetchPayload,
          page: value
        });
      }
      console.log("value=========", value);
    },
    [cardListFetchPayload]
  );

  const renderItemsListCountPerPage = useMemo(() => {
    if (!!total) {
      const guestsPerPage = cardListFetchPayload?.perpage; // Number of guests per page
      const start = (page - 1) * guestsPerPage + 1;
      const end = Math.min(page * guestsPerPage, total);
      return `Showing ${start}-${end} of ${total} result${
        total > 1 ? "s" : ""
      }`;
    } else {
      return "";
    }
  }, [page, total, cardListFetchPayload]);

  useEffect(() => {
    const filteredCardListFetchPayload = Object.fromEntries(
      Object.entries(cardListFetchPayload).filter(
        ([key, value]) => value !== "no data"
      )
    );
    if (userSelectedCategoryData?.title == "Trending") {
      getTrandingCard(
        {
          ...filteredCardListFetchPayload,
          // type: type || "",
          ...(!!type
            ? { type: type == "Greeting Card" ? "Greeting" : "Invitation" }
            : {}),
          category_id: userSelectedCategoryData?._id || ""
        },
        {
          onSuccess: (response) => {
            console.log(response?.data?.data?.docs, "response");
            const { total, pages, page, docs } = response?.data?.data || {};
            setCardListData([...(!!type ? [] : cardListData), ...(docs || [])]);
            setCardListInfo({ total, pages, page });
          }
        }
      );
    } else {
      getCardList(
        {
          ...filteredCardListFetchPayload,
          // type: type || "",
          ...(!!type
            ? { type: type == "Greeting Card" ? "Greeting" : "Invitation" }
            : {}),
          category_id: userSelectedCategoryData?._id || ""
        },
        {
          onSuccess: (response) => {
            console.log(response?.data?.data?.docs, "response");
            const { total, pages, page, docs } = response?.data?.data || {};
            setCardListData([...(!!type ? [] : cardListData), ...(docs || [])]);
            setCardListInfo({ total, pages, page });
          }
        }
      );
    }
  }, [cardListFetchPayload, type, userSelectedCategoryData]);
  // useEffect(() => setCardListData([]), [type]);

  console.log(
    "cardListData------------------------------------------=========",
    cardListData
  );
  return (
    <Wrapper
      pageName={
        !!userSelectedCategoryData?.title && type
          ? `${userSelectedCategoryData?.title || ""} ${type}`
          : ""
      }
      pageDescription={pageProps?.seo_details.seo_meta_description || ""}
    >
      <BabayCategoryWrap>
        <CommonBanner
          bannerHeadText={
            !!userSelectedCategoryData?.title && type
              ? `${userSelectedCategoryData?.title || ""} ${type}`
              : ""
          }
          bannerParaText="Lorem Ipsum is simply dummy text of the printing and typesetting industry. "
          banImg1={assest.contactUsLeftImg}
          banImg2={assest.contactUsRightImg}
          widthSet1={300}
          widthSet2={320}
          isDown
        />
        <Box className="filterCatagorySec cmn_gap">
          <Image
            src={assest.PinkFlowerLeft}
            width={107}
            height={140}
            alt="PinkFlower"
            className="PinkFlower"
          />
          <Image
            src={assest.blue_flower}
            width={34}
            height={32}
            alt="BlueFlower"
            className="BlueFlower"
          />
          <Image
            src={assest.Shuttel}
            width={55}
            height={56}
            alt=""
            className="suhuttel"
          />
          <Image
            src={assest.banSmallImg}
            alt="small"
            width={17}
            height={20}
            className="smallPInk"
          />

          <Container fixed>
            <Grid
              container
              rowSpacing={1}
              columnSpacing={{ xs: 1, sm: 2, md: 4 }}
            >
              <Grid item lg={3} xs={12}>
                <Box className="filterHdng">
                  <Typography variant="h3" className="filtrngHead">
                    Filter By
                  </Typography>
                  <Button
                    type="button"
                    className="filterIconBtn"
                    onClick={handelFilterOpen}
                  >
                    <FilterIcon /> Filter
                  </Button>
                </Box>
                <Box
                  className={
                    mobileFilter ? "filteringLftSd active" : "filteringLftSd"
                  }
                >
                  <Box className="filterWrapMobile">
                    <Typography variant="h4" className="filtrngHead">
                      Filter By
                    </Typography>
                    <Button
                      type="button"
                      className="closeFilterBtn"
                      disableRipple
                      onClick={handelFilterOpen}
                    >
                      <CloseIconModal />
                    </Button>
                  </Box>
                  <Box className="allAccordianList_wrapper">
                    <SubCategoryList
                      cardListFetchPayload={cardListFetchPayload}
                      getPayloadDataHandler={getPayloadDataHandler}
                      cardCount={cardListData?.length || 0}
                    />

                    <LicenseList
                      cardListFetchPayload={cardListFetchPayload}
                      getPayloadDataHandler={getPayloadDataHandler}
                    />

                    <ShowOnlyList
                      cardListFetchPayload={cardListFetchPayload}
                      getPayloadDataHandler={getPayloadDataHandler}
                    />

                    <ThemesList
                      cardListFetchPayload={cardListFetchPayload}
                      getPayloadDataHandler={getPayloadDataHandler}
                    />

                    <BrandList
                      getPayloadDataHandler={getPayloadDataHandler}
                      cardListFetchPayload={cardListFetchPayload}
                    />

                    <ColourList
                      cardListFetchPayload={cardListFetchPayload}
                      getPayloadDataHandler={getPayloadDataHandler}
                      isCardListCalled={isPending || trendingCardIsPending}
                    />
                  </Box>
                </Box>
              </Grid>

              <Grid item lg={9} xs={12}>
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  className="relevnce_stack"
                >
                  <Typography variant="body1">
                    {/* {!!total && !!page && !!total
                      ? `${page || 0}-${pages || 0} out of ${
                          total || 0
                        } results found`
                      : ""} */}
                    {renderItemsListCountPerPage}
                  </Typography>
                  <Stack direction="row" alignItems="center">
                    <Typography variant="body1" className="sort">
                      Sort by:
                    </Typography>
                    <CustomSelect
                      initialValue={cardListFetchPayload?.sortby || ""}
                    >
                      {manuList.map((data, index) => (
                        <MenuItem
                          value={data.value}
                          key={`short_${index + 1}`}
                          onClick={() =>
                            getPayloadDataHandler("sortby", data.value)
                          }
                        >
                          {data.value}
                        </MenuItem>
                      ))}
                    </CustomSelect>
                  </Stack>
                </Stack>
                <Box className="grid_card_list">
                  <Grid
                    container
                    rowSpacing={{ lg: 5, xs: 3 }}
                    columnSpacing={{ lg: 2.8, xs: 1.5 }}
                  >
                    {!!cardListData && cardListData?.length > 0
                      ? cardListData?.map((data: any, index: number) => (
                          <Grid
                            item
                            xs={12}
                            sm={6}
                            md={4}
                            key={`baby_${index + 1}`}
                          >
                            <TemplateCardTile
                              _id={data?._id || ""}
                              file={data?.file || ""}
                              thumbnail_image={data?.thumbnail_image || ""}
                              thumbnail_upload_type={
                                data?.thumbnail_upload_type || ""
                              }
                              fileType={data?.upload_type || ""}
                              text={data?.title || ""}
                              subText={data?.description || ""}
                              variant={data?.variant || ""}
                              isFavourite={
                                data?.favourite_cards?.isFavourite || false
                              }
                              slug={data?.slug || ""}
                              preSelectedEnvelopeDetailsByAdmin={
                                data?.envelope_data || {}
                              }
                              background_color={
                                data?.background_color ||
                                data?.texture_data?.texture_image
                              }
                            />
                          </Grid>
                        ))
                      : (!isPending || !trendingCardIsPending) && (
                          <Grid item xs={12} md={12}>
                            <Box className="noCardMock">
                              <Typography variant="h3">
                                No Data Found
                              </Typography>
                            </Box>
                          </Grid>
                        )}
                    {(isPending || trendingCardIsPending) &&
                      [1, 2, 3, 4, 5, 6].map((_) => (
                        <Grid item xs={12} sm={6} md={4} key={_}>
                          <BabyCardWrap>
                            <Skeleton
                              variant="rounded"
                              width="100%"
                              height={350}
                              style={{ border: "0px", borderRadius: "15%" }}
                            />

                            <Box className="lowr_txt">
                              <Skeleton variant="text" />
                              <Skeleton variant="text" />
                            </Box>
                          </BabyCardWrap>
                        </Grid>
                      ))}
                    {/* with envelope start  */}
                    {/* <Grid item xs={6} md={4}>
                      <BabyCard
                        _id={""}
                        file={"christmas.mp4"}
                        fileType={"video"}
                        text={"test"}
                        subText={"test"}
                        version={""}
                        isFavourite={false}
                        slug={""}
                        imgBackCard
                      />
                    </Grid> */}
                    {/* with envelope end  */}
                  </Grid>
                  {/* {cardListData?.length > 0 && ( */}
                  <StyleData>
                    <Pagination
                      page={cardListFetchPayload?.page}
                      count={
                        Math.ceil(total / cardListFetchPayload?.perpage) || 1
                      }
                      renderItem={(item) => (
                        <PaginationItem
                          slots={{
                            previous: PaginationPrev,
                            next: PaginationNext
                          }}
                          {...item}
                        />
                      )}
                      onChange={handlePaginationChange}
                    />
                  </StyleData>
                  {/* )} */}
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>
        <Box
          className={mobileFilter ? "overlayFilter active" : "overlayFilter"}
          onClick={handelFilterOpen}
        />
      </BabayCategoryWrap>
    </Wrapper>
  );
}

export default Index;

export const getServerSideProps = async (
  context: GetServerSidePropsContext
) => {
  try {
    const response = await getCategoryList(1, 9);
    const data = response?.data?.data?.docs || [];

    const { page } = context.params || {}; // 'page' matches [slug] in file name

    const selectedCategoryData =
      page && data && data?.length > 0
        ? data.filter((_cat: any) => _cat.link == page)
        : [];

    console.log(
      "selectedCategoryData---------------------------",
      selectedCategoryData && selectedCategoryData?.length > 0
        ? selectedCategoryData[0]
        : {}
    );

    return {
      props: {
        data: {
          seo_details:
            selectedCategoryData && selectedCategoryData?.length > 0
              ? selectedCategoryData[0]
              : {}
        }
      }
    };
  } catch (error) {
    console.log(error);

    return {
      props: {
        data: null,
        error: "Failed to load about us."
      }
    };
  }
};
