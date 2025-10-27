import CommonOpton from "@/components/CommonOption/CommonOptoon";
import {
  useEnvelopeStickersList,
  useUploadEnvelopeSticker
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { ENVELOPE_STICKERS_LIST } from "@/hooks/react-query/react-key/greetingCard.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { imageToBase64 } from "@/lib/functions/_helpers.lib";
import { getCookie } from "@/lib/functions/storage.lib";
import {
  setCardTemplateDetails,
  setStickerPositionsPayload
} from "@/reduxtoolkit/slices/cardTemplateSlice";
import { LinerOptionsStyled } from "@/styles/StyledComponents/LinerOptionsStyled";
import Crown from "@/ui/Icons/Crown";
import NoDataIcon from "@/ui/Icons/NoDataIcon";
import { Box, Button, ListItem, Skeleton } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";

const StickersOptions = () => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const { cardTemplateDetails, envelopeStickerPositions }: any = useAppSelector(
    (s) => s.cardTemplateSlice
  );

  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);

  const {
    data: envelopeStickersListData,
    isLoading: isEnvelopeStickersListLoading,
    isSuccess: isEnvelopeStickersListSuccess
  } = useEnvelopeStickersList();

  const { mutate: uploadEnvelopeSticker, isPending } =
    useUploadEnvelopeSticker();

  const envelopeStickersList = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.variant &&
      !!envelopeStickersListData &&
      envelopeStickersListData?.length > 0
    ) {
      return cardTemplateDetails?.variant == "Free"
        ? envelopeStickersListData?.filter(
            (_envelopeSticker: any) => _envelopeSticker?.variant == "Free"
          )
        : envelopeStickersListData;
    } else {
      return [];
    }
  }, [cardTemplateDetails, envelopeStickersListData]);

  const envelopeStickerHandler = useCallback(
    (_envelopeSticker: any) => {
      if (!isPending) {
        const { _id, sticker_image } = _envelopeSticker || {};
        const updatedPayload = {
          ...cardTemplateDetails,
          envelope: {
            ...cardTemplateDetails?.envelope,
            sticker: { _id, image: sticker_image }
          }
        };
        console.log("updatedPayload--------------------", updatedPayload);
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
      formData.append("sticker_image", file);
      uploadEnvelopeSticker(formData, {
        onSuccess: (response) => {
          console.log("resssssssssssssss", response);
          const { _id, sticker_image } = response?.data.data || {};
          const updatedPayload = {
            ...cardTemplateDetails,
            envelope: {
              ...cardTemplateDetails?.envelope,
              sticker: { _id, image: sticker_image }
            }
          };
          console.log("updatedPayload", updatedPayload);
          dispatch(setCardTemplateDetails(updatedPayload));
          queryClient.invalidateQueries({ queryKey: [ENVELOPE_STICKERS_LIST] });
        },
        onError: (error) => {
          console.log("resssssssssssssss error", error);
        }
      });
    }
  };
  const { stickerID, stickerImage } = useMemo(() => {
    if (
      !!cardTemplateDetails &&
      !!cardTemplateDetails?.envelope &&
      Object.keys(cardTemplateDetails?.envelope || {})?.length > 0
    ) {
      const { sticker } = cardTemplateDetails?.envelope || {};
      const { _id: stickerID, image: stickerImage } = sticker || {};
      return {
        stickerID,
        stickerImage
      };
    } else {
      return {
        stickerID: "",
        stickerImage: ""
      };
    }
  }, [cardTemplateDetails]);

  const selectedEnvelopeStickers = useMemo(() => {
    const selectedEnvelopeStickers =
      !!envelopeStickerPositions && envelopeStickerPositions?.length > 0
        ? envelopeStickerPositions?.map((_stickers: any) => _stickers?.src)
        : [];
    const modifiedUniqueSelectedStickerList = Array.from(
      new Set(selectedEnvelopeStickers)
    );
    return modifiedUniqueSelectedStickerList;
  }, [envelopeStickerPositions]);

  useEffect(() => {
    const selectedEnvelopeStickers =
      !!envelopeStickerPositions && envelopeStickerPositions?.length > 0
        ? envelopeStickerPositions?.map((_stickers: any) => _stickers?.src)
        : [];
    const modifiedUniqueSelectedStickerList = Array.from(
      new Set(selectedEnvelopeStickers)
    );
    const selectedStickersIds =
      !!envelopeStickersList && envelopeStickersList?.length > 0
        ? envelopeStickersList
            ?.filter((_sticker: any) => {
              if (
                modifiedUniqueSelectedStickerList?.includes(
                  `${
                    process.env.NEXT_APP_BASE_URL +
                    "/uploads/sticker/" +
                    _sticker?.sticker_image
                  }`
                )
              ) {
                return _sticker;
              }
            })
            .map((_sticker: any) => ({
              _id: _sticker?._id,
              src: _sticker?.sticker_image
            }))
        : [];

    const updatedPositionPayload = envelopeStickerPositions?.map(
      (_sticker: any) => {
        let returnItem = {};
        selectedStickersIds?.map((_st: any) => {
          if (
            `${
              process.env.NEXT_APP_BASE_URL + "/uploads/sticker/" + _st?.src
            }` == _sticker?.src
          ) {
            returnItem = {
              sticker_id: _st?._id,
              sticker_position: JSON.stringify({ ..._sticker })
            };
          }
        });
        return returnItem;
      }
    );

    console.log("updatedPositionPayload=======================", {
      envelopeStickerPositions,
      envelopeStickersList,
      selectedEnvelopeStickers,
      modifiedUniqueSelectedStickerList,
      selectedStickersIds,
      updatedPositionPayload
    });
    dispatch(setStickerPositionsPayload(updatedPositionPayload));
  }, [envelopeStickerPositions, envelopeStickersList]);

  useEffect(() => {
    const token = getCookie("everInvite_token");
    if (!!token) {
      setIsUserLoggedIn(true);
    } else {
      setIsUserLoggedIn(false);
    }
  }, []);
  console.log(
    "@ payload sticker side nav bar=======================",
    envelopeStickerPositions
  );

  return (
    <CommonOpton title="Stickers">
      <LinerOptionsStyled
        disablePadding
        className="stamp_group stamp_group_two"
      >
        {!!isUserLoggedIn &&
          !isEnvelopeStickersListLoading &&
          !!envelopeStickersList &&
          envelopeStickersList?.length > 0 &&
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
        {!isEnvelopeStickersListLoading ? (
          !!envelopeStickersList && envelopeStickersList?.length > 0 ? (
            envelopeStickersList.map((item: any, index: number) => (
              <ListItem disablePadding key={`stampsWrap_${index + 1}`}>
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
                  className={
                    // item?.sticker_image == envelope_stickers?.sticker
                    selectedEnvelopeStickers.includes(
                      `${
                        process.env.NEXT_APP_BASE_URL +
                        "/uploads/sticker/" +
                        item?.sticker_image
                      }`
                    )
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    // selectedEnvelopeStickers.includes(
                    //   `${
                    //     process.env.NEXT_APP_BASE_URL +
                    //     "/uploads/sticker/" +
                    //     item?.sticker_image
                    //   }`
                    // )
                    //   ? false
                    //   : envelopeStickerHandler(item)
                    envelopeStickerHandler(item)
                  }
                >
                  <img
                    src={
                      process.env.NEXT_APP_BASE_URL +
                      "/uploads/sticker/" +
                      item?.sticker_image
                    }
                    alt=""
                  />
                </Button>
              </ListItem>
            ))
          ) : (
            <>
              There is no sticker yet
            </>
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

export default memo(StickersOptions);