import CopyBtn from "@/components/CopyBtn/CopyBtn";
import { usePostB2BCollaboration } from "@/hooks/react-query/react-hooks/landingPage.hook";
import assest from "@/json/assest";
import { BtoBModalWrap } from "@/styles/layout/ModalWrapper";
import { primaryColors } from "@/themes/_muiPalette";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import BuildINg from "@/ui/Icons/BuildINg";
import FacebookIcon from "@/ui/Icons/FacebookIcon";
import InstaIcon from "@/ui/Icons/InstaIcon";
import Location from "@/ui/Icons/Location";
import MailIcon from "@/ui/Icons/MailIcon";
import SuccessFullyTickIcon from "@/ui/Icons/SuccessFullyTickIcon";
import TwitterIcon from "@/ui/Icons/TwitterIcon";
import MuiModalWrapper from "@/ui/Modal/MuiModalWrapper";
import styled from "@emotion/styled";
import { Phone } from "@mui/icons-material";
import { Grid, List, ListItem, Stack, Typography } from "@mui/material";
import Container from "@mui/material/Container";
import { Box } from "@mui/system";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import validationText from "@/json/messages/validationText";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import BtnLoader from "@/components/BtnLoader/BtnLoader";

const FooterWrap = styled(Box)`
  background: ${primaryColors.color002626};
  position: relative;
  z-index: 1;
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    background-image: url(${assest.Gridimg});
    opacity: 0.09;
    /* background: linear-gradient(
      180deg,
      rgba(0, 38, 38, 0) 22.26%,
      #002626 110.68%
    ); */
    z-index: -2;
    width: 100%;
    height: 100%;
  }
  .img1 {
    position: absolute;
    z-index: -1;
    top: 15%;
    left: 24%;
  }

  .img2 {
    position: absolute;
    z-index: -1;
    top: 14%;
    right: 11%;
  }
  .img3 {
    position: absolute;
    right: 6%;
    bottom: 10%;
    z-index: -1;
  }
  .img4 {
    position: absolute;
    z-index: -1;
    left: 11%;
    bottom: 36%;
  }
  .img5 {
    position: absolute;
    bottom: 10%;
    left: 3%;
    z-index: -1;
  }
  .img6 {
    position: absolute;
    bottom: 8%;
    left: 9%;
  }
  .img7 {
    position: absolute;
    right: 21%;
    bottom: 28%;
    z-index: -1;
  }
  .ftr-wrapper {
    .ftrTop {
      padding: 37px 0;
      border-bottom: 1px solid #163b3b;
      @media (max-width: 899px) {
        padding: 30px 0;
      }
      .ftrLogo {
        text-align: center;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 15px;
      }
      .ftr-list {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 30px;

        @media (max-width: 599px) {
          flex-wrap: wrap;
          margin-bottom: 20px;
        }
        li {
          width: auto;
          padding-right: 56px;

          @media (max-width: 1199px) {
            padding-right: 30px;
          }
          @media (max-width: 899px) {
            padding-right: 20px;
          }

          @media (max-width: 599px) {
            margin-bottom: 10px;
          }
          &:last-child {
            padding-right: 0;
          }
          a {
            display: inline-block;
            color: ${primaryColors.white};
            &:hover,
            &.active {
              color: ${primaryColors.color00ECE6};
            }
          }
        }
      }
      .ftrIconPart {
        display: flex;
        align-items: center;
        justify-content: center;

        @media (max-width: 599px) {
          flex-wrap: wrap;
        }
        .ftrIcons {
          display: flex;
          align-items: center;

          @media (max-width: 599px) {
            width: 100%;
            justify-content: center;
            margin-bottom: 16px;
          }
          li {
            padding-right: 26px;

            @media (max-width: 599px) {
              padding-right: 20px;
              width: auto;
            }
            &:last-child {
              padding-right: 0;
            }
            a {
              svg {
                transition: all 0.6s ease-in-out 0s;
                &:hover {
                  transform: rotate(360deg);
                }
              }
            }
          }
        }
        .ftrBtn {
          margin-left: 24px;
          min-height: 35px;
          padding: 10px 30px;
          min-width: 183px;
          &:hover {
            background-color: ${primaryColors.white} !important;
            color: ${primaryColors.color00ECE6};
          }
        }
      }
    }
    .copy {
      text-align: center;
      color: ${primaryColors.white};
      font-size: 16px;
      font-weight: 300;
      padding: 24px 0;

      @media (max-width: 599px) {
        padding: 12px 0;
        font-size: 14px;
      }
      a {
        color: ${primaryColors.white};
        &:hover {
          color: ${primaryColors.color00ECE6};
        }
      }
    }
  }
`;

// const navItems = [
//   {
//     name: "home",
//     route: "/"
//   },
//   {
//     name: "About",
//     route: "/about"
//   },
//   {
//     name: "Products",
//     route: "/products"
//   },
//   {
//     name: "Package",
//     route: "/package"
//   },
//   {
//     name: "Contact",
//     route: "/contact"
//   }
// ];

type Inputs = {
  //   email: string;
  company_name: string;
  email: string;
  number: string;
  address: string;
};
// <------------------ CONTACT US VALIDATION SCHEMA ------------------>
const validationSchema = yup.object().shape({
  email: yup
    .string()
    .email(validationText.error.email_format)
    .required(validationText.error.enter_email),
  company_name: yup.string().trim().required(validationText.error.company_name),
  number: yup.string().required(validationText.error.phone),
  address: yup.string().required(validationText.error.address)
});

const Footer = () => {
  const navItems = [
    {
      name: "About us",
      route: "/about-us"
    },
    {
      name: "Privacy policy",
      route: "/privacy-policy"
    },
    {
      name: "Terms and conditions",
      route: "/terms-and-conditions"
    },
    {
      name: "FAQs",
      route: "/faq"
    },
    {
      name: "Contact us",
      route: "/contact-us"
    }
  ];
  const [open, setOpen] = useState(false);
  const [trakingId, setTrakingId] = useState(false);
  const [opentwo, setOpentwo] = useState(false);
  const [{ ticketNo, shortLink }, setB2bCollaborationDetails] = useState({
    ticketNo: "",
    shortLink: ""
  });

  const { mutate: b2bCollaboration, isPending } = usePostB2BCollaboration();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<Inputs>({
    resolver: yupResolver(validationSchema)
  });
  const handleOpen = () => {
    setOpen(!open);
  };

  const handleClose = () => {
    setOpen(false);
  };
  const handelTrakingIdOpen = () => {
    setTrakingId(true);
  };

  const handelTrakingIdClose = () => {
    setTrakingId(false);
  };

  const handleTrackOpenCustom = () => {
    handelTrakingIdOpen();
    handleClose();
  };

  const handleTrackCloseCustom = () => {
    handelTrakingIdClose();
    handleOpen();
    reset();
  };
  const handleOpenTwo = () => {
    setOpentwo(!opentwo);
  };
  const handleCloseTwo = () => {
    setOpentwo(false);
  };

  const onB2BCollaborationFormSubmit = (data: Inputs) => {
    // console.log("onContactUsFormSubmit", data);
    const { company_name, email, number, address } = data || {};
    const payload = {
      name: company_name,
      email,
      phone: number,
      address
    };
    b2bCollaboration(payload, {
      onSuccess: (response) => {
        reset();
        const { data, message } = response?.data || {};
        const { trackingId, uniqueLink } = data || {};
        toast.success(message || "");
        console.log("response============================", response);
        setB2bCollaborationDetails({
          ticketNo: trackingId || "",
          shortLink: uniqueLink || ""
        });
        handleTrackCloseCustom();
        // handelTrakingIdOpen();
      },
      onError: (error: any) => {
        // toast.error(error?.response?.data?.message || "");
      }
    });
  };

  const router = useRouter();
  return (
    <>
      <FooterWrap className="footerStyld">
        <Image
          src={assest.ftrImg1}
          alt="img1"
          width={27}
          height={25}
          className="img1"
        />
        <Image
          src={assest.ftrImg2}
          alt="img1"
          width={27}
          height={25}
          className="img2"
        />
        <Image
          src={assest.ftrImg3}
          alt="img1"
          width={17}
          height={20}
          className="img3"
        />
        <Image
          src={assest.frtImg4}
          alt="img1"
          width={14}
          height={14}
          className="img4"
        />
        <Image
          src={assest.ftrImg5}
          alt="img1"
          width={14}
          height={14}
          className="img5"
        />
        <Image
          src={assest.ftrImg6}
          alt="img1"
          width={5}
          height={5}
          className="img6"
        />
        <Image
          src={assest.ftrImg7}
          alt="img1"
          width={14}
          height={14}
          className="img7"
        />
        {/* <Image src={assest.Gridimg} alt="gridim" width={1600} height={344} className="Grid"/> */}
        <Container fixed>
          <Box className="ftr-wrapper">
            <Box className="ftrTop">
              <Box className="ftrLogo">
                <Link href="/">
                  <Image
                    src={assest.footerLogo}
                    alt=""
                    width={185}
                    height={56}
                  />
                </Link>
              </Box>
              <List className="ftr-list">
                {navItems.map((item: any, index: number) => (
                  <ListItem disablePadding>
                    <Link
                      href={item?.route}
                      key={item.name}
                      className={router.pathname === item.route ? "active" : ""}
                    >
                      {item?.name}
                    </Link>
                  </ListItem>
                ))}
              </List>

              <Box className="ftrIconPart">
                <List className="ftrIcons">
                  <ListItem>
                    <Link href="#">
                      <FacebookIcon />
                    </Link>
                  </ListItem>
                  <ListItem>
                    <Link href="#">
                      <InstaIcon />
                    </Link>
                  </ListItem>
                  <ListItem>
                    <Link href="#">
                      <TwitterIcon />
                    </Link>
                  </ListItem>
                </List>
                <CustomButtonPrimary
                  variant="contained"
                  color="primary"
                  className="ftrBtn"
                  onClick={handleOpen}
                >
                  B2B Collaboration
                </CustomButtonPrimary>
              </Box>
            </Box>
            <Box className="copy">
              Copyright © 2024 <Link href="/"> Everinvite.</Link> All Rights
              Reserved
            </Box>
          </Box>
        </Container>
        <MuiModalWrapper
          open={open}
          className="collaborationModal noHeader cmnModalStyled"
          onClose={handleTrackCloseCustom}
        >
          <BtoBModalWrap>
            <Box className="secheadingModal">
              <Typography variant="h2" className="HeadingModalHd">
                B2B Collaboration
              </Typography>
              <Typography variant="body1">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit cursus
                commodo at sit mi sed gravida et imperdiet{" "}
              </Typography>
            </Box>
            <form onSubmit={handleSubmit(onB2BCollaborationFormSubmit)}>
              <Grid container spacing={2.5}>
                <Grid item xs={12} className="eventlistedInput">
                  <InputFieldCommon
                    placeholder="Enter company name "
                    isHeading
                    headingText="Company Name"
                    adorMentIcon={<BuildINg />}
                    {...register("company_name")}
                  />
                  {!!errors && !!errors?.company_name?.message && (
                    <span className="errMsg">
                      {errors?.company_name?.message}
                    </span>
                  )}
                </Grid>
                <Grid item xs={12} className="eventlistedInput">
                  <InputFieldCommon
                    placeholder="Enter company email address "
                    isHeading
                    adorMentIcon={<MailIcon />}
                    headingText="Email Address"
                    {...register("email")}
                  />
                  {!!errors && !!errors?.email?.message && (
                    <span className="errMsg">{errors?.email?.message}</span>
                  )}
                </Grid>
                <Grid item xs={12} className="eventlistedInput">
                  <InputFieldCommon
                    placeholder="Enter company phone number"
                    isHeading
                    adorMentIcon={<Phone />}
                    headingText="Phone Number"
                    {...register("number")}
                  />
                  {!!errors && !!errors?.number?.message && (
                    <span className="errMsg">{errors?.number?.message}</span>
                  )}
                </Grid>
                <Grid item xs={12} className="eventlistedInput">
                  <InputFieldCommon
                    placeholder="Enter company address"
                    isHeading
                    adorMentIcon={<Location />}
                    headingText="Address"
                    {...register("address")}
                  />
                  {!!errors && !!errors?.address?.message && (
                    <span className="errMsg">{errors?.address?.message}</span>
                  )}
                </Grid>
              </Grid>

              <Stack
                direction="column"
                alignItems="center"
                className="Btn_Stack"
              >
                {!isPending ? (
                  <CustomButtonPrimary
                    variant="contained"
                    color="primary"
                    fullWidth
                    type="submit"
                    // onClick={handleTrackOpenCustom}
                  >
                    Send Request
                  </CustomButtonPrimary>
                ) : (
                  <CustomButtonPrimary
                    variant="contained"
                    color="primary"
                    fullWidth
                    // onClick={handleTrackOpenCustom}
                  >
                    <BtnLoader btnText="Sending request..." />
                  </CustomButtonPrimary>
                )}
                <CustomButtonPrimary
                  variant="text"
                  color="primary"
                  fullWidth
                  onClick={handleTrackCloseCustom}
                >
                  Cancel
                </CustomButtonPrimary>
              </Stack>
            </form>
          </BtoBModalWrap>
        </MuiModalWrapper>
        {/* <MuiModalWrapper  open={opentwo}
          onClose={handleCloseTwo} isClose>
            <TrackingModal>

            </TrackingModal>
        </MuiModalWrapper> */}

        {/* Traking Id */}

        <MuiModalWrapper
          open={trakingId}
          isClose
          onClose={handelTrakingIdClose}
          className="trackingModal cmnModalStyled cmnwithCloseModal"
        >
          <BtoBModalWrap className="trackModal">
            <Box className="trackId">
              <Box className="tickIcon">
                <SuccessFullyTickIcon />
              </Box>
              <Box className="trackIdtext">
                <Typography variant="h2" className="trackId">
                  Tracking ID:
                </Typography>
                <Typography variant="h3" className="trackNo">
                  {ticketNo || ""}
                </Typography>
                <Typography className="trackIdPara">
                  You have successfully submitted the details. We have send you
                  a link in your registered mail.
                </Typography>
              </Box>
              <Box className="copyInput">
                <InputFieldCommon
                  value={shortLink || ""}
                  isHeading
                  headingText="Copy Link"
                  className="copyBtn"
                  adorMentIcon={<CopyBtn />}
                />
              </Box>
            </Box>
          </BtoBModalWrap>
        </MuiModalWrapper>
      </FooterWrap>
    </>
  );
};

export default Footer;
