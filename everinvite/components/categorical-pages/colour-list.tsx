import { useEnvelopeColorList } from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  List,
  ListItem,
  Typography
} from "@mui/material";
import { memo, useMemo, useState } from "react";
import { useInView } from "react-intersection-observer";

const ColourList = ({
  getPayloadDataHandler,
  cardListFetchPayload,
  isCardListCalled
}: any) => {
  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});
  const { ref, inView } = useInView({
    /* Optional options */
    threshold: 0
  });

  // const { data: colorList, isLoading } = useGetColorList(1, 8);
  // const {
  //   data: colorList,
  //   fetchNextPage,
  //   hasNextPage,
  //   isLoading
  // } = useGetColorList();

  // EVENELOPE COLOR LIST API CALL
  const {
    data: colorList,
    // fetchNextPage,
    // hasNextPage,
    isLoading
  } = useEnvelopeColorList();

  const handleChange =
    (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded((prev) => ({
        ...prev,
        [panel]: isExpanded
      }));
    };

  const isExpanded = (panel: string) => expanded[panel] !== false;

  const colorListdata = useMemo(() => {
    // if (!!colorList && !!colorList?.pages && colorList?.pages?.length > 0) {
    //   return [
    //     ...colorList?.pages?.map((_cat) => _cat?.data?.data?.docs || [])?.flat()
    //   ];
    // } else {
    //   return [];
    // }
  }, [colorList]);

  // useEffect(() => {
  //   if (inView && hasNextPage) {
  //     fetchNextPage();
  //   }
  // }, [inView]);
  return (
    <Accordion
      expanded={isExpanded("panel6")}
      onChange={handleChange("panel6")}
      className={isExpanded("panel6") ? "expanded" : ""}
    >
      <AccordionSummary
        expandIcon={isExpanded("panel6") ? <RemoveIcon /> : <AddIcon />}
        aria-controls="panel6-content"
        id="panel6-header"
      >
        <Typography>Colour</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Box className="colorWrapper">
          <List>
            {!isLoading ? (
              !!colorList &&
              colorList?.length > 0 &&
              colorList.map((item: any, index: number) => (
                <ListItem key={`color_${index + 1}`}>
                  <Button
                    sx={{
                      backgroundColor: `${item?.envelope_color} !important`
                    }}
                    className={`colorIcon${
                      item?._id == cardListFetchPayload?.envelope_id
                        ? " selected"
                        : ""
                    }`}
                    onClick={() => {
                      // getPayloadDataHandler("colors", item?._id || "");

                      getPayloadDataHandler(
                        "envelope_id",
                        item?._id == cardListFetchPayload?.envelope_id
                          ? ""
                          : item?._id || ""
                      );
                    }}
                    disabled={isCardListCalled}
                  />
                </ListItem>
              ))
            ) : (
              <div className="list_loader"></div>
            )}
            {/* {isLoading && <div className="list_loader"></div>} */}
            {/* {!!hasNextPage && colorListdata?.length > 10 && <div ref={ref} />} */}
          </List>
        </Box>
      </AccordionDetails>
    </Accordion>
  );
};

export default memo(ColourList);
