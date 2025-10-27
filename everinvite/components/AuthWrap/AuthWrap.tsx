import assest from "@/json/assest";
import { AuthWrap } from "@/styles/StyledComponents/loginWrap";
import Image from "next/image";
import React from "react";

interface AuthProp {
  children: React.ReactNode;
  isLeftBook?: boolean;
}
const AuthMain = ({ children, isLeftBook }: AuthProp) => {
  return (
    <AuthWrap className="cmngpTopLw">
      {isLeftBook && (
        <Image
          alt=" "
          src={assest.auth_lft_bbok}
          width={285}
          height={373}
          className="auth_lft_bbok"
        />
      )}

      <Image
        alt=" "
        src={assest.auth_rgt_book}
        width={191}
        height={303}
        className="auth_rgt_book"
      />
      <Image
        alt=" "
        src={assest.Shuttel}
        width={50}
        height={53}
        className="shuttle"
      />
      <Image
        alt=" "
        src={assest.deepPinkLove}
        width={17}
        height={20}
        className="smallLove"
      />
      <Image
        alt=" "
        src={assest.pinkFlower}
        width={27}
        height={25}
        className="pinkFlower"
      />

      {children}
    </AuthWrap>
  );
};

export default AuthMain;
