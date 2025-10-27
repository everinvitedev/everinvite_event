import { useSearchList } from "@/hooks/react-query/react-hooks/globalSearch.hooks";
import { useDebounce } from "@/hooks/utils/useDebounce";
import assest from "@/json/assest";
import { SearchFieldCmnStyled } from "@/styles/StyledComponents/SearchFieldCmnStyled";
import SearchIcon from "@/ui/Icons/SearchIcon";
import MovingIcon from "@mui/icons-material/Moving";
import {
  Box,
  InputAdornment,
  List,
  ListItem,
  TextField,
  Typography
} from "@mui/material";
import { ClockIcon } from "@mui/x-date-pickers";
import Image from "next/image";
import Link from "next/link";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import CustomImagePreviewer from "../custom-image-previewer";
import CustomVideoPreviewer from "../custom-video-previewer";
import { encryptID } from "@/lib/functions/_helpers.lib";
import { useRouter } from "next/router";
import { useAppDispatch } from "@/hooks/redux/useAppDispatch";
import { setUserSelectedCategoryData } from "@/reduxtoolkit/slices/userSlice";
import { useAppSelector } from "@/hooks/redux/useAppSelector";

function SearchFieldCmn({ ...others }) {
  console.log(others, "others");
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { type, userSelectedCategoryData } = useAppSelector(
    (state) => state.userSlice
  );

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [searchValue, setSearchValue] = useState<string>("");
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [originalSearchHistory, setOriginalSearchHistory] = useState<string[]>(
    []
  );
  const searchFieldRef = useRef<HTMLDivElement | null>(null);
  const [previousValue, setPreviousValue] = useState<string>("");
  const [isClickedItem, setClickedItem] = useState<boolean>(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchValue = event.target.value;
    setSearchValue(newSearchValue);
    setClickedItem(false);

    if (newSearchValue.trim() === "") {
      setSearchHistory(originalSearchHistory);
    } else {
      const filteredHistory = originalSearchHistory.filter((item) =>
        item.toLowerCase().includes(newSearchValue.toLowerCase())
      );
      setSearchHistory(filteredHistory);
    }
  };

  const debouncedValue = useDebounce(searchValue, 1000);

  const { data: searchData, isSuccess } = useSearchList(debouncedValue || "");

  const handleOnFocus = () => {
    setIsOpen(true);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      searchFieldRef.current &&
      !searchFieldRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  const handleSearchList = (
    searchTxt: string,
    _id: any,
    slug: any,
    key: any
  ) => {
    // setSearchValue(searchTxt);
    // setClickedItem(true);

    if (previousValue.trim()) {
      const currentSearchHistory =
        JSON.parse(localStorage.getItem("searchHistory") || "[]") || [];

      const updatedSearchHistory = [
        previousValue.trim(),
        ...currentSearchHistory.filter(
          (item: string) =>
            item.toLowerCase() !== previousValue.trim().toLowerCase()
        )
      ];

      setSearchHistory(updatedSearchHistory);
      setOriginalSearchHistory(updatedSearchHistory);
      localStorage.setItem(
        "searchHistory",
        JSON.stringify(updatedSearchHistory)
      );
      if (!!_id && !!slug) {
        dispatch(setUserSelectedCategoryData({ _id, slug }));
      }
      if (type == "Invitations") {
        router.push(`/invitation-card/${slug}`);
      } else {
        router.push(`/greeting-card/${slug}`);
      }
    }
  };

  const handleHistoryList = (searchTxt: string) => {
    setSearchValue(searchTxt);
    setClickedItem(true);
  };

  const handleDeleteHistory = (searchTxt: string) => {
    const updatedSearchHistory = searchHistory.filter(
      (item) => item.toLowerCase() !== searchTxt.toLowerCase()
    );

    setSearchHistory(updatedSearchHistory);
    setOriginalSearchHistory(updatedSearchHistory);
    localStorage.setItem("searchHistory", JSON.stringify(updatedSearchHistory));
  };

  const handleRedirection = (_id: any, type: any, slug: any, title: any) => {
    const encryptedId = !!encryptID ? encryptID(_id || "") : "";
    if (!!encryptedId) {
      if (title) {
        const currentSearchHistory =
          JSON.parse(localStorage.getItem("searchHistory") || "[]") || [];

        const updatedSearchHistory = [
          title,
          ...currentSearchHistory.filter((item: string) => item !== title)
        ];

        setSearchHistory(updatedSearchHistory);
        setOriginalSearchHistory(updatedSearchHistory);
        localStorage.setItem(
          "searchHistory",
          JSON.stringify(updatedSearchHistory)
        );
      }
      if (type == "Greetings") {
        router.push(`/greetings/${slug || "noslug"}/${encryptedId}`);
      } else {
        router.push(`/invitations/${slug || "noslug"}/${encryptedId}`);
      }
    }
  };

  const renderSuggestionArea = useMemo(() => {
    const { Greeting, Invitation } =
      !!searchData && searchData?.card && searchData?.card?.length > 0
        ? Object.groupBy(searchData?.card || [], (_res: any) =>
            _res?.type == "Greeting" ? "Greeting" : "Invitation"
          )
        : { Greeting: [], Invitation: [] };
    return (
      searchData &&
      ["categories", "sub_categories", "card"].map((key) =>
        Array.isArray(searchData[key]) &&
        searchData[key].length > 0 &&
        key == "card" ? (
          <>
            {!!Invitation && Invitation?.length > 0 && (
              <Box className="seachFieldBoxsBtm">
                <Typography variant="h3" className="searchFldHd">
                  Invitations
                </Typography>
                <Box className="invitationRow">
                  {Invitation?.map((_invitationalCard) => (
                    <Box
                      className="invitationCol"
                      onClick={() =>
                        handleRedirection(
                          _invitationalCard?._id,
                          "Invitation",
                          _invitationalCard?.slug,
                          _invitationalCard?.title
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
                        <Link href="javascript.void(0)">
                          {_invitationalCard?.title || ""}
                        </Link>
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            )}
            {!!Greeting && Greeting?.length > 0 && (
              <Box className="seachFieldBoxsBtm">
                <Typography variant="h3" className="searchFldHd">
                  Greetings
                </Typography>
                {Greeting?.map((_greetingCard) => (
                  <Box
                    className="invitationRow"
                    onClick={() =>
                      handleRedirection(
                        _greetingCard?._id,
                        "Greeting",
                        _greetingCard?.slug,
                        _greetingCard?.title
                      )
                    }
                  >
                    <Box className="invitationCol">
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
                        <Typography variant="h4" className="invitationSubHd">
                          <Link href="javascript.void(0)">
                            {_greetingCard?.title || ""}
                          </Link>
                        </Typography>
                      )}
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </>
        ) : (
          searchData[key].map((item: any) => (
            <ListItem key={item?._id}>
              <Link
                href="#url"
                className="searchFldLink"
                onClick={() =>
                  handleSearchList(item?.title, item?._id, item?.slug, key)
                }
              >
                <i className="iconSc">
                  <MovingIcon />
                </i>
                {item?.title}
              </Link>
            </ListItem>
          ))
        )
      )
    );
  }, [searchData]);

  useEffect(() => {
    if (searchValue.trim() && previousValue !== searchValue.trim()) {
      setPreviousValue(searchValue.trim());
    }
  }, [searchValue]);

  useEffect(() => {
    const savedSearchHistory = JSON.parse(
      localStorage.getItem("searchHistory") || "[]"
    );
    setSearchHistory(savedSearchHistory);
    setOriginalSearchHistory(savedSearchHistory);
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  console.log(
    "userSelectedCategoryData^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
    userSelectedCategoryData
  );

  return (
    <SearchFieldCmnStyled ref={searchFieldRef}>
      <Box className="searchFieldSctn">
        <TextField
          {...others}
          value={searchValue}
          onChange={handleChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
          onFocus={handleOnFocus}
          autoComplete="off"
        />
        {!!isOpen &&
          ((searchData &&
            ["categories", "sub_categories", "card"].some(
              (key) =>
                Array.isArray(searchData[key]) && searchData[key].length > 0
            )) ||
            searchHistory.length > 0) && (
            <Box className="seachFieldBoxs">
              <Box className="seachFieldBoxsTop">
                <List>
                  {!!!isClickedItem &&
                    searchHistory.map((search, index) => (
                      <ListItem key={index}>
                        <Box className="searchSec">
                          <Link
                            href="#url"
                            className="searchFldLink"
                            onClick={() => handleHistoryList(search)}
                          >
                            <i className="iconSc">
                              <ClockIcon />
                            </i>
                            {search}
                          </Link>
                          <Box className="searchFldRemove">
                            <Typography
                              className="removeTxt"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteHistory(search);
                              }}
                            >
                              Remove
                            </Typography>
                          </Box>
                        </Box>
                      </ListItem>
                    ))}
                  {renderSuggestionArea}
                </List>
              </Box>
            </Box>
          )}
      </Box>
    </SearchFieldCmnStyled>
  );
}

export default memo(SearchFieldCmn);


