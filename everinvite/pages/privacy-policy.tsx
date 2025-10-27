import { getPrivecyAndTermsDetails } from "@/api/functions/user.api";
import CommonBanner from "@/components/CommonBanner/CommonBanner";
import { useGetPrivacyAndTermsDetails } from "@/hooks/react-query/react-hooks/privacyAndTerms.hooks";
import assest from "@/json/assest";
import { pageTabMock } from "@/json/mock/page-tab-description.mock";
import Wrapper from "@/layout/wrapper/Wrapper";
import { PrivacyWrapStyled } from "@/styles/StyledComponents/PrivacyWrapStyled";
import { Box, Container, Typography } from "@mui/material";

const PrivacyPolicy = () => {
  const { data: { content, title, description } = {}, isLoading } =
    useGetPrivacyAndTermsDetails("privacy-policy");
  //   console.log("data", data);

  return (
    <Wrapper
      pageName={pageTabMock.privacyPolicy.name}
      pageDescription={pageTabMock.privacyPolicy.description}
    >
      <PrivacyWrapStyled>
        <CommonBanner
          bannerHeadText={title || "Privacy policy"}
          bannerParaText={
            ""
            // description ||
            // "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
          }
          banImg1={assest.banimg1}
          banImg2={assest.banImg2}
          widthSet1={320}
          widthSet2={340}
          isUp
        />

        <Box className="privacyPageOuter cmn_gap">
          <Container fixed>
            {!isLoading && (
              <Typography
                dangerouslySetInnerHTML={{
                  __html: content || ""
                }}
              />
            )}
          </Container>
        </Box>
      </PrivacyWrapStyled>
    </Wrapper>
  );
};

export default PrivacyPolicy;


export const getServerSideProps = async () => {
  try {
    const response = await getPrivecyAndTermsDetails("privacy-policy");
    const data = response?.data?.data || {};

    // console.log(
    //   "privacy-policy getServerSideProps===============================>",
    //   data
    // );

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
