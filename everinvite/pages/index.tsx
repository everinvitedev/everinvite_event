// import Banner from "@/components/Banner/Banner";
// import Categories from "@/components/Categories/Categories";
// import FeatureTheme from "@/components/FeatureTheme/FeatureTheme";
// import SendGreetingCard from "@/components/SendGreetingCard/SendGreetingCard";
// import Templates from "@/components/Templets/Templets";
// import TrendingCard from "@/components/TrendingCard/TrendingCard";
import { getHomePageSeo } from "@/api/functions/cms.api";
import Banner from "@/components/landing_page/Banner";
import Categories from "@/components/landing_page/Categories";
import FeatureTheme from "@/components/landing_page/FeatureTheme";
import SendGreetingCard from "@/components/landing_page/SendGreetingCard";
import Templates from "@/components/landing_page/Templets";
import TrendingCard from "@/components/landing_page/TrendingCard";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { pageTabMock } from "@/json/mock/page-tab-description.mock";
import Wrapper from "@/layout/wrapper/Wrapper";

export default function Home() {
  const { userData } = useAppSelector((state) => state.userSlice);
  console.log(userData, "userDatasdfsd");
  return (
    <Wrapper
      pageName={pageTabMock.home.name}
      pageDescription={pageTabMock.home.description}
    >
      <Banner />
      <SendGreetingCard />
      <FeatureTheme />
      <TrendingCard />
      <Categories />
      <Templates />
    </Wrapper>
  );
}

export const getServerSideProps = async () => {
  try {
    const response = await getHomePageSeo();
    const data = response?.data?.data || {};

    console.log(
      "Home getServerSideProps===============================>",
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