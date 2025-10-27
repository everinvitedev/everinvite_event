import SignInForm from "@/components/authentication/sign-in-form";
import { useSocialLogin } from "@/hooks/react-query/react-hooks/authPage.hook";
import { useAppSelector } from "@/hooks/redux/useAppSelector";
import { LoginResponseRoot } from "@/interface/login.interfaces";
import Wrapper from "@/layout/wrapper/Wrapper";
import { setCookieClient } from "@/lib/functions/storage.lib";
import { initializeSocket } from "@/lib/socketService";
import { setGuestLoginToVievCard } from "@/reduxtoolkit/slices/invitationCardSlice";
import { setLoginData } from "@/reduxtoolkit/slices/userSlice";
import { CircularProgress, Stack } from "@mui/material";
import { jwtDecode } from "jwt-decode";
import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import { getToken } from "next-auth/jwt";
import { useRouter } from "next/router";
import { parseCookies } from "nookies";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

export interface loginPageProps {
  loginPageDetails?: LoginResponseRoot;
}

export const getServerSideProps = async (
  context: GetServerSidePropsContext
) => {
  const cookies = parseCookies(context);
  const socialToken = await getToken({ req: context.req });
  console.log(socialToken);
  const token = cookies?.everInvite_token ?? "";
  if (token) {
    return {
      redirect: {
        destination: "/",
        permanent: false
      }
    };
  }
  return {
    props: { socialToken }
  };
};

const login = ({
  socialToken
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  console.log("socialToken", socialToken);
  const router = useRouter();
  const dispatch = useDispatch();
  const { guestLoginToVievCard, userData }: any = useAppSelector(
    (s) => s.invitationCardSlice
  );

  const [isAuthenticating, setIsAuthenticating] = useState("");
  const [apiCalled, setApiCalled] = useState(false);
  const { mutate: socialLogin, isPending } = useSocialLogin();

  useEffect(() => {
    if (socialToken && Object.keys(socialToken)?.length > 0 && !apiCalled) {
      const { name, email, picture, provider, sub } = socialToken || {};
      const [first_name, last_name] = !!name
        ? name?.split(" ")
        : ["Anonymous", "User"];
      const payload = {
        fullName: name,
        first_name,
        last_name,
        email,
        phone: "",
        // profile_image: picture,
        register_type: provider,
        social_id: sub
      };

      socialLogin(payload, {
        onSuccess: (response) => {
          console.log("show me data==============", response);
          const { data, token } = response || {};
          const { page, url } = guestLoginToVievCard || {};
          dispatch(setLoginData(data));
          setCookieClient("everInvite_token", token);
          initializeSocket();
          setIsAuthenticating("");
          // let sanitizedUrl = "";
          // if (url.includes(email)) {
          //   sanitizedUrl = url;
          // } else {
          //   sanitizedUrl = url.split("-recipientEmail=")[0] || "";
          //   dispatch(
          //     setGuestLoginToVievCard({
          //       ...guestLoginToVievCard,
          //       url: sanitizedUrl || ""
          //     })
          //   );
          // }
          // dispatch(
          //   setGuestLoginToVievCard({
          //     ...guestLoginToVievCard,
          //     url: ""
          //   })
          // );
          router.push(url || `/dashboard/account-settings`);
          // setIsAuthenticating("");
        },
        onError: () => {
          // setIsAuthenticating("");
        }
      });
      setApiCalled(true);
      console.log("showwwwwwwwwwwwwwwwwwww", isAuthenticating);
    }
  }, [socialToken, apiCalled]);

  useEffect(() => {
    window.AppleID.auth.init({
      clientId: process.env.AUTH_APPLE_ID as string,
      scope: "name email",
      redirectURI: process.env.NEXTAUTH_URL + "/auth/login/",
      state: "origin:web",
      usePopup: true
    });
    document.addEventListener("AppleIDSignInOnSuccess", (event: any) => {
      // Handle successful response.
      const { id_token } = event?.detail?.authorization || "";
      const { email, sub, name }: any = jwtDecode(id_token);
      const [first_name, last_name] = !!name
        ? name?.split(" ")
        : ["Anonymous", "User"];
      console.error("Success main", {
        first_name,
        last_name,
        email,
        sub,
        name
      });
      const payload = {
        fullName: name,
        first_name,
        last_name,
        email,
        phone: "",
        // profile_image: picture,
        register_type: "apple",
        social_id: sub
      };

      socialLogin(payload, {
        onSuccess: (response) => {
          console.log("show me data==============", response);
          const { data, token } = response || {};
          const { page, url } = guestLoginToVievCard || {};
          let sanitizedUrl = "";
          if (url.includes(email)) {
            sanitizedUrl = url;
          } else {
            sanitizedUrl = url.split("-recipientEmail=")[0] || "";
            dispatch(
              setGuestLoginToVievCard({
                ...guestLoginToVievCard,
                url: sanitizedUrl || ""
              })
            );
          }
          dispatch(setLoginData(data));
          setCookieClient("everInvite_token", token);
          initializeSocket();
          setIsAuthenticating("");
          router.push(sanitizedUrl || `/dashboard/account-settings`);
          // setIsAuthenticating("");
        },
        onError: () => {
          // setIsAuthenticating("");
        }
      });
    });

    document.addEventListener("AppleIDSignInOnFailure", (event) => {
      console.error("Error main", event);
    });
  }, []);

  console.log("guestLoginToVievCard----------------", guestLoginToVievCard);

  return (
    <Wrapper pageName="Login">
      <>
        {isPending && (
          <Stack spacing={2} className="loaderSaving">
            <CircularProgress size="30px" />
            Loading...
          </Stack>
        )}
        <SignInForm />
      </>
    </Wrapper>
  );
};

export default login;
