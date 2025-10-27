import { useGetTrendingCardList } from "@/hooks/react-query/react-hooks/categorialPages.hooks";
import { useAppDispatch } from "@/hooks/redux/useAppDispatch";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { setUserSelectedCategoryData } from "@/reduxtoolkit/slices/userSlice";
import { TrendingCardWrap } from "@/ui/Icons/TrendingCardWrap";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";
import InvitationCardPreviewTemplate from "../invitation-card-editor/components/invitation-card-preview-template";
import CustomImagePreviewer from "../custom-image-previewer";
import { encryptID } from "@/lib/functions/_helpers.lib";

import {
  setActiveCardCustomizationStep,
  setActiveCardStep,
  setCardTemplateDetails,
  setCurrentRecipientId,
  setEnvelopeStickerPositions,
  setIsBackdropSavingLoading,
  setIsGreetingCardTemplatedDetailsApiCalled,
  setIsTemplateCardSend,
  setSavedEnvelopeStickerPositions,
  setStickerPositionsPayload,
  setUserGivenGlobalMsg,
  setUserGivenGlobalMsgColor,
  setUserGivenGlobalMsgTextStyle,
  setUserGivenSavedCardTemplateDetails,
  setUserSavedGlobalMsg,
  setUserSavedGlobalMsgColor,
  setUserSavedGlobalMsgTextStyle
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import CustomVideoPreviewer from "../custom-video-previewer";

const resetInitialData = {
  variant: "Free",
  templateCardfile: "",
  templateCardfileType: "",
  card_envelope_id: "",
  isEnvelopePreselectedByAdmin: false,
  card_background_id: "",
  cardImage: "",
  isGuestListVisible: false,
  background: { _id: "", color: "" },
  envelope: {
    _id: "",
    color: "",
    image: "",
    liner: {
      _id: "",
      image: ""
    },
    seal: {
      _id: "",
      image: ""
    },
    stamp: { _id: "", image: "" },
    sticker: { _id: "", image: "" }
  },
  recipient: []
};

const TrendingCard = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { type } = useAppSelector((state) => state.userSlice);

  const [trendingTemplateCards, setTrendingTemplateCards] = useState<any>([]);

  const { mutate: getTrandingCard, isPending: trendingCardIsPending } =
    useGetTrendingCardList();

  useEffect(() => {
    if (!!type) {
      getTrandingCard(
        {
          sub_category: "all",
          page: 1,
          sortby: "Latest",
          // type: type || "",
          ...(!!type
            ? { type: type == "Greeting Card" ? "Greeting" : "Invitation" }
            : {})
          // category_id: userSelectedCategoryData?._id || ""
        },
        {
          onSuccess: (response) => {
            const { total, pages, page, docs } = response?.data?.data || {};
            console.log(
              response?.data?.data?.docs,
              "response-------------------------------->"
            );
            if (!!docs && docs?.length > 0) {
              setTrendingTemplateCards(docs.slice(0, 3));
            }
          }
        }
      );
    }
  }, [type]);

  const redirectionalHandler = useCallback(() => {
    dispatch(
      setUserSelectedCategoryData({
        _id: "trending",
        slug: "trending",
        title: "Trending"
      })
    );

    router.push(
      `/${
        !!type && type == "Invitations" ? "invitation-card" : "greeting-card"
      }/trending`
    );
  }, [type]);

  const resetEditor = () => {
    dispatch(setIsTemplateCardSend(false));
    dispatch(setCardTemplateDetails(resetInitialData));
    dispatch(setActiveCardStep({ name: "customization", step: 0 }));
    dispatch(setActiveCardCustomizationStep("card-design"));
    dispatch(setCurrentRecipientId(""));
    dispatch(setEnvelopeStickerPositions([]));
    dispatch(setSavedEnvelopeStickerPositions([]));
    dispatch(setStickerPositionsPayload([]));
    dispatch(setIsBackdropSavingLoading(false));
    dispatch(setIsGreetingCardTemplatedDetailsApiCalled(false));
    dispatch(setUserGivenSavedCardTemplateDetails(resetInitialData));
    dispatch(setUserGivenGlobalMsg(""));
    dispatch(setUserSavedGlobalMsg(""));
    dispatch(setUserGivenGlobalMsgTextStyle(""));
    dispatch(setUserSavedGlobalMsgTextStyle(""));
    dispatch(setIsTemplateCardSend(false));
    dispatch(setUserGivenGlobalMsgColor("#000000"));
    dispatch(setUserSavedGlobalMsgColor("#000000"));
  };

  const cardRedirectionHandler = (_id = "", slug = "") => {
    const encryptedId = encryptID ? encryptID(_id || "") : "";
    if (encryptedId) {
      resetEditor();
      if (type == "Greeting Card") {
        router.push(`/greetings/${slug || "no-slug"}/${encryptedId}`);
      } else {
        router.push(`/invitations/${slug || "no-slug"}/${encryptedId}`);
      }
    }
  };

  console.log(
    "trendingTemplateCards===================",
    trendingTemplateCards
  );

  return (
    <TrendingCardWrap>
      <Image
        width={34}
        height={32}
        src={assest.flower_small}
        alt=""
        className="small_flowr"
      />
      {!!trendingTemplateCards && trendingTemplateCards?.length > 0 && (
        <Container fixed>
          <Box className="cmn_gap">
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              flexWrap="wrap"
              className="topStackWrap"
            >
              <Typography variant="h2">Trending Card Templates</Typography>
              <Button className="btn_ex" onClick={redirectionalHandler}>
                Explore all
              </Button>
            </Stack>
            <Box className="down_wrap">
              <Grid container spacing={{ lg: 3.8, xs: 2 }}>
                {!!trendingTemplateCards && trendingTemplateCards[0] && (
                  <Grid item md={8} xs={12}>
                    <Box
                      className="party_theme"
                      sx={{
                        ...(!!trendingTemplateCards[0]?.background_color
                          ? trendingTemplateCards[0]?.background_color?.includes(
                              "#"
                            )
                            ? {
                                backgroundColor:
                                  trendingTemplateCards[0]?.background_color ||
                                  "#e5f2f2"
                              }
                            : {
                                background: `url(${
                                  process.env.NEXT_APP_BASE_URL +
                                  "/uploads/texture/" +
                                  trendingTemplateCards[0]?.background_color
                                }) no-repeat 0 0`,
                                backgroundSize: "cover"
                              }
                          : { backgroundColor: "#e5f2f2" })
                      }}
                    >
                      {/* <Image
                      alt=""
                      src={assest.BookGrid}
                      width={802}
                      height={364}
                      className="BookGrid"
                    />
                    <Image
                      alt=""
                      src={assest.confeti1}
                      width={455}
                      height={262}
                      className="confetiOne"
                    />
                    <Image
                      alt=""
                      src={assest.confeti1}
                      width={455}
                      height={262}
                      className="confetiTwo"
                    />
                    <Image
                      alt=""
                      src={assest.confeti2}
                      width={455}
                      height={261}
                      className="confetiUp"
                    /> */}
                      <Box className="heading_bx">
                        {!!trendingTemplateCards[0]?.title && (
                          <Typography variant="h3">
                            {trendingTemplateCards[0]?.title}
                          </Typography>
                        )}
                        {!!trendingTemplateCards[0]?.description && (
                          <Typography
                            variant="body1"
                            dangerouslySetInnerHTML={{
                              __html:
                                trendingTemplateCards[0]?.description || ""
                            }}
                          />
                        )}
                      </Box>
                      <Box
                        className="book mainImgBlogHome"
                        onClick={() =>
                          cardRedirectionHandler(
                            trendingTemplateCards[0]?._id,
                            trendingTemplateCards[0]?.slug
                          )
                        }
                      >
                        <figure>
                          {!!trendingTemplateCards &&
                            trendingTemplateCards[0] &&
                            // <InvitationCardPreviewTemplate
                            //   cardText={
                            //     trendingTemplateCards[0]?.card_text || ""
                            //   }
                            //   uploadType={
                            //     trendingTemplateCards[0]?.upload_type || ""
                            //   }
                            //   file={trendingTemplateCards[0]?.file || ""}
                            // />
                            (
                              trendingTemplateCards[0]?.thumbnail_upload_type ==
                            "image" ? (
                              <CustomImagePreviewer
                                src={trendingTemplateCards[0]?.thumbnail_image}
                                width={2423}
                                height={2600}
                                page="categorical_pages"
                              />
                            ) : (
                              <CustomVideoPreviewer
                                src={
                                  trendingTemplateCards[0]?.thumbnail_image ||
                                  assest?.uploadYourOwnDefaultImage
                                }
                                width={2423}
                                height={2600}
                                page="card_template"
                              />
                            ))}
                        </figure>
                      </Box>
                    </Box>
                  </Grid>
                )}
                <Grid item xs={12} md={4}>
                  <Grid container spacing={{ lg: 3.8, xs: 2 }}>
                    {!!trendingTemplateCards && trendingTemplateCards[1] && (
                      <Grid item xs={12}>
                        <Box
                          className="up_comp rightTopCartBoxImg"
                          // sx={{
                          //   backgroundColor:
                          //     trendingTemplateCards[1]?.background || "#e4ecff"
                          // }}
                          sx={{
                            ...(!!trendingTemplateCards[1]?.background_color
                              ? trendingTemplateCards[1]?.background_color?.includes(
                                  "#"
                                )
                                ? {
                                    backgroundColor:
                                      trendingTemplateCards[1]
                                        ?.background_color || "#e4ecff"
                                  }
                                : {
                                    background: `url(${
                                      process.env.NEXT_APP_BASE_URL +
                                      "/uploads/texture/" +
                                      trendingTemplateCards[1]?.background_color
                                    }) no-repeat 0 0`,
                                    backgroundSize: "cover"
                                  }
                              : { backgroundColor: "#e4ecff" })
                          }}
                        >
                          {/* <Image
                        src={assest.rgt_book1}
                        width={320}
                        height={378}
                        alt=""
                        className="rgtbook"
                      /> */}
                          {!!trendingTemplateCards &&
                            trendingTemplateCards[1] && (
                              // <InvitationCardPreviewTemplate
                              //   cardText={
                              //     trendingTemplateCards[1]?.card_text || ""
                              //   }
                              //   uploadType={
                              //     trendingTemplateCards[1]?.upload_type || ""
                              //   }
                              //   file={trendingTemplateCards[1]?.file || ""}
                              // />
                              <Box
                                className="imagePreviewerSc"
                                onClick={() =>
                                  cardRedirectionHandler(
                                    trendingTemplateCards[1]?._id,
                                    trendingTemplateCards[1]?.slug
                                  )
                                }
                              >
                                {
                                trendingTemplateCards[1]
                                  ?.thumbnail_upload_type == "image" ? (
                                
                                  <CustomImagePreviewer
                                    src={
                                      trendingTemplateCards[1]?.thumbnail_image
                                    }
                                    width={2423}
                                    height={2600}
                                    page="categorical_pages"
                                  />
                                ) : (
                                  <CustomVideoPreviewer
                                    src={
                                      trendingTemplateCards[1]
                                        ?.thumbnail_image ||
                                      assest?.uploadYourOwnDefaultImage
                                    }
                                   width={2423}
                                    height={2600}
                                    page="card_template"
                                  />
                                )}
                              </Box>
                            )}

                          {/* <Image
                        src={assest.craker1}
                        width={72}
                        height={72}
                        alt=""
                        className="crakerone"
                      />
                      <Image
                        src={assest.craker2}
                        width={53}
                        height={54}
                        alt=""
                        className="crakerTwo"
                      /> */}
                          <Box className="side_text_box">
                            {!!trendingTemplateCards[1]?.title && (
                              <Typography variant="body1">
                                {trendingTemplateCards[1]?.title}
                              </Typography>
                            )}
                          </Box>
                        </Box>
                      </Grid>
                    )}
                    {!!trendingTemplateCards && trendingTemplateCards[2] && (
                      <Grid item xs={12}>
                        <Box
                          className="down_box rightBottomCartBoxImg videoFloatRight"
                          // sx={{
                          //   backgroundColor:
                          //     trendingTemplateCards[2]?.background || "#ead0b7"
                          // }}
                          sx={{
                            ...(!!trendingTemplateCards[2]?.background_color
                              ? trendingTemplateCards[2]?.background_color?.includes(
                                  "#"
                                )
                                ? {
                                    backgroundColor:
                                      trendingTemplateCards[2]
                                        ?.background_color || "#ead0b7"
                                  }
                                : {
                                    background: `url(${
                                      process.env.NEXT_APP_BASE_URL +
                                      "/uploads/texture/" +
                                      trendingTemplateCards[2]?.background_color
                                    }) no-repeat 0 0`,
                                    backgroundSize: "cover"
                                  }
                              : { backgroundColor: "#ead0b7" })
                          }}
                        >
                          {/* <Image
                          src={assest.rgt_down_book1}
                          width={359}
                          height={347}
                          alt=""
                          className="rgt_book"
                        /> */}
                          {/* <Image
                        src={assest.showerbook}
                        width={301}
                        height={354}
                        alt=""
                        className="rgt_bookFloat"
                      /> */}
                          {!!trendingTemplateCards &&
                            trendingTemplateCards[1] && (
                              // <InvitationCardPreviewTemplate
                              //   cardText={
                              //     trendingTemplateCards[2]?.card_text || ""
                              //   }
                              //   uploadType={
                              //     trendingTemplateCards[2]?.upload_type || ""
                              //   }
                              //   file={trendingTemplateCards[2]?.file || ""}
                              // />
                              <Box
                                className="imagePreviewerSc"
                                onClick={() =>
                                  cardRedirectionHandler(
                                    trendingTemplateCards[2]?._id,
                                    trendingTemplateCards[2]?.slug
                                  )
                                }
                              >
                                {
                                trendingTemplateCards[2]
                                  ?.thumbnail_upload_type == "image" ? (
                                
                                  <CustomImagePreviewer
                                    src={
                                      trendingTemplateCards[2]?.thumbnail_image
                                    }
                                    width={2423}
                                    height={2600}
                                    page="categorical_pages"
                                  />
                                ) : (
                                  <CustomVideoPreviewer
                                    src={
                                      trendingTemplateCards[2]
                                        ?.thumbnail_image ||
                                      assest?.uploadYourOwnDefaultImage
                                    }
                                    width={2423}
                                    height={2600}
                                    page="card_template"
                                  />
                                )}
                              </Box>
                            )}
                          <Box className="side_text_box">
                            {!!trendingTemplateCards[2]?.title && (
                              <Typography variant="body1">
                                {trendingTemplateCards[2]?.title}
                              </Typography>
                            )}
                          </Box>
                        </Box>
                      </Grid>
                    )}
                  </Grid>
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Container>
      )}
    </TrendingCardWrap>
  );
};

export default TrendingCard;
