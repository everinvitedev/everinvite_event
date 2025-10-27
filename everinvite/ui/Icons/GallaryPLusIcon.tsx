/* eslint-disable react/no-unknown-property */
import { CustomIconProps } from "@/interface/icons.interface";
import { primaryColors } from "@/themes/_muiPalette";

export default function GallaryPLusIcon({
  IconColor,
  IconWidth,
  IconHeight
}: CustomIconProps) {
  return (
    <svg
      width={IconWidth || "23"}
      height={IconHeight || "22"}
      viewBox="0 0 23 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.5 9C9.60457 9 10.5 8.10457 10.5 7C10.5 5.89543 9.60457 5 8.5 5C7.39543 5 6.5 5.89543 6.5 7C6.5 8.10457 7.39543 9 8.5 9Z"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M12.5 1H8.5C3.5 1 1.5 3 1.5 8V14C1.5 19 3.5 21 8.5 21H14.5C19.5 21 21.5 19 21.5 14V9"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M15.25 4H20.75"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        d="M18 6.75V1.25"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        d="M2.17188 17.9486L7.10187 14.6386C7.89187 14.1086 9.03187 14.1686 9.74187 14.7786L10.0719 15.0686C10.8519 15.7386 12.1119 15.7386 12.8919 15.0686L17.0519 11.4986C17.8319 10.8286 19.0919 10.8286 19.8719 11.4986L21.5019 12.8986"
        stroke={IconColor || "#919B9B"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
