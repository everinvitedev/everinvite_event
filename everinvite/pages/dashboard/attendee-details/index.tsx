import { useAttendeeDetials } from "@/hooks/react-query/react-hooks/invitationalCard.hook";
import DashboardWrapper from "@/layout/DashboardWrapper/DashboardWrapper";
import { BackStyled } from "@/styles/StyledComponents/BackStyled";
import { CommonTabStyled } from "@/styles/StyledComponents/CommonTabStyled";
import { EventsDetailsStyled } from "@/styles/StyledComponents/EventsDetailsStyled";
import BackRoundedIcon from "@/ui/Icons/BackRoundedIcon";
import CrossIconNew from "@/ui/Icons/CrossIconNew";
import TickArrowIconNew from "@/ui/Icons/TickArrowIconNew";
import {
  Box,
  Button,
  Chip,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography
} from "@mui/material";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

const AttendeesDetails = () => {
  const router = useRouter();

  const [{ card_envelope_event_id, user_id }, setIds] = useState({
    card_envelope_event_id: "",
    user_id: ""
  });

  const { data, isLoading } = useAttendeeDetials(
    card_envelope_event_id,
    user_id
  );

  const { user_data, question_response_data } = useMemo(
    () => (!!data && Object.keys(data || {})?.length > 0 ? data : {}),
    [data]
  );
  console.log("data===============", data);

  useEffect(() => {
    const { query }: any = router;
    const { card_envelope_event_id, user_id } = query || {};
    if (!!card_envelope_event_id && !!user_id) {
      setIds({ card_envelope_event_id, user_id });
    } else {
      router.push("/404");
    }
  }, [router]);
  return (
    <DashboardWrapper pageName="Active Event Details" heading="My Events">
      <EventsDetailsStyled>
        <BackStyled className="gapBtmsc">
          <Button onClick={() => router.back()} startIcon={<BackRoundedIcon />}>
            Back
          </Button>
        </BackStyled>

        <Box className="attendListedBox">
          <Box className="attendListedBoxTp">
            <CommonTabStyled className="eventDtlsTabs" sx={{ width: "100%" }}>
              <Box className="alltablListBtm">
                <EventsDetailsStyled>
                  <Box className="eventDetailsCmnt">
                    <TableContainer>
                      <Table aria-label="simple table">
                        <TableBody>
                          <TableRow>
                            <TableCell
                              component="td"
                              scope="row"
                              className="nameListTd"
                            >
                              {user_data?.name || "N/A"}
                              {/* <Chip
                                label="co-host"
                                color="error"
                                variant="outlined"
                              /> */}
                            </TableCell>
                            <TableCell
                              component="td"
                              scope="row"
                              className="emailListTd"
                            >
                              {user_data?.email || "N/A"}
                            </TableCell>

                            <TableCell
                              component="td"
                              scope="row"
                              className="telListTd"
                            >
                              {user_data?.phone || "N/A"}
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Box>
                </EventsDetailsStyled>
              </Box>
            </CommonTabStyled>
          </Box>
        </Box>
        <Box className="pollsSecAttend">
          <Box className="pollsSecAttendHead">
            <Stack className="newWrapperStyleQuestn_itemAll">
              {!!question_response_data &&
              question_response_data?.length > 0 ? (
                question_response_data?.map(
                  (_ques: any) =>
                    _ques?.isEnabled && (
                      <Box className="pollsSecAttendLft">
                        <Typography variant="h5" className="cmnHdSecHd">
                          {_ques?.question ==
                          "Want to add how many guest coming in the event question?"
                            ? "How many members are coming in the party alongside you?"
                            : _ques?.question || ""}
                        </Typography>
                        <Typography
                          style={_ques?.answer ? {} : { color: "#f44336" }}
                        >
                          {_ques?.answer ? (
                            <>
                              {" "}
                              <i>
                                <TickArrowIconNew />
                              </i>
                              {_ques?.answer || ""}
                            </>
                          ) : (
                            <>
                              <i>
                                <CrossIconNew />
                              </i>
                              Not responded yet
                            </>
                          )}
                        </Typography>
                      </Box>
                    )
                )
              ) : (
                <Typography>
                  {user_data?.name || "This guest"} has not responded to any
                  questions.
                </Typography>
              )}
            </Stack>
          </Box>
        </Box>
      </EventsDetailsStyled>
    </DashboardWrapper>
  );
};

export default AttendeesDetails;
