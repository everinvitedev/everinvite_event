import { useRouter } from "next/router";
import { memo, useMemo } from "react";
import Seo from "../Seo/Seo";

interface wrapperProps {
  pageName?: string;
  pageDescription?: string;
}
const CustomSeo = (props: wrapperProps) => {
  const { pageName, pageDescription } = props;

  const router = useRouter();

  const routerText = router.pathname.split("");

  routerText.shift();
  const favText = routerText.join("").toString().toLowerCase();
  const projectName = "EverInvite";

  const defaultPageName = useMemo(() => {
    if (!!favText) {
      const getLastEle =
        favText?.split("/")?.length > 0
          ? favText.split("/").at(-1)
            ? favText.split("/").at(-1)?.replaceAll("-", " ")
            : ""
          : "";
      return getLastEle;
    } else {
      return "";
    }
  }, [favText]);

  return (
    <Seo
      title={
        router.pathname === "/"
          ? `${projectName}`
          : `${pageName || defaultPageName} | ${projectName}`
      }
      canonical=""
      description={pageDescription || ""}
      url=""
      image=""
    />
  );
};

export default memo(CustomSeo);
