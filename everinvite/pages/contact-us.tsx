import CommonBanner from "@/components/CommonBanner/CommonBanner";
import assest from "@/json/assest";
import validationText from "@/json/messages/validationText";
import Wrapper from "@/layout/wrapper/Wrapper";
import { ContactUsWrapper } from "@/styles/StyledComponents/ContactUsWrapper";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomButtonPrimary from "@/ui/CustomButtons/CustomButtonPrimary";
import FaceBookIcon2 from "@/ui/Icons/FaceBookIcon2";
import InstaIcon2 from "@/ui/Icons/InstaIcon2";
import LocationIcon from "@/ui/Icons/LocationIcon";
import MailIcon2 from "@/ui/Icons/MailIcon2";
import PhoneIcon2 from "@/ui/Icons/PhoneIcon2";
import TwitterIcon2 from "@/ui/Icons/TwitterIcon2";
import { Grid, List, ListItem, Typography } from "@mui/material";
import { Box, Container } from "@mui/system";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";
import * as yup from "yup";
import {
  useGetContactUsDetails,
  usePostCreatorList
} from "@/hooks/react-query/react-hooks/contactUs.hooks";
import { useMemo } from "react";
import BtnLoader from "@/components/BtnLoader/BtnLoader";
import ContactUsSkeleton from "skeleton/contact-us-skeleton";
import { pageTabMock } from "@/json/mock/page-tab-description.mock";
import { getContactUsDetails } from "@/api/functions/user.api";

type Inputs = {
  //   email: string;
  full_name: string;
  email: string;
  subject: string;
  message: string;
};

// <------------------ CONTACT US VALIDATION SCHEMA ------------------>
const validationSchema = yup.object().shape({
  email: yup
    .string()
    .email(validationText.error.email_format)
    .required(validationText.error.enter_email),
  full_name: yup.string().trim().required(validationText.error.fullName),
  subject: yup.string().required(validationText.error.subject),
  message: yup.string().required(validationText.error.contact_us_message)
});

const ContactUs = () => {
  const { data: { getContactDetails, getSettingsData } = {}, isLoading } =
    useGetContactUsDetails();
  const { mutate: submitContactUs, isPending } = usePostCreatorList();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<Inputs>({
    resolver: yupResolver(validationSchema)
  });

  const onContactUsFormSubmit = (data: Inputs) => {
    console.log("onContactUsFormSubmit", data);
    const { full_name, email, subject, message } = data || {};
    const payload = {
      fullName: full_name,
      email,
      subject,
      message
    };
    submitContactUs(payload, {
      onSuccess: (response) => {
        reset();
        toast.success(response?.data?.message || "");
      },
      onError: (error: any) => {
        toast.error(error?.response?.data?.message || "");
      }
    });
  };
  // console.log("data", data);

  const {
    header_title = "",
    header_description = "",
    section_1_title = "",
    section_1_description = "",
    socialLinks = {},
    contactNumber = "",
    email = "",
    address = ""
  }: // playstoreURL = "",
  // applestoreURL = ""
  any = useMemo(
    () =>
      !!getContactDetails &&
      !!getSettingsData &&
      Object.keys(getContactDetails || {}).length > 0 &&
      Object.keys(getSettingsData || {}).length > 0
        ? { ...getContactDetails, ...getSettingsData }
        : {},
    [getContactDetails, getSettingsData]
  );

  const socialLinkRender = useMemo(() => {
    const { fb, twtr, insta } = socialLinks || {};
    let modifiedSocialLinkArray: any = [];
    if (!!fb) {
      modifiedSocialLinkArray = [
        ...modifiedSocialLinkArray,
        <ListItem>
          <Link href={fb || ""} rel="noopener noreferrer" target="_blank">
            <FaceBookIcon2 />
          </Link>
        </ListItem>
      ];
    }
    if (!!insta) {
      modifiedSocialLinkArray = [
        ...modifiedSocialLinkArray,
        <ListItem>
          <Link href={insta || ""}>
            <InstaIcon2 />
          </Link>
        </ListItem>
      ];
    }
    if (!!twtr) {
      modifiedSocialLinkArray = [
        ...modifiedSocialLinkArray,
        <ListItem>
          <Link href={twtr || ""}>
            <TwitterIcon2 />
          </Link>
        </ListItem>
      ];
    }
    return modifiedSocialLinkArray?.length > 0 ? (
      <List className="icon">
        {modifiedSocialLinkArray?.map((_socials: any) => _socials)}
      </List>
    ) : null;
  }, [socialLinks]);

  return !isLoading ? (
    <Wrapper
      pageName={pageTabMock.contactUs.name}
      pageDescription={pageTabMock.contactUs.description}
    >
      <CommonBanner
        bannerHeadText={header_title || "Contact Us"}
        bannerParaText={
          header_description ||
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
        }
        banImg1={assest.contactUsLeftImg}
        banImg2={assest.contactUsRightImg}
        isDown
        widthSet1={320}
        widthSet2={300}
      />
      <ContactUsWrapper className="cmn_gap">
        <Image
          src={assest.contactUsSmallImg}
          alt="btmImg"
          width={90}
          height={140}
          className="cntSmallImg"
        />
        <Container fixed>
          <Grid
            container
            rowSpacing={3}
            columnSpacing={{ xs: 2, md: 3, lg: 6 }}
            alignItems="baseline"
          >
            <Grid item xs={12} md={6.8}>
              <form onSubmit={handleSubmit(onContactUsFormSubmit)}>
                <Box className="cntLft">
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6} lg={6}>
                      <InputFieldCommon
                        isHeading
                        placeholder="Please enter full name"
                        headingText="Full name"
                        {...register("full_name")}
                      />
                      {!!errors && !!errors?.full_name?.message && (
                        <span className="errMsg">
                          {errors?.full_name?.message}
                        </span>
                      )}
                    </Grid>
                    <Grid item xs={12} md={6} lg={6}>
                      <InputFieldCommon
                        isHeading
                        placeholder="Please enter email address"
                        headingText="Email address"
                        {...register("email")}
                      />
                      {!!errors && !!errors?.email?.message && (
                        <span className="errMsg">{errors?.email?.message}</span>
                      )}
                    </Grid>
                    <Grid item xs={12} md={12} lg={12}>
                      <InputFieldCommon
                        isHeading
                        placeholder="Please enter subject"
                        headingText="Subject"
                        {...register("subject")}
                      />
                      {!!errors && !!errors?.subject?.message && (
                        <span className="errMsg">
                          {errors?.subject?.message}
                        </span>
                      )}
                    </Grid>
                    <Grid item xs={12} md={12} lg={12}>
                      <InputFieldCommon
                        isHeading
                        placeholder="Please enter message"
                        headingText="Message"
                        {...register("message")}
                        multiline
                      />
                      {!!errors && !!errors?.message?.message && (
                        <span className="errMsg">
                          {errors?.message?.message}
                        </span>
                      )}
                    </Grid>
                  </Grid>
                  <CustomButtonPrimary
                    variant="contained"
                    color="primary"
                    className="contactBtn"
                    type="submit"
                    disabled={isPending}
                  >
                    {!isPending ? (
                      "Send Message"
                    ) : (
                      <BtnLoader btnText="Sending Message..." />
                    )}
                  </CustomButtonPrimary>
                </Box>
              </form>
            </Grid>
            <Grid item xs={12} md={5.2}>
              <Box className="cntRgt">
                <Typography variant="h2" className="cntheadTxt">
                  {section_1_title || ""}
                </Typography>
                <Typography className="cntTxt">
                  {section_1_description || ""}
                </Typography>
                <Box className="follow">
                  <Typography className="flwtxt">Follow us on</Typography>
                  {socialLinkRender}
                </Box>
                {!!email && (
                  <Box className="contactBy">
                    <Box className="iconPart">
                      <MailIcon2 />
                    </Box>
                    <Box className="contentPart">
                      <Typography className="send">Send us an email</Typography>
                      <Link href={`mailto:${email || ""}`} className="cnt">
                        {email || ""}
                      </Link>
                    </Box>
                  </Box>
                )}
                {!!contactNumber && (
                  <Box className="contactBy">
                    <Box className="iconPart">
                      <PhoneIcon2 />
                    </Box>
                    <Box className="contentPart">
                      <Typography className="send">Mobile</Typography>
                      <Link href={`tel:${contactNumber}`} className="cnt">
                        {contactNumber || ""}
                      </Link>
                    </Box>
                  </Box>
                )}
                {!!address && (
                  <Box className="contactBy">
                    <Box className="iconPart">
                      <LocationIcon />
                    </Box>
                    <Box className="contentPart">
                      <Typography className="send">Location</Typography>
                      <Typography className="cnt">{address || ""}</Typography>
                    </Box>
                  </Box>
                )}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </ContactUsWrapper>
    </Wrapper>
  ) : (
    <ContactUsSkeleton />
  );
};

export default ContactUs;



export const getServerSideProps = async () => {
  try {
    const response = await getContactUsDetails();
    const data = response?.data?.data?.getContactDetails || {};

    console.log(
      "Contact US getServerSideProps===============================>",
      data
    );

    return {
      props: {
        data: { seo_details: data }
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