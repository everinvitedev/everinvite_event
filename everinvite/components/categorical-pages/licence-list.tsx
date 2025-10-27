import { useGetLicenseList } from "@/hooks/react-query/react-hooks/categorialPages.hooks";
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

const LicenseList = ({ getPayloadDataHandler, cardListFetchPayload }: any) => {
  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});
  const { ref, inView } = useInView({
    /* Optional options */
    threshold: 0
  });

  // const { data: licenseList, isLoading } = useGetLicenseList(1, 8);
  const {
    data: licenseListData,
    fetchNextPage,
    hasNextPage,
    isLoading
  } = useGetLicenseList();

  const modifiedlicenseListDatadata = useMemo(() => {
    if (
      !!licenseListData &&
      !!licenseListData?.pages &&
      licenseListData?.pages?.length > 0
    ) {
      return [
        ...licenseListData?.pages
          ?.map((_cat) => _cat?.data?.data?.docs || [])
          ?.flat()
      ];
    } else {
      return [];
    }
  }, [licenseListData]);

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView]);

  const handleChange =
    (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded((prev) => ({
        ...prev,
        [panel]: isExpanded
      }));
    };

  const isExpanded = (panel: string) => expanded[panel] !== false;

  console.log('licenseListData',licenseListData);
  
  return (
    <Accordion
      expanded={isExpanded("panel2")}
      onChange={handleChange("panel2")}
      className={isExpanded("panel2") ? "expanded" : ""}
    >
      <AccordionSummary
        expandIcon={isExpanded("panel2") ? <RemoveIcon /> : <AddIcon />}
        aria-controls="panel2-content"
        id="panel2-header"
      >
        <Typography>License</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Box className="categoryWrapper">
          {!!modifiedlicenseListDatadata &&
            modifiedlicenseListDatadata?.length > 0 &&
            modifiedlicenseListDatadata?.map((item: any, index: number) => (
              <FormControlLabel
                key={`license_${index + 1}`}
                control={
                  <Checkbox
                    icon={<UncheckedIcon />}
                    checkedIcon={<CheckedIcon />}
                    // checked={item?._id == (cardListFetchPayload?.license || "")}
                    checked={item?.title == (cardListFetchPayload?.variant || "")}
                    // onChange={(e) => {
                    //   getPayloadDataHandler(
                    //     "license",
                    //     e.target.checked ? item?._id || "" : "no data"
                    //   );
                    // }}
                    onChange={(e) => {
                      getPayloadDataHandler(
                        "variant",
                        // e.target.checked ? item?._id || "" : "no data"
                        e.target.checked ? item?.title || "" : "no data"
                      );
                    }}
                  />
                }
                label={item?.title}
              />
            ))}
          {isLoading && <div className="list_loader"></div>}
          {!!hasNextPage && modifiedlicenseListDatadata?.length > 10 && (
            <div ref={ref} />
          )}
        </Box>
      </AccordionDetails>
    </Accordion>
  );
};

export default memo(LicenseList);
