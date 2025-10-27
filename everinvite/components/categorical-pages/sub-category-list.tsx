import { useSubCategoryList } from "@/hooks/react-query/react-hooks/categorialPages.hooks";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import CheckedIcon from "@/ui/Icons/CheckedIcon";
import UncheckedIcon from "@/ui/Icons/UncheckedIcon";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Checkbox,
  FormControlLabel,
  Typography
} from "@mui/material";
import { useRouter } from "next/router";
import { memo, useEffect, useMemo, useState } from "react";
import { useInView } from "react-intersection-observer";

const SubCategoryList = ({
  getPayloadDataHandler,
  cardListFetchPayload,
  cardCount
}: any) => {
  const router = useRouter();
  const { ref, inView } = useInView({
    /* Optional options */
    threshold: 0
  });
  const { type, userSelectedCategoryData } = useAppSelector(
    (state) => state.userSlice
  );

  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});

  const {
    data: categoryList,
    fetchNextPage,
    hasNextPage,
    isLoading
  } = useSubCategoryList(
    userSelectedCategoryData?._id == "trending"
      ? ""
      : userSelectedCategoryData?._id
  );

  const handleChange =
    (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded((prev) => ({
        ...prev,
        [panel]: isExpanded
      }));
    };

  const isExpanded = (panel: string) => expanded[panel] !== false;

  const categoryListdata = useMemo(() => {
    if (
      !!categoryList &&
      !!categoryList?.pages &&
      categoryList?.pages?.length > 0
    ) {
      return [
        ...categoryList?.pages
          ?.map((_cat) => _cat?.data?.data?.docs || [])
          ?.flat()
      ];
    } else {
      return [];
    }
  }, [categoryList]);

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView]);

  return (
    <Accordion
      expanded={isExpanded("panel1")}
      onChange={handleChange("panel1")}
      className={isExpanded("panel1") ? "expanded" : ""}
    >
      <AccordionSummary
        expandIcon={isExpanded("panel1") ? <RemoveIcon /> : <AddIcon />}
        aria-controls="panel1-content"
        id="panel1-header"
      >
        <Typography>Sub Category</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Box className="categoryWrapper">
          {!!categoryListdata?.length && categoryListdata?.length >= 2 && (
            <FormControlLabel
              key={`all`}
              control={
                <Checkbox
                  defaultChecked={!cardListFetchPayload?.sub_category}
                  icon={<UncheckedIcon />}
                  checkedIcon={<CheckedIcon />}
                  checked={(cardListFetchPayload?.sub_category || "") == "all"}
                  onChange={() => {
                    getPayloadDataHandler("sub_category", "all");
                  }}
                />
              }
              label={`All`}
              // (${cardCount || 0})
            />
          )}
          {!!categoryListdata &&
            categoryListdata?.length > 0 &&
            categoryListdata?.map((item: any, index: number) => (
              <FormControlLabel
                key={`cat_${index + 1}`}
                control={
                  <Checkbox
                    icon={<UncheckedIcon />}
                    checkedIcon={<CheckedIcon />}
                    checked={
                      item.slug == (cardListFetchPayload?.sub_category || "")
                    }
                    onChange={(e) => {
                      getPayloadDataHandler(
                        "sub_category",
                        e.target.checked ? item.slug || "" : "no data"
                      );

                      // console.log("router---->", `/${category}/${item._id}`);
                      // console.log("router---->", item);
                    }}
                  />
                }
                label={`${item?.title || ""}`}
                // (${item?.templateCount || 0})
              />
            ))}
          {/* {!isLoading && <BtnLoader btnText="Loading sub category..." />} */}
          {isLoading && <div className="list_loader"></div>}
          {!!hasNextPage && categoryListdata?.length > 0 && <div ref={ref} />}
        </Box>
      </AccordionDetails>
    </Accordion>
  );
};

export default memo(SubCategoryList);
