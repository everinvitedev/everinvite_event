/* eslint-disable react/no-unknown-property */
import { CustomIconProps } from "@/interface/icons.interface";

export default function RecipentsIcon({
  IconColor,
  IconWidth,
  IconHeight
}: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "21"}
      height={IconHeight || "22"}
      viewBox="0 0 21 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 11C12.7614 11 15 8.76142 15 6C15 3.23858 12.7614 1 10 1C7.23858 1 5 3.23858 5 6C5 8.76142 7.23858 11 10 11Z"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M1.41016 21C1.41016 17.13 5.26015 14 10.0002 14C10.9602 14 11.8902 14.13 12.7602 14.37"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M20 17C20 17.32 19.96 17.63 19.88 17.93C19.79 18.33 19.63 18.72 19.42 19.06C18.73 20.22 17.46 21 16 21C14.97 21 14.04 20.61 13.34 19.97C13.04 19.71 12.78 19.4 12.58 19.06C12.21 18.46 12 17.75 12 17C12 15.92 12.43 14.93 13.13 14.21C13.86 13.46 14.88 13 16 13C17.18 13 18.25 13.51 18.97 14.33C19.61 15.04 20 15.98 20 17Z"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M17.4917 16.9805H14.5117"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M16 15.5195V18.5095"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
