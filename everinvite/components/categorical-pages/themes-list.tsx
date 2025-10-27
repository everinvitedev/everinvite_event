import { useGetTheamsList } from "@/hooks/react-query/react-hooks/categorialPages.hooks";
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
import { memo, useEffect, useMemo, useState } from "react";
import { useInView } from "react-intersection-observer";

const ThemesList = ({ getPayloadDataHandler, cardListFetchPayload }: any) => {
  const { ref, inView } = useInView({
    /* Optional options */
    threshold: 0
  });

  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});

  // const { data: themesList, isLoading } = useGetTheamsList(1, 8);
  const {
    data: themesList,
    fetchNextPage,
    hasNextPage,
    isLoading
  } = useGetTheamsList();

  const handleChange =
    (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded((prev) => ({
        ...prev,
        [panel]: isExpanded
      }));
    };

  const isExpanded = (panel: string) => expanded[panel] !== false;

  const themesListdata = useMemo(() => {
    if (!!themesList && !!themesList?.pages && themesList?.pages?.length > 0) {
      return [
        ...themesList?.pages
          ?.map((_cat) => _cat?.data?.data?.docs || [])
          ?.flat()
      ];
    } else {
      return [];
    }
  }, [themesList]);

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView]);

  console.log("themesList===================>", themesList);

  return (
    <Accordion
      expanded={isExpanded("panel4")}
      onChange={handleChange("panel4")}
      className={isExpanded("panel4") ? "expanded" : ""}
    >
      <AccordionSummary
        expandIcon={isExpanded("panel4") ? <RemoveIcon /> : <AddIcon />}
        aria-controls="panel4-content"
        id="panel4-header"
      >
        <Typography>Themes</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Box className="categoryWrapper">
          {!!themesListdata &&
            themesListdata?.length > 0 &&
            themesListdata?.map((item: any, index: number) => (
              <FormControlLabel
                key={`themes_${index + 1}`}
                control={
                  <Checkbox
                    icon={<UncheckedIcon />}
                    checkedIcon={<CheckedIcon />}
                    checked={
                      (cardListFetchPayload?.theme_id || "") == (item?._id || "")
                    }
                    onChange={(e) =>
                      getPayloadDataHandler("theme_id", e.target.checked ? item?._id || "" : "no data")
                    }
                  />
                }
                label={item?.title || ""}
              />
            ))}
          {isLoading && <div className="list_loader"></div>}
          {!!hasNextPage && themesListdata?.length > 10 && <div ref={ref} />}
          {/* <Button className="showMoreTxt">Show more</Button> */}
        </Box>
      </AccordionDetails>
    </Accordion>
  );
};

export default memo(ThemesList);
