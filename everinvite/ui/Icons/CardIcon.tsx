import { CustomIconProps } from "@/interface/icons.interface";
import React from "react";

const CardIcon = ({ IconWidth, IconHeight, IconColor }: CustomIconProps) => {
  return (
    <svg
      width={IconWidth || "22"}
      height={IconHeight || "20"}
      viewBox="0 0 22 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 6.50391H21"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M5 14.5039H7"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M9.5 14.5039H13.5"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M5.44 1.50391H16.55C20.11 1.50391 21 2.38391 21 5.89391V14.1039C21 17.6139 20.11 18.4939 16.56 18.4939H5.44C1.89 18.5039 1 17.6239 1 14.1139V5.89391C1 2.38391 1.89 1.50391 5.44 1.50391Z"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export default CardIcon;
