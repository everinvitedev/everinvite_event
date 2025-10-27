import CommonOpton from "@/components/CommonOption/CommonOptoon";
import {
  useEnvelopeLinerList,
  useUploadEnvelopeLiner
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { ENVELOPE_LINER_LIST } from "@/hooks/react-query/react-key/greetingCard.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { getCookie } from "@/lib/functions/storage.lib";
import { setCardTemplateDetails } from "@/reduxtoolkit/slices/cardTemplateSlice";
import { LinerOptionsStyled } from "@/styles/StyledComponents/LinerOptionsStyled";
import Crown from "@/ui/Icons/Crown";
import NoDataIcon from "@/ui/Icons/NoDataIcon";
import { Box, Button, ListItem, Skeleton } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";

const LinersOptions = () => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const { cardTemplateDetails }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );

  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);

  const {
    data: envelopeLinerListData,
    isLoading: isLinerListLoading,
    isSuccess: isLinerListSuccess
  } = useEnvelopeLinerList();

  const { mutate: uploadEnvelopeLiner, isPending } = useUploadEnvelopeLiner();

  const envelopeLinerList = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.variant &&
      !!envelopeLinerListData &&
      envelopeLinerListData?.length > 0
    ) {
      return cardTemplateDetails?.variant == "Free"
        ? envelopeLinerListData?.filter(
            (_envelopeColor: any) => _envelopeColor?.variant == "Free"
          )
        : envelopeLinerListData;
    } else {
      return [];
    }
  }, [cardTemplateDetails, envelopeLinerListData]);

  const envelopeLinerHandler = useCallback(
    (_envelopeLiner: any) => {
      if (!isPending) {
        const { _id, liner_image } = _envelopeLiner || {};
        const updatedPayload = {
          ...cardTemplateDetails,
          envelope: {
            ...cardTemplateDetails?.envelope,
            liner: { _id, image: liner_image }
          }
        };
        console.log("updatedPayload", updatedPayload);
        dispatch(setCardTemplateDetails(updatedPayload));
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
      formData.append("liner_image", file);
      uploadEnvelopeLiner(formData, {
        onSuccess: (response) => {
          console.log("resssssssssssssss", response);
          const { _id, liner_image } = response?.data.data || {};
          const updatedPayload = {
            ...cardTemplateDetails,
            envelope: {
              ...cardTemplateDetails?.envelope,
              liner: { _id, image: liner_image }
            }
          };
          console.log("updatedPayload", updatedPayload);
          dispatch(setCardTemplateDetails(updatedPayload));
          queryClient.invalidateQueries({ queryKey: [ENVELOPE_LINER_LIST] });
        },
        onError: (error) => {
          console.log("resssssssssssssss error", error);
        }
      });
    }
  };
  const { linerId, linerImage } = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.envelope &&
      Object.keys(cardTemplateDetails?.envelope || {})?.length > 0
    ) {
      const { liner } = cardTemplateDetails?.envelope || {};
      const { _id: linerId, image: linerImage } = liner || {};
      return {
        linerId,
        linerImage
      };
    } else {
      return {
        linerId: "",
        linerImage: ""
      };
    }
  }, [cardTemplateDetails]);

  useEffect(() => {
    const token = getCookie("everInvite_token");
    if (!!token) {
      setIsUserLoggedIn(true);
    } else {
      setIsUserLoggedIn(false);
    }
  }, []);
  console.log("envelopeLinerList========================", envelopeLinerList);

  return (
    <CommonOpton title="Liners">
      <LinerOptionsStyled disablePadding>
        {!!isUserLoggedIn &&
          !isLinerListLoading &&
          !!envelopeLinerList &&
          envelopeLinerList?.length > 0 &&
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
        {!isLinerListLoading ? (
          !!envelopeLinerList && envelopeLinerList?.length > 0 ? (
            envelopeLinerList.map((item: any, index: number) => (
              <ListItem disablePadding key={`linerOptions_${item?._id}`}>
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
                  onClick={() => envelopeLinerHandler(item)}
                  className={item?._id == linerId ? "active" : ""}
                >
                  <img
                    src={`${
                      process.env.NEXT_APP_BASE_URL +
                      "/uploads/liner/" +
                      item?.liner_image
                    }`}
                    alt=""
                    width={39}
                    height={39}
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
                There is no liner yet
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

export default memo(LinersOptions);
