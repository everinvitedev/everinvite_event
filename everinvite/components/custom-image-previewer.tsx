import assest from "@/json/assest";
import React, { memo } from "react";

const CustomImagePreviewer = ({
  src,
  alt,
  width,
  height,
  page = "",
  isStatic = false,
  className = ""
}: any) => {
  const imageFolderList: any = {
    about_us: "/uploads/aboutUs",
    landing: "/uploads/category",
    categorical_pages: "/uploads/card_template",
    card_template: "/uploads/card_template",
    card_envelope: "/uploads/envelope",
    user: "/uploads/user/profile_pic",
    card_liner: "/uploads/liner",
    card_seal: "/uploads/seal",
  };
  const imagePath = `${process.env.NEXT_APP_BASE_URL}${
    imageFolderList[page || ""] || ""
  }/${src}`;
  return (
    <img
      className={className || ""}
      src={isStatic ? src : imagePath || assest.babyShower}
      alt={alt || ""}
      width={width}
      height={height}
    />
  );
};

export default memo(CustomImagePreviewer);
