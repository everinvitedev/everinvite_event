/* eslint-disable react/jsx-pascal-case */
/* eslint-disable unused-imports/no-unused-imports */
/* eslint-disable consistent-return */
/* eslint-disable no-use-before-define */
/* eslint-disable no-unused-vars */
/* eslint-disable unused-imports/no-unused-vars */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable no-extra-boolean-cast */
/* eslint-disable complexity */
/* eslint-disable prefer-template */
/* eslint-disable no-nested-ternary */
/* eslint-disable no-lonely-if */
import { getGroupGreetingsCardDetails } from "@/api/functions/user.api";
import FreezedEnvelopeFront from "@/components/card-templates/common/components/freezed-envelope-front";
import Color_picker from "@/components/card-templates/invitation-card/color_picker";
import CustomImagePreviewer from "@/components/custom-image-previewer";
import CustomVideoPreviewer from "@/components/custom-video-previewer";
import CustomSeo from "@/components/CustomSeo/CustomSeo";
import FreezedCardCanvas from "@/components/group-greeting-card-editor/components/freezed-card-canvas";
import {
  useAddGroupGreetingDetailsFromEditor,
  useGroupGreetingCardDetails
} from "@/hooks/react-query/react-hooks/greetingCard.hooks";
import { GET_GROUP_GREETING_CARD_DETAILS } from "@/hooks/react-query/react-key/greetingCard.keys";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { getCookie } from "@/lib/functions/storage.lib";
import { setGuestLoginToVievCard } from "@/reduxtoolkit/slices/invitationCardSlice";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import {
  AddMessagesWrapper,
  MessageDetailsBox
} from "@/styles/StyledComponents/AddMessagesStyled";
import { CanvasCompStyled } from "@/styles/StyledComponents/CanvasCompStyled";
import { CardAnimStyled } from "@/styles/StyledComponents/CardAnimStyled";
import { CardDesignStyled } from "@/styles/StyledComponents/CardDesignStyled";
import { CardFlipSecOnePageStyled } from "@/styles/StyledComponents/CardFlipSecOnePageStyled";
import { GreetingsEditorStyled } from "@/styles/StyledComponents/GreetingsEditorStyled";
import { GreetingsWrapStyled } from "@/styles/StyledComponents/GreetingsWrapStyled";
import { GroupGreetingsSidebarWrapper } from "@/styles/StyledComponents/GroupGreetingsSidebarWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import CustomSelect from "@/ui/Filter/CustomSelect";
import ArrowNextIcon from "@/ui/Icons/ArrowNextIcon";
import ArrowPrevIcon from "@/ui/Icons/ArrowPrevIcon";
import ClockIcon from "@/ui/Icons/ClockIcon";
import PlayIcon from "@/ui/Icons/PlayIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import {
  Box,
  Button,
  CircularProgress,
  InputLabel,
  List,
  ListItem,
  MenuItem,
  Stack,
  Theme,
  Typography,
  useMediaQuery
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import gsap from "gsap";
import moment from "moment-timezone";
import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import { useRouter } from "next/router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { EffectCards, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const solidColors = [
  { code: "#DFDFDF", color: "#DFDFDF" },
  { code: "#F7D794", color: "#F7D794" },
  { code: "#F3A683", color: "#F3A683" },
  { code: "#778BEB", color: "#778BEB" },
  { code: "#E77F67", color: "#E77F67" },
  { code: "#CF6A87", color: "#CF6A87" },
  { code: "#F19066", color: "#F19066" },
  { code: "#F5CD79", color: "#F5CD79" },
  { code: "#C44569", color: "#C44569" },
  { code: "#F8A5C2", color: "#F8A5C2" },
  { code: "#63CDDA", color: "#63CDDA" },
  { code: "#596275", color: "#596275" },
  { code: "#EA8685", color: "#EA8685" },
  { code: "#F78FB3", color: "#F78FB3" },
  { code: "#574B90", color: "#574B90" },
  { code: "#3DC1D3", color: "#3DC1D3" },
  { code: "#E66767", color: "#E66767" },
  { code: "#303952", color: "#303952" },
  { code: "#70A1FF", color: "#70A1FF" },
  { code: "#5352ED", color: "#5352ED" },
  { code: "#DFE4EA", color: "#DFE4EA" },
  { code: "#F1F2F6", color: "#F1F2F6" },
  { code: "#2ED573", color: "#2ED573" }
];

const fontsList = [
  "Arial",
  "Aboreto",
  "Abril Fatface",
  "Alex Brush",
  "Allura",
  "Arvo",
  "Bangers",
  "Barlow Semi Condensed",
  "Bodoni Moda SC",
  "Bungee",
  "Bungee Inline",
  "Bungee Shade",
  "Calistoga",
  "Chelsea Market",
  "Chewy",
  "Dancing Script",
  "Fjalla One",
  "Glegoo",
  "Gloock",
  "Gorditas",
  "Graduate",
  "Gwendolyn",
  "IBM Plex Mono",
  "IBM Plex Sans",
  "Josefin Sans",
  "Judson",
  "Lilita One",
  "Merienda",
  "Montaga",
  "MonteCarlo",
  "Montez",
  "Montserrat Subrayada",
  "Montserrat Underline",
  "Montserrat",
  "New Amsterdam",
  "New Rocker",
  "Nova Cut",
  "Pacifico",
  "Permanent Marker",
  "Pinyon Script",
  "Playball",
  "Playfair",
  "Playwrite NZ",
  "Poppins",
  "Quicksand",
  "Roboto",
  "Rye",
  "Sansita",
  "Sarala",
  "Sen",
  "Send Flowers",
  "Shrikhand",
  "Sigmar",
  "Sigmar One",
  "Silkscreen",
  "Smokum",
  "Sniglet",
  "Spectral",
  "Spicy Rice",
  "Suez One",
  "UnifrakturCook",
  "Vesper Libre",
  "Vollkorn",
  "Zen Loop"
];

// const fontsList = [
//   "Dancing Script",
//   "Great Vibes",
//   "Allura",
//   "Pacifico",
//   "Lobster",
//   // "Brush Script MT",
//   "Sacramento",
//   "Playfair Display",
//   "Cormorant Garamond",
//   // "Baskerville",
//   "Crimson Pro",
//   "Merriweather",
//   "Libre Baskerville",
//   "Poppins",
//   "Raleway",
//   "Lato",
//   "Quicksand",
//   "Montserrat",
//   "Roboto Slab",
//   "Amatic SC",
//   "Bangers",
//   "Cookie",
//   // "Fredoka One",
//   "Caveat",
//   "Patrick Hand",
//   "Shadows Into Light",
//   "Indie Flower",
//   "Alex Brush",
//   "Satisfy"
// ];

const GroupGreetingEditorPage = ({
  data: pageProps
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const swiperRef = useRef<any>(null);

  const router = useRouter();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const [isFlipped, setIsFlipped] = useState(false);
  const [userGivenCardDetails, setUserGivenCardDetails] = useState<any>({});
  const [cardOpen, cardOpenUpdate] = useState(false);
  const [userAuthenticationProcessType, setUserAuthenticationProcesstype] =
    useState("login");
  const [isUserChecked, setIsUserChecked] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [{ template_id, card_envelope_is, host_id }, setGroupGreetingsId] =
    useState<any>({});
  const [allEditorsDataList, setAllEditorsDataList] = useState<any>(null);
  const [activeSwipperIndex, setActiveSwipperIndex] = useState<any>(0);
  const [isViewAllShowing, setIsViewAllShowing] = useState<any>(true);

  const { userData }: any = useAppSelector((s) => s.userSlice);

  const { data: greentingCardTemplateDetailsData, isLoading } =
    useGroupGreetingCardDetails(
      template_id,
      card_envelope_is,

      !!template_id && !!card_envelope_is,
      1,
      10,
      host_id
    );

  const { mutate: addGroupGreetingDetailsFromEditor, isPending } =
    useAddGroupGreetingDetailsFromEditor();

  const togtgleCardOpen = () => {
    cardOpenUpdate((prev) => !prev);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    const { _id } = userData || {};
    if (allEditorsId?.includes(_id)) {
      setUserGivenCardDetails(allEditorsDataList[0]);
      swiperRef.current?.slideTo(0);
    }
  };

  const swipperNextHandler = () => {
    if (swiperRef.current) {
      if (!isSaveButtonDisable && isToolbarShowing) {
        toast.error("Please save your changes before moving to the next card.");
        return false;
      }
      swiperRef.current?.slideNext();
    }
  };

  const swipperPrevHandler = () => {
    if (swiperRef.current) {
      if (!isSaveButtonDisable && isToolbarShowing) {
        toast.error("Please save your changes before moving to the next card.");
        return false;
      }
      swiperRef.current?.slidePrev();
    }
  };

  const checkUserIsLoggedInHandler = () => {
    const token = getCookie("everInvite_token");
    if (token) {
      setIsLoginModalOpen(false);
      return true;
    } else {
      setIsLoginModalOpen(true);
      return false;
    }
  };

  const handleUserGivenData = (_file: string, _value: any) => {
    const isUserLoggedIn = checkUserIsLoggedInHandler();
    if (isUserLoggedIn) {
      setUserGivenCardDetails({ ...userGivenCardDetails, [_file]: _value });
      const { _id } = userData || {};
      if (allEditorsId?.includes(_id)) {
        setAllEditorsDataList(
          allEditorsDataList?.map((_ele: any, index: any) =>
            index == activeSwipperIndex ? { ..._ele, [_file]: _value } : _ele
          )
        );
      }
    }
  };

  const isSmallScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down(1200)
  );

  const {
    file,
    upload_type,
    card_sending_date,
    envelope_image,
    envelope_color,
    image,
    liner_image,
    stamp_image,
    background_data,
    hostId,
    allEditorsId,
    allRecipientNames,
    card_envelope_id,
    all_editor_data,
    catagoryName,
    uploadYourOwnFile,
    file_style,
    envelope_sticker_data
  } = useMemo(() => {
    const {
      file,
      upload_type,
      booking_data,
      envelope_data,
      seal_data,
      liner_data,
      stamp_data,
      background_data,
      host_editor_data,
      all_editor_data,
      recipient_data,
      card_envelope_data,
      category_data,
      upload_your_own_data,
      envelope_sticker_data
    } = greentingCardTemplateDetailsData || {};
    const { card_sending_date } = booking_data || {};
    const { envelope_image, envelope_color } = envelope_data || {};
    const { image } = seal_data || {};
    const { liner_image } = liner_data || {};
    const { stamp_image } = stamp_data || {};
    const { _id: card_envelope_id } = card_envelope_data || {};
    const { editor_id: hostId } = host_editor_data || {};
    const { title: catagoryName } = category_data || {};
    const { file: uploadYourOwnFile, file_style } = upload_your_own_data || {};

    const allEditorsId =
      !!all_editor_data && all_editor_data?.length > 0
        ? all_editor_data?.map((_editor: any) => _editor?.editor_id)
        : [];

    const allRecipientNames =
      !!recipient_data && recipient_data?.length > 0
        ? recipient_data?.map((_recipient: any) => _recipient.name)
        : [];

    return {
      file,
      upload_type,
      card_sending_date,
      envelope_image,
      envelope_color,
      image,
      liner_image,
      stamp_image,
      background_data,
      hostId,
      allEditorsId,
      allRecipientNames,
      card_envelope_id,
      all_editor_data,
      catagoryName,
      uploadYourOwnFile,
      file_style,
      envelope_sticker_data
    };
  }, [greentingCardTemplateDetailsData]);

  const stickerPosition = useMemo(() => {
    const pasedStickerPositionList =
      !!envelope_sticker_data && envelope_sticker_data?.length > 0
        ? envelope_sticker_data?.map((_sticker: any) => {
            const { sticker_position, ...rest } = _sticker;
            return !!sticker_position ? JSON.parse(sticker_position || "") : [];
          })
        : [];
    return pasedStickerPositionList;
  }, [envelope_sticker_data]);

  const userAuthenticationProcessTypeHandler = useCallback(
    (_type: string) => setUserAuthenticationProcesstype(_type),
    [userAuthenticationProcessType]
  );

  const userCheckingHandler = useCallback(
    () => setIsUserChecked(!isUserChecked),
    [isUserChecked]
  );

  const handleSaveUserGivenResponse = () => {
    const isUserLoggedIn = checkUserIsLoggedInHandler();
    if (isUserLoggedIn) {
      const { message_style, message, image, text_color, signature } =
        userGivenCardDetails || {};
      // if (!message_style) {
      //   toast.error("Please select message font style.");
      //   return false;
      // }
      if (!message) {
        toast.error("Please give message.");
        return false;
      }
      if (!signature) {
        toast.error("Please enter signature");
        return false;
      }
      // if (!text_color) {
      //   toast.error("Please enter text color");
      //   return false;
      // }

      const formData: FormData = new FormData();
      formData.append("card_envelope_id", card_envelope_id);
      formData.append(
        "response_type",
        hostId != userData?._id ? "Editor" : "Host"
      );
      formData.append("message", message);
      formData.append("message_style", message_style);
      formData.append("signature", signature);
      formData.append("text_color", text_color);
      const { editor_id, _id } = all_editor_data[activeSwipperIndex] || {};
      if (!!editor_id && _id) {
        if (hostId == userData?._id) {
          formData.append("card_editor_id", _id);
        } else {
          if (editor_id == userData?._id) {
            formData.append("card_editor_id", _id);
          }
        }
      }

      addGroupGreetingDetailsFromEditor(formData, {
        onSuccess: (response) => {
          // hostId != userData?._id && setIsUserHasAlreadyGivenCardData(true);
          queryClient.invalidateQueries({
            queryKey: [GET_GROUP_GREETING_CARD_DETAILS]
          });
          setIsViewAllShowing(false);
        },
        onError: (error) => {}
      });
    }
  };

  const getCurrentData = (activeIndex: number) => {
    console.log("activeIndex--------------------", activeIndex);

    if (!!activeIndex) {
      const { _id } = userData || {};
      if (allEditorsId?.includes(_id)) {
        const activeSwipperData = allEditorsDataList[activeIndex - 1];
        setUserGivenCardDetails(activeSwipperData);
        setActiveSwipperIndex(activeIndex - 1);
      }
    } else {
      setUserGivenCardDetails({});
    }
  };

  const viewAllShowingHandler = () => {
    setIsViewAllShowing(!isViewAllShowing);
    if (!isViewAllShowing) {
      setIsFlipped(true);
    }
  };

  const isSaveButtonDisable = useMemo(() => {
    const { _id } = userData || {};
    if (allEditorsId?.includes(_id)) {
      const {
        message: USER_SAVED_message,
        message_style: USER_SAVED_message_style,
        // sticker_img: USER_SAVED_sticker_img,
        text_color: USER_SAVED_text_color,
        signature: USER_SAVED_signature
      } = !!all_editor_data ? all_editor_data[activeSwipperIndex] || {} : {};
      const {
        message: USER_GIVEN_message,
        message_style: USER_GIVEN_message_style,
        // sticker_img: USER_GIVEN_sticker_img,
        text_color: USER_GIVEN_text_color,
        signature: USER_GIVEN_signature
      } = !!allEditorsDataList
        ? allEditorsDataList[activeSwipperIndex] || {}
        : {};

      if (
        USER_GIVEN_message != USER_SAVED_message ||
        USER_GIVEN_message_style != USER_SAVED_message_style ||
        // USER_GIVEN_sticker_img != USER_SAVED_sticker_img ||
        USER_GIVEN_text_color != USER_SAVED_text_color ||
        USER_GIVEN_signature != USER_SAVED_signature
      ) {
        return false;
      } else {
        return true;
      }
    } else {
      return false;
    }
  }, [
    activeSwipperIndex,
    all_editor_data,
    allEditorsDataList,
    userData,
    allEditorsId
  ]);

  const isToolbarShowing = useMemo(() => {
    const { _id } = userData || {};
    if (hostId == _id) {
      //CHECKING IF THE USER IS HOST
      // return isFlipped;
      return !!userGivenCardDetails?._id;
    } else {
      if (allEditorsId?.includes(_id)) {
        // CHECKING IF THE EDITOR HAS ALREADY GIVEN HIS/HER CONTRIBUTION TO GROUP GREETING
        const { editor_id } = !!allEditorsDataList
          ? allEditorsDataList[activeSwipperIndex] || {}
          : {};
        if (editor_id == _id) {
          // CHECKING IF THE EDITOR CONTRIBUTED SWIPERSIDE HAS COME TO VIEW
          return true;
        } else {
          return false;
        }
      } else {
        // CHECKING IF THE UNCONTRIBUTED EDITOR TO GROUP GREETING HAS CLICK ON VIEW ALL
        return !isViewAllShowing;
      }
    }
  }, [
    userData,
    hostId,
    isViewAllShowing,
    allEditorsId,
    activeSwipperIndex,
    allEditorsDataList,
    isFlipped,
    userGivenCardDetails
  ]);

  console.log(
    "activeIndex out--------------------",
    // isToolbarShowing,
    // activeSwipperIndex,
    // userGivenCardDetails,
    // userGivenCardDetails?._id,
    !isSaveButtonDisable
  );

  const isSwipperShowing = useMemo(() => {
    const { _id } = userData || {};
    if (hostId == _id) {
      //CHECKING IF THE USER IS HOST
      return true;
    } else {
      if (allEditorsId?.includes(_id)) {
        // CHECKING IF THE EDITOR HAS ALREADY GIVEN HIS/HER CONTRIBUTION TO GROUP GREETING
        return true;
      } else {
        // CHECKING IF THE UNCONTRIBUTED EDITOR TO GROUP GREETING HAS CLICK ON VIEW ALL
        return isViewAllShowing;
      }
    }
  }, [userData, hostId, allEditorsId, isViewAllShowing]);

  const isViewAllButtonShowing = useMemo(() => {
    const { _id } = userData || {};
    if (allEditorsId?.includes(_id)) {
      return false;
    } else {
      return true;
    }
  }, [userData, allEditorsId]);

  const redirectionalHandler = () => {
    dispatch(
      setGuestLoginToVievCard({
        page: "greeting-card-view",
        url: router.asPath || ""
      })
    );
    router.push(`/auth/login/`);
  };

  const closeLoginModal = () => {
    setIsLoginModalOpen(false);
  };

  useEffect(() => {
    const [template_id, card_envelope_is, host_id]: any =
      router.query.params || [];
    setGroupGreetingsId({ template_id, card_envelope_is, host_id });
    dispatch(
      setGuestLoginToVievCard({
        page: "",
        url: ""
      })
    );
  }, [isUserChecked, router]);

  useEffect(() => {
    if (!!all_editor_data && all_editor_data?.length > 0) {
      setAllEditorsDataList(all_editor_data);
    }
  }, [all_editor_data]);

  // useEffect(() => {
  //   if (isLoading) {
  //     return;
  //   }

  //   const initializeAnimation = () => {
  //     // gsap.set(".seal_image", { display: "none" });

  //     gsap.set(".stepWrapFlip", {
  //       transformStyle: "preserve-3d",
  //       perspective: 1000
  //     });
  //     gsap.set(".GreeteingsEditWrp,.flipCardSecRtt", {
  //       overflow: "inherit"
  //     });
  //     gsap.set(".greetingsCard", {
  //       overflow: "hidden"
  //     });

  //     gsap.set(".swiperBoxes", {
  //       opacity: 0
  //     });
  //     gsap.set(".swiper_nav_wrap", {
  //       opacity: 0
  //     });

  //     gsap.set(".boxanimateSecStep1, .boxanimateSecStep3", {
  //       backfaceVisibility: "hidden",
  //       WebkitBackfaceVisibility: "hidden"
  //     });
  //     gsap.set(".boxanimateSecStep3", { rotateY: 180 });

  //     const boxAnimateFourBottomIn = document.querySelector(
  //       ".boxAnimateFourBottomIn"
  //     );
  //     const boxAnimateFourTop = document.querySelector(".boxAnimateFourTop");
  //     let gap = 0;
  //     if (boxAnimateFourBottomIn && boxAnimateFourTop) {
  //       const bottomRight =
  //         boxAnimateFourBottomIn.getBoundingClientRect().right;
  //       const topRight = boxAnimateFourTop.getBoundingClientRect().right;
  //       gap = topRight - bottomRight;
  //     }
  //     return gap;
  //   };

  //   let gap = initializeAnimation();

  //   const timeline = gsap.timeline({ paused: true });
  //   timeline
  //     .to(".stepWrapFlip", {
  //       duration: 1.2,
  //       delay: 1,
  //       rotateY: 180,
  //       ease: "power2.inOut"
  //     })
  //     .to(
  //       ".boxanimateSecStep1",
  //       { opacity: 0, duration: 1, ease: "power2.inOut" },
  //       "-=1"
  //     )
  //     .to(
  //       ".boxanimateSecStep4",
  //       {
  //         opacity: 1,
  //         visibility: "visible",
  //         duration: 1,
  //         ease: "power2.inOut"
  //       },
  //       "-=0.5"
  //     )
  //     .to(".boxanimateSecStep4", {
  //       clipPath:
  //         "polygon(36% 0%, 64% 0%, 100% 38%, 100% 70%, 100% 100%, 0 100%, 0% 70%, 0 38%)",
  //       ease: "power2.inOut",
  //       duration: 1
  //     })
  //     .to(".boxanimateSecStep4", { clipPath: "inherit" })
  //     .to(
  //       ".stepWrapFlip",
  //       {
  //         opacity: 0,
  //         duration: 0.3
  //       },
  //       "-=1"
  //     )
  //     .to(".boxAnimateFourBottomIn", {
  //       y: 0,
  //       duration: 1,
  //       ease: "power2.inOut"
  //     })

  //     .to(
  //       ".boxAnimateFourBtm,.boxAnimateFourTopIn",
  //       {
  //         yPercent: 50,
  //         duration: 1,
  //         ease: "power2.inOut"
  //       },
  //       "-=1"
  //     )
  //     .to(
  //       ".boxAnimateFourTopIn",
  //       {
  //         opacity: 0,
  //         duration: 1,
  //         ease: "power2.inOut"
  //       },
  //       "-=0.4"
  //     )
  //     .to(
  //       ".boxAnimateFourBottomIn",
  //       {
  //         x: gap,
  //         duration: 1,
  //         ease: "power2.inOut"
  //       },
  //       "-=0.8"
  //     )
  //     .to(
  //       ".boxAnimateFourBtm,.boxAnimateFourTopIn",
  //       {
  //         yPercent: 0,
  //         duration: 1,
  //         x: isSmallScreen ? -30 : -100,
  //         ease: "power2.inOut"
  //       },
  //       "-=0.8"
  //     )
  //     .to(
  //       ".boxanimateSecStep4 .boxFourInner,.boxAnimateFourBottomInBack",
  //       {
  //         overflow: "inherit"
  //       },
  //       "-=0.8"
  //     )
  //     .to(".boxAnimateFourBottomIn", {
  //       zIndex: 2
  //     })
  //     // .to(".swiperBoxes", {
  //     //   opacity: 1
  //     // })
  //     // .to(".swiper_nav_wrap", {
  //     //   opacity: 1
  //     // })
  //     .to(".flipcardBtnWrps", {
  //       opacity: 1,
  //       duration: 1
  //     });

  //   timeline.pause();
  //   timeline.progress(0.7);
  //   // Handle resize and orientation change
  //   const handleResize = () => {
  //     const newGap = initializeAnimation();
  //     // Update the x position in the timeline for boxAnimateFourBottomIn
  //     const boxAnimateFourBottomIn = document.querySelector(
  //       ".boxAnimateFourBottomIn"
  //     );
  //     if (boxAnimateFourBottomIn) {
  //       gsap.to(boxAnimateFourBottomIn, {
  //         x: newGap,
  //         ease: "power2.inOut"
  //       });
  //     }
  //   };
  //   // Add event listeners for resize and orientation change
  //   window.addEventListener("resize", handleResize);
  //   window.addEventListener("orientationchange", handleResize);
  //   const flipCardButton = document.querySelector(".replaybtnMain");
  //   const handleReplay = () => {
  //     timeline.kill();
  //     gap = initializeAnimation();
  //     timeline.play(0);
  //   };
  //   flipCardButton?.addEventListener("click", handleReplay);
  //   // Cleanup all event listeners
  //   return () => {
  //     flipCardButton?.removeEventListener("click", handleReplay);
  //     window.removeEventListener("resize", handleResize);
  //     window.removeEventListener("orientationchange", handleResize);
  //     timeline.kill();
  //   };
  // }, [isLoading]);

  // useEffect(() => {
  //   if (isLoading) {
  //     return;
  //   }

  //   // Calculate initial gap once
  //   const calculateInitialGap = () => {
  //     const boxAnimateFourBottomIn = document.querySelector(
  //       ".boxAnimateFourBottomIn"
  //     );
  //     const boxAnimateFourTop = document.querySelector(".boxAnimateFourTop");
  //     let gap = 0;

  //     if (boxAnimateFourBottomIn && boxAnimateFourTop) {
  //       const bottomRight =
  //         boxAnimateFourBottomIn.getBoundingClientRect().right;
  //       const topRight = boxAnimateFourTop.getBoundingClientRect().right;
  //       gap = topRight - bottomRight;
  //     }

  //     return gap;
  //   };

  //   const initializeAnimation = () => {
  //     // Ensure elements exist before setting properties
  //     const swiperBoxes = document.querySelectorAll(".swiperBoxes");
  //     const swiperNavWrap = document.querySelectorAll(".swiper_nav_wrap");

  //     gsap.set(".stepWrapFlip", {
  //       transformStyle: "preserve-3d",
  //       perspective: 1000
  //     });

  //     // Only set opacity if not already set to 1
  //     if (swiperBoxes.length) {
  //       swiperBoxes.forEach((el) => {
  //         if (gsap.getProperty(el, "opacity") !== 1) {
  //           gsap.set(el, { opacity: 0 });
  //         }
  //       });
  //     }

  //     if (swiperNavWrap.length) {
  //       swiperNavWrap.forEach((el) => {
  //         if (gsap.getProperty(el, "opacity") !== 1) {
  //           gsap.set(el, { opacity: 0 });
  //         }
  //       });
  //     }

  //     gsap.set(".GreeteingsEditWrp,.flipCardSecRtt", {
  //       overflow: "inherit"
  //     });
  //     gsap.set(".greetingsCard", {
  //       overflow: "hidden"
  //     });

  //     gsap.set(".boxanimateSecStep1, .boxanimateSecStep3", {
  //       backfaceVisibility: "hidden",
  //       WebkitBackfaceVisibility: "hidden"
  //     });
  //     gsap.set(".boxanimateSecStep3", { rotateY: 180 });
  //   };

  //   // Add a small delay to ensure DOM is fully loaded
  //   const initializationTimeout = setTimeout(() => {
  //     // Calculate gap only once
  //     const initialGap = calculateInitialGap();
  //     initializeAnimation();

  //     const timeline = gsap.timeline({ paused: true });
  //     timeline
  //       .to(".stepWrapFlip", {
  //         duration: 1.2,
  //         delay: 1,
  //         rotateY: 180,
  //         ease: "power2.inOut"
  //       })
  //       .to(
  //         ".boxanimateSecStep1",
  //         { opacity: 0, duration: 1, ease: "power2.inOut" },
  //         "-=1"
  //       )
  //       .to(
  //         ".boxanimateSecStep4",
  //         {
  //           opacity: 1,
  //           visibility: "visible",
  //           duration: 1,
  //           ease: "power2.inOut"
  //         },
  //         "-=0.5"
  //       )
  //       .to(".boxanimateSecStep4", {
  //         clipPath:
  //           "polygon(36% 0%, 64% 0%, 100% 38%, 100% 70%, 100% 100%, 0 100%, 0% 70%, 0 38%)",
  //         ease: "power2.inOut",
  //         duration: 1
  //       })
  //       .to(".boxanimateSecStep4", { clipPath: "inherit" })
  //       .to(
  //         ".stepWrapFlip",
  //         {
  //           opacity: 0,
  //           duration: 0.3
  //         },
  //         "-=1"
  //       )
  //       .to(".boxAnimateFourBottomIn", {
  //         y: 0,
  //         duration: 1,
  //         ease: "power2.inOut"
  //       })
  //       .to(
  //         ".boxAnimateFourBtm,.boxAnimateFourTopIn",
  //         {
  //           yPercent: 50,
  //           duration: 1,
  //           ease: "power2.inOut"
  //         },
  //         "-=1"
  //       )
  //       .to(
  //         ".boxAnimateFourTopIn",
  //         {
  //           opacity: 0,
  //           duration: 1,
  //           ease: "power2.inOut"
  //         },
  //         "-=0.4"
  //       )
  //       .to(
  //         ".boxAnimateFourBottomIn",
  //         {
  //           x: initialGap, // Use the initial, pre-calculated gap
  //           duration: 1,
  //           ease: "power2.inOut"
  //         },
  //         "-=0.8"
  //       )
  //       .to(
  //         ".boxAnimateFourBtm,.boxAnimateFourTopIn",
  //         {
  //           yPercent: 0,
  //           duration: 1,
  //           x: isSmallScreen ? -30 : -100,
  //           ease: "power2.inOut"
  //         },
  //         "-=0.8"
  //       )
  //       .to(
  //         ".boxanimateSecStep4 .boxFourInner,.boxAnimateFourBottomInBack",
  //         {
  //           overflow: "inherit"
  //         },
  //         "-=0.8"
  //       )
  //       .to(".swiperBoxes", {
  //         opacity: 1
  //       })
  //       .to(".swiper_nav_wrap", {
  //         opacity: 1
  //       })
  //       .to(".boxAnimateFourBottomIn", {
  //         zIndex: 2
  //       })
  //       .to(".flipcardBtnWrps", {
  //         opacity: 1,
  //         duration: 1
  //       });

  //     timeline.play();

  //     // Handle resize and orientation change
  //     const handleResize = () => {
  //       // Re-initialize animation, but preserve opacity
  //       initializeAnimation();

  //       const boxAnimateFourBottomIn = document.querySelector(
  //         ".boxAnimateFourBottomIn"
  //       );
  //       if (boxAnimateFourBottomIn) {
  //         gsap.to(boxAnimateFourBottomIn, {
  //           x: initialGap, // Always use the initial gap
  //           ease: "power2.inOut"
  //         });
  //       }

  //       // Ensure swiperBoxes and swiper_nav_wrap remain at opacity 1
  //       gsap.to(".swiperBoxes, .swiper_nav_wrap", {
  //         opacity: 1,
  //         duration: 0.3
  //       });
  //     };

  //     // Add event listeners for resize and orientation change
  //     window.addEventListener("resize", handleResize);
  //     window.addEventListener("orientationchange", handleResize);

  //     const flipCardButton = document.querySelector(".replaybtnMain");
  //     const handleReplay = () => {
  //       timeline.kill();
  //       initializeAnimation();
  //       timeline.play(0);
  //     };
  //     flipCardButton?.addEventListener("click", handleReplay);

  //     // Cleanup all event listeners and timeout
  //     return () => {
  //       clearTimeout(initializationTimeout);
  //       flipCardButton?.removeEventListener("click", handleReplay);
  //       window.removeEventListener("resize", handleResize);
  //       window.removeEventListener("orientationchange", handleResize);
  //       timeline.kill();
  //     };
  //   }, 100); // Small delay to ensure DOM is ready

  //   // Return cleanup for the outer useEffect
  //   return () => {
  //     clearTimeout(initializationTimeout);
  //   };
  // }, [isLoading]);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    // Calculate initial gap once
    const calculateInitialGap = () => {
      const boxAnimateFourBottomIn = document.querySelector(
        ".boxAnimateFourBottomIn"
      );
      const boxAnimateFourTop = document.querySelector(".boxAnimateFourTop");
      let gap = 0;

      if (boxAnimateFourBottomIn && boxAnimateFourTop) {
        const bottomRight =
          boxAnimateFourBottomIn.getBoundingClientRect().right;
        const topRight = boxAnimateFourTop.getBoundingClientRect().right;
        gap = topRight - bottomRight;
      }

      return gap;
    };

    const initializeAnimation = () => {
      // Ensure elements exist before setting properties
      const swiperBoxes = document.querySelectorAll(".swiperBoxes");
      const swiperNavWrap = document.querySelectorAll(".swiper_nav_wrap");

      gsap.set(".stepWrapFlip", {
        transformStyle: "preserve-3d",
        perspective: 1000
      });

      // Set initial opacity for swiper elements
      if (swiperBoxes.length) {
        swiperBoxes.forEach((el) => gsap.set(el, { opacity: 0 }));
      }
      if (swiperNavWrap.length) {
        swiperNavWrap.forEach((el) => gsap.set(el, { opacity: 0 }));
      }

      gsap.set(".GreeteingsEditWrp,.flipCardSecRtt", {
        overflow: "inherit"
      });
      gsap.set(".greetingsCard", {
        overflow: "hidden"
      });

      gsap.set(".boxanimateSecStep1, .boxanimateSecStep3", {
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden"
      });
      gsap.set(".boxanimateSecStep3", { rotateY: 180 });
    };

    // Add a small delay to ensure DOM is fully loaded
    const initializationTimeout = setTimeout(() => {
      // Calculate gap only once
      const initialGap = calculateInitialGap();
      initializeAnimation();

      const timeline = gsap.timeline({ paused: true });

      timeline
        .to(".stepWrapFlip", {
          duration: 1.2,
          delay: 2,
          rotateY: 180,
          ease: "power2.inOut"
        })
        .to(
          ".boxanimateSecStep1",
          { opacity: 0, duration: 1, ease: "power2.inOut" },
          "-=1"
        )
        .to(
          ".boxanimateSecStep4",
          {
            opacity: 1,
            visibility: "visible",
            duration: 1,
            ease: "power2.inOut"
          },
          "-=0.5"
        )
        .to(".boxanimateSecStep4", {
          clipPath:
            "polygon(36% 0%, 64% 0%, 100% 38%, 100% 70%, 100% 100%, 0 100%, 0% 70%, 0 38%)",
          ease: "power2.inOut",
          duration: 1
        })
        .to(".boxanimateSecStep4", { clipPath: "inherit" })
        .to(
          ".stepWrapFlip",
          {
            opacity: 0,
            duration: 0.3
          },
          "-=1"
        )
        .to(".boxAnimateFourBottomIn", {
          y: 0,
          duration: 1,
          ease: "power2.inOut"
        })
        .to(
          ".boxAnimateFourBtm,.boxAnimateFourTopIn",
          {
            yPercent: 50,
            duration: 1,
            ease: "power2.inOut"
          },
          "-=1"
        )
        .to(
          ".boxAnimateFourTopIn",
          {
            opacity: 0,
            duration: 1,
            ease: "power2.inOut"
          },
          "-=0.4"
        )
        .to(
          ".boxAnimateFourBottomIn",
          {
            x: initialGap, // Use the initial, pre-calculated gap
            duration: 1,
            ease: "power2.inOut"
          },
          "-=0.8"
        )
        .to(
          ".boxAnimateFourBtm,.boxAnimateFourTopIn",
          {
            yPercent: 0,
            duration: 1,
            x: isSmallScreen ? -60 : -120,
            scale: 0.8,
            ease: "power2.inOut"
          },
          "-=0.8"
        )
        .to(
          ".boxanimateSecStep4 .boxFourInner,.boxAnimateFourBottomInBack",
          {
            overflow: "inherit"
          },
          "-=0.8"
        )
        .to(".swiperBoxes", {
          opacity: 1,
          duration: 0.5
        })
        .to(".swiper_nav_wrap", {
          opacity: 1,
          duration: 0.5
        })
        .to(".boxAnimateFourBottomIn", {
          zIndex: 2
        })
        .to(".flipcardBtnWrps", {
          opacity: 1,
          duration: 1
        });

      timeline.play();

      // Handle resize and orientation change
      const handleResize = () => {
        // Re-initialize animation, but preserve opacity
        initializeAnimation();

        const boxAnimateFourBottomIn = document.querySelector(
          ".boxAnimateFourBottomIn"
        );
        if (boxAnimateFourBottomIn) {
          gsap.to(boxAnimateFourBottomIn, {
            x: initialGap, // Always use the initial gap
            ease: "power2.inOut"
          });
        }

        // Ensure swiperBoxes and swiper_nav_wrap remain at opacity 1
        gsap.to(".swiperBoxes", {
          opacity: 1,
          duration: 0.3,
          stagger: 0.5,
          ease: "power2.inOut"
        });

        gsap.to(".swiper_nav_wrap", {
          opacity: 1,
          duration: 0.3
        });
      };

      // Add event listeners for resize and orientation change
      window.addEventListener("resize", handleResize);
      window.addEventListener("orientationchange", handleResize);

      const flipCardButton = document.querySelector(".replaybtnMain");
      const handleReplay = () => {
        timeline.kill();
        initializeAnimation();
        timeline.play(0);
        // timeline.play(0);
      };
      flipCardButton?.addEventListener("click", handleReplay);

      // Cleanup all event listeners and timeout
      return () => {
        clearTimeout(initializationTimeout);
        flipCardButton?.removeEventListener("click", handleReplay);
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("orientationchange", handleResize);
        timeline.kill();
      };
    }, 100); // Small delay to ensure DOM is ready

    // Return cleanup for the outer useEffect
    return () => {
      clearTimeout(initializationTimeout);
    };
  }, [isLoading, isSmallScreen]);

  useEffect(() => {
    if (!isSmallScreen) return;
    const timeout = setTimeout(() => {
      console.log("Delayed: Adding class");
      document.body.classList.add("overflow-hide-body");
    }, 0); // Delay to ensure DOM is ready

    return () => {
      clearTimeout(timeout);
      console.log("Unmount: Removing class");
      document.body.classList.remove("overflow-hide-body");
    };
  }, [isSmallScreen]);

  console.log(
    "allEditorsDataList---------------------------",
    allEditorsDataList,
    userGivenCardDetails
  );

  return (
    <>
      <CustomSeo
        pageName={pageProps?.seo_details.seo_meta_title || ""}
        pageDescription={pageProps?.seo_details.seo_meta_description || ""}
      />
      {/* {!!hostId && ( */}
      <CardFlipSecOnePageStyled>
        {/* <h1>params</h1> */}
        <Box className="greeting_editor_wrap">
          <Box
            className="onlycardWrapper with_padding onlycardWrapper_stack multiEditorsCard"
            sx={{
              ...(background_data
                ? background_data?.color
                  ? { backgroundColor: background_data?.color }
                  : !!background_data?.texture_data &&
                    !!background_data?.texture_data?.texture_image
                  ? {
                      background: `url(${`${process.env.NEXT_APP_BASE_URL}/uploads/texture/${background_data?.texture_data?.texture_image}`}) no-repeat 0 0`,
                      backgroundSize: "cover"
                    }
                  : {}
                : {})
            }}
          >
            {isPending && (
              <Stack spacing={2} className="loaderSaving">
                <CircularProgress size="30px" />
                Saving...
              </Stack>
            )}
            <Box className="greeting_editor_left">
              <CardDesignStyled>
                <Box className="flipCardDesignOtr filInputSec fileCardReplay flipCardDesignOtr_greeting_editor flipCardDesignOtr_greeting_editor_swiper fullwrapper">
                  <Box className="flipCardDesign">
                    <Box className="flipcardBtnWrps cardreplay">
                      <Box className="card_replay_header">
                        <Typography variant="h1" className="card_rep_main_head">
                          A Card For EverInvite
                        </Typography>
                        <Typography>
                          Lorem ipsum dolor sit amet, consectetur adipiscing
                          elit cursus commodo at sit mi sed gravida et imperdiet
                        </Typography>
                        <CountdownTimerHandler
                          targetDate={card_sending_date || ""}
                        />
                      </Box>

                      {/* {isSmallScreen ? (
                        <Stack direction="column" className="btn_stack">
                          <Button className="flipcardBtn " onClick={handleFlip}>
                            <i className="iconflip">
                              <FlipIcon />
                            </i>{" "}
                            Flip Card
                          </Button>
                          <Button className="flipcardBtn replayCard">
                            <i className="iconflip">
                              <PlayIcon />
                            </i>{" "}
                            Replay
                          </Button>
                        </Stack>
                      ) : (
                        ""
                      )} */}
                    </Box>

                    {/* <Box
                      className={
                        isFlipped
                          ? "cardDesignOuter flipsectn flip replaycard replaycard_two"
                          : "cardDesignOuter flipsectn replaycard"
                      }
                    >
                      {isSmallScreen ? (
                        ""
                      ) : (
                        <Stack direction="column" className="btn_stack">
                          <Button className="flipcardBtn " onClick={handleFlip}>
                            <i className="iconflip">
                              <FlipIcon />
                            </i>{" "}
                            Flip Card
                          </Button>
                          <Button className="flipcardBtn replayCard">
                            <i className="iconflip">
                              <PlayIcon />
                            </i>{" "}
                            Replay
                          </Button>
                          {isViewAllButtonShowing && (
                            <Button
                              className="flipcardBtn save_card"
                              onClick={viewAllShowingHandler}
                            >
                              {isViewAllShowing ? "Contribute" : "View all"}
                            </Button>
                          )}
                        </Stack>
                      )}

                      <Box className="frontcardDesign">
                        <Box className="frontWrappHead">
                          <Box className="frontWrappHeadMain">
                            {catagoryName == "Upload Your Own" ? (
                              <FreezedTemplateCardCanvas
                                file={uploadYourOwnFile}
                                fileStyle={file_style}
                              />
                            ) : upload_type == "image" ? (
                              <CustomImagePreviewer
                                src={file || ""}
                                width={2423}
                                height={2600}
                                page="card_template"
                              />
                            ) : (
                              <CustomVideoPreviewer
                                src={file || ""}
                                width={2423}
                                height={2600}
                                page="card_template"
                              />
                            )}
                          </Box>

                          {isSwipperShowing ? (
                            <Box className="front_slider_wrapper">
                              {!!allEditorsDataList &&
                                allEditorsDataList?.length > 1 && (
                                  <Stack className="swiper_nav_wrap">
                                    <Button
                                      className="swiper_nav prev"
                                      onClick={swipperPrevHandler}
                                    >
                                      <i>
                                        <ArrowPrevIcon />
                                      </i>
                                      <span>Prev</span>
                                    </Button>
                                    <Button
                                      className="swiper_nav next"
                                      onClick={swipperNextHandler}
                                    >
                                      <span>Next</span>
                                      <i>
                                        <ArrowNextIcon />
                                      </i>
                                    </Button>
                                  </Stack>
                                )}

                              <Swiper
                                effect="cards"
                                grabCursor
                                modules={[EffectCards, Navigation]}
                                className="mySwiper"
                                navigation
                                breakpoints={{
                                  320: {
                                    width: 320,
                                    slidesPerView: 1
                                  },
                                  768: {
                                    width: 768,
                                    slidesPerView: 1 // Ensure only 1 slide is visible on medium screens
                                  },
                                  1024: {
                                    slidesPerView: 1 // Ensure only 1 slide is visible on large screens
                                  }
                                }}
                                allowTouchMove={false}
                                onSwiper={(swiper) =>
                                  (swiperRef.current = swiper)
                                }
                                onSlideChange={(swiper) => {
                                  getCurrentData(swiper.activeIndex);
                                }}
                              >
                                {!!allEditorsDataList &&
                                  allEditorsDataList?.map(
                                    (_editorData: any, index: number) => {
                                      const {
                                        message,
                                        message_style,
                                        sticker_img,
                                        image,
                                        signature,
                                        text_color
                                      } = _editorData || {};
                                      return (
                                        <SwiperSlide>
                                          <Box className="backWrappHeadMain">
                                            <Box className="customisedMsgWrapr">
                                              <Box className="customisedBackTxt customisedBackTxt_large customisedBackTxt_medium customisedBackTxt_medium_two">
                                                <Typography
                                                  variant="body1"
                                                  sx={{
                                                    fontFamily: message_style,
                                                    transition:
                                                      "font-family 0.3s ease",
                                                    ...(text_color
                                                      ? {
                                                          color: `${text_color} !important`
                                                        }
                                                      : {})
                                                  }}
                                                >
                                                  {message}
                                                </Typography>
                                              </Box>
                                            </Box>
                                            <Stack
                                              direction="row"
                                              className="custom_uploads_wrapper"
                                              flexWrap="wrap"
                                              justifyContent="space-between"
                                            >
                                              <Box className="upload_div full textarea_wrap textarea_wrap_small">
                                                <Box className="inner_textarea">
                                                  <Typography
                                                    sx={{
                                                      ...(!!signature
                                                        ? {
                                                            fontFamily:
                                                              "Great Vibes"
                                                          }
                                                        : {})
                                                    }}
                                                  >
                                                    {signature ||
                                                      "Add Signature"}
                                                  </Typography>
                                                </Box>
                                              </Box>
                                            </Stack>
                                          </Box>
                                        </SwiperSlide>
                                      );
                                    }
                                  )}
                              </Swiper>
                            </Box>
                          ) : (
                            <Box className="backWrappHeadMain">
                              <Box className="customisedMsgWrapr">
                                <Box className="customisedBackTxt customisedBackTxt_large customisedBackTxt_medium">
                                  <Typography
                                    variant="body1"
                                    sx={{
                                      ...(userGivenCardDetails?.message_style
                                        ? {
                                            fontFamily:
                                              userGivenCardDetails?.message_style,
                                            transition: "font-family 0.3s ease"
                                          }
                                        : {}),
                                      ...(userGivenCardDetails?.text_color
                                        ? {
                                            color: `${userGivenCardDetails?.text_color} !important`
                                          }
                                        : {})
                                    }}
                                  >
                                    {userGivenCardDetails?.message ||
                                      "Please add message."}
                                  </Typography>
                                </Box>
                              </Box>
                              <Stack
                                direction="row"
                                className="custom_uploads_wrapper"
                                flexWrap="wrap"
                                justifyContent="space-between"
                              >
                                <Box className="upload_div full textarea_wrap textarea_wrap_small">
                                  <Box className="inner_textarea">
                                    <Typography
                                      sx={{
                                        ...(!!userGivenCardDetails?.signature
                                          ? { fontFamily: "Great Vibes" }
                                          : {})
                                      }}
                                    >
                                      {userGivenCardDetails?.signature ||
                                        "Add Signature"}
                                    </Typography>
                                  </Box>
                                </Box>
                              </Stack>
                            </Box>
                          )}
                        </Box>
                      </Box>

                      <Box className="backcardDesign">
                        <img
                          src={`${
                            `${process.env.NEXT_APP_BASE_URL}/uploads/envelope/${envelope_image}` ||
                            ""
                          }`}
                          width={2403}
                          height={2484}
                          alt="no image"
                        />
                        <img
                          className="custom_cardBack"
                          src={`${
                            `${process.env.NEXT_APP_BASE_URL}/uploads/liner/${liner_image}` ||
                            ""
                          }`}
                          alt=""
                          width={1521}
                          height={1604}
                        />
                      </Box>
                    </Box> */}

                    <GreetingsWrapStyled>
                      <Box className="greetingOuterSec">
                        <GreetingsEditorStyled>
                          <Box
                            className="GreeteingsEditWrp nopddngMbl"
                            // sx={{
                            //   ...(!!background_data?.color
                            //     ? background_data?.color?.includes("#")
                            //       ? { backgroundColor: background_data?.color }
                            //       : {
                            //           background: `url(${
                            //             process.env.NEXT_APP_BASE_URL +
                            //             "/uploads/texture/" +
                            //             background_data?.color
                            //           }) no-repeat 0 0`,
                            //           backgroundSize: "cover"
                            //         }
                            //     : {})
                            // }}
                          >
                            <Box className="flipCardSec empty full grettingsfirst">
                              <Box className="flipCardSecRtt">
                                <Box className="flipCardSecRttInr">
                                  <CardDesignStyled>
                                    <CardAnimStyled>
                                      <Box
                                        className="flipCardDesignOtr"
                                        sx={{ textAlign: "center" }}
                                      >
                                        <Box className="flipCardDesign singlepg new">
                                          <Box className="flipcardBtnWrps npgapRt replaybtn">
                                            {/* <Button
                                              className="btnsecCardInnr flipcardBtn"
                                              onClick={handleFlip}
                                            >
                                              <i className="iconflip">
                                                <FlipIcon />
                                              </i>{" "}
                                              Flip Card
                                            </Button> */}
                                            <Button
                                              className="btnsecCardInnr replaybtnMain flipcardBtn"
                                              onClick={() =>
                                                swiperRef.current &&
                                                swiperRef.current?.slideTo(0)
                                              }
                                            >
                                              <i className="iconflip">
                                                <PlayIcon />
                                              </i>{" "}
                                              Replay
                                            </Button>
                                            {isViewAllButtonShowing && (
                                              <Button
                                                className="btnsecCardInnr flipcardBtn save_card"
                                                onClick={viewAllShowingHandler}
                                              >
                                                {isViewAllShowing
                                                  ? "Contribute"
                                                  : "View all"}
                                              </Button>
                                            )}
                                          </Box>
                                          <Box className="boxanimateSec">
                                            <Box className="boxanimateSecOtr">
                                              <Box className="boxanimateSecStep2">
                                                {!!envelope_image && (
                                                  <CustomImagePreviewer
                                                    className="custom_cardFrontsc"
                                                    src={envelope_image || ""}
                                                    width={2403}
                                                    height={2484}
                                                    page="card_envelope"
                                                    alt="no image envelope"
                                                  />
                                                )}
                                              </Box>
                                              <Box className="stepWrapFlip">
                                                <Box className="boxanimateSecStep1 stepperBannerCmn">
                                                  <Box className="boxCanvasSc">
                                                    <Box className="boxCanvasScInner">
                                                      <CanvasCompStyled className="canvasEaselStyld">
                                                        <Box
                                                          className="canvas_easel"
                                                          sx={{
                                                            backgroundColor:
                                                              envelope_color ||
                                                              ""
                                                          }}
                                                        >
                                                          {stickerPosition?.length >
                                                            0 && (
                                                            <FreezedEnvelopeFront
                                                              _stickerPosistion={
                                                                stickerPosition
                                                              }
                                                              _envelopeColor={
                                                                envelope_color
                                                              }
                                                            />
                                                          )}
                                                        </Box>
                                                      </CanvasCompStyled>

                                                      {!!stamp_image && (
                                                        <Box className="cab_sub_box stampsc">
                                                          <img
                                                            src={`${`${process.env.NEXT_APP_BASE_URL}/uploads/stamp/${stamp_image}`}`}
                                                            alt=""
                                                            width={82}
                                                            height={52}
                                                          />
                                                        </Box>
                                                      )}
                                                    </Box>
                                                  </Box>
                                                </Box>

                                                <Box className="boxanimateSecStep3">
                                                  {!!image && (
                                                    <CustomImagePreviewer
                                                      className="custom_cardFrontsc seal_image"
                                                      src={image || ""}
                                                      width={2403}
                                                      height={2484}
                                                      page="card_seal"
                                                      alt="no image envelope"
                                                    />
                                                  )}
                                                  <Box className="boxStepthreeTop">
                                                    {!!envelope_image && (
                                                      <CustomImagePreviewer
                                                        className="custom_cardFrontsc"
                                                        src={
                                                          envelope_image || ""
                                                        }
                                                        width={2403}
                                                        height={2484}
                                                        page="card_envelope"
                                                        alt="no image envelope"
                                                      />
                                                    )}
                                                  </Box>
                                                  <Box className="boxStepthreeBtm">
                                                    {!!envelope_image && (
                                                      <CustomImagePreviewer
                                                        className="custom_cardFrontsc"
                                                        src={
                                                          envelope_image || ""
                                                        }
                                                        width={2403}
                                                        height={2484}
                                                        page="card_envelope"
                                                        alt="no image envelope"
                                                      />
                                                    )}
                                                  </Box>
                                                </Box>
                                              </Box>
                                              <Box className="boxanimateSecStep4">
                                                <Box className="boxAnimateFourTop boxFourInner">
                                                  <Box className="boxAnimateFourTopIn">
                                                    {!!envelope_image && (
                                                      <CustomImagePreviewer
                                                        className="custom_cardFrontsc"
                                                        src={
                                                          envelope_image || ""
                                                        }
                                                        width={2403}
                                                        height={2484}
                                                        page="card_envelope"
                                                        alt="no image envelope"
                                                      />
                                                    )}
                                                  </Box>
                                                  <Box className="boxAnimateFourBottomIn">
                                                    <Box
                                                      className={
                                                        isFlipped
                                                          ? "boxAnimateFourBottomInMain flipped"
                                                          : "boxAnimateFourBottomInMain flipped"
                                                      }
                                                    >
                                                      <Box className="boxAnimateFourBottomInFront">
                                                        {/* {upload_your_own_data ? (
                                                <FreezedTemplateCardCanvas
                                                  file={
                                                    upload_your_own_data?.file ||
                                                    ""
                                                  }
                                                  fileStyle={
                                                    upload_your_own_data?.file_style ||
                                                    ""
                                                  }
                                                />
                                              ) : template_data ? (
                                                template_data?.upload_type ==
                                                "image" ? (
                                                  <CustomImagePreviewer
                                                    src={
                                                      template_data?.file || ""
                                                    }
                                                    width={2423}
                                                    height={2600}
                                                    page="card_template"
                                                  />
                                                ) : (
                                                  <CustomVideoPreviewer
                                                    src={
                                                      template_data?.file || ""
                                                    }
                                                    width={2423}
                                                    height={2600}
                                                    page="card_template"
                                                  />
                                                )
                                              ) : null} */}
                                                        {catagoryName ==
                                                        "Upload Your Own" ? (
                                                          <FreezedCardCanvas
                                                            file={
                                                              uploadYourOwnFile
                                                            }
                                                            fileStyle={
                                                              file_style
                                                            }
                                                          />
                                                        ) : upload_type ==
                                                          "image" ? (
                                                          <CustomImagePreviewer
                                                            src={file || ""}
                                                            width={2423}
                                                            height={2600}
                                                            page="card_template"
                                                          />
                                                        ) : (
                                                          <CustomVideoPreviewer
                                                            src={file || ""}
                                                            width={2423}
                                                            height={2600}
                                                            page="card_template"
                                                            className="backWrappHeadMainAllPs"
                                                          />
                                                        )}
                                                      </Box>
                                                      <Box className="boxAnimateFourBottomInBack swiperSc">
                                                        {/* <Box className="customisedBackTxt">
                                                <Typography
                                                  variant="body1"
                                                  sx={{
                                                    fontFamily:
                                                      userGivenTextStyle,
                                                    transition:
                                                      "font-family 0.3s ease",
                                                    ...(recipient_data?.text_color
                                                      ? {
                                                          color: `${recipient_data?.text_color} !important`
                                                        }
                                                      : {})
                                                  }}
                                                >
                                                  {recipient_data?.message ||
                                                    ""}
                                                </Typography>
                                              </Box> */}
                                                        {isSwipperShowing ? (
                                                          <Box className="front_slider_wrapper">
                                                            {!!allEditorsDataList &&
                                                              allEditorsDataList?.length >
                                                                0 && (
                                                                <Stack className="swiper_nav_wrap">
                                                                  <Button
                                                                    className="swiper_nav prev"
                                                                    onClick={
                                                                      swipperPrevHandler
                                                                    }
                                                                  >
                                                                    <i>
                                                                      <ArrowPrevIcon />
                                                                    </i>
                                                                    <span>
                                                                      Prev
                                                                    </span>
                                                                  </Button>
                                                                  <Button
                                                                    className="swiper_nav next"
                                                                    onClick={
                                                                      swipperNextHandler
                                                                    }
                                                                  >
                                                                    <span>
                                                                      Next
                                                                    </span>
                                                                    <i>
                                                                      <ArrowNextIcon />
                                                                    </i>
                                                                  </Button>
                                                                </Stack>
                                                              )}

                                                            <Swiper
                                                              effect="cards"
                                                              grabCursor
                                                              modules={[
                                                                EffectCards,
                                                                Navigation
                                                              ]}
                                                              className="mySwiper"
                                                              navigation
                                                              breakpoints={{
                                                                320: {
                                                                  width: 320,
                                                                  slidesPerView: 1
                                                                },
                                                                768: {
                                                                  width: 768,
                                                                  slidesPerView: 1 // Ensure only 1 slide is visible on medium screens
                                                                },
                                                                1024: {
                                                                  slidesPerView: 1 // Ensure only 1 slide is visible on large screens
                                                                }
                                                              }}
                                                              allowTouchMove={
                                                                false
                                                              }
                                                              onSwiper={(
                                                                swiper
                                                              ) =>
                                                                (swiperRef.current =
                                                                  swiper)
                                                              }
                                                              onSlideChange={(
                                                                swiper
                                                              ) => {
                                                                getCurrentData(
                                                                  swiper.activeIndex
                                                                );
                                                              }}
                                                            >
                                                              <SwiperSlide>
                                                                <Box className="backWrappHeadMainImage">
                                                                  {catagoryName ==
                                                                  "Upload Your Own" ? (
                                                                    <FreezedCardCanvas
                                                                      file={
                                                                        uploadYourOwnFile
                                                                      }
                                                                      fileStyle={
                                                                        file_style
                                                                      }
                                                                    />
                                                                  ) : upload_type ==
                                                                    "image" ? (
                                                                    <CustomImagePreviewer
                                                                      src={
                                                                        file ||
                                                                        ""
                                                                      }
                                                                      width={
                                                                        2423
                                                                      }
                                                                      height={
                                                                        2600
                                                                      }
                                                                      page="card_template"
                                                                    />
                                                                  ) : (
                                                                    <CustomVideoPreviewer
                                                                      src={
                                                                        file ||
                                                                        ""
                                                                      }
                                                                      width={
                                                                        2423
                                                                      }
                                                                      height={
                                                                        2600
                                                                      }
                                                                      page="card_template"
                                                                      className="backWrappHeadMainAllPs"
                                                                    />
                                                                  )}
                                                                </Box>
                                                              </SwiperSlide>
                                                              {!!allEditorsDataList &&
                                                                allEditorsDataList?.map(
                                                                  (
                                                                    _editorData: any,
                                                                    index: number
                                                                  ) => {
                                                                    const {
                                                                      message,
                                                                      message_style,
                                                                      sticker_img,
                                                                      image,
                                                                      signature,
                                                                      text_color
                                                                    } =
                                                                      _editorData ||
                                                                      {};
                                                                    return (
                                                                      <SwiperSlide className="swiperBoxes">
                                                                        <Box className="backWrappHeadMain">
                                                                          <Box className="customisedMsgWrapr">
                                                                            <Box className="customisedBackTxt customisedBackTxt_large customisedBackTxt_medium customisedBackTxt_medium_two">
                                                                              <pre>
                                                                                <Typography
                                                                                  variant="body1"
                                                                                  sx={{
                                                                                    fontFamily:
                                                                                      message_style,
                                                                                    transition:
                                                                                      "font-family 0.3s ease",
                                                                                    ...(text_color
                                                                                      ? {
                                                                                          color: `${text_color} !important`
                                                                                        }
                                                                                      : {})
                                                                                  }}
                                                                                >
                                                                                  {
                                                                                    message
                                                                                  }
                                                                                </Typography>
                                                                              </pre>
                                                                            </Box>
                                                                          </Box>
                                                                          <Stack
                                                                            direction="row"
                                                                            className="custom_uploads_wrapper"
                                                                            flexWrap="wrap"
                                                                            justifyContent="space-between"
                                                                          >
                                                                            <Box className="upload_div full textarea_wrap textarea_wrap_small">
                                                                              <Box className="inner_textarea">
                                                                                <Typography
                                                                                  sx={{
                                                                                    ...(!!signature
                                                                                      ? {
                                                                                          fontFamily:
                                                                                            "Great Vibes"
                                                                                        }
                                                                                      : {})
                                                                                  }}
                                                                                >
                                                                                  {signature ||
                                                                                    "Add Signature"}
                                                                                </Typography>
                                                                              </Box>
                                                                            </Box>
                                                                          </Stack>
                                                                        </Box>
                                                                      </SwiperSlide>
                                                                    );
                                                                  }
                                                                )}
                                                            </Swiper>
                                                          </Box>
                                                        ) : (
                                                          <Box className="backWrappHeadMain">
                                                            <Box className="customisedMsgWrapr">
                                                              <Box className="customisedBackTxt customisedBackTxt_large customisedBackTxt_medium">
                                                                <Typography
                                                                  variant="body1"
                                                                  sx={{
                                                                    ...(userGivenCardDetails?.message_style
                                                                      ? {
                                                                          fontFamily:
                                                                            userGivenCardDetails?.message_style,
                                                                          transition:
                                                                            "font-family 0.3s ease"
                                                                        }
                                                                      : {}),
                                                                    ...(userGivenCardDetails?.text_color
                                                                      ? {
                                                                          color: `${userGivenCardDetails?.text_color} !important`
                                                                        }
                                                                      : {})
                                                                  }}
                                                                >
                                                                  {userGivenCardDetails?.message ||
                                                                    "Please add message."}
                                                                </Typography>
                                                              </Box>
                                                            </Box>
                                                            <Stack
                                                              direction="row"
                                                              className="custom_uploads_wrapper"
                                                              flexWrap="wrap"
                                                              justifyContent="space-between"
                                                            >
                                                              <Box className="upload_div full textarea_wrap textarea_wrap_small">
                                                                <Box className="inner_textarea">
                                                                  <Typography
                                                                    sx={{
                                                                      ...(!!userGivenCardDetails?.signature
                                                                        ? {
                                                                            fontFamily:
                                                                              "Great Vibes"
                                                                          }
                                                                        : {})
                                                                    }}
                                                                  >
                                                                    {userGivenCardDetails?.signature ||
                                                                      "Add Signature"}
                                                                  </Typography>
                                                                </Box>
                                                              </Box>
                                                            </Stack>
                                                          </Box>
                                                        )}
                                                      </Box>
                                                    </Box>
                                                  </Box>
                                                </Box>
                                                <Box className="boxAnimateFourBtm boxFourInner">
                                                  {!!envelope_image && (
                                                    <CustomImagePreviewer
                                                      className="custom_cardFrontsc"
                                                      src={envelope_image || ""}
                                                      width={2403}
                                                      height={2484}
                                                      page="card_envelope"
                                                      alt="no image envelope"
                                                    />
                                                  )}
                                                  {!!liner_image && (
                                                    <CustomImagePreviewer
                                                      className="animateFourLayer"
                                                      src={liner_image || ""}
                                                      width={2000}
                                                      height={2000}
                                                      page="card_liner"
                                                      alt="no image envelope"
                                                    />
                                                  )}
                                                </Box>
                                              </Box>
                                            </Box>
                                          </Box>
                                        </Box>
                                      </Box>
                                    </CardAnimStyled>
                                  </CardDesignStyled>
                                </Box>
                              </Box>
                            </Box>
                          </Box>
                        </GreetingsEditorStyled>
                      </Box>
                    </GreetingsWrapStyled>
                  </Box>
                </Box>
              </CardDesignStyled>
            </Box>

            {isToolbarShowing && (
              <GroupGreetingsSidebarWrapper
                className="greeting_rightt_wrapper"
                direction="row"
                flexWrap="wrap"
              >
                <Box className="RttPartWrap RttPartWrapInvitation ">
                  <Box className="mainBox_wrapper">
                    <Box
                      className={
                        cardOpen
                          ? "mainBoxWrpIn giftoverflowcmn active"
                          : "mainBoxWrpIn giftoverflowcmn"
                      }
                    >
                      <Box className="topSenderBox">
                        <Box className="con-box">
                          <Typography variant="body1">Sent To</Typography>
                          <List disablePadding>
                            {allRecipientNames?.map((_name: string) => (
                              <ListItem disablePadding>{_name}</ListItem>
                            ))}
                          </List>
                        </Box>
                        <Box className="con-box">
                          <Box className="form_group">
                            <Typography variant="body1" className="btmgapSec">
                              Font style
                            </Typography>
                            <Box className="input_single select_single select_singleNewstyl">
                              <CustomSelect
                                initialValue={
                                  userGivenCardDetails?.message_style ||
                                  "Select your font"
                                }
                                MenuProps={{
                                  classes: { paper: "custom-menu-paper" } // Add custom class
                                }}
                              >
                                {fontsList?.map((_fonts) => (
                                  <MenuItem
                                    value={_fonts}
                                    onClick={
                                      () =>
                                        handleUserGivenData(
                                          "message_style",
                                          _fonts
                                        )
                                      // handleFontChangeForGlobalMsg(_fonts)
                                    }
                                    sx={{
                                      fontFamily: _fonts,
                                      transition: "font-family 0.3s ease"
                                    }}
                                  >
                                    {_fonts}
                                  </MenuItem>
                                ))}
                              </CustomSelect>
                            </Box>
                          </Box>
                        </Box>
                      </Box>

                      <Box className="topSenderBox">
                        <MessageDetailsBox>
                          <Box className="wrapper_innerInfo">
                            <InputLabel>Add Message</InputLabel>
                            <InputFieldCommon
                              value={userGivenCardDetails?.message}
                              multiline
                              placeholder="Add your message here..."
                              onChange={(e) =>
                                handleUserGivenData("message", e.target.value)
                              }
                            />
                          </Box>
                        </MessageDetailsBox>
                      </Box>

                      <Box className="topSenderBox">
                        <AddMessagesWrapper>
                          <MessageDetailsBox>
                            <Stack
                              className="top_label"
                              direction="row"
                              alignItems="center"
                              justifyContent="space-between"
                            >
                              <Typography className="label_text">
                                Text color
                              </Typography>
                            </Stack>
                            <Box className="input_single text_color_single">
                              <Stack
                                className="text_color_input_div"
                                direction="row"
                                alignItems="center"
                                spacing={2}
                              >
                                <Color_picker
                                  defaultValue={
                                    userGivenCardDetails?.text_color || ""
                                  }
                                  getUserGivenColor={(_color: any) =>
                                    handleUserGivenData("text_color", _color)
                                  }
                                />
                              </Stack>
                              <List className="color_pallete" disablePadding>
                                {solidColors.map((item: any, index: number) => (
                                  <ListItem disablePadding>
                                    <Button
                                      className={
                                        userGivenCardDetails?.text_color ===
                                        item.code
                                          ? "active"
                                          : ""
                                      }
                                      sx={{
                                        backgroundColor: item.color,
                                        "&: hover": {
                                          backgroundColor: item.color
                                        }
                                      }}
                                      onClick={() =>
                                        handleUserGivenData(
                                          "text_color",
                                          item.code
                                        )
                                      }
                                    />
                                  </ListItem>
                                ))}
                              </List>
                            </Box>
                          </MessageDetailsBox>
                        </AddMessagesWrapper>
                      </Box>
                      <Box className="topSenderBox">
                        <MessageDetailsBox>
                          <Box className="wrapper_innerInfo">
                            <InputLabel>Add Signature</InputLabel>
                            <Box className="upload_div full textarea_wrap">
                              <Box className="inner_textarea">
                                <Box className="textarea_div">
                                  <textarea
                                    value={userGivenCardDetails?.signature}
                                    style={{
                                      ...(!!userGivenCardDetails?.signature
                                        ? { fontFamily: "Great Vibes" }
                                        : {})
                                    }}
                                    name=""
                                    id=""
                                    placeholder="Add Signature"
                                    onChange={(e: any) =>
                                      handleUserGivenData(
                                        "signature",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Box>
                              </Box>
                            </Box>
                          </Box>
                        </MessageDetailsBox>
                      </Box>
                    </Box>

                    <Box className="cmn_flowBtms btmBoxBtn cmnpaddingFooter">
                      <Stack
                        direction="row"
                        justifyContent="flex-end"
                        className="btnbox_stack"
                        spacing={2}
                      >
                        <Button
                          className="contained-btn toggle_btn"
                          onClick={togtgleCardOpen}
                        >
                          {cardOpen ? "Close" : "Open"} Toolbar
                        </Button>
                        {!isSaveButtonDisable && (
                          <Button
                            disabled={isSaveButtonDisable}
                            className="contained-btn"
                            onClick={handleSaveUserGivenResponse}
                          >
                            Save
                          </Button>
                        )}
                      </Stack>
                    </Box>
                  </Box>
                </Box>
              </GroupGreetingsSidebarWrapper>
            )}
          </Box>
        </Box>
      </CardFlipSecOnePageStyled>

      {/* )} */}
      {/* USER LOGIN */}
      <MuiModalWrapper
        open={isLoginModalOpen}
        onClose={closeLoginModal}
        noHeader
        className="cmnModalStyled greetingsSendModal"
      >
        <BtoBModalWrap className="greetingSent top">
          <Box className="greetingsSentTxt">
            <Typography variant="h2" className="greetingsSentHead">
              Login to contribute
            </Typography>
            <Typography className="greetingsSentPara">
              Please log in to your account to contribute the greetings card and
              provide your response. Logging in ensures we can record your
              consent and keep you updated about the event.
            </Typography>
          </Box>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="center"
            // spacing="10px"
            className="Btn_Stack"
            flexWrap="wrap"
          >
            <CustomButtonPrimary
              color="primary"
              variant="contained"
              className="sing_in_butt"
              fullWidth
              onClick={redirectionalHandler}
            >
              Login
            </CustomButtonPrimary>
            <CustomButtonPrimary
              color="primary"
              variant="outlined"
              className="sing_in_butt"
              fullWidth
              onClick={closeLoginModal}
            >
              Cancel
            </CustomButtonPrimary>
          </Stack>
        </BtoBModalWrap>
      </MuiModalWrapper>
    </>
  );
};

export default GroupGreetingEditorPage;

export const CountdownTimerHandler = ({
  targetDate
}: {
  targetDate: string;
}) => {
  const [timeLeft, setTimeLeft] = useState<string>("");

  useEffect(() => {
    const calculateTimeLeft = () => {
      if (!moment(targetDate).isValid()) {
        setTimeLeft("");
        return;
      }

      const systemTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const target = moment.tz(targetDate, systemTimezone);
      const now = moment.tz(systemTimezone);
      const diffInSeconds = target.diff(now, "seconds");

      if (diffInSeconds <= 0) {
        setTimeLeft("sent");
        return;
      }

      const days = Math.floor(diffInSeconds / (24 * 60 * 60));
      const hours = Math.floor((diffInSeconds % (24 * 60 * 60)) / (60 * 60));
      const minutes = Math.floor((diffInSeconds % (60 * 60)) / 60);
      const seconds = diffInSeconds % 60;

      // Format the time as "8 Days, 15 Hours, 30 Minutes, 45 Seconds"
      const formattedTime = [
        days > 0 ? `${days} Day${days !== 1 ? "s" : ""}` : "",
        hours > 0 ? `${hours} Hour${hours !== 1 ? "s" : ""}` : "",
        minutes > 0 ? `${minutes} Minute${minutes !== 1 ? "s" : ""}` : "",
        seconds > 0 ? `${seconds} Second${seconds !== 1 ? "s" : ""}` : ""
      ]
        .filter(Boolean)
        .join(", ");

      setTimeLeft(formattedTime);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    !!timeLeft && (
      <Stack className="card_replay_time" direction="row" alignItems="center">
        <i>
          <ClockIcon />
        </i>
        <Typography variant="body1">{timeLeft}</Typography>
      </Stack>
    )
  );
};

export const getServerSideProps = async (
  context: GetServerSidePropsContext
) => {
  try {
    const { query, resolvedUrl }: any = context;
    let [template_id, card_envelope_id, host_id] = query?.params;

    // recipientGetsGreetingsCard
    const response = await getGroupGreetingsCardDetails(
      template_id || "",
      card_envelope_id || "",
      1,
      10,
      host_id || ""
    );

    console.log("slug------------------------", {
      template_id,
      card_envelope_id,
      host_id
    });

    const { title, description, thumbnail_image } = response?.data?.data || {};

    return {
      props: {
        data: {
          seo_details: {
            seo_canonical_url: `${process.env.NEXT_APP_BASE_URL}${resolvedUrl}`,
            seo_meta_description: description || "",
            seo_meta_keyword: title || "",
            seo_meta_title: title || "",
            seo_og_description: description || "",
            seo_og_graph_image: `${
              process.env.NEXT_APP_BASE_URL
            }/uploads/card_template/${thumbnail_image || ""}`,
            seo_og_title: title || "",
            seo_page_name: title || "",
            seo_page_url: `${process.env.NEXT_APP_BASE_URL}${resolvedUrl}`
          }
        }
      }
    };
  } catch (error) {
    console.log(error);

    return {
      props: {
        data: null,
        error: "Failed to load about us."
      }
    };
  }
};
