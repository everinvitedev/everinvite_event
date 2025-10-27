import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { sendPollResponse } from "@/lib/socketService";
import MsgUserIcon from "@/ui/Icons/MsgUserIcon";
import { Box, Button, Stack, Typography } from "@mui/material";
import moment from "moment-timezone";
import { memo, useMemo, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "yet-another-react-lightbox/styles.css";

const ChatMsgArea = ({ _msgDetails, roomId, showTimeName }: any) => {
  console.log(
    "_msgDetails===========================================",
    _msgDetails
  );

  const images = [
    { src: assest?.BabyCard1 },
    { src: assest?.BabyCard2 },
    { src: assest?.BabyCard3 },
    { src: assest?.BabyCard4 },
    { src: assest?.BabyCard5 }
  ];

  const [open, setOpen] = useState(false);
  const [imageList, setImageList] = useState<any>([]);
  const [index, setIndex] = useState(0);

  const { userData }: any = useAppSelector((s) => s.userSlice);
  const { _id: reciverId } = userData || {};

  const sendPollOptionHandler = (
    poll_id: string,
    option_id: string,
    _poll_options: any
  ) => {
    const respondedPollOption =
      !!userData?._id &&
      !!_poll_options &&
      _poll_options?.length > 0 &&
      _poll_options.find((pollOption: any) =>
        pollOption.responded_users.includes(userData?._id)
      );

    // If a match is found, return the _id of the option
    const prevRespondedPollId = respondedPollOption
      ? respondedPollOption._id
      : null;
    sendPollResponse(roomId, poll_id, option_id, prevRespondedPollId);
  };

  const handleOpen = (_images: any) => {
    setOpen(true);
    setIndex(0)
    const updatedInmageList =
      !!_images && _images?.length > 0
        ? _images?.map((_img: any) => ({
            src: `${process.env.NEXT_APP_BASE_URL}/uploads/chat/${_img}`
          }))
        : [];
    setImageList(updatedInmageList);
  };

  const previewImageHandler = () => {
    setOpen(false);
    setIndex(0)
    setImageList([]);
  };

  const renderMsgSection = useMemo(() => {
    const systemTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const {
      _id,
      type,
      sender_id,
      sender,
      message,
      poll_title,
      poll_options,
      createdAt,
      files,
      localTime,
      userDetails
    } = _msgDetails || {};
    // const msgAlignHandler = reciverId == sender_id ? "selfMsg" : "senderMsg";
    const isUserEndReciver = reciverId == sender_id ? true : false;
    const localTimeIns = moment(createdAt).tz(systemTimeZone).format("HH:mm");
    const userNameInitials = (
      !!sender ? sender : userDetails?.fullName || "Anonymous User"
    )
      .split(" ")
      .map((word: any) => word.charAt(0).toUpperCase())
      .join(""); // Join them back

    switch (type) {
      case "text":
        return isUserEndReciver ? (
          <Stack spacing={2} direction="row" className="selfMsg">
            <Box className="msgSelft">
              {(!!showTimeName || !!localTime) && (
                <Typography className="time">
                  {localTime || localTimeIns}
                </Typography>
              )}
              <Box className="textContent">
                <>
                  {!!message && (
                    <Typography className="slefTextMsg">{message}</Typography>
                  )}
                </>
              </Box>
            </Box>
          </Stack>
        ) : (
          <Stack
            spacing={2}
            direction="row"
            className="senderMsg"
            sx={!!localTime ? { marginTop: "0px" } : { marginTop: "-25px" }}
          >
            {!!showTimeName || !!localTime ? (
              <Box className="msgBtmLeft">
                {" "}
                {/* <MsgUserIcon /> */}
                <span
                  style={{
                    fontSize: "16px",
                    color: "#001919",
                    fontWeight: 800
                  }}
                >
                  {userNameInitials}
                </span>
              </Box>
            ) : (
              <Box sx={{ width: "48px" }}></Box>
            )}
            <Box className="msgBtmRgt">
              {(!!showTimeName || !!localTime) && (
                <Typography className="name">
                  {!!sender
                    ? sender
                    : userDetails?.fullName || "Anonymous User"}
                  , {localTime || localTimeIns}
                </Typography>
              )}
              <Box>
                <Typography className="textMsg">{message || ""}</Typography>
              </Box>
            </Box>
          </Stack>
        );
      case "poll":
        return isUserEndReciver ? (
          <Stack spacing={2} direction="row" className="selfMsg">
            <Box
              sx={{
                marginLeft: "auto!important",
                maxWidth: "428px",
                width: "60%",
                marginBottom: "5px!important"
              }}
            >
              {(!!showTimeName || !!localTime) && (
                <Typography className="time">
                  {localTime || localTimeIns}
                </Typography>
              )}
              <Box className="pollSec">
                <Typography variant="h5" className="pollCnt">
                  {poll_title}
                </Typography>
                {!!poll_options &&
                  poll_options?.length > 0 &&
                  poll_options?.map((_opt: any) => (
                    <Button
                      style={{
                        ...(_opt?.responded_users?.includes(reciverId)
                          ? { backgroundColor: "#8ACFCF" }
                          : {})
                      }}
                      className="option"
                      onClick={() =>
                        sendPollOptionHandler(_id, _opt?._id, poll_options)
                      }
                    >
                      <Typography className="optionSec">
                        {_opt?.option}
                      </Typography>
                      <Box className="numSec">
                        <Typography className="num">
                          {_opt?.responded_users?.length}
                        </Typography>
                      </Box>
                    </Button>
                  ))}
                {/* <Link href="#url" className="viewDetails">
            View Details
          </Link> */}
              </Box>
            </Box>
          </Stack>
        ) : (
          <Stack
            spacing={2}
            direction="row"
            className="senderMsg"
            sx={
              !!localTime || !!showTimeName
                ? { marginTop: "0px" }
                : { marginTop: "-25px" }
            }
          >
            {!!localTime || !!showTimeName ? (
              <Box className="msgBtmLeft">
                <span
                  style={{
                    fontSize: "16px",
                    color: "#001919",
                    fontWeight: 800
                  }}
                >
                  {userNameInitials}
                </span>
              </Box>
            ) : (
              <Box sx={{ width: "48px" }}></Box>
            )}
            <Box sx={{ maxWidth: "428px", width: "60%" }}>
              {(!!localTime || !!showTimeName) && (
                <Typography className="name">
                  {!!sender
                    ? sender
                    : userDetails?.fullName || "Anonymous User"}
                  , {localTime || localTimeIns}
                </Typography>
              )}
              <Box className="pollSec">
                <Typography variant="h5" className="pollCnt">
                  {poll_title}
                </Typography>
                {!!poll_options &&
                  poll_options?.length > 0 &&
                  poll_options?.map((_opt: any) => (
                    <Button
                      className="option"
                      style={{
                        ...(_opt?.responded_users?.includes(reciverId)
                          ? { backgroundColor: "#8ACFCF" }
                          : {})
                      }}
                      onClick={() =>
                        sendPollOptionHandler(_id, _opt?._id, poll_options)
                      }
                    >
                      <Typography className="optionSec">
                        {_opt?.option}
                      </Typography>
                      <Box className="numSec">
                        <Typography className="num">
                          {_opt?.responded_users?.length}
                        </Typography>
                      </Box>
                    </Button>
                  ))}
                {/* <Link href="#url" className="viewDetails">
                  View Details
                </Link> */}
              </Box>
            </Box>
          </Stack>
        );
      case "file":
        return isUserEndReciver ? (
          <Stack spacing={2} direction="row" className="selfMsg">
            <Box className="msgSelft">
              {(!!showTimeName || !!localTime) && (
                <Typography className="time">
                  {localTime || localTimeIns}
                </Typography>
              )}
              <Box className="textContent">
                <figure
                  className={`imgText${
                    !!files && files?.length > 0 ? " mulipleImgtext" : ""
                  }`}
                  onClick={() => handleOpen(files)}
                >
                  <img
                    src={`${process.env.NEXT_APP_BASE_URL}/uploads/chat/${files[0]}`}
                    // src={assest?.BabyCard12}
                    alt="img"
                    width={148}
                    height={148}
                  />
                  {!!files && files?.length > 1 && (
                    <figcaption>+{files?.length - 1} more</figcaption>
                  )}
                </figure>
              </Box>
            </Box>
          </Stack>
        ) : (
          <Stack
            spacing={2}
            direction="row"
            className="senderMsg"
            sx={
              !!showTimeName || !!localTime
                ? { marginTop: "0px" }
                : { marginTop: "-25px" }
            }
          >
            {!!showTimeName || !!localTime ? (
              <Box className="msgBtmLeft">
                <span
                  style={{
                    fontSize: "16px",
                    color: "#001919",
                    fontWeight: 800
                  }}
                >
                  {userNameInitials}
                </span>
              </Box>
            ) : (
              <Box sx={{ width: "48px" }}></Box>
            )}
            <Box className="msgBtmRgt">
              {(!!showTimeName || !!localTime) && (
                <Typography className="name">
                  {sender || "Anonymous User"}, {localTime || localTimeIns}
                </Typography>
              )}
              {/* <Box>
                {!!files &&
                  files?.length > 0 &&
                  files?.map((_file: any) => (
                    <figure className="imgText">
                      <img
                        src={`${process.env.NEXT_APP_BASE_URL}/uploads/chat/${_file}`}
                        alt="img"
                        width={148}
                        height={148}
                      />
                    </figure>
                  ))}
                  
              </Box> */}
              <Box className="textContent">
                <figure
                  className={`imgText${
                    !!files && files?.length > 0 ? " mulipleImgtext" : ""
                  }`}
                  onClick={() => handleOpen(files)}
                >
                  <img
                    src={`${process.env.NEXT_APP_BASE_URL}/uploads/chat/${files[0]}`}
                    // src={assest?.BabyCard12}
                    alt="img"
                    width={148}
                    height={148}
                  />
                  {!!files && files?.length > 1 && (
                    <figcaption>+{files?.length - 1} more</figcaption>
                  )}
                </figure>
              </Box>
            </Box>
          </Stack>
        );
      default:
        return <></>;
    }
  }, [_msgDetails, reciverId]);

  return (
    <>
      {!!_msgDetails?.date && (
        <Typography variant="h5" sx={{ textAlign: "center", color: "#198C8C" }}>
          {_msgDetails?.date}
        </Typography>
      )}
      {renderMsgSection}

      <Lightbox
        open={open}
        close={previewImageHandler}
        carousel={{ finite: true }}
        index={index}
        slides={imageList}
        on={{
          view: ({ index }) => setIndex(index)  // Correct way to track the current index
        }}
        className="custom-lightbox"
        render={{
          buttonPrev: imageList.length > 1 && index > 0 ? undefined : () => null,
          buttonNext: imageList.length > 1 && index < imageList.length - 1 ? undefined : () => null,
        }}
        plugins={[Thumbnails]}
      />
    </>
  );
};

export default memo(ChatMsgArea);
