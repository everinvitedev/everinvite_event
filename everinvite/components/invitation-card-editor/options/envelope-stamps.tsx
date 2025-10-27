import CommonOpton from "@/components/CommonOption/CommonOptoon";
import {
  useEnvelopeStampList,
  useUploadEnvelopeStamp
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { ENVELOPE_STAMP_LIST } from "@/hooks/react-query/react-key/greetingCard.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { getCookie } from "@/lib/functions/storage.lib";
import { setGreetingCardsDetails } from "@/reduxtoolkit/slices/cardsSlice";
import { setInvitationCardDetails } from "@/reduxtoolkit/slices/invitationCardSlice";
import { LinerOptionsStyled } from "@/styles/StyledComponents/LinerOptionsStyled";
import Crown from "@/ui/Icons/Crown";
import NoDataIcon from "@/ui/Icons/NoDataIcon";
import { Box, Button, ListItem, Skeleton } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";

const EnvelopeStamps = () => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const { invitationCardDetails }: any = useAppSelector((s) => s.invitationCardSlice);

  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);

  const {
    data: envelopeStampListData,
    isLoading: isEnvelopeStampListLoading,
    isSuccess: isEnvelopeStampListSuccess
  } = useEnvelopeStampList();

  const { mutate: uploadEnvelopeStamp, isPending } = useUploadEnvelopeStamp();

  const envelopeStampList = useMemo(() => {
    if (
      !!invitationCardDetails &&
      !!invitationCardDetails?.variant &&
      !!envelopeStampListData &&
      envelopeStampListData?.length > 0
    ) {
      return invitationCardDetails?.variant == "Free"
        ? envelopeStampListData?.filter(
            (_envelopeStamp: any) => _envelopeStamp?.variant == "Free"
          )
        : envelopeStampListData;
    } else {
      return [];
    }
  }, [invitationCardDetails, envelopeStampListData]);

  const envelopeStampHandler = useCallback(
    (_envelopeStamp: any) => {
      if (!isPending) {
        const { _id, stamp_image } = _envelopeStamp || {};
        const updatedPayload = {
          ...invitationCardDetails,
          envelope: {
            ...invitationCardDetails?.envelope,
            stamp: { _id, image: stamp_image }
          }
        };
        console.log("_envelopeStamp", _envelopeStamp);
        dispatch(setInvitationCardDetails(updatedPayload));
      }
    },
    [isPending]
  );
  const handleUserGivenEnvelopeLiner = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const formData: FormData = new FormData();
      formData.append("stamp_image", file);
      uploadEnvelopeStamp(formData, {
        onSuccess: (response) => {
          console.log("resssssssssssssss", response);
          const { _id, stamp_image } = response?.data.data || {};
          const updatedPayload = {
            ...invitationCardDetails,
            envelope: {
              ...invitationCardDetails?.envelope,
              stamp: { _id, image: stamp_image }
            }
          };
          console.log("updatedPayload", updatedPayload);
          dispatch(setInvitationCardDetails(updatedPayload));
          queryClient.invalidateQueries({ queryKey: [ENVELOPE_STAMP_LIST] });
        },
        onError: (error) => {
          console.log("resssssssssssssss error", error);
        }
      });
    }
  };
  const { stampId, stampImage } = useMemo(() => {
    if (
      !!invitationCardDetails &&
      !!invitationCardDetails?.envelope &&
      Object.keys(invitationCardDetails?.envelope || {})?.length > 0
    ) {
      const { stamp } = invitationCardDetails?.envelope || {};
      const { _id: stampId, image: stampImage } = stamp || {};
      return {
        stampId,
        stampImage
      };
    } else {
      return {
        stampId: "",
        stampImage: ""
      };
    }
  }, [invitationCardDetails]);

  useEffect(() => {
    const token = getCookie("everInvite_token");
    if (!!token) {
      setIsUserLoggedIn(true);
    } else {
      setIsUserLoggedIn(false);
    }
  }, []);
  console.log("envelopeStampList==========================", envelopeStampList);
  return (
    <CommonOpton title="Stamps">
      <LinerOptionsStyled disablePadding className="stamp_group">
        {!!isUserLoggedIn &&
          !isEnvelopeStampListLoading &&
          !!envelopeStampList &&
          envelopeStampList?.length > 0 &&
          (!isPending ? (
            <ListItem disablePadding>
              <Box className="upload_div">
                <input type="file" onChange={handleUserGivenEnvelopeLiner} />
                <Image
                  src={assest.gallery_upload_img}
                  alt=""
                  width={18}
                  height={18}
                />
              </Box>
            </ListItem>
          ) : (
            <ListItem disablePadding>
              <Box className="custom_option_loading">
                <Box className="customBtn_option_load" />
              </Box>
            </ListItem>
          ))}
        {!isEnvelopeStampListLoading ? (
          !!envelopeStampList && envelopeStampList?.length > 0 ? (
            envelopeStampList.map((item: any) => (
              <ListItem disablePadding key={`stampOptions_${item?._id}`}>
                {item?.variant == "Premium" && (
                  <i
                    style={{
                      position: "absolute",
                      top: "-14px",
                      left: "50%",
                      zIndex: "100",
                      filter: "drop-shadow(1px 2px 1px black)"
                    }}
                  >
                    <Crown iconHeight={"13"} iconWidth={"16"} />
                  </i>
                )}
                <Button
                  type="button"
                  onClick={() => envelopeStampHandler(item)}
                  className={item?._id == stampId ? "active" : ""}
                >
                  {/* <Image src={item} alt="" width={51} height={51} /> */}
                  <Image
                    src={
                      process.env.NEXT_APP_BASE_URL +
                      "/uploads/stamp/" +
                      item?.stamp_image
                    }
                    alt=""
                    width={51}
                    height={51}
                  />
                </Button>
              </ListItem>
            ))
          ) : (
            <ListItem className="fullitem" disablePadding>
              <Box className="nodataBox">
                <i className="iconsc">
                  <NoDataIcon />
                </i>
                There is no stamp yet
              </Box>
            </ListItem>
          )
        ) : (
          <>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((_sk) => (
              <ListItem disablePadding key={`skeleton_seal_${_sk}`}>
                <Skeleton variant="circular" width={35} height={35} />
              </ListItem>
            ))}
          </>
        )}
      </LinerOptionsStyled>
    </CommonOpton>
  );
};

export default memo(EnvelopeStamps);
