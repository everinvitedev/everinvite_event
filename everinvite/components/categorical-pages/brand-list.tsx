import { useGetBrandsList } from "@/hooks/react-query/react-hooks/categorialPages.hooks";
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

function BrandList({ getPayloadDataHandler, cardListFetchPayload }: any) {
  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});
  const { ref, inView } = useInView({
    /* Optional options */
    threshold: 0
  });
  // const [mobileFilter, setMobileFilter] = useState(false);

  // const { data: brandsList, isLoading } = useGetBrandsList(1, 8);

  const {
    data: brandsList,
    fetchNextPage,
    hasNextPage,
    isLoading
  } = useGetBrandsList();

  const handleChange =
    (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded((prev) => ({
        ...prev,
        [panel]: isExpanded
      }));
    };

  const isExpanded = (panel: string) => expanded[panel] !== false;

  const brandsListdata = useMemo(() => {
    if (!!brandsList && !!brandsList?.pages && brandsList?.pages?.length > 0) {
      return [
        ...(!!brandsList && brandsList?.pages?.length > 0
          ? brandsList?.pages
              ?.map((_cat) => _cat?.data?.data?.docs || [])
              ?.flat()
          : [])
      ];
    } else {
      return [];
    }
  }, [brandsList]);

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView]);

  console.log("brandsList==========>", brandsList);

  return (
    <Accordion
      expanded={isExpanded("panel5")}
      onChange={handleChange("panel5")}
      className={isExpanded("panel5") ? "expanded" : ""}
    >
      <AccordionSummary
        expandIcon={isExpanded("panel5") ? <RemoveIcon /> : <AddIcon />}
        aria-controls="panel5-content"
        id="panel5-header"
      >
        <Typography>Brand</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Box className="categoryWrapper">
          {!!brandsListdata &&
            brandsListdata?.length > 0 &&
            brandsListdata?.map((item: any, index: number) => (
              <FormControlLabel
                key={`brand_${index + 1}`}
                control={
                  <Checkbox
                    icon={<UncheckedIcon />}
                    checkedIcon={<CheckedIcon />}
                    checked={item?._id == (cardListFetchPayload?.brand_id || "")}
                    onChange={(e) =>
                      getPayloadDataHandler(
                        "brand_id",
                        e.target.checked ? item?._id || "" : "no data"
                      )
                    }
                  />
                }
                label={item?.title}
              />
            ))}
          {isLoading && <div className="list_loader"></div>}
          {!!hasNextPage && brandsListdata?.length > 10 && <div ref={ref} />}
        </Box>
      </AccordionDetails>
    </Accordion>
  );
}

export default memo(BrandList);
