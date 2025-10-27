import CommonOpton from "@/components/CommonOption/CommonOptoon";
import {
  useBackgroundTextureList,
  useUploadBackgroundTexture
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { BACKGROUND_TEXTURE_LIST } from "@/hooks/react-query/react-key/greetingCard.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import assest from "@/json/assest";
import { getCookie } from "@/lib/functions/storage.lib";
import { setGreetingCardsDetails } from "@/reduxtoolkit/slices/cardsSlice";
import { setInvitationCardDetails } from "@/reduxtoolkit/slices/invitationCardSlice";
import { EnvelopColorStyled } from "@/styles/StyledComponents/EnvelopColorStyled";
import { LinerOptionsStyled } from "@/styles/StyledComponents/LinerOptionsStyled";
import Crown from "@/ui/Icons/Crown";
import { Box, Button, ListItem, Skeleton, styled } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";

const solidColors = [
  { _id: "#DFDFDF", texture_image: "#DFDFDF" },
  { _id: "#F7D794", texture_image: "#F7D794" },
  { _id: "#F3A683", texture_image: "#F3A683" },
  { _id: "#778BEB", texture_image: "#778BEB" },
  { _id: "#E77F67", texture_image: "#E77F67" },
  { _id: "#CF6A87", texture_image: "#CF6A87" },
  { _id: "#F19066", texture_image: "#F19066" },
  { _id: "#F5CD79", texture_image: "#F5CD79" },
  { _id: "#C44569", texture_image: "#C44569" },
  { _id: "#F8A5C2", texture_image: "#F8A5C2" },
  { _id: "#63CDDA", texture_image: "#63CDDA" },
  { _id: "#596275", texture_image: "#596275" },
  { _id: "#EA8685", texture_image: "#EA8685" },
  { _id: "#F78FB3", texture_image: "#F78FB3" },
  { _id: "#574B90", texture_image: "#574B90" },
  { _id: "#3DC1D3", texture_image: "#3DC1D3" },
  { _id: "#E66767", texture_image: "#E66767" },
  { _id: "#303952", texture_image: "#303952" },
  { _id: "#70A1FF", texture_image: "#70A1FF" },
  { _id: "#5352ED", texture_image: "#5352ED" },
  { _id: "#DFE4EA", texture_image: "#DFE4EA" },
  { _id: "#F1F2F6", texture_image: "#F1F2F6" },
  { _id: "#2ED573", texture_image: "#2ED573" }
];

const ColorTexturesStyled = styled(Box)`
  .solid_colors {
    margin: 0 0 18px;
  }
`;

const TemplateBackground = () => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const { invitationCardDetails }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );

  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);

  const {
    data: backgroundTextureListData,
    isLoading: isBackgroundTextureListLoading,
    isSuccess: isBackgroundTextureListSuccess
  } = useBackgroundTextureList();

  const { mutate: uploadBackgroundTexture, isPending } =
    useUploadBackgroundTexture();

  const backgroundTextureList = useMemo(() => {
    if (
      !!invitationCardDetails &&
      !!invitationCardDetails?.variant &&
      !!backgroundTextureListData &&
      backgroundTextureListData?.length > 0
    ) {
      return invitationCardDetails?.variant == "Free"
        ? backgroundTextureListData?.filter(
            (_texture: any) => _texture?.variant == "Free"
          )
        : backgroundTextureListData;
    } else {
      return [];
    }
  }, [invitationCardDetails, backgroundTextureListData]);

  const backgroundHandler = useCallback(
    (_background: any) => {
      if (!isPending) {
        const { _id, texture_image } = _background || {};
        const updatedPayload = {
          ...invitationCardDetails,
          background: { _id, color: texture_image }
        };
        console.log("updatedPayload", updatedPayload);
        dispatch(setInvitationCardDetails(updatedPayload));
      }
    },
    [!isPending]
  );
  const userGivenbackgroundureHandler = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const formData: FormData = new FormData();
      formData.append("texture_image", file);
      uploadBackgroundTexture(formData, {
        onSuccess: (response) => {
          console.log("resssssssssssssss", response);
          const { _id, texture_image } = response?.data.data || {};
          const updatedPayload = {
            ...invitationCardDetails,
            background: { _id, image: texture_image }
          };
          console.log("updatedPayload", updatedPayload);
          dispatch(setInvitationCardDetails(updatedPayload));
          queryClient.invalidateQueries({
            queryKey: [BACKGROUND_TEXTURE_LIST]
          });
        },
        onError: (error) => {
          console.log("resssssssssssssss error", error);
        }
      });
    }
  };

  const { backgroundId, _background } = useMemo(() => {
    if (
      !!invitationCardDetails &&
      Object.keys(invitationCardDetails || {})?.length > 0
    ) {
      const { background } = invitationCardDetails || {};
      const { _id: backgroundId, color: _background } = background || {};
      return {
        backgroundId,
        _background
      };
    } else {
      return {
        backgroundId: "",
        _background: ""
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
  return (
    <ColorTexturesStyled>
      <Box className="solid_colors">
        <CommonOpton title="Solid Colors">
          <EnvelopColorStyled disablePadding>
            {solidColors.map((item, index) => (
              <ListItem disablePadding>
                <Button
                  className={item?._id == backgroundId ? "active" : ""}
                  sx={{
                    backgroundColor: item?.texture_image,
                    "&: hover": {
                      backgroundColor: item?.texture_image
                    }
                  }}
                  onClick={() => backgroundHandler(item)}
                />
              </ListItem>
            ))}
          </EnvelopColorStyled>
        </CommonOpton>
      </Box>
      <Box className="textures_div">
        <CommonOpton title="Textures">
          <LinerOptionsStyled disablePadding>
            {!!isUserLoggedIn &&
              !isBackgroundTextureListLoading &&
              !!backgroundTextureList &&
              backgroundTextureList?.length > 0 &&
              (!isPending ? (
                <ListItem disablePadding>
                  <Box className="upload_div">
                    <input
                      type="file"
                      onChange={userGivenbackgroundureHandler}
                    />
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
            {!isBackgroundTextureListLoading ? (
              !!backgroundTextureList && backgroundTextureList?.length > 0 ? (
                backgroundTextureList?.map((item: any) => (
                  <ListItem disablePadding key={`texture_${item?._id}`}>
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
                      onClick={() => backgroundHandler(item)}
                      className={item?._id == backgroundId ? "active" : ""}
                    >
                      <Image
                        src={`${
                          process.env.NEXT_APP_BASE_URL +
                          "/uploads/texture/" +
                          item?.texture_image
                        }`}
                        alt=""
                        width={39}
                        height={39}
                      />
                    </Button>
                  </ListItem>
                ))
              ) : (
                <>There is no texture yet</>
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
      </Box>
    </ColorTexturesStyled>
  );
};

export default memo(TemplateBackground);
