import CustomVideoPreviewer from "@/components/custom-video-previewer";
import {
  useAddEnvelopeDetails,
  useAddEnvelopeStickersDetails,
  useAddTemplateBackgroundDetails,
  useDeleteUserIncompleteGreetingCard
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { decryptID } from "@/lib/functions/_helpers.lib";
import { getCookie } from "@/lib/functions/storage.lib";
import {
  setActiveInvitaionCardModule,
  setInvitationCardDetails,
  setIsBackdropSavingLoading,
  setIsLoginModalOpen
} from "@/reduxtoolkit/slices/invitationCardSlice";
import { ButtonStack } from "@/styles/StyledComponents/AddRecipientsStyled";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { Box, Button } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { fabric } from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import Image from "next/image";
import { useRouter } from "next/router";
import { memo, useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { ButtonSize } from "typescript/enums";
import FreezedCanvasInvitationCard from "./freezed-canvas-invitation-card";

const InvitationCardBackground = () => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const router = useRouter();
  const {
    activeModule,
    invitationCardDetails,
    userGivenSavedInvitationCardTemplateDetails,
    savedEnvelopeStickerPositions,
    stickerPositionsPayload,
    envelopeStickerPositions
  }: any = useAppSelector((s) => s.invitationCardSlice);
  const { userData, type, userSelectedCategoryData } = useAppSelector(
    (state) => state.userSlice
  );
  const { editor, onReady, selectedObjects }: any = useFabricJSEditor();

  const [cardTemplateId, setCardTemplateId] = useState("");

  const { mutate: addEnvelopeDetails } = useAddEnvelopeDetails();
  const { mutate: addEnvelopeStickers } = useAddEnvelopeStickersDetails();
  const { mutate: addTemplateBackground } = useAddTemplateBackgroundDetails();

  const { mutate: deleteUserIncompleteGreetingsCard, isPending } =
    useDeleteUserIncompleteGreetingCard();

  const {
    envelopeId,
    envelopeColor,
    envelopeImage,
    linerId,
    linerImage,
    stampId,
    stampImage,
    backgroundId,
    _background
  } = useMemo(() => {
    if (
      !!invitationCardDetails &&
      !!invitationCardDetails?.envelope &&
      Object.keys(invitationCardDetails?.envelope || {})?.length > 0
    ) {
      const {
        id: envelopeId,
        color: envelopeColor,
        image: envelopeImage,
        liner,
        stamp,
        background
      } = invitationCardDetails?.envelope || {};
      const { _id: linerId, image: linerImage } = liner || {};
      const { _id: stampId, image: stampImage } = stamp || {};
      const { _id: backgroundId, color: _background } = background || {};
      return {
        envelopeId,
        envelopeColor,
        envelopeImage,
        linerId,
        linerImage,
        stampId,
        stampImage,
        backgroundId,
        _background
      };
    } else {
      return {
        envelopeId: "",
        envelopeColor: "",
        envelopeImage: "",
        linerId: "",
        linerImage: "",
        stampId: "",
        stampImage: "",
        backgroundId: "",
        _background: ""
      };
    }
  }, [invitationCardDetails]);

  const showSavingBackdropLoadingHandler = () => {
    console.log("cameeeeeeeeeeeeeeeeeee");
    // dispatch(setIsBackdropSavingLoading(true));
    // if (!!isBackdropSavingLoading) {
    setTimeout(() => {
      dispatch(setIsBackdropSavingLoading(false));
    }, 2000);
    // }
  };

  const updateAddEnvelopeDetailsApiCallHandler = (
    // payload = {},
    _callback: any = () => {}
  ) => {
    const {
      _id: userSavedEnvelopeId,
      seal: userSavedSeal,
      stamp: userSavedStamp,
      liner: userSavedLiner
    } = !!userGivenSavedInvitationCardTemplateDetails &&
    !!userGivenSavedInvitationCardTemplateDetails?.envelope
      ? userGivenSavedInvitationCardTemplateDetails?.envelope
      : {
          _id: "",
          liner: {
            _id: "",
            image: ""
          },
          seal: {
            _id: "",
            image: ""
          },
          stamp: { _id: "", image: "" }
        };
    const {
      _id: userUpdateEnvelopeId,
      seal: userUpdatedSeal,
      stamp: userUpdatedStamp,
      liner: userUpdatedLiner
    } = !!invitationCardDetails && !!invitationCardDetails?.envelope
      ? invitationCardDetails?.envelope
      : {
          _id: "",
          liner: {
            _id: "",
            image: ""
          },
          seal: {
            _id: "",
            image: ""
          },
          stamp: { _id: "", image: "" }
        };

    if (
      (!!invitationCardDetails?.isEnvelopePreselectedByAdmin &&
        !invitationCardDetails?.card_envelope_id) ||
      userSavedEnvelopeId != userUpdateEnvelopeId ||
      JSON.stringify(userSavedSeal) != JSON.stringify(userUpdatedSeal) ||
      JSON.stringify(userSavedStamp) != JSON.stringify(userUpdatedStamp) ||
      JSON.stringify(userSavedLiner) != JSON.stringify(userUpdatedLiner) ||
      JSON.stringify(
        userGivenSavedInvitationCardTemplateDetails?.card_text || []
      ) != JSON.stringify(invitationCardDetails?.card_text || [])
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      const payload = {
        ...(!!invitationCardDetails?.card_envelope_id
          ? { card_envelope_id: invitationCardDetails?.card_envelope_id }
          : {}),
        template_id: cardTemplateId || "",
        envelope_id: invitationCardDetails?.envelope?._id || "",
        color: invitationCardDetails?.envelope?.color || "",
        ...(!!invitationCardDetails?.envelope?.seal?._id
          ? { seal_id: invitationCardDetails?.envelope?.seal?._id || "" }
          : {}),
        ...(!!invitationCardDetails?.envelope?.stamp?._id
          ? { stamp_id: invitationCardDetails?.envelope?.stamp?._id || "" }
          : {}),
        ...(!!invitationCardDetails?.envelope?.liner?._id
          ? {
              envelope_liner_id:
                invitationCardDetails?.envelope?.liner?._id || ""
            }
          : {}),
        card_text:
          !!invitationCardDetails?.card_text &&
          invitationCardDetails?.card_text?.length > 0
            ? JSON.stringify(invitationCardDetails?.card_text || [])
            : "",
        wanna_add: !!invitationCardDetails?.categoryName
          ? "Upload Your Own"
          : "Normal"
      };
      addEnvelopeDetails(payload, {
        onSuccess: (response) => {
          console.log("show me the id", response, response?.data?.data?._id);
          const cardEnvelopeId: any = response?.data?.data?._id || "";
          // setCardEnvelopeId(response?.data?.data?._id || "");
          _callback(cardEnvelopeId);
        },
        onError: () => showSavingBackdropLoadingHandler()
      });
    } else {
      _callback();
    }
  };
  const updateAddEnvelopeStickerApiCallHandler = (
    // payload = {},
    _callback: any = () => {},
    _cardEnvelopeId: any
  ) => {
    if (
      !!stickerPositionsPayload &&
      // stickerPositionsPayload?.length > 0 &&
      JSON.stringify(savedEnvelopeStickerPositions) !=
        JSON.stringify(envelopeStickerPositions)
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      const payload = {
        ...(!!invitationCardDetails?.card_envelope_id
          ? { card_envelope_id: invitationCardDetails?.card_envelope_id }
          : !!_cardEnvelopeId
          ? { card_envelope_id: _cardEnvelopeId }
          : {}),
        template_id: cardTemplateId || "",
        envelope_id: invitationCardDetails?.envelope?._id || "",
        envelope_stickers: stickerPositionsPayload || []
      };
      addEnvelopeStickers(payload, {
        onSuccess: (response) => {
          _callback(_cardEnvelopeId);
          showSavingBackdropLoadingHandler();
        },
        onError: () => showSavingBackdropLoadingHandler()
      });
    } else {
      _callback(_cardEnvelopeId);
    }
  };
  const updateAddTemplateBackgroundApiCallHandler = (
    // payload = {},
    _callback = () => {},
    _cardEnvelopeId: any
  ) => {
    if (
      JSON.stringify(invitationCardDetails?.background || {}) !=
      JSON.stringify(
        userGivenSavedInvitationCardTemplateDetails?.background || {}
      )
    ) {
      dispatch(setIsBackdropSavingLoading(true));
      const payload = {
        ...(!!invitationCardDetails?.card_envelope_id
          ? { card_envelope_id: invitationCardDetails?.card_envelope_id }
          : !!_cardEnvelopeId
          ? { card_envelope_id: _cardEnvelopeId }
          : {}),
        template_id: cardTemplateId || "",
        envelope_id: invitationCardDetails?.envelope?._id || "",
        ...(!!invitationCardDetails?.card_background_id
          ? { card_background_id: invitationCardDetails?.card_background_id }
          : {}),
        color: invitationCardDetails?.background?.color?.includes("#")
          ? invitationCardDetails?.background?.color
          : "",
        texture_id: invitationCardDetails?.background?.color?.includes("#")
          ? null
          : invitationCardDetails?.background?._id
      };
      console.log(
        "payload=======================",
        payload,
        invitationCardDetails
      );

      addTemplateBackground(payload, {
        onSuccess: (response) => {
          dispatch(
            setInvitationCardDetails({
              ...invitationCardDetails,
              ...(!!invitationCardDetails?.card_envelope_id
                ? { card_envelope_id: invitationCardDetails?.card_envelope_id }
                : !!_cardEnvelopeId
                ? { card_envelope_id: _cardEnvelopeId }
                : {})
            })
          );
          _callback();
        },
        onError: () => showSavingBackdropLoadingHandler()
      });
    } else {
      dispatch(
        setInvitationCardDetails({
          ...invitationCardDetails,
          ...(!!invitationCardDetails?.card_envelope_id
            ? { card_envelope_id: invitationCardDetails?.card_envelope_id }
            : !!_cardEnvelopeId
            ? { card_envelope_id: _cardEnvelopeId }
            : {})
        })
      );
      _callback();
    }
  };

  const nextSectionNavigateHandler = () => {
    const token = getCookie("everInvite_token");
    if (!!token) {
      updateAddEnvelopeDetailsApiCallHandler(
        (_cardEnvelopeIdFromEnvelopeDetailApi: any) =>
          updateAddEnvelopeStickerApiCallHandler(
            (_cardEnvelopeIdFromEnvelopeStickerApi: any) =>
              updateAddTemplateBackgroundApiCallHandler(() => {
                // dispatch(
                //   setActiveInvitaionCardModule({
                //     step: _moduleName,
                //     value: _moduleValue
                //   })
                // );
                // showSavingBackdropLoadingHandler();
                // // setActiveStep(index);
                // setActiveStep(_moduleValue);
                // setIsInitialCardEnvelopeIdFound(true);
                // console.log("currentStep^^^^^^^^^^^^^^^^^^^", {
                //   step: _moduleName,
                //   value: _moduleValue
                // });

                dispatch(
                  setActiveInvitaionCardModule({
                    step: "event_details",
                    value: 1
                  })
                );
                showSavingBackdropLoadingHandler();
              }, _cardEnvelopeIdFromEnvelopeStickerApi),
            _cardEnvelopeIdFromEnvelopeDetailApi
          )
      );
      // dispatch(
      //   setActiveInvitaionCardModule({ step: "event_details", value: 1 })
      // );
    } else {
      dispatch(setIsLoginModalOpen(true));
    }
  };

  useEffect(() => {
    if (editor && fabric) {
      const canvas = editor.canvas;

      // Ensure canvas is ready and objects are selectable
      canvas.setHeight(750);
      canvas.setWidth(580);

      // Load and set background image (same as before)
      if (invitationCardDetails?.templateCardfileType == "image") {
        fabric.Image.fromURL(
          process.env.NEXT_APP_BASE_URL +
            "/uploads/card_template/" +
            "demo-card.png",
          (img) => {
            const canvasWidth = canvas.getWidth();
            const canvasHeight = canvas.getHeight();
            const scaleX = canvasWidth / img.width!;
            const scaleY = canvasHeight / img.height!;
            const scale = Math.max(scaleX, scaleY);

            img.scale(scale);
            img.originX = "center";
            img.originY = "center";
            img.left = canvasWidth / 2;
            img.top = canvasHeight / 2;
            img.set({
              selectable: false // Ensure background image is not selectable
            });

            canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas));
          },
          {
            crossOrigin: "anonymous" // Allow cross-origin images
          }
        );
      }

      // Add text objects
      !!invitationCardDetails?.card_text &&
        invitationCardDetails?.card_text?.length > 0 &&
        invitationCardDetails?.card_text.forEach((textObj: any) => {
          const text =
            textObj.text && typeof textObj.text === "string"
              ? textObj.text
              : "";

          const fabricText = new fabric.Text(text, {
            left: textObj.left || 0,
            top: textObj.top || 0,
            fill: textObj.fill || "#000000",
            fontFamily: textObj.fontFamily || "Arial",
            fontSize: textObj.fontSize || 16,
            fontWeight: textObj.fontWeight || "normal",
            textAlign: textObj.textAlign || "left",
            fontStyle: textObj.fontStyle || "normal",
            charSpacing: textObj.charSpacing || 0,
            lineHeight: textObj.lineHeight || 0,
            hoverCursor: "default"
          }) as fabric.Text & { id?: string };

          fabricText.id = textObj?.id; // Add the id property
          fabricText.selectable = false; // Add the id property

          canvas.add(fabricText);
          canvas.renderAll(); // Ensure the canvas re-renders

          // setHasAnyText(false); // Prevent adding text multiple times
        });
    }
  }, [editor, fabric, invitationCardDetails]);
  console.log(
    "invitationCardDetails===========================",
    invitationCardDetails
  );

  useEffect(() => {
    const { query }: any = router;
    if (
      !!query &&
      !!query?.params &&
      query?.params?.length == 2 &&
      !!query?.params[1]
    ) {
      const template_id = decryptID(query?.params[1] || "");
      console.log("404 in", template_id);
      if (!!template_id) {
        setCardTemplateId(template_id);
      } else {
      }
    } else {
    }
  }, [router]);

  return (
    <Box className="flipCardSecRtt">
      <Box className="flipCardSecRttInr">
        <CardDesignStyled>
          <Box className="flipCardDesignOtr">
            <Box className="flipCardDesign">
              <Box className="cardDesignOuter">
                <Box className="frontcardDesign">
                  <Box className="frontWrappHead">
                    <Box className="frontWrappHeadMain">
                      {invitationCardDetails?.categoryName ==
                      "upload_your_own" ? (
                        <FreezedCanvasInvitationCard />
                      ) : (
                        <>
                          <FabricJSCanvas
                            className="sample-canvas"
                            onReady={onReady}
                          />
                          {invitationCardDetails?.templateCardfileType ==
                            "video" && (
                            <Box className="customVideoFloat">
                              <CustomVideoPreviewer
                                src={
                                  invitationCardDetails?.templateCardfile || ""
                                }
                                width={2423}
                                height={2600}
                                page="categorical_pages"
                              />
                            </Box>
                          )}
                        </>
                      )}
                    </Box>
                  </Box>
                </Box>

                <Box className="backcardDesign">
                  {/* <Image src={backCard} width={2403} height={2484} alt="no image" /> */}
                  {!!envelopeImage && (
                    <Image
                      src={`${
                        process.env.NEXT_APP_BASE_URL +
                        "/uploads/envelope/" +
                        envelopeImage
                      }`}
                      width={2403}
                      height={2484}
                      alt="no image"
                    />
                  )}
                  {!!linerImage && (
                    <Image
                      className="custom_cardBack"
                      src={`${
                        process.env.NEXT_APP_BASE_URL +
                        "/uploads/liner/" +
                        linerImage
                      }`}
                      alt=""
                      width={1521}
                      height={1604}
                    />
                  )}
                </Box>
              </Box>
            </Box>
          </Box>
        </CardDesignStyled>
      </Box>
      <Box className="filcardBtn btntxtClr">
        <ButtonStack
          direction="row"
          alignItems="center"
          justifyContent="flex-end"
          ButtonSize={ButtonSize.LARGE}
          className="thankYoubtnDwn"
        >
          <Button
            className="contained-btn arrowBtnprt"
            //  onClick={clickToAction}
            onClick={nextSectionNavigateHandler}
          >
            <span className="nxtarrow">
              Next<span className="dotNxt">:</span>
            </span>{" "}
            <span className="origianlTxt">{"Event Details"}</span>
          </Button>
        </ButtonStack>
      </Box>
    </Box>
  );
};

export default memo(InvitationCardBackground);
