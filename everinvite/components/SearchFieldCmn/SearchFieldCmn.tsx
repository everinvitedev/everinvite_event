import { useSearchList } from "@/hooks/react-query/react-hooks/globalSearch.hooks";
import { useAppDispatch } from "@/hooks/redux/useAppDispatch";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { useDebounce } from "@/hooks/utils/useDebounce";
import { encryptID } from "@/lib/functions/_helpers.lib";
import { setUserSelectedCategoryData } from "@/reduxtoolkit/slices/userSlice";
import { SearchFieldCmnStyled } from "@/styles/StyledComponents/SearchFieldCmnStyled";
import SearchIcon from "@/ui/Icons/SearchIcon";
import MovingIcon from "@mui/icons-material/Moving";
import {
  Box,
  Grid,
  InputAdornment,
  List,
  ListItem,
  Skeleton,
  TextField,
  Typography
} from "@mui/material";
import { ClockIcon } from "@mui/x-date-pickers";
import { useRouter } from "next/router";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import CustomImagePreviewer from "../custom-image-previewer";
import CustomVideoPreviewer from "../custom-video-previewer";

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

const SearchFieldCmn = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { type, userSelectedCategoryData } = useAppSelector(
    (state) => state.userSlice
  );

  const searchInputRef = useRef<any>(null);

  const [isSuggestionAreaOpen, setIsSuggestionAreaOpen] = useState<any>(false);
  const [isHovered, setIsHovered] = useState(false);
  const [savedSearchHistory, setSavedSearchHistory] = useState<any>([]);
  const [userGivenData, setUserGivenData] = useState("");
  const debouncedValue = useDebounce(userGivenData, 500);

  const { data: searchResultData, isLoading } = useSearchList(
    !!isSuggestionAreaOpen && debouncedValue ? debouncedValue || "" : ""
  );

  const getUserGivenData = (_data: string) => setUserGivenData(_data);

  const userSearchedHystorySaveHandler = (_userSearchedKeyword: string) => {
    try {
      const storedHistory = localStorage.getItem("searchHistory");
      if (storedHistory) {
        const parsedHistory: string[] = JSON.parse(storedHistory);
        if (Array.isArray(parsedHistory)) {
          const updatedHistory = Array.from(
            new Set([_userSearchedKeyword, ...parsedHistory])
          );
          localStorage.setItem("searchHistory", JSON.stringify(updatedHistory));
          setSavedSearchHistory(updatedHistory);
        }
      } else {
        localStorage.setItem(
          "searchHistory",
          JSON.stringify([_userSearchedKeyword])
        );
        setSavedSearchHistory(_userSearchedKeyword);
      }
    } catch (error) {
      console.error("Error parsing searchHistory from localStorage:", error);
      localStorage.setItem(
        "searchHistory",
        JSON.stringify([_userSearchedKeyword])
      );
      setSavedSearchHistory(_userSearchedKeyword);
    }
  };
  const userSearchedHystoryRemoveHandler = (_userSearchedKeyword: string) => {
    try {
      const storedHistory = localStorage.getItem("searchHistory");
      if (storedHistory) {
        const parsedHistory = JSON.parse(storedHistory);
        if (Array.isArray(parsedHistory)) {
          localStorage.setItem(
            "searchHistory",
            JSON.stringify(
              parsedHistory?.filter(
                (_keyword: string) => _keyword != _userSearchedKeyword
              )
            )
          );
          setSavedSearchHistory(
            parsedHistory?.filter(
              (_keyword: string) => _keyword != _userSearchedKeyword
            )
          );
        }
      } else {
        localStorage.setItem("searchHistory", JSON.stringify([]));
        setSavedSearchHistory([]);
      }
    } catch (error) {
      console.error("Error parsing searchHistory from localStorage:", error);
      localStorage.setItem("searchHistory", JSON.stringify([]));
      setSavedSearchHistory([]);
    }
  };

  const cardRedirectHandler = (_id: string, _title: string, _slug: string) => {
    const encryptedId = encryptID(_id || "");
    if (encryptedId) {
      userSearchedHystorySaveHandler(userGivenData);
      setIsSuggestionAreaOpen(false);
      if (type == "Greetings") {
        router.push(`/greetings/${_slug || "everinvite"}/${encryptedId}`);
      } else {
        router.push(`/invitations/${_slug || "everinvite"}/${encryptedId}`);
      }
    }
  };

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

  const categoryAndSubCategoryRedirectHandler = (
    _id: string,
    _title: string,
    _slug: string
  ) => {
    userSearchedHystorySaveHandler(userGivenData);
    setUserGivenData(_title);
    if (!!_id && !!_slug) {
      dispatch(
        setUserSelectedCategoryData({ _id, slug: _slug, title: _title })
      );
    }
    setIsSuggestionAreaOpen(false);
    resetEditor();
    if (type == "Invitations") {
      router.push(`/invitation-card/${_slug}`);
    } else {
      router.push(`/greeting-card/${_slug}`);
    }
  };

  const selectSerachHistoryKeywordHandler = (_keyword: string) => {
    if (searchInputRef?.current) {
      searchInputRef.current.focus();
      setUserGivenData(_keyword);
    }
  };

  const handleFocus = () => {
    setIsSuggestionAreaOpen(true);
  };

  const handleBlur = useCallback(() => {
    if (isHovered) {
      return false;
    }
    setIsSuggestionAreaOpen(false);
  }, [isSuggestionAreaOpen, isHovered]);

  const handleMouseEnter = () => {
    setIsHovered(true); // Set state to true when hovering over the element
  };

  const handleMouseLeave = () => {
    setIsHovered(false); // Set state to false when leaving the element
  };

  const renderSuggestionAreaRespectToUserSearch = useMemo(() => {
    const { card, sub_categories, categories }: any =
      !!searchResultData && Object.keys(searchResultData || {})?.length > 0
        ? searchResultData
        : {};
    const { Greeting, Invitation } =
      !!card && card?.length > 0
        ? Object.groupBy(card || [], (_res: any) =>
            _res?.type == "Greeting" ? "Greeting" : "Invitation"
          )
        : { Greeting: [], Invitation: [] };
    return (
      <List>
        {/* USER PAST SEARCHED HISTORY SUGGESTION CARD SECTION */}
        {!userGivenData &&
          !!savedSearchHistory &&
          savedSearchHistory?.length > 0 &&
          savedSearchHistory.slice(0, 5)?.map((_keyword: string) => (
            <ListItem>
              <Box className="searchSec">
                <Typography
                  className="searchFldLink"
                  onClick={() => selectSerachHistoryKeywordHandler(_keyword)}
                >
                  <i className="iconSc">
                    <ClockIcon />
                  </i>
                  {_keyword}
                </Typography>
                <Box className="searchFldRemove">
                  <Typography
                    className="removeTxt"
                    onClick={() => userSearchedHystoryRemoveHandler(_keyword)}
                  >
                    Remove
                  </Typography>
                </Box>
              </Box>
            </ListItem>
          ))}
        {!isLoading ? (
          <>
            {/* CATEGORY AND SUB-CATEGORY SUGGESTION CARD SECTION */}
            {[
              ...(!!sub_categories && sub_categories?.length > 0
                ? sub_categories
                : []),
              ...(!!categories && categories?.length > 0 ? categories : [])
            ].map((_item: any) => (
              <ListItem key={_item?._id}>
                <Typography
                  className="searchFldLink"
                  onClick={() =>
                    categoryAndSubCategoryRedirectHandler(
                      _item?._id,
                      _item?.title,
                      _item?.slug
                    )
                  }
                >
                  <i className="iconSc">
                    <MovingIcon />
                  </i>
                  {_item?.title || ""}
                </Typography>
              </ListItem>
            ))}

            {/* INVITATION SUGGESTION CARD SECTION */}
            {!!Invitation && Invitation?.length > 0 && (
              <Box className="seachFieldBoxsBtm">
                <Typography variant="h3" className="searchFldHd">
                  Invitations
                </Typography>
                <Box className="allListSrch">
                  <Grid container spacing={1.5} className="allListWrapperSerch">
                    {Invitation?.map((_invitationalCard) => (
                      <Grid item lg={1.5} md={3} sm={4} xs={6}>
                        <Box
                          className="invitationCol"
                          key={_invitationalCard?._id}
                          onClick={() =>
                            cardRedirectHandler(
                              _invitationalCard?._id,
                              _invitationalCard?.title,
                              _invitationalCard?.slug
                            )
                          }
                        >
                          <figure className="main_img">
                            {!!_invitationalCard &&
                            !!_invitationalCard?.upload_type ? (
                              _invitationalCard?.upload_type == "image" ? (
                                <CustomImagePreviewer
                                  src={_invitationalCard?.file || ""}
                                  width={200}
                                  height={200}
                                  page="card_template"
                                />
                              ) : (
                                <CustomVideoPreviewer
                                  src={_invitationalCard?.file || ""}
                                  width={200}
                                  height={200}
                                  page="card_template"
                                />
                              )
                            ) : null}
                          </figure>
                          <Typography variant="h4" className="invitationSubHd">
                            {_invitationalCard?.title || ""}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Box>
            )}

            {/* GREETING SUGGESTION CARD SECTION */}
            {!!Greeting && Greeting?.length > 0 && (
              <Box className="seachFieldBoxsBtm">
                <Typography variant="h3" className="searchFldHd">
                  Greetings
                </Typography>

                <Box className="allListSrch">
                  <Grid container spacing={1.5} className="allListWrapperSerch">
                    {Greeting?.map((_greetingCard) => (
                      <Grid item lg={1.5} md={3} sm={4} xs={6}>
                        <Box
                          className="invitationCol"
                          onClick={() =>
                            cardRedirectHandler(
                              _greetingCard?._id,
                              _greetingCard?.title,
                              _greetingCard?.slug
                            )
                          }
                        >
                          <figure className="main_img">
                            {!!_greetingCard && !!_greetingCard?.upload_type ? (
                              _greetingCard?.upload_type == "image" ? (
                                <CustomImagePreviewer
                                  src={_greetingCard?.file || ""}
                                  width={200}
                                  height={200}
                                  page="card_template"
                                />
                              ) : (
                                <CustomVideoPreviewer
                                  src={_greetingCard?.file || ""}
                                  width={200}
                                  height={200}
                                  page="card_template"
                                />
                              )
                            ) : null}
                          </figure>
                          {!!_greetingCard?.title && (
                            <Typography
                              variant="h4"
                              className="invitationSubHd"
                            >
                              {_greetingCard?.title || ""}
                            </Typography>
                          )}
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Box>
            )}
          </>
        ) : (
          <>
            {[1, 2].map((_sk) => (
              <ListItem key={`category-sub-cat${_sk}`}>
                <Typography className="searchFldLink">
                  <i className="iconSc">
                    {/* <MovingIcon /> */}
                    <Skeleton variant="circular" height={20} width={20} />
                  </i>
                  <Skeleton variant="text" width="100%" />
                </Typography>
              </ListItem>
            ))}
            <Box className="seachFieldBoxsBtm">
              <Typography variant="h3" className="searchFldHd">
                <Skeleton variant="text" width={160} />
              </Typography>

              <Box className="invitationRow">
                <Grid container spacing={1.5} className="allListWrapperSerch">
                  {[1, 2, 3, 4, 5]?.map((_sx) => (
                    <Grid item lg={1.5} md={3} sm={4} xs={6}>
                      <Box className="" key={`card-${_sx}`}>
                        <Skeleton variant="rounded" width="100%" height={100} />
                        <Typography variant="h4" className="invitationSubHd">
                          <Skeleton variant="text" width="100%" height={20} />
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Box>
          </>
        )}
      </List>
    );
  }, [
    searchResultData,
    savedSearchHistory,
    isSuggestionAreaOpen,
    userGivenData,
    type,
    isLoading
  ]);

  const allResult = useMemo(() => {
    const { card, sub_categories, categories }: any =
      !!searchResultData && Object.keys(searchResultData || {})?.length > 0
        ? searchResultData
        : {};
    return (
      savedSearchHistory?.length +
      (!!card ? card?.length : 0) +
      (!!sub_categories ? sub_categories?.length : 0) +
      (!!categories ? categories?.length : 0)
    );
  }, [savedSearchHistory, searchResultData]);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem("searchHistory");
      if (storedHistory) {
        const parsedHistory: string[] = JSON.parse(storedHistory);
        if (Array.isArray(parsedHistory)) {
          setSavedSearchHistory(parsedHistory);
        }
      }
    } catch (error) {
      console.error("Error parsing searchHistory from localStorage:", error);
      setSavedSearchHistory([]); // Ensure it's reset to an empty array on error
    }
  }, []);

  console.log("allResult========", allResult);

  return (
    <SearchFieldCmnStyled>
      <Box className="searchFieldSctn">
        <TextField
          ref={searchInputRef}
          placeholder="Search card template"
          value={userGivenData}
          onChange={(e: any) => getUserGivenData(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
          onFocus={handleFocus}
          onBlur={handleBlur}
          autoComplete="off"
        />
        {!!isSuggestionAreaOpen && !!allResult && (
          <Box
            className="seachFieldBoxs"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Box className="seachFieldBoxsTop">
              {renderSuggestionAreaRespectToUserSearch}
            </Box>
          </Box>
        )}
      </Box>
    </SearchFieldCmnStyled>
  );
};

export default memo(SearchFieldCmn);
