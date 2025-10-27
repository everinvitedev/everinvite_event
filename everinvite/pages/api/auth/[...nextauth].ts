// import { Instagram } from '@mui/icons-material';
import NextAuth from "next-auth/next";
import AppleProvider from "next-auth/providers/apple";
import GooglePovider from "next-auth/providers/google";

export default NextAuth({
  providers: [
    GooglePovider({
      clientId: process.env.NEXT_GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string
    }),
    AppleProvider({
      clientId: process.env.AUTH_APPLE_ID as string,
      clientSecret: process.env.AUTH_APPLE_SECRET as string
    })
  ],

  callbacks: {
    async jwt({ token, account, profile, session }) {
      return { ...token, ...account, ...profile, ...session };
    }
  },
  cookies: {
    csrfToken: {
      name: "next-auth.csrf-token",
      options: {
        httpOnly: true,
        sameSite: "none",
        path: "/",
        secure: true
      }
    },
    pkceCodeVerifier: {
      name: "next-auth.pkce.code_verifier",
      options: {
        httpOnly: true,
        sameSite: "none",
        path: "/",
        secure: true
      }
    }
  },
  secret: process.env.NEXTAUTH_SECRET
});
