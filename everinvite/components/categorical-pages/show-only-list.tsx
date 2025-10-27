import { useGetShowOnlyList } from "@/hooks/react-query/react-hooks/categorialPages.hooks";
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

const ShowOnlyList = ({ getPayloadDataHandler, cardListFetchPayload }: any) => {
  const { ref, inView } = useInView({
    /* Optional options */
    threshold: 0
  });
  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});

  const {
    data: showOnlyListData,
    fetchNextPage,
    hasNextPage,
    isLoading
  } = useGetShowOnlyList();

  // const { data: showOnlyListData, isLoading } = useGetShowOnlyList(1, 8);

  const handleChange =
    (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded((prev) => ({
        ...prev,
        [panel]: isExpanded
      }));
    };

  const showOnlyListDatadata = useMemo(() => {
    if (
      !!showOnlyListData &&
      !!showOnlyListData?.pages &&
      showOnlyListData?.pages?.length > 0
    ) {
      return [
        ...showOnlyListData?.pages
          ?.map((_cat) => _cat?.data?.data?.docs || [])
          ?.flat()
      ];
    } else {
      return [];
    }
  }, [showOnlyListData]);

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView]);

  const isExpanded = (panel: string) => expanded[panel] !== false;
  return (
    <Accordion
      expanded={isExpanded("panel3")}
      onChange={handleChange("panel3")}
      className={isExpanded("panel3") ? "expanded" : ""}
    >
      <AccordionSummary
        expandIcon={isExpanded("panel3") ? <RemoveIcon /> : <AddIcon />}
        aria-controls="panel3-content"
        id="panel3-header"
      >
        <Typography>Show Only</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Box className="categoryWrapper">
          {!!showOnlyListDatadata &&
            showOnlyListDatadata?.length > 0 &&
            showOnlyListDatadata.map((item: any, index: number) => (
              <FormControlLabel
                key={`only_${index + 1}`}
                control={
                  <Checkbox
                    icon={<UncheckedIcon />}
                    checkedIcon={<CheckedIcon />}
                    checked={
                      item?._id == (cardListFetchPayload?.show_only_id || "")
                    }
                    onChange={(e) => {
                      getPayloadDataHandler(
                        "show_only_id",
                        e.target.checked ? item?._id || "" : "no data"
                      );
                    }}
                  />
                }
                label={item?.title}
              />
            ))}
          {isLoading && <div className="list_loader"></div>}
          {!!hasNextPage && showOnlyListDatadata?.length > 10 && (
            <div ref={ref} />
          )}
        </Box>
      </AccordionDetails>
    </Accordion>
  );
};

export default memo(ShowOnlyList);
